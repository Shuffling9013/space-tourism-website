import { watch } from "node:fs";

import { defineMiddleware } from "hono/handler";
import { streamSSE } from "hono/streaming";

const initWatcher = (path: string) => {
  let paths = new Set<string>();
  let timer = setTimeout(() => 0);
  let deffered = Promise.withResolvers<string[]>();

  const { signal, abort } = new AbortController();

  watch(path, { signal, recursive: true }, (typ, name) => {
    if ("change" === typ && name) {
      clearTimeout(timer);
      paths.add(name);
      timer = setTimeout(() => {
        deffered.resolve([...paths]);
        paths = new Set();
      }, 50);
    }
  });

  return {
    [Symbol.asyncIterator]: async function* () {
      for (;;) {
        try {
          yield await deffered.promise;
        } catch {
          return;
        } finally {
          deffered = Promise.withResolvers();
        }
      }
    },
    abort,
  };
};

function hmr(conf: { root: string }) {
  return defineMiddleware(async (c, next) => {
    await next();

    if ("/" === c.req.path) {
      const html = await c.res.text();
      const injected = html.replace(
        "</head>",
        `<script type="module" src="/src/hmr.js"></script></head>`,
      );
      c.res = new Response(injected, {
        status: c.res.status,
        statusText: c.res.statusText,
        headers: c.res.headers,
      });
    }

    if ("/updates" === c.req.path) {
      c.res = streamSSE(c, async (stream) => {
        const watcher = initWatcher(conf.root);
        stream.onAbort(() => watcher.abort());

        for await (const paths of watcher) {
          if (stream.aborted) {
            return;
          }
          await stream.writeSSE({
            event: "updates",
            data: JSON.stringify(paths),
          });
        }
      });
    }
  });
}

export default hmr;
