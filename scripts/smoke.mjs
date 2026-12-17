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
      if (m.type() === "error") errors.push(m.text());
    });
    page.on("pageerror", (e) => errors.push(e.stack || e.message));
    page.on("response", (r) => {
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
    await page.waitForSelector("nav");
    await page.evaluate(() => document.fonts.ready);
    await snap("menu");
    await click("garage");
    await click("kit2");
    await snap("garage");
    await click("back");
    await click("guide");
    await snap("guide");
    await click("back");
    await click("options");
    await click("shake");
    await click("back");
    await page.reload();
    await click("garage");
    assert.match(await page.locator(".chosen").innerText(), /팬텀/);
    await click("back");
    await click("select");
    await snap("tracks");
    await click("track0");
    await page.keyboard.down("w");
    await page.waitForSelector(".play #hud", { timeout: 30000 });
    await page.waitForTimeout(4250);
    if (mobile) await page.tap("[data-key=item]");
    else await page.keyboard.press("q");
    await page.waitForFunction(() =>
      document.querySelector("#item").textContent.includes("빈 슬롯"),
    );
    if (mobile) {
      await page.tap("[data-key=rocket]");
      await snap("combat");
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
