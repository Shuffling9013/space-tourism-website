import { randomUUIDv7 } from "node:crypto";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import esbuild from "esbuild";
import { Hono } from "hono";
import hmr from "../src/hmr";
import ssr from "../src/ssr";

const dir = join(tmpdir(), randomUUIDv7());
const ctx = await esbuild.context({
  entryPoints: ["./src/index.ts", "./src/index.css"],
  bundle: true,
  format: "esm",
  outdir: join(dir, "src"),
  define: {
    "import.meta.hmr": "true",
  },
  external: ["*.jpg", "*.png", "*.webp", "*.svg", "*.woff2"],
});

await ctx.watch();
await ctx.rebuild();

const app = new Hono();

app.use(serveStatic({ root: dir }));
app.use(serveStatic({ root: "." }));
app.route("/hmr", hmr({ root: dir }));
app.route("/", ssr());

const server = serve(app);
const shutdown = async () => {
  server.close();
  await ctx.dispose();
  await rm(dir, { recursive: true, force: true });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
