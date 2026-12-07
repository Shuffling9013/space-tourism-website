import { initTabList } from "./feats/tabs.tsx";

const query = <T extends typeof HTMLElement>(
  selector: string,
  Element = HTMLElement as T,
) => {
  const ele = document.querySelector(selector);
  if (ele instanceof Element) {
    return ele as InstanceType<T>;
  }
  throw Error(`Can't find ${Element.name} by "${query}"`);
};

const pages = query("[role='tablist'][aria-label='pages']");
const planets = query("[role='tablist'][aria-label='planets']");
const crews = query("[role='tablist'][aria-label='crews']");
const techs = query("[role='tablist'][aria-label='technologies']");
const explore = query("main button", HTMLButtonElement);
const destination = query("header button:nth-of-type(2)", HTMLButtonElement);

initTabList(pages);
initTabList(planets, { autoselect: true });
initTabList(crews, { autoselect: true });
initTabList(techs, { autoselect: true });
explore.addEventListener("click", () => destination.click());
