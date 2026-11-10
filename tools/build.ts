import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import esbuild from "esbuild";
import { toSSG } from "hono/ssg";

const ssrPath = join(tmpdir(), "ssr.js");

await esbuild.build({
  entryPoints: ["./src/ssr.tsx"],
  outfile: ssrPath,
  platform: "node",
  format: "esm",
  bundle: true,
  external: ["*.jpg", "*.svg", "*.png", "*.webp", "*.woff2"],
  jsx: "automatic",
  jsxImportSource: "hono/jsx",
});

await esbuild.build({
  entryPoints: [
    "./src/index.ts",
    "./src/index.css",
    "./assets/**/*.woff2",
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

const ssr = (await import(ssrPath)) as typeof import("../src/ssr.tsx");
await toSSG(ssr.default(), fs, { dir: "./build" });
