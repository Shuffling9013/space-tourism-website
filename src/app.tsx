import { useTabs } from "./feats/tabs.tsx";
import Crew from "./pages/crew.tsx";
import Destination from "./pages/destination.tsx";
import Home from "./pages/home.tsx";
import Technology from "./pages/technology.tsx";

function App() {
  const pages = useTabs("pages", [
    ["home", <Home />],
    ["destination", <Destination />],
    ["crew", <Crew />],
    ["technology", <Technology />],
  ]);

  return (
    <>
      <header>
        <picture>
          <img src="/assets/shared/logo.svg" alt="logo" />
        </picture>
        <hr />
        <nav>{pages.tablist}</nav>
      </header>
      <main>{pages.panels}</main>
    </>
  );
}

export default App;
