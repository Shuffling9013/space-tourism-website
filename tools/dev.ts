import { randomUUIDv7 } from "node:crypto";
import { rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { serve } from "@hono/node-server";
import { serveStatic } from "@hono/node-server/serve-static";
import esbuild from "esbuild";
import { Hono } from "hono";
import hmr from "../src/hmr.ts";

const dir = join(tmpdir(), randomUUIDv7());

const ssrPlugin = (path: string): esbuild.Plugin => ({
  name: "ssr",

  setup(build) {
    let server: ReturnType<typeof serve>;
    let deffered: PromiseWithResolvers<void>;

    build.onEnd(async () => {
      if (server) {
        deffered = Promise.withResolvers<void>();
        server.close(() => deffered.resolve());
      }

      const app = new Hono();
      const ssr = (await import(path)) as typeof import("../src/ssr.tsx");

      app.use(serveStatic({ root: dir }));
      app.use(serveStatic({ root: "." }));
      app.route("/hmr", hmr({ root: dir }));
      app.route("/", ssr.default());

      await deffered?.promise;
      server = serve(app);
    });

    build.onDispose(() => {
      server?.close();
    });
  },
});

const clientContext = await esbuild.context({
  entryPoints: ["./src/index.ts", "./src/index.css"],
  bundle: true,
  format: "esm",
  outdir: join(dir, "src"),
  define: {
    "import.meta.hmr": "true",
  },
  external: ["*.jpg", "*.png", "*.webp", "*.svg", "*.woff2"],
});

const serverContext = await esbuild.context({
  entryPoints: ["./src/ssr.tsx"],
  bundle: true,
  format: "esm",
  outdir: dir,
  platform: "node",
  external: ["*.jpg", "*.svg", "*.png", "*.webp", "*.woff2"],
  jsx: "automatic",
  jsxImportSource: "hono/jsx",
  plugins: [ssrPlugin(join(dir, "ssr.js"))],
});

await clientContext.watch();
await serverContext.watch();

const shutdown = async () => {
  await clientContext.dispose();
  await serverContext.dispose();
  await rm(dir, { recursive: true, force: true });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
