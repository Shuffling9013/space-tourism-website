import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Crew() {
  const crews = useTabs(
    "crews",
    data.crew.map((crew) => [
      crew.name,

      <article>
        <h2>
          {crew.name} <strong>{crew.role}</strong>
        </h2>
        <p>{crew.bio}</p>
      </article>,

      <picture>
        <img src={crew.images.webp} alt={crew.name} />
      </picture>,
    ]),
  );

  return (
    <section aria-labelledby="crew-heading">
      <h1 id="crew-heading">
        <mark>02</mark> Meet your crew
      </h1>
      {crews.panels[0]}
      {crews.tablist}
      {crews.panels[1]}
    </section>
  );
}

export default Crew;
