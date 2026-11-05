import { watch } from "node:fs";
import { Hono } from "hono";
import { streamSSE } from "hono/streaming";

const initWatcher = (path: string, cb: (paths: string[]) => void) => {
  let paths = new Set<string>();
  let timer = setTimeout(() => {});

  const deffered = Promise.withResolvers<void>();
  const ctrl = new AbortController();

  try {
    watch(path, { signal: ctrl.signal, recursive: true }, (ev, file) => {
      if ("change" === ev && file) {
        clearTimeout(timer);
        paths.add(file);
        timer = setTimeout(() => {
          cb([...paths]);
          paths = new Set();
        }, 50);
      }
    });
  } catch {}

  return { close: () => ctrl.abort(), done: deffered.promise };
};

function hmr(conf: { root: string }) {
  const app = new Hono();

  app.get("/", (c) =>
    streamSSE(c, async (stream) => {
      const watcher = initWatcher(conf.root, (paths) => {
        if (!stream.aborted) {
          stream.writeSSE({ event: "paths", data: JSON.stringify(paths) });
        }
      });
      stream.onAbort(() => watcher.close());
      await watcher.done;
    }),
  );

  return app;
}

export default hmr;
