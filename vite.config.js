import { defineConfig } from "vite";
import version from "./asset-version.json" with { type: "json" };
export default defineConfig(({ mode }) => ({
  experimental: {
    renderBuiltUrl(file, { type }) {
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
    copyPublicDir: mode === "local-assets",
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: "three-core", test: /three\.core\.js/ },
            { name: "three-webgl", test: /three\.module\.js/ },
          ],
        },
      },
    },
  },
}));
