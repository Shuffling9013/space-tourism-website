import { useId } from "hono/jsx";

import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Crew() {
  const id = useId();
  const crews = useTabs(
    "crews",
    Object.fromEntries(
      data.crew.map((crew) => [
        crew.name,
        [
          <article>
            <h3>
              <span>{crew.name}</span>
              <strong>{crew.role}</strong>
            </h3>
            <p>{crew.bio}</p>
          </article>,

          <picture>
            <img src={crew.images.webp} alt={crew.name} />
          </picture>,
        ],
      ]),
    ),
  );

  return (
    <section aria-labelledby={id}>
      <h2 id={id}>
        <mark>02</mark> Meet your crew
      </h2>
      {crews.panels[0]}
      {crews.tablist}
      {crews.panels[1]}
    </section>
  );
}

export default Crew;
