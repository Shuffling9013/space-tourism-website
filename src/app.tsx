import { useTabs } from "./feats/tabs";
import Crew from "./pages/crew";
import Destination from "./pages/destination";
import Home from "./pages/home";
import Technology from "./pages/technology";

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
        <img src="/assets/images/shared/logo.svg" alt="logo" />
        {pages.tablist}
      </header>
      <main>{pages.panels}</main>
    </>
  );
}

export default App;
