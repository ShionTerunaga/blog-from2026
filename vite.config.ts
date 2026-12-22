import { createOxContentCustomHostPlugin } from "@ox-content/vite-plugin/custom-host";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";
import { SITE_TITLE } from "./src/consts";
import { markdownOptions } from "./src/site/markdown";
import { siteUrl } from "./src/site/posts";
import { staticAssets } from "./src/site/static-assets";

const outDir = "dist";

export default defineConfig(({ command }) => ({
  appType: "mpa",
  build: {
    outDir,
    rolldownOptions: {
      input: "src/site.ts",
      preserveEntrySignatures: "strict",
      output: { assetFileNames: "[name][extname]" },
    },
  },
  plugins: [
    vue({ features: { componentIdGenerator: "filepath" } }),
    createOxContentCustomHostPlugin({
      host: "/src/site/host.ts",
      oxContent: {
        ...markdownOptions,
        outDir,
        ssg: { siteName: SITE_TITLE, siteUrl: siteUrl.href, transformConcurrency: 6 },
        siteMaps: { robots: false, llms: false },
      },
      dev: { routeDependencies: ["src/site/*.vue", "src/content/**/*.{md,mdx,markdown}"] },
      build: { transformHtml: false },
    }),
    staticAssets(outDir, command === "build"),
  ],
}));
