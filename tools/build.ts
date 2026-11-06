import fs from "node:fs/promises";
import esbuild from "esbuild";
import { toSSG } from "hono/ssg";
import ssr from "../src/ssr";

await esbuild.build({
  entryPoints: [
    "./src/index.ts",
    "./src/index.css",
    "./assets/**/*.jpg",
    "./assets/**/*.svg",
    "./assets/**/*.png",
    "./assets/**/*.webp",
  ],
  bundle: true,
  format: "esm",
  outdir: "./build",
  minify: true,
  loader: {
    ".jpg": "copy",
    ".svg": "copy",
    ".png": "copy",
    ".webp": "copy",
    ".woff2": "copy",
  },
  define: {
    "import.meta.hmr": "false",
  },
});
await toSSG(ssr(), fs, { dir: "./build" });
