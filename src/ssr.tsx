import { Hono } from "hono";
import type { PropsWithChildren } from "hono/jsx";
import { jsxRenderer } from "hono/jsx-renderer";
import { ssgParams } from "hono/ssg";

import { useTabs } from "./feats/tabs.tsx";
import Layout from "./layout.tsx";
import Crew from "./pages/crew.tsx";
import Destination from "./pages/destination.tsx";
import Home from "./pages/home.tsx";
import Technology from "./pages/technology.tsx";

const Document = (props: PropsWithChildren) => (
  <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="icon" href="./assets/favicon-32x32.png" />
      <link rel="stylesheet" href="./src/index.css" />
      <script type="module" src="./src/index.js"></script>
    </head>
    <body>{props.children}</body>
  </html>
);

const App = () => {
  const pages = useTabs("pages", {
    home: [<Home />],
    destination: [<Destination />],
    crew: [<Crew />],
    technology: [<Technology />],
  });

  return (
    <Layout popover={pages.tablist}>
      <title>Space Tourism Website App</title>
      {pages.panels}
    </Layout>
  );
};

const Page = (props: { name: string }) => {
  const pages = new Map(
    Object.entries({
      home: <Home />,
      destination: <Destination />,
      crew: <Crew />,
      technology: <Technology />,
    }),
  );

  const links = (
    <menu>
      {[...pages.keys()].map((name) => (
        <li>
          <a id={name} href={`./${name}`} aria-current={name === props.name}>
            {name}
          </a>
        </li>
      ))}
    </menu>
  );

  return (
    <Layout popover={links}>
      <title>Space Tourism Website - {props.name}</title>
      <section aria-labelledby={props.name}>{pages.get(props.name)}</section>
    </Layout>
  );
};

const ssr = new Hono();

ssr.use(jsxRenderer(Document));
ssr.get("/", (c) => c.render(<App />));
ssr.get(
  "/:page",
  ssgParams(() =>
    ["home", "destination", "crew", "technology"].map((page) => ({ page })),
  ),
  (c) => c.render(<Page name={c.req.param("page")} />),
);

export default ssr;
