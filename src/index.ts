const pages = document.querySelector<HTMLElement>(
  "[role='tablist'][aria-label='pages']",
);

pages?.addEventListener("keydown", (ev) => {
  const tabs = pages.querySelectorAll("button");

  switch (ev.key) {
    case "ArrowLeft":
    case "ArrowRight": {
      const offset = "ArrowLeft" === ev.key ? -1 : 1;
      const tabIdx = [...tabs].findIndex((tab) => "true" === tab.ariaSelected);
      const nextTabIdx = (tabIdx + tabs.length + offset) % tabs.length;

      const tab = tabs[tabIdx];
      const nextTab = tabs[nextTabIdx];

      tab.ariaSelected = "false";
      tab.tabIndex = -1;
      for (const panel of tab.ariaControlsElements ?? []) {
        panel.ariaHidden = "true";
      }

      nextTab.ariaSelected = "true";
      nextTab.tabIndex = 0;
      nextTab.focus();
      for (const panel of nextTab.ariaControlsElements ?? []) {
        panel.ariaHidden = "false";
      }

      break;
    }
  }
});
