import { defineConfig } from "vite";
import { cpSync } from "node:fs";
import version from "./asset-version.json" with { type: "json" };
async function localApi(server, preview = false) {
  const { openStore, api } = await import("./server/api.js");
  const db = await openStore(
    !preview && server.config.mode !== "qa" ? {} : { url: "file::memory:" },
  );
  server.middlewares.use(api(db));
  server.httpServer?.once("close", () => db.close());
}
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [
    {
      name: "making-of",
      apply: "build",
      writeBundle({ dir }) {
        cpSync("making-of", dir + "/making-of", { recursive: true });
      },
    },
    {
      name: "local-driver-api",
      apply: "serve",
      configureServer: localApi,
      configurePreviewServer: (server) => localApi(server, true),
    },
  ],
  experimental: {
    renderBuiltUrl(file, { type }) {
      if (
        type === "asset" &&
        file.endsWith(".mp3") &&
        mode !== "local-assets" &&
        process.env.WF_MUSIC_REVISION
      )
        return (
          "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" +
          process.env.WF_MUSIC_REVISION +
          "/" +
          file
        );
      const nature =
        /\/((sky|tree|rock)-[^/]*\.(avif|bin)|fleet-[^/]*\.bin)$/.test(file);
      const textures = nature
        ? process.env.WF_NATURE_REVISION
        : file.endsWith(".avif")
          ? process.env.WF_SCAN_REVISION
          : process.env.WF_TEXTURE_REVISION;
      if (
        type === "asset" &&
        textures &&
        mode !== "local-assets" &&
        (nature || file.endsWith(".webp") || file.endsWith(".avif"))
      )
        return (
          "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" + textures + "/" + file
        );
      if (type === "public" && mode !== "local-assets")
        return (
          "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@" +
          version.revision +
          "/public/" +
          file
        );
    },
  },
  build: {
    // Safari 15.4 on macOS Monterey is the oldest browser with every API used.
    target: ["es2022", "chrome107", "edge107", "firefox104", "safari15.4"],
    copyPublicDir: mode === "local-assets",
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "three-core", test: /three\.core\.js/ },
            { name: "three-webgl", test: /three\.module\.js/ },
            // Keep the visual assets cacheable across gameplay changes.
            {
              name: "visual-models",
              test: /[\\/]src[\\/](barrels|terrace|bays|canopy)\.js$/,
            },
            // Keep the baked car contact data cacheable across gameplay edits.
            { name: "body-contacts", test: /contact-data\.js/ },
          ],
        },
      },
    },
  },
}));
