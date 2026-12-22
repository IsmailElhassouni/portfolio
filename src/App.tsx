import { useState } from "react";
import "./index.css";
import { NavBar } from "./components/NavBar";
import { MobileMenu } from "./components/MobileMenu";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";

function App() {
  const [menu, setMenu] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar menu={menu} setmenu={setMenu} />
      <MobileMenu menu={menu} setmenu={setMenu} />
      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
