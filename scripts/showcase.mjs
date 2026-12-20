// Capture live garage frames without the HTML menus. Select the normal
// waterfront bay for repeatable lighting without changing saved preferences.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { kits } from "../src/race.js";
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
import { createServer } from "vite";
const folder = "tmp/result";
mkdirSync(folder, { recursive: true });
const server = await createServer({
  mode: "qa",
  server: { host: "127.0.0.1", port: 5967, hmr: false, watch: null },
});
await server.listen();
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-gpu"],
});
const page = await browser.newPage({ viewport: { width: 2400, height: 1600 } });
page.setDefaultTimeout(80000);
let errors = [];
page.on("pageerror", (e) => {
  console.log(e);
  errors.push(e);
});
page.on("console", (m) => {
  if (m.type() === "error" || m.text().includes("detail download")) {
    errors.push(m.text());
    if (errors.length < 2) console.log(m.text().slice(0, 880));
  }
});
await page.route("**/src/app.js*", async (route) => {
  const response = await route.fetch();
  const body = (await response.text()).replace(
    /view\s*=\s*new World\(/,
    "view=window.v=new World(",
  );
  await route.fulfill({ response, body });
});

const en = JSON.parse(readFileSync("src/english.json", "utf8"));
await page.route("**/src/bays.js*", (route) =>
  route.fulfill({
    contentType: "application/javascript",
    body: "export function chooseBay(){return 2}",
  }),
);
try {
  await page.goto(server.resolvedUrls.local[0]);
  await page.click("#guest");
  await page.waitForSelector("nav");

  await page.waitForFunction(
    () =>
      window.v?.bay === 2 && v.probe && v.scene.environment === v.probe.texture,
  );
  const selection = kits.keys();
  for (const kit of selection) {
    const ko = kits[kit][0],
      name = en[ko].toUpperCase(),
      no = String(kit + 1).padStart(2, "0");
    console.log(no, ko, name);
    for (const side of [-1, 1]) {
      const data = await page.evaluate(
        ([k, side, name, ko]) => {
          if (side === -1) v.garage(k, [0, 1, 2, 3, 4, 6, 5, 7][k]);
          const W = 2400,
            H = 1600;
          v.gl.setSize(
            W / v.gl.getPixelRatio(),
            H / v.gl.getPixelRatio(),
            false,
          );
          v.cam.clearViewOffset();
          v.cam.aspect = W / H;
          const pivot = [0.68, 0.92, 0.65, 0.49, 0.8, 0.78, 1.12, 0.81][k];
          const dist = [7.9, 8.35, 8.1, 8.1, 7.8, 8.05, 9.5, 7.9][k];
          const yaw = ((side < 0 ? 40 : 44) * Math.PI) / 180;
          const rise = ((side < 0 ? 19 : 21) * Math.PI) / 180;
          v.cam.position.set(
            -side * dist * Math.sin(yaw) * Math.cos(rise),
            pivot + dist * Math.sin(rise),
            side * dist * Math.cos(yaw) * Math.cos(rise),
          );
          v.cam.fov = 32;
          v.cam.lookAt(0, pivot - (k === 6 ? 0.055 : 0.18), 0);
          v.cam.updateProjectionMatrix();
          v.gl.render(v.scene, v.cam);
          const sheet = document.createElement("canvas");
          sheet.width = W;
          sheet.height = H;
          const c = sheet.getContext("2d", { alpha: false });
          c.drawImage(v.gl.domElement, 0, 0);
          const shade = c.createLinearGradient(0, 1280, 0, H);
          shade.addColorStop(0, "rgba(3,8,14,0)");
          shade.addColorStop(1, "rgba(3,8,14,.84)");
          c.fillStyle = shade;
          c.fillRect(0, 1280, W, 320);
          c.fillStyle = "#ff662f";
          c.fillRect(115, 1396, 78, 8);
          c.fillStyle = "#ebf2fc";
          c.font = "bold 27px Arial";
          c.letterSpacing = "6px";
          c.fillText("WRECKFANG", 215, 1411);
          c.letterSpacing = "-3px";
          c.fillStyle = "#ffffff";
          c.font = 'italic 100px "Arial Black", Arial';
          c.fillText(name, 105, 1522);
          const right = 132 + c.measureText(name).width;
          c.fillStyle = "#ff662f";
          c.fillRect(right, 1475, 4, 45);
          c.font = 'bold 40px "Malgun Gothic"';
          c.letterSpacing = "0px";
          c.fillStyle = "#e6eff7";
          c.fillText(ko, right + 29, 1512);
          if (
            v.gl.getContext().getError() ||
            v.gl.getContext().isContextLost() ||
            v.gl.domElement.width !== W ||
            v.gl.domElement.height !== H
          )
            throw Error("Invalid WebGL frame");
          return sheet.toDataURL("image/jpeg", 0.97);
        },
        [kit, side, name, ko],
      );
      assert.ok(data.length > 100000);
      assert.deepEqual(errors, []);
      writeFileSync(
        folder +
          "/" +
          no +
          "-" +
          name.toLowerCase().replace("×", "x").replaceAll(" ", "-") +
          (side < 0 ? "-front" : "-rear") +
          ".jpg",
        Buffer.from(data.split(",")[1], "base64"),
      );
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
