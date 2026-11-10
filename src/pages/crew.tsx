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
    <>
      <h1 id="crew-heading">02 Meet your crew</h1>
      <section aria-labelledby="crew-heading">
        {crews.panels[0]}
        {crews.tablist}
        {crews.panels[1]}
      </section>
    </>
  );
}

export default Crew;
