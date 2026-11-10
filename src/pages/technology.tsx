import data from "../data.json" with { type: "json" };
import { useTabs } from "../feats/tabs.tsx";

function Technology() {
  const techs = useTabs(
    "technologies",
    data.technology.map((tech, i) => [
      String(i + 1),

      <picture>
        <source
          srcset={tech.images.landscape}
          media="(orientation: landscape)"
        />
        <img src={tech.images.portrait} alt={tech.name} />
      </picture>,

      <article>
        <h2>
          The terminology...<strong>{tech.name}</strong>
        </h2>
        <p>{tech.description}</p>
      </article>,
    ]),
  );

  return (
    <>
      <h1 id="technology-heading">03 Space launch 101</h1>
      <section aria-labelledby="technology-heading">
        {techs.panels[0]}
        {techs.tablist}
        {techs.panels[1]}
      </section>
    </>
  );
}

export default Technology;
