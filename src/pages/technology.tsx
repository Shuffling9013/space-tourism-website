import { useId } from "hono/jsx";

import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Technology() {
  const id = useId();
  const techs = useTabs(
    "technologies",
    Object.fromEntries(
      data.technology.map((tech) => [
        tech.name,
        [
          <picture>
            <source srcset={tech.images.portrait} media="(64rem <= width)" />
            <img src={tech.images.landscape} alt={tech.name} />
          </picture>,

          <article>
            <h3>
              <span>The terminology...</span>
              <strong>{tech.name}</strong>
            </h3>
            <p>{tech.description}</p>
          </article>,
        ],
      ]),
    ),
  );

  return (
    <section aria-labelledby={id}>
      <h2 id={id}>
        <mark>03</mark> Space launch 101
      </h2>
      {techs.panels[0]}
      {techs.tablist}
      {techs.panels[1]}
    </section>
  );
}

export default Technology;
