import { initTabList } from "./feats/tabs.tsx";

const query = <T extends typeof HTMLElement>(
  selector: string,
  Element = HTMLElement as T,
) => {
  const ele = document.querySelector(selector);
  if (ele instanceof Element) {
    return ele as InstanceType<T>;
  }
};

const pages = query("[role='tablist'][aria-label='pages']");
const planets = query("[role='tablist'][aria-label='planets']");
const crews = query("[role='tablist'][aria-label='crews']");
const techs = query("[role='tablist'][aria-label='technologies']");
const explore = query("main button", HTMLButtonElement);
const destination = query("#destination", HTMLButtonElement);

if (pages) initTabList(pages);
if (planets) initTabList(planets, { autoselect: true });
if (crews) initTabList(crews, { autoselect: true });
if (techs) initTabList(techs, { autoselect: true });

explore?.addEventListener("click", () => {
  if (destination) {
    destination.click();
  } else {
    navigation.navigate("/destination");
  }
});
