import { useId } from "hono/jsx";
import type { JSX } from "hono/jsx/jsx-runtime";

const normalize = (path: string) => path.replace(/\s/g, "-");

function useTabs(name: string, routes: [string, JSX.Element[]][]) {
  const id = useId();

  const tablist = (
    <div role="tablist" aria-label={name}>
      {routes.map(([path, elements], routeId) => (
        <button
          id={`${id}-${normalize(path)}-tab`}
          type="button"
          role="tab"
          aria-controls={Array(elements.length)
            .keys()
            .map((i) => `${id}-${normalize(path)}-panel-${i}`)
            .toArray()
            .join(" ")}
          aria-selected={0 === routeId}
          tabindex={0 === routeId ? 0 : -1}
        >
          {path}
        </button>
      ))}
    </div>
  );

  const panels = [] as JSX.Element[][];

  for (const [routeId, [path, elements]] of routes.entries()) {
    for (const [elementId, element] of elements.entries()) {
      panels[elementId] ??= [];
      panels[elementId].push(
        <section
          id={`${id}-${normalize(path)}-panel-${elementId}`}
          role="tabpanel"
          aria-labelledby={`${id}-${normalize(path)}-tab`}
          aria-hidden={0 !== routeId}
        >
          {element}
        </section>,
      );
    }
  }

  return { tablist, panels };
}

function initTabList(tablist: HTMLElement, opts?: { autoselect?: boolean }) {
  const tabs = [...tablist.querySelectorAll("button")];

  const getActivatedTab = () => tabs.find((tab) => "true" === tab.ariaSelected);
  const getFocusTab = () => tabs.find((tab) => document.activeElement === tab);

  const getTab = (idx: number) => {
    const modIdx = ((idx % tabs.length) + tabs.length) % tabs.length;
    return tabs[modIdx] as HTMLButtonElement;
  };

  const activateTab = (tab: HTMLButtonElement, state: boolean) => {
    tab.tabIndex = state ? 0 : -1;
    tab.ariaSelected = String(state);
    for (const el of tab.ariaControlsElements ?? []) {
      el.ariaHidden = String(!state);
    }
  };

  const deactivatePrevTab = () => {
    const tab = getActivatedTab();
    if (tab) {
      activateTab(tab, false);
    }
  };

  const handleKeyDown = (ev: KeyboardEvent) => {
    const focusTab = getFocusTab();

    switch (ev.key) {
      case " ":
      case "Enter":
        if (focusTab) {
          deactivatePrevTab();
          activateTab(focusTab, true);
        }
        break;

      case "ArrowDown":
      case "ArrowRight":
        if (focusTab) {
          const tab = getTab(tabs.indexOf(focusTab) + 1);
          tab.focus();
          if (opts?.autoselect) {
            deactivatePrevTab();
            activateTab(tab, true);
          }
        }
        break;

      case "ArrowUp":
      case "ArrowLeft":
        if (focusTab) {
          const tab = getTab(tabs.indexOf(focusTab) - 1);
          tab.focus();
          if (opts?.autoselect) {
            deactivatePrevTab();
            activateTab(tab, true);
          }
        }
        break;
    }
  };

  const handleClick = (ev: MouseEvent) => {
    if (ev.target instanceof HTMLButtonElement) {
      const activatedTab = getActivatedTab();
      if (activatedTab) {
        activateTab(activatedTab, false);
      }
      activateTab(ev.target, true);
      ev.target.focus();
    }
  };

  tablist.addEventListener("keydown", handleKeyDown);
  for (const tab of tabs) {
    tab.addEventListener("click", handleClick);
  }

  return () => {
    tablist.removeEventListener("keydown", handleKeyDown);
    for (const tab of tabs) {
      tab.removeEventListener("click", handleClick);
    }
  };
}

export { initTabList, useTabs };
