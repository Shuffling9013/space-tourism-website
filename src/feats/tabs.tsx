import { useId } from "hono/jsx";
import type { JSX } from "hono/jsx/jsx-runtime";

const normalize = (path: string) => path.replace(/\s/g, "-");

function useTabs(name: string, routes: [string, ...JSX.Element[]][]) {
  const id = useId();

  const tablist = (
    <div role="tablist" aria-label={name}>
      {routes.map(([path, ...elements], routeId) => (
        <button
          id={`${id}-${normalize(path)}`}
          type="button"
          role="tab"
          aria-controls={Array(elements.length)
            .keys()
            .map((i) => `${id}-${normalize(path)}-${i}`)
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

  for (const [routeId, [path, ...elements]] of routes.entries()) {
    for (const [elementId, element] of elements.entries()) {
      panels[elementId] ??= [];
      panels[elementId].push(
        <section
          id={`${id}-${normalize(path)}-${elementId}`}
          role="tabpanel"
          aria-labelledby={`${id}-${normalize(path)}`}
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

  const activateFocusTab = () => {
    const focusTab = getFocusTab();

    if (focusTab) {
      const activatedTab = getActivatedTab();
      if (activatedTab) {
        activateTab(activatedTab, false);
      }
      activateTab(focusTab, true);
    }
  };

  const moveFocus = (offset: number) => {
    const focusTab = getFocusTab();

    if (focusTab) {
      getTab(tabs.indexOf(focusTab) + offset).focus();
      if (opts?.autoselect) {
        activateFocusTab();
      }
    }
  };

  const handleKeyDown = (ev: KeyboardEvent) => {
    switch (ev.key) {
      case " ":
      case "Enter":
        activateFocusTab();
        break;

      case "ArrowDown":
      case "ArrowRight":
        moveFocus(1);
        break;

      case "ArrowUp":
      case "ArrowLeft":
        moveFocus(-1);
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
