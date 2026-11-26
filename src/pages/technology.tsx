import { useId } from "hono/jsx";
import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Technology() {
  const id = useId();
  const techs = useTabs(
    "technologies",
    Object.fromEntries(
      data.technology.map((tech, i) => [
        String(i + 1),
        [
          <picture>
            <source
              srcset={tech.images.portrait}
              media="(orientation: landscape)"
            />
            <img src={tech.images.landscape} alt={tech.name} />
          </picture>,

          <article>
            <h2>
              <span>The terminology...</span>
              <strong>{tech.name}</strong>
            </h2>
            <p>{tech.description}</p>
          </article>,
        ],
      ]),
    ),
  );

  return (
    <>
      <h1 id={id}>
        <mark>03</mark> Space launch 101
      </h1>
      <section aria-labelledby={id}>
        {techs.panels[0]}
        {techs.tablist}
        {techs.panels[1]}
      </section>
    </>
  );
}

export default Technology;
