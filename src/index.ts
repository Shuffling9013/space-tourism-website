const selectTab = (tabs: HTMLButtonElement[], tab?: HTMLButtonElement) => {
  if (tab && tabs.includes(tab)) {
    const selected = tabs.find((tab) => "true" === tab.ariaSelected);

    if (selected) {
      selected.ariaSelected = "false";
      for (const ele of selected.ariaControlsElements ?? []) {
        ele.ariaHidden = "true";
      }
    }

    tab.ariaSelected = "true";
    for (const ele of tab.ariaControlsElements ?? []) {
      ele.ariaHidden = "false";
    }
  }
};

const focusTab = (tabs: HTMLButtonElement[], tab?: HTMLButtonElement) => {
  if (tab && tabs.includes(tab)) {
    const focused = tabs.find((tab) => document.activeElement === tab);
    if (focused) {
      focused.tabIndex = -1;
    }
    tab.tabIndex = 0;
    tab.focus();
  }
};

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
const tabs = [...pages.querySelectorAll("button")];

pages.addEventListener("keydown", (ev) => {
  const focused = tabs.find((tab) => document.activeElement === tab);
  const focusedRight =
    focused && tabs[(tabs.length + tabs.indexOf(focused) + 1) % tabs.length];
  const focusedLeft =
    focused && tabs[(tabs.length + tabs.indexOf(focused) - 1) % tabs.length];

  switch (ev.key) {
    case " ":
    case "Enter":
      selectTab(tabs, focused);
      break;

    case "ArrowLeft":
      focusTab(tabs, focusedLeft);
      break;

    case "ArrowRight":
      focusTab(tabs, focusedRight);
      break;
  }
});

for (const tab of tabs) {
  tab.addEventListener("click", () => {
    selectTab(tabs, tab);
  });
}
