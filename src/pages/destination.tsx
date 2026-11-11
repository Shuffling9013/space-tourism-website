import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Destination() {
  const planets = useTabs(
    "planets",
    data.destinations.map((i) => [
      i.name,

      <img src={i.images.webp} alt={i.name} />,

      <article>
        <h2>{i.name}</h2>
        <p>{i.description}</p>
        <hr />
        <footer>
          <div>
            Avg. Distance <strong>{i.distance}</strong>
          </div>
          <div>
            Est. Travel Time <strong>{i.travel}</strong>
          </div>
        </footer>
      </article>,
    ]),
  );

  return (
    <>
      <h1 id="destination-heading">Pick your destination</h1>
      <section aria-labelledby="destination-heading">
        {planets.panels[0]}
        {planets.tablist}
        {planets.panels[1]}
      </section>
    </>
  );
}

export default Destination;
