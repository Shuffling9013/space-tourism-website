import { useId } from "hono/jsx";
import data from "../data.json";
import { useTabs } from "../feats/tabs";

function Technology() {
  const id = useId();
  const techs = useTabs(
    "technologies",
    data.technology.map((tech, i) => [
      String(i + 1),
      [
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
      ],
    ]),
  );

  return (
    <>
      <h1 id={id}>03</h1>
      <section aria-labelledby={id}>
        {techs.panels[0]}
        {techs.tablist}
        {techs.panels[1]}
      </section>
    </>
  );
}

export default Technology;
