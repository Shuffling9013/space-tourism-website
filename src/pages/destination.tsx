import data from "../data.json";
import { useTabs } from "../feats/tabs";

const Details = (props: (typeof data.destinations)[number]) => (
  <>
    <h2>{props.name}</h2>
    <p>{props.description}</p>
    <footer>
      <div>
        Avg. Distance <strong>{props.distance}</strong>
      </div>
      <div>
        Est. Travel Time <strong>{props.travel}</strong>
      </div>
    </footer>
  </>
);

function Destination() {
  const planets = useTabs(
    "planets",
    Object.fromEntries(
      data.destinations.map((i) => [
        i.name,
        [<img src={i.images.webp} alt={i.name} />, <Details {...i} />],
      ]),
    ),
  );

  return (
    <>
      <h1>01 Pick your destination</h1>
      {planets.panels[0]}
      {planets.tablist}
      {planets.panels[1]}
    </>
  );
}

export default Destination;
