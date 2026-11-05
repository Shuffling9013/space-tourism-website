import { Hono } from "hono";
import App from "./app";

function ssr() {
  const app = new Hono();

  app.get("/", (c) => {
    return c.html(
      "<!DOCTYPE html>" +
      (
        <html lang="en">
          <head>
            <meta charset="UTF-8" />
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1.0"
            />
            <title>Space Tourism Website</title>
            <link rel="icon" href="/assets/images/favicon-32x32.png" />
            <link rel="stylesheet" href="/src/index.css" />
            <script type="module" src="/src/index.js"></script>
          </head>
          <body>
            <App />
          </body>
        </html>
      ),
    );
  });

  return app;
}

export default ssr;
