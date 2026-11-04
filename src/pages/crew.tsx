import { useId } from "hono/jsx";
import data from "../data.json";
import { useTabs } from "../feats/tabs";

function Crew() {
  const id = useId();
  const crews = useTabs(
    "crews",
    data.crew.map((crew) => [
      crew.name,
      [
        <article>
          <h2>
            {crew.name} <strong>{crew.role}</strong>
          </h2>
          <p>{crew.bio}</p>
        </article>,
        <picture>
          <img src={crew.images.webp} alt={crew.name} />
        </picture>,
      ],
    ]),
  );

  return (
    <>
      <h1 id={id}>02 Meet your crew</h1>
      <section aria-labelledby={id}>
        {crews.panels[0]}
        {crews.tablist}
        {crews.panels[1]}
      </section>
    </>
  );
}

export default Crew;
