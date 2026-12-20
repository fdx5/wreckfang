import { chromium } from "playwright-core";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const label = process.argv[2] || "current";
// Use real UI presets so a slow upload cannot change resolution mid-run.
// "auto" leaves the governor active for a separate adaptation check.
const tablet = process.argv[4] === "tablet";
const preset = process.argv[5] || "balanced";
const quality = ["auto", "performance", "balanced", "high"].indexOf(preset);
assert.ok(quality >= 0, "Unknown quality preset");
const folder = ".tmp/bench/" + label;
await mkdir(folder, { recursive: true });
const server = await createServer({
  mode: "qa",
  server: { host: "127.0.0.1", hmr: false, port: 5961 },
});
await server.listen();
const browser = await chromium.launch({
  channel: process.env.BROWSER || "chrome",
  args: ["--enable-gpu"],
});
try {
  const page = await browser.newPage({
    viewport: tablet
      ? { width: 1180, height: 820 }
      : { width: 1600, height: 900 },
    hasTouch: tablet,
    deviceScaleFactor: tablet ? 2 : 1,
  });
  page.setDefaultTimeout(45000);
  const errors = [];
  page.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") {
      if (!errors.length) console.error(m.text());
      errors.push(m.text().slice(0, 200));
    }
  });
  await page.route("**/src/app.js*", async (route) => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace(/view\s*=\s*new World\(/, "view=window.world=new World(")
      .replace(/game\s*=\s*new Race\(/, "game=window.race=new Race(");
    await route.fulfill({ response, body });
  });
  await page.goto(server.resolvedUrls.local[0]);
  await page.click("#guest");
  const click = (name) => page.click("[data-go=" + name + "]");
  if (quality) {
    await click("options");
    for (let i = 0; i < quality; i++) await click("quality");
    await click("back");
  }
  for (const id of (process.argv[3] || "0,4,2,5,3,1").split(",").map(Number)) {
    await click("select");
    await click("track" + id);
    await page.waitForSelector(".play #hud");
    const report = await page.evaluate(async (id) => {
      const { gl } = world;
      race.step = () => {};
      const start = [140, 1220, 115, 430, 205, 880][id];
      gl.info.autoReset = false;
      const stats = [];
      const draw = world.draw.bind(world);
      let frame = -45;
      let last;
      return await new Promise((resolve) => {
        world.draw = () => {
          race.t = 9 + frame / 60;
          race.cars.forEach((c, i) => {
            c.s = start + 0.7 * frame + i * 13;
            c.v = 42;
            c.gear = 4;
            c.x = [0, 3, -3, 2, -2, 1, -4, 4][i];
          });
          world.camX = 0;
          gl.info.reset();
          draw(1 / 60, false, false);
          const now = performance.now();
          if (frame >= 0)
            stats.push([
              now - last,
              gl.info.render.calls,
              gl.info.render.triangles,
            ]);
          last = now;
          if (++frame === 180) {
            const avg = (i) =>
              stats.reduce((s, r) => s + r[i], 0) / stats.length;
            const ctx = gl.getContext(),
              ext = ctx.getExtension("WEBGL_debug_renderer_info");
            const p95 = stats.map((s) => s[0]).sort((a, b) => a - b)[170];
            resolve({
              id,
              width: world.w,
              height: world.h,
              tablet: !!world.profile,
              glError: ctx.getError(),
              contextLost: ctx.isContextLost(),
              gpu: ext && ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL),
              fps: +(1000 / avg(0)).toFixed(1),
              p95: +p95.toFixed(1),
              calls: Math.round(avg(1)),
              triangles: Math.round(avg(2)),
            });
            world.draw = () => draw(1 / 60, false, false);
            gl.info.autoReset = true;
          }
        };
      });
    }, id);
    console.log(JSON.stringify(report));
    assert.equal(report.tablet, tablet);
    assert.equal(report.glError, 0);
    assert.equal(report.contextLost, false);
    if (tablet) {
      assert.ok(report.width >= 1180 && report.height >= 820);
      if (quality === 2) assert.equal(report.width, 1576);
    } else if (quality === 2) assert.equal(report.width, 1600);
    await page.screenshot({
      path: folder + "/" + id + ".jpg",
      scale: "css",
      quality: 95,
    });
    await click("pause");
    await click("home");
    assert.deepEqual(errors, []);
  }
} finally {
  await browser.close();
  await server.close();
}
