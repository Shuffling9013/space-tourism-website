import { useTabList } from "./feats/tabs";
import Crew from "./pages/crew";
import Destination from "./pages/destination";
import Home from "./pages/home";
import Technology from "./pages/technology";

function App() {
  const Pages = useTabList({
    home: <Home />,
    destination: <Destination />,
    crew: <Crew />,
    technology: <Technology />,
  });

  return (
    <>
      <header>
        <Pages.TabList name="pages" />
      </header>
      <main>
        <Pages.TabPanel />
      </main>
    </>
  );
}

export default App;
