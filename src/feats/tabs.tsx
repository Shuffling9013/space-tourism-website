import { memo, useId } from "hono/jsx";
import type { JSX } from "hono/jsx/jsx-runtime";

function useTabList(routes: Record<string, JSX.Element>) {
  const id = useId();

  const TabList = memo((props: { name: string }) => (
    <div role="tablist" aria-label={props.name}>
      {Object.keys(routes).map((path, i) => (
        <button
          id={`${id}-${path}-tab`}
          type="button"
          role="tab"
          aria-controls={`${id}-${path}-panel`}
          aria-expanded={false}
          aria-selected={0 === i}
          tabindex={0 === i ? 0 : -1}
        >
          {path}
        </button>
      ))}
    </div>
  ));

  const TabPanel = memo(() =>
    Object.entries(routes).map(([path, element], i) => (
      <section
        id={`${id}-${path}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-${path}-tab`}
        aria-hidden={0 !== i}
      >
        {element}
      </section>
    )),
  );

  return { TabList, TabPanel };
}

export { useTabList };
