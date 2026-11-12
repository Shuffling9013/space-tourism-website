import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Destination() {
  const planets = useTabs(
    "planets",
    data.destinations.map((i) => [
      i.name,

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
    ]),
  );

  return (
    <section aria-labelledby="destination-heading">
      <h1 id="destination-heading">
        <mark>01</mark> Pick your destination
      </h1>
      {planets.panels[0]}
      {planets.tablist}
      {planets.panels[1]}
    </section>
  );
}

export default Destination;
