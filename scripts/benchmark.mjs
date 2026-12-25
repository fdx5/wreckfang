import { chromium } from "playwright-core";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
const label = process.argv[2] || "current";
// Use real UI presets so a slow upload cannot change resolution mid-run.
// "auto" leaves the governor active for a separate adaptation check.
const tablet = process.argv[4] === "tablet";
// node scripts/benchmark.mjs pulse 0 tablet balanced pulse
// Exercise actual damage feedback on a crowded starting grid.
const pulse = process.argv[6] === "pulse";
const launch = pulse || process.argv[6] === "launch";
const preset = process.argv[5] || "balanced";
const quality = ["auto", "performance", "balanced", "high"].indexOf(preset);
assert.ok(quality >= 0, "Unknown quality preset");
// node scripts/benchmark.mjs fallback 0,4,2 desktop auto cycle
// Cross the last automatic step twice on identical geometry. A full new
// set of material programs here can stall the first lap for seconds.
const cycle = process.argv[6] === "cycle";
if (cycle) assert.ok(!tablet && !quality, "Use desktop auto to cycle quality");
const folder = ".tmp/bench/" + label;
await mkdir(folder, { recursive: true });
const server = await createServer({
  mode: "qa",
  server: { host: "127.0.0.1", hmr: false, watch: null, port: 5961 },
  optimizeDeps: { entries: ["index.html"] },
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
    if (
      m.type() === "error" ||
      /GL_INVALID_|GL_OUT_OF_MEMORY|Trying to use \d+ texture units|WebGL: INVALID_/.test(
        m.text(),
      )
    ) {
      if (!errors.length) console.error(m.text());
      errors.push(m.text().slice(0, 200));
    }
  });
  await page.route("**/src/app.js*", async (route) => {
    const response = await route.fetch();
    let body = (await response.text())
      .replace(/view\s*=\s*new World\(/, "view=window.world=new World(")
      .replace(/game\s*=\s*new Race\(/, "game=window.race=new Race(");
    body = body.replace(
      /(new Race\([\s\S]*?event,\s*)Math\.random/,
      "$1window.gridRandom",
    );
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
    // Also reproduce the traffic layout during the fixed-camera replay.
    await page.evaluate(() => {
      let seed = 173;
      window.gridRandom = () =>
        (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    });
    await click("track" + id);
    await page.waitForSelector(".play #hud");
    if (launch && !tablet) await page.keyboard.down("ArrowUp");
    const report = await page.evaluate(
      async ({ id, launch, pulse, cycle }) => {
        const { gl } = world;
        if (race.random !== window.gridRandom) throw Error("Unseeded race");
        if (!launch) race.step = () => {};
        const start = [140, 1220, 115, 430, 205, 880][id];
        gl.info.autoReset = false;
        const stats = [];
        const switches = [];
        const p = race.player;
        let shots = 0,
          hits = 0;
        if (pulse) {
          p.weapon = 7;
          const emit = race.emit;
          race.emit = (type, e) => {
            if (type === "shot" && e.owner === p && e.kind === "pulse") shots++;
            if (type === "hit" && e.source === p && e.kind === "pulse") hits++;
            emit(type, e);
          };
        }
        const draw = world.draw.bind(world);
        let frame = -45;
        let last;
        return await new Promise((resolve) => {
          world.draw = (...args) => {
            if (!launch) {
              race.t = 9 + frame / 60;
              race.cars.forEach((c, i) => {
                c.s = start + (cycle ? 0 : 0.7 * frame) + i * 13;
                c.v = 42;
                c.gear = 4;
                c.x = [0, 3, -3, 2, -2, 1, -4, 4][i];
              });
              world.camX = 0;
            }
            gl.info.reset();
            const begin = performance.now();
            const change = cycle && frame >= 0 && frame % 45 === 0;
            const programs = change ? gl.info.programs.length : 0;
            if (change) world.resize(frame % 90 === 0 ? 884736 : 1036800);
            if (pulse && race.t >= 0 && !p.gun && !p.hot)
              race.fire(p, world.direction(0.5, 0.41));
            if (launch) draw(...args);
            else draw(1 / 60, false, false);
            const now = performance.now();
            if (change)
              switches.push({
                width: world.w,
                lean: world.leanGraphics,
                shadows: world.sun.shadow.autoUpdate,
                newPrograms: gl.info.programs.length - programs,
                ms: +(now - last).toFixed(1),
              });
            if (launch ? race.t >= 0 && last != null : frame >= 0)
              stats.push([
                now - last,
                gl.info.render.calls,
                gl.info.render.triangles,
                now - begin,
              ]);
            last = now;
            if (launch ? race.t >= 8 : ++frame === 180) {
              const avg = (i) =>
                stats.reduce((s, r) => s + r[i], 0) / stats.length;
              const ctx = gl.getContext(),
                ext = ctx.getExtension("WEBGL_debug_renderer_info");
              const percentile = (i, p) =>
                stats.map((s) => s[i]).sort((a, b) => a - b)[
                  Math.ceil(stats.length * p) - 1
                ];
              // Read after timing, before the browser clears the back buffer.
              // A valid WebGL context can still produce a black race with a
              // fully functioning HTML HUD.
              const line = new Uint8Array(world.w * 4);
              ctx.readPixels(
                0,
                Math.floor(world.h * 0.55),
                world.w,
                1,
                ctx.RGBA,
                ctx.UNSIGNED_BYTE,
                line,
              );
              const lit = line.filter((v, i) => i % 4 !== 3 && v > 24).length;
              resolve({
                lit,
                id,
                width: world.w,
                height: world.h,
                tablet: !!world.profile,
                glError: ctx.getError(),
                contextLost: ctx.isContextLost(),
                gpu: ext && ctx.getParameter(ext.UNMASKED_RENDERER_WEBGL),
                fps: +(1000 / avg(0)).toFixed(1),
                p95: +percentile(0, 0.95).toFixed(1),
                p99: +percentile(0, 0.99).toFixed(1),
                ...(cycle && { switches, maxMs: +percentile(0, 1).toFixed(1) }),
                ...(pulse && {
                  shots,
                  hits,
                  maxMs: +percentile(0, 1).toFixed(1),
                }),
                over33: stats.filter(([ms]) => ms > 33.34).length,
                drawP95: +percentile(3, 0.95).toFixed(1),
                peakTriangles: Math.max(...stats.map((s) => s[2])),
                ...(launch && { metres: Math.round(race.player.s) }),
                calls: Math.round(avg(1)),
                triangles: Math.round(avg(2)),
              });
              world.draw = launch ? draw : () => draw(1 / 60, false, false);
              gl.info.autoReset = true;
            }
          };
        });
      },
      { id, launch, pulse, cycle },
    );
    if (launch && !tablet) await page.keyboard.up("ArrowUp");
    if (launch) assert.ok(report.metres > 50);
    console.log(JSON.stringify(report));
    if (cycle) {
      assert.equal(report.switches.length, 4);
      for (const [i, step] of report.switches.entries()) {
        assert.equal(step.lean, i % 2 === 0);
        assert.equal(step.shadows, !step.lean);
        assert.ok(
          step.newPrograms < 5,
          "Circuit shaders recompiled on quality change",
        );
      }
    }
    if (pulse)
      assert.ok(
        report.shots >= 3 && report.hits > 0,
        "Pulse test missed the grid",
      );
    assert.equal(report.tablet, tablet);
    assert.equal(report.glError, 0);
    assert.ok(report.lit > report.width * 0.1, "Missing 3D scene");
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
