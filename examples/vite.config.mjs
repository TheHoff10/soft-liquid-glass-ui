import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { viteSingleFile } from "vite-plugin-singlefile";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "../soft-liquid-glass-ui/assets");

// Two pages, one build each (vite-plugin-singlefile inlines everything into one index.html):
//   --mode showcase -> ../docs/index.html        (look & feel showcase)
//   --mode orbit    -> ../docs/orbit/index.html  (app mock: Overview / Pipelines / Config, light + dark)
const PAGES = {
  showcase: { entry: "./src/showcase.tsx", out: "../docs", title: "Glass look and feel" },
  orbit: { entry: "./src/orbit.tsx", out: "../docs/orbit", title: "Orbit deploy console" },
};

export default defineConfig(({ mode }) => {
  const page = PAGES[mode] ?? PAGES.showcase;
  return {
    plugins: [
      react(),
      tailwindcss(),
      viteSingleFile(),
      {
        name: "page-entry",
        transformIndexHtml: {
          order: "pre", // must run before Vite resolves the <script src>
          handler: (html) => html.replace("%PAGE_TITLE%", page.title).replace("%PAGE_ENTRY%", page.entry.replace(/^\./, "")),
        },
      },
    ],
    resolve: {
      alias: [
        { find: "@/components/glass/effects", replacement: path.join(skill, "effects") },
        { find: "@/components/glass", replacement: path.join(skill, "components") },
        { find: "@/lib/utils", replacement: path.join(skill, "lib/utils.ts") },
        { find: "@demo", replacement: path.join(skill, "demo") },
      ],
      dedupe: ["react", "react-dom", "motion"],
    },
    build: { outDir: path.resolve(here, page.out), emptyOutDir: false, assetsInlineLimit: 100_000_000, cssCodeSplit: false },
    server: { fs: { allow: [path.resolve(here, "..")] } },
  };
});
