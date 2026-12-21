// Offline only. Install sharp separately. Pass a directory with the 2K JPG
// Diffuse, OpenGL normal and AO maps from https://polyhaven.com/a/palm_tree_bark
// CC0 1.0. Store luminance and two signed slopes in one linear, 4:4:4 map.
import sharp from "sharp";
import { join } from "node:path";
const source = process.argv[2];
if (!source) throw Error("Pass the palm_tree_bark source directory");
const suffix = { Diffuse: "diff", AO: "ao", nor_gl: "nor_gl" };
const width = 896,
  height = 1792;
const read = async (key) =>
  sharp(join(source, "palm_tree_bark_" + suffix[key] + "_2k.jpg"))
    .resize(width, height)
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer();
const [albedo, normal, cavity] = await Promise.all(
  ["Diffuse", "nor_gl", "AO"].map(read),
);
const pack = new Uint8ClampedArray(albedo.length);
for (let i = 0; i < albedo.length; i += 3) {
  pack[i] =
    (0.213 * albedo[i] + 0.715 * albedo[i + 1] + 0.072 * albedo[i + 2]) *
    (0.31 + (0.69 * cavity[i]) / 255);
  pack[i + 1] = 128 + (normal[i] - 128) * 1.62;
  pack[i + 2] = 128 + (normal[i + 1] - 128) * 1.62;
}
console.log(
  await sharp(pack, { raw: { width, height, channels: 3 } })
    .avif({ quality: 73, chromaSubsampling: "4:4:4", effort: 6 })
    .toFile("src/scans/palm-bark.avif"),
);
