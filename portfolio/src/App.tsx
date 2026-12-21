import { useState } from "react";
import "./index.css";
import { NavBar } from "./components/NavBar";
import { Mobile } from "./components/Mobile";
import { Home } from "./components/sections/home";
import { Projects } from "./components/sections/Projects";
import { About } from "./components/sections/about";
import { Contact } from "./components/sections/contact";

function App() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar menu={menu} setmenu={setMenu} />
      <Mobile menu={menu} setmenu={setMenu} />
      <main className="flex-1">
        <Home />
        <Projects />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
