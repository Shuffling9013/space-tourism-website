import { useId } from "hono/jsx";
import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Destination() {
  const id = useId();
  const planets = useTabs(
    "planets",
    Object.fromEntries(
      data.destinations.map((i) => [
        i.name,
        [
          <picture>
            <img src={i.images.webp} alt={i.name} />
          </picture>,

          <article>
            <h2>{i.name}</h2>
            <p>{i.description}</p>
            <hr />
            <dl>
              <dt>Avg. Distance</dt>
              <dd>{i.distance}</dd>
              <dt>Est. Travel Time</dt>
              <dd>{i.travel}</dd>
            </dl>
          </article>,
        ],
      ]),
    ),
  );

  return (
    <>
      <h1 id={id}>
        <mark>01</mark> Pick your destination
      </h1>
      <section aria-labelledby={id}>
        {planets.panels[0]}
        {planets.tablist}
        {planets.panels[1]}
      </section>
    </>
  );
}

export default Destination;
