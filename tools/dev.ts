import { randomUUIDv7 } from "node:crypto";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import esbuild from "esbuild";
import { Hono } from "hono";

import hmr from "./hmr.ts";

const buildDir = join(tmpdir(), randomUUIDv7());

const ssrPlugin = (): esbuild.Plugin => {
  let server: ReturnType<typeof serve> | undefined;

  const cleanup = () => {
    if (server) {
      const deffered = Promise.withResolvers();
      server.close(deffered.resolve);
      return deffered.promise;
    }
  };

  const reload = async () => {
    await cleanup();

    const path = join(buildDir, "ssr.js");
    const ssr = (await import(path)) as typeof import("../src/ssr.tsx");
    const app = new Hono();

    app.use(serveStatic({ root: buildDir }));
    app.use(serveStatic({ root: "." }));
    app.use(hmr({ root: buildDir }));
    app.route("/", ssr.default);

    server = serve({ fetch: app.fetch, hostname: "0.0.0.0" });
  };

  return {
    name: "ssr",
    setup(build) {
      build.onEnd(reload);
      build.onDispose(cleanup);
    },
  };
};

const clientContext = await esbuild.context({
  entryPoints: ["./src/index.ts", "./src/hmr.ts", "./src/index.css"],
  bundle: true,
  format: "esm",
  outdir: join(buildDir, "src"),
  external: ["*.jpg", "*.png", "*.webp", "*.svg", "*.woff2"],
});

const serverContext = await esbuild.context({
  entryPoints: ["./src/ssr.tsx"],
  bundle: true,
  format: "esm",
  outdir: buildDir,
  platform: "node",
  jsx: "automatic",
  jsxImportSource: "hono/jsx",
  plugins: [ssrPlugin()],
});

await clientContext.watch();
await serverContext.watch();

const shutdown = async () => {
  await clientContext.dispose();
  await serverContext.dispose();
  await rm(buildDir, { recursive: true, force: true });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
