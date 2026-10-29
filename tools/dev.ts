import { randomUUIDv7 } from "node:crypto";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import esbuild from "esbuild";
import ssr from "../src/ssr";

const dir = join(tmpdir(), randomUUIDv7());
const ctx = await esbuild.context({
  entryPoints: ["./src/index.ts", "./src/index.css"],
  bundle: true,
  format: "esm",
  outdir: join(dir, "src"),
});

await ctx.watch();
await ctx.rebuild();

ssr.use(serveStatic({ root: dir }));
ssr.use(serveStatic({ root: "." }));

const server = serve(ssr);
const shutdown = async () => {
  server.close();
  await ctx.dispose();
  await rm(dir, { recursive: true });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
