import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { preview } from "vite";
import { mkdir } from "node:fs/promises";
await mkdir(".tmp/screens", { recursive: true });
const server = await preview({ preview: { host: "127.0.0.1", port: 4189 } });
let browser;
try {
  browser = await chromium.launch({
    channel: process.env.BROWSER || "chrome",
    args: ["--enable-gpu"],
  });
  const errors = [];
  for (const mobile of [false, true]) {
    const viewport = mobile
      ? { width: 390, height: 844 }
      : { width: 1920, height: 1080 };
    const page = await browser.newPage({
      viewport,
      hasTouch: mobile,
      isMobile: mobile,
    });
    page.setDefaultTimeout(8000);
    page.on("console", (m) => {
      if (
        m.type() === "error" ||
        /GL_INVALID_|GL_OUT_OF_MEMORY|Trying to use \d+ texture units|WebGL: INVALID_/.test(
          m.text(),
        )
      )
        errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.stack || e.message));
    const loaded = new Set();
    page.on("response", (r) => {
      if (r.ok()) loaded.add(r.url());
      if (!r.ok() && r.status() !== 304) errors.push(r.url());
    });
    const click = (a) => page.locator('[data-go="' + a + '"]').click();
    const snap = async (name) => {
      await page.waitForTimeout(350);
      await page.screenshot({
        path: ".tmp/screens/" + (mobile ? "mobile-" : "") + name + ".jpg",
        quality: 93,
      });
    };
    await page.goto(server.resolvedUrls.local[0], {
      waitUntil: "domcontentloaded",
    });
    await page.evaluate(() => window.dispatchEvent(new Event("resize")));
    await page.waitForSelector("#handle", { timeout: 35000 });
    await snap("signin");
    if (mobile) await page.tap("#guest");
    else {
      await page.click("#authMode");
      await page.fill("#handle", "TestDriver");
      await page.fill("#password", "Test-Sign-In");
      await page.fill("#confirmPassword", "Test-Sign-In");
      await page.keyboard.press("Enter");
    }
    await page.waitForSelector("nav", { timeout: 35000 });
    assert.match(await page.locator(".pitplate").innerText(), /바이퍼 GT/);
    await click("records");
    await page.click("[data-list=mine]");
    await click("back");
    await page.evaluate(() => document.fonts.ready);
    await snap("menu");
    if (mobile) {
      assert.equal(await page.locator("[data-go=garage],#gold").count(), 0);
      await click("swapCar");
    } else {
      await click("garage");
      await click("kit2");
      assert.ok(await page.locator("[data-action=buy]").isDisabled());
      await page.click("[data-filter=mine]");
      assert.equal(await page.locator("[data-car]").count(), 2);
      await click("kit1");
      await snap("garage");
      await click("back");
    }
    await click("guide");
    await snap("guide");
    if (!mobile) {
      await page.click('[data-bind="fire"]');
      await page.keyboard.press("b");
      assert.equal(await page.locator("[data-bind=fire] kbd").innerText(), "B");
    }
    await click("back");
    await click("options");
    await page.selectOption("#language", "en");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    assert.equal(await page.locator(".options h2").innerText(), "Settings");
    await page.selectOption("#language", "ko");
    assert.equal(await page.locator(".options h2").innerText(), "설정");
    await page.selectOption("#language", "auto");
    await click("shake");
    await click("back");
    if (!mobile)
      await page.waitForFunction(
        async () =>
          (await (await fetch("/api/session")).json()).state?.keys?.fire ===
          "KeyB",
      );
    await page.reload();
    if (!mobile) {
      await page.waitForSelector("#password", { timeout: 35000 });
      await page.fill("#password", "Test-Sign-In");
      await page.keyboard.press("Enter");
    }
    await page.waitForSelector("nav", { timeout: 35000 });
    assert.match(await page.locator(".pitplate").innerText(), /바하 V8/);
    if (!mobile) {
      await click("garage");
      assert.match(await page.locator(".chosen").innerText(), /바하/);
      await click("back");
    }
    await click("select");
    assert.equal(await page.locator(".circuit").count(), 6);
    await click("level2");
    assert.match(
      await page.locator(".difficulty [aria-pressed=true]").innerText(),
      mobile ? /어려움$/ : /200%/,
    );
    await snap("tracks");
    await click(mobile ? "track5" : "track0");
    if (!mobile) await page.keyboard.down("w");
    await page.waitForSelector(".play #hud", { timeout: 30000 });
    await page.waitForSelector("#sight:not([hidden])", { timeout: 30000 });
    await page.waitForTimeout(420);
    assert.match(await page.locator("#weapon").textContent(), /샷건/);
    if (!mobile) {
      await page.keyboard.press("1");
      await page.keyboard.press("r");
      assert.match(await page.locator("#weapon").textContent(), /샷건/);
      await page.keyboard.press("h");
      await page.waitForFunction(
        () => parseFloat(document.querySelector("#sight").style.left) === 50,
      );
      await page.keyboard.down("j");
      await page.waitForFunction(
        () => parseFloat(document.querySelector("#sight").style.left) < 48,
      );
      await page.keyboard.up("j");
      await page.keyboard.press("h");
    }
    if (mobile) {
      for (const key of [
        "coast_sand_01-Diffuse",
        "coast_sand_01-nor_gl",
        "kloofendal_48d_partly_cloudy_puresky",
      ]) {
        assert.ok(
          [...loaded].some((url) => url.includes(key)),
          "Missing active region texture " + key,
        );
      }
    }
    assert.equal(
      [...loaded].filter(
        (url) => url.includes("/race-fans-") && url.endsWith(".webp"),
      ).length,
      1,
      "The start grid needs one shared spectator atlas",
    );
    const charts = [...loaded].filter((url) => url.endsWith(".avif"));
    const scans = charts.filter((url) => !url.includes("/fleet-"));
    const largeSurfaces = await page.evaluate(() => {
      const gl = document.querySelector("#ground").getContext("webgl2");
      return (
        gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192 &&
        !matchMedia("(pointer:coarse)").matches
      );
    });
    // The 4K cliff charts need a large GPU texture limit and enough memory.
    const largeCharts = await page.evaluate(
      () =>
        (navigator.deviceMemory ?? 8) >= 8 &&
        document
          .createElement("canvas")
          .getContext("webgl2")
          .getParameter(WebGL2RenderingContext.MAX_TEXTURE_SIZE) >= 16384,
    );
    const expectedScans =
      mobile || !largeSurfaces
        ? []
        : [
            "tarmac-color",
            "tarmac-normal",
            "tarmac-surface",
            "formed-steel",
            "cast-wall",
            "steel-splice",
            "patchwork-color",
            "sandstone-color",
            "sandstone-normal",
            "sandstone-surface",
            "ledge-diff",
            "ledge-nor_gl",
            "understory",
            "sky-0",
            "tree-karee",
            "tree-karee-n",
            "tree-lucida",
            "tree-lucida-n",
            ...(largeCharts
              ? [
                  "rock-crag-diff",
                  "rock-crag-nor_gl",
                  "rock-bluff-diff",
                  "rock-bluff-nor_gl",
                ]
              : []),
          ];
    assert.equal(
      scans.length,
      expectedScans.length,
      "Load only the selected circuit's scans",
    );
    // Every device races the same modelled vehicles, each a mesh with both of
    // its charts. Phones fetch only the models of this race.
    const vehicles = [...loaded].filter((url) => url.includes("/fleet-"));
    assert.ok(vehicles.some((url) => /fleet-goblin-[^/]*\.bin$/.test(url)));
    assert.ok(vehicles.length <= 87);
    for (const name of expectedScans)
      assert.ok(
        scans.some((url) => url.includes("/" + name + "-")),
        "Missing scan " + name,
      );
    assert.equal(
      [...loaded].some((url) => /\/ledge-.*\.bin$/.test(url)),
      !mobile && largeSurfaces,
    );
    assert.ok(![...loaded].some((url) => /\/(strand|bole)-.*\.bin$/.test(url)));
    const fineRanges = [...loaded].filter(
      (url) => url.includes("_hi-") && url.endsWith(".bin"),
    );
    assert.equal(fineRanges.length, !mobile && largeSurfaces ? 1 : 0);
    if (fineRanges.length) assert.ok(fineRanges[0].includes("zion_hi-"));
    const ranges = [...loaded].filter((url) =>
      /\/(zion|wasatch|yosemite|rainier|glacier|kauai)-.*\.bin$/.test(url),
    );
    assert.equal(ranges.length, 1);
    assert.ok(ranges[0].includes(mobile ? "/kauai-" : "/zion-"));
    assert.ok(
      ![...loaded].some(
        (url) =>
          url.includes("table_mountain_1_puresky") || url.includes("fir-spray"),
      ),
      "Inactive course textures should stay unloaded",
    );
    if (mobile) await page.tap("[data-key=item]");
    else await page.keyboard.press("q");
    await page.waitForFunction(() =>
      document.querySelector("#item").textContent.includes("빈 슬롯"),
    );
    if (mobile) {
      await page.tap("[data-key=rocket]");
      await snap("combat");
      const status = await page.locator("#status").boundingBox();
      const warning = await page.locator("#warning").boundingBox();
      if (warning) assert.ok(status.y + status.height < warning.y);
      await page.setViewportSize({ width: 844, height: 390 });
      await snap("wide");
      const cdp = await page.context().newCDPSession(page);
      const touch = (type, ...touchPoints) =>
        cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
      const at = async (key, id) => {
        const { x, y, width, height } = await page
          .locator("[data-key=" + key + "]")
          .boundingBox();
        return { x: x + width * 0.5, y: y + height * 0.5, id };
      };
      const steer = await at("steer", 1),
        fire = await at("fire", 2);
      const pad = await at("aim", 3);
      await touch("touchStart", pad);
      await touch("touchMove", { ...pad, x: pad.x + 37, y: pad.y - 12 });
      await touch("touchEnd");
      await page.waitForFunction(
        () => parseFloat(document.querySelector("#sight").style.left) > 53,
      );
      assert.equal(await page.locator("[data-key=fire].pressed").count(), 0);
      await page.tap("[data-key=aim]");
      await page.tap("[data-key=aim]");
      await page.waitForFunction(
        () => parseFloat(document.querySelector("#sight").style.left) === 50,
      );
      steer.x += 56;
      await touch("touchStart", steer);
      await page.waitForSelector('[data-key="steer"].right');
      await touch("touchMove", { ...steer, x: steer.x - 112 });
      await page.waitForSelector('[data-key="steer"].left');
      await touch("touchMove", steer);
      await page.waitForSelector('[data-key="steer"].right');
      await touch("touchStart", steer, fire);
      await touch(
        "touchMove",
        { ...steer, y: steer.y - 57 },
        { ...fire, x: fire.x - 68, y: fire.y - 14 },
      );
      await page.waitForSelector("#slide.pressed");
      await page.waitForSelector("[data-key=fire].pressed");
      await page.waitForFunction(
        () => parseFloat(document.querySelector("#sight").style.left) < 46,
      );
      await touch("touchCancel");
      await page.waitForFunction(
        () => !document.querySelector("#pad .pressed"),
      );
      await click("pause");
      await click("guide");
      await click("buttons");
      await click("assist");
      await click("automatic");
      await page.waitForFunction(async () => {
        const { state } = await (await fetch("/api/session")).json();
        return (
          state?.buttons === false &&
          state.assist === false &&
          state.automatic === false
        );
      });
      await click("back");
      await click("resume");
      await page.waitForSelector("[data-key=gas]");
      await page.waitForSelector('.touch:not(.arrows) [data-key="steer"] i');
      await page.setViewportSize({ width: 320, height: 568 });
      await snap("manual");
      await page.setViewportSize({ width: 1024, height: 768 });
      await click("pause");
      await click("guide");
      await click("right");
      await click("dragFire");
      await page.locator('[data-layout="size"]').press("End");
      await page.locator('[data-layout="lift"]').press("End");
      await snap("tablet-guide");
      await click("back");
      await click("resume");
      const rightWheel = await at("steer", 1),
        leftAim = await at("aim", 2);
      assert.ok(rightWheel.x > leftAim.x);
      assert.ok(rightWheel.y < 625);
      await snap("tablet");
      rightWheel.x += 64;
      await touch("touchStart", rightWheel);
      await touch("touchStart", rightWheel, leftAim);
      await touch("touchMove", rightWheel, { ...leftAim, x: leftAim.x + 6 });
      assert.equal(await page.locator(".shooting").count(), 0);
      await touch(
        "touchMove",
        { ...rightWheel, y: rightWheel.y - 70 },
        { ...leftAim, x: leftAim.x + 43 },
      );
      await page.waitForSelector("#slide.pressed");
      await page.waitForSelector('[data-key="aim"].shooting');
      await touch("touchCancel");
      await page.waitForFunction(
        () => !document.querySelector("#pad .pressed,#pad .shooting"),
      );
      await touch("touchStart", await at("gas", 1));
      await touch("touchMove", await at("brake", 1));
      await page.waitForSelector('[data-key="brake"].pressed');
      await touch("touchMove", await at("boost", 1));
      await page.waitForSelector('[data-key="boost"].pressed');
      await touch("touchEnd");
      await page.setViewportSize({ width: 768, height: 1024 });
      await snap("tablet-portrait");
      await click("pause");
      await click("guide");
      await click("resetLayout");
      assert.equal(
        await page.locator('[data-layout="size"]').inputValue(),
        "100",
      );
      assert.equal(
        await page.locator('[data-layout="lift"]').inputValue(),
        "0",
      );
      await click("back");
      await click("resume");
      assert.ok((await at("steer", 1)).x < (await at("aim", 2)).x);
    } else {
      await page.mouse.move(890, 465);
      await page.mouse.down();
      await page.waitForTimeout(445);
      await page.keyboard.press("e");
      await page.keyboard.down("Shift");

      await snap("combat");
      await page.mouse.up();
      const metrics = await page.evaluate(async () => {
        let intervals = [],
          prev = performance.now(),
          start = prev;
        while (prev - start < 7000) {
          const now = await new Promise(requestAnimationFrame);
          intervals.push(now - prev);
          prev = now;
        }
        intervals.sort((a, b) => a - b);
        return {
          fps: (1000 * intervals.length) / (prev - start),
          p95ms: intervals[Math.floor(intervals.length * 0.95)],
          width: document.querySelector("canvas").width,
        };
      });
      console.log(metrics);
      await page.keyboard.up("Shift");
      await page.mouse.up();
      await page.keyboard.up("w");
    }
    await click("pause");
    await snap("pause");
    await click("options");
    await click("back");
    await click("resume");
    await click("pause");
    await click("home");
    await page.close();
  }
  assert.deepEqual(errors, []);
  console.log("Desktop and touch smoke tests passed");
} finally {
  await browser?.close();
  await server.close();
}
