// Derive the compact course pack from the same source panoramas and
// tileable surfaces used by the desktop renderer. Run from project root.
import { chromium } from "playwright-core";
import { mkdir, readFile, writeFile } from "node:fs/promises";

const surfaces = [
  "cliff_side",
  "mossy_rock",
  "marble_cliff_05",
  "marble_cliff_03",
  "leaves_forest_ground",
  "snow_02",
  "coast_sand_01",
  "rusty_metal_sheet",
];
const skies = [
  "evening_road_01_puresky",
  "belfast_sunset_puresky",
  "kloofendal_overcast_puresky",
  "table_mountain_1_puresky",
  "kloofendal_48d_partly_cloudy_puresky",
];
const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  await mkdir("src/scenic", { recursive: true });
  async function bake(name, width, hemisphere = false, folder = "terrain") {
    const src = await readFile("src/" + folder + "/" + name + ".webp");
    const result = await page.evaluate(
      async ({ source, width, hemisphere, normal }) => {
        const img = new Image();
        img.src = "data:image/webp;base64," + source;
        await img.decode();
        const h = hemisphere ? (img.height * 9) / 16 : img.height;
        if (hemisphere && img.width !== img.height * 2)
          throw Error("Unexpected sky projection");
        const out = document.createElement("canvas");
        out.width = width;
        out.height = Math.round((width * h) / img.width);
        const ctx = out.getContext("2d", { alpha: false });
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, 0, 0, img.width, h, 0, 0, out.width, out.height);
        return [
          out.height,
          out.toDataURL("image/jpeg", normal ? 0.96 : 0.91).split(",")[1],
        ];
      },
      {
        source: src.toString("base64"),
        width,
        hemisphere,
        normal: name.endsWith("-nor_gl"),
      },
    );
    const bytes = Buffer.from(result[1], "base64");
    await writeFile("src/scenic/" + name + ".jpg", bytes);
    console.log(name, width, result[0], bytes.length);
  }
  if (!process.argv.includes("--sites-only")) {
    for (const [index, key] of skies.entries())
      await bake(key, 3072, index < 3);
    for (const name of surfaces) {
      await bake(name + "-Diffuse", 768);
      await bake(name + "-nor_gl", 768);
    }
  }
  // Keep the tablet's peak decode size bounded. Only the current
  // course's formation or mill materials are loaded at run time.
  for (const [key, size] of Object.entries({
    cast: 512,
    mesa: 768,
    moss: 768,
    headland: 768,
    brick: 768,
    window: 384,
    shutter: 384,
    lintel: 256,
  })) {
    for (const suffix of ["-diff", "-nor_gl"])
      await bake(key + suffix, size, false, "sites");
  }
  for (const suffix of ["-Diffuse", "-nor_gl"])
    await bake("concrete_wall_004" + suffix, 512);
  for (const name of ["asphalt_snow", "worn_asphalt"])
    await bake(name + "-Diffuse", 1024);
} finally {
  await browser.close();
}
