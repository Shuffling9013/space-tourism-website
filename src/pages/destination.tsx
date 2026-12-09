import { useId } from "hono/jsx";

import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Destination() {
  const id = useId();
  const planets = useTabs(
    "planets",
    Object.fromEntries(
      data.destinations.map((planet) => [
        planet.name,
        [
          <picture>
            <img src={planet.images.webp} alt={planet.name} />
          </picture>,

          <article>
            <h3>{planet.name}</h3>
            <p>{planet.description}</p>
            <hr />
            <dl>
              <dt>Avg. Distance</dt>
              <dd>{planet.distance}</dd>
              <dt>Est. Travel Time</dt>
              <dd>{planet.travel}</dd>
            </dl>
          </article>,
        ],
      ]),
    ),
  );

  return (
    <section aria-labelledby={id}>
      <h2 id={id}>
        <mark>01</mark>Pick your destination
      </h2>
      {planets.panels[0]}
      <div>
        {planets.tablist}
        {planets.panels[1]}
      </div>
    </section>
  );
}

export default Destination;
