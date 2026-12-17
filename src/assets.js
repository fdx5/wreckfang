import version from "../asset-version.json" with { type: "json" };
const local = !import.meta.env?.PROD || import.meta.env.MODE === "local-assets";
const primary = local
  ? "/"
  : "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" +
    version.revision +
    "/public/";
export const backup = local
  ? null
  : "https://raw.githubusercontent.com/fdx5/wreckfang/" +
    version.revision +
    "/public/";
export const asset = (path) => primary + path;

// One immutable revision across textures, scanned meshes, environment and sound.
async function resolveAsset(path, load) {
  try {
    return await load(asset(path));
  } catch (error) {
    if (!backup) throw error;
    return load(backup + path);
  }
}
export const textureAsset = (loader, path) =>
  resolveAsset(path, (url) => loader.loadAsync(url));
export const binaryAsset = (path) =>
  resolveAsset(path, async (url) => {
    const response = await fetch(url, { signal: AbortSignal.timeout?.(20000) });
    if (!response.ok)
      throw Error("Asset failed " + path + " " + response.status);
    return response.arrayBuffer();
  });
