import { useId } from "hono/jsx";

import { useTabs } from "./feats/tabs.tsx";
import Crew from "./pages/crew.tsx";
import Destination from "./pages/destination.tsx";
import Home from "./pages/home.tsx";
import Technology from "./pages/technology.tsx";

function App() {
  const id = useId();
  const pages = useTabs("pages", {
    home: [<Home />],
    destination: [<Destination />],
    crew: [<Crew />],
    technology: [<Technology />],
  });

  return (
    <>
      <header>
        <picture>
          <img src="/assets/shared/logo.svg" alt="logo" />
        </picture>
        <hr />
        <nav id={id} popover="auto">
          <button type="button" popovertarget={id} popovertargetaction="hide">
            <picture>
              <img src="/assets/shared/icon-close.svg" alt="close-menu" />
            </picture>
          </button>
          {pages.tablist}
        </nav>
        <button type="button" popovertarget={id}>
          <picture>
            <img src="/assets/shared/icon-hamburger.svg" alt="open-menu" />
          </picture>
        </button>
      </header>
      <main>{pages.panels}</main>
    </>
  );
}

export default App;
