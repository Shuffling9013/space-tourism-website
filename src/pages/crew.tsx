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
            <h2>
              <span>{crew.name}</span>
              <strong>{crew.role}</strong>
            </h2>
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
    <>
      <h1 id={id}>
        <mark>02</mark> Meet your crew
      </h1>
      <section aria-labelledby={id}>
        {crews.panels[0]}
        {crews.tablist}
        {crews.panels[1]}
      </section>
    </>
  );
}

export default Crew;
