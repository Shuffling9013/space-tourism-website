import { Hono } from "hono";
import type { PropsWithChildren } from "hono/jsx";
import { jsxRenderer } from "hono/jsx-renderer";
import App from "./app";

const Layout = (props: PropsWithChildren) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Space Tourism Website</title>
      <link rel="icon" href="/assets/images/favicon-32x32.png" />
      <link rel="stylesheet" href="/src/index.css" />
      <script type="module" src="/src/index.js"></script>
    </head>
    <body>{props.children}</body>
  </html>
);

function ssr() {
  const app = new Hono();

  app.use(jsxRenderer(Layout));
  app.get("/", (c) => c.render(<App />));

  return app;
}

export default ssr;
