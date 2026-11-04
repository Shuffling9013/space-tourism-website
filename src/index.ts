import { initTabList } from "./feats/tabs";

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

initTabList(pages);
initTabList(planets);
