import type { JSX } from "hono/jsx/jsx-runtime";

function useTabs(name: string, table: Record<string, JSX.Element[]>) {
  const normalize = (id: string) => id.replace(/\s/g, "-");
  const routes = Object.entries(table);

  const tablist = (
    <div ref={initTabList} role="tablist" aria-label={name}>
      {routes.map(([id, elements]) => (
        <button
          id={normalize(id)}
          type="button"
          role="tab"
          aria-controls={Array(elements.length)
            .keys()
            .map((idx) => `${normalize(id)}-${idx}`)
            .toArray()
            .join(" ")}
          aria-selected={id === routes[0]?.[0]}
          tabindex={id === routes[0]?.[0] ? 0 : -1}
        >
          {id}
        </button>
      ))}
    </div>
  );

  const panels = [] as JSX.Element[][];

  for (const [id, elements] of routes) {
    for (const [elementIdx, element] of elements.entries()) {
      panels[elementIdx] ??= [];
      panels[elementIdx].push(
        <section
          id={`${normalize(id)}-${elementIdx}`}
          role="tabpanel"
          aria-labelledby={normalize(id)}
          aria-hidden={id !== routes[0]?.[0]}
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
        ev.preventDefault();
        moveFocus(1);
        break;

      case "ArrowUp":
      case "ArrowLeft":
        ev.preventDefault();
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
