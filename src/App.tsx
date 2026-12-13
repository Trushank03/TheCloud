import { useEffect, useState } from "react";
import { RouterProvider, useRoute } from "./lib/router";
import { EnteredCtx } from "./lib/entered";
import { initScroll, lockScroll } from "./lib/scroll";
import { initMonsoon, setSound } from "./lib/monsoon";
import { Ambient } from "./components/Ambient";
import { Entry } from "./components/Entry";
import { Nav } from "./components/Nav";
import { Footer } from "./components/Footer";
import { SoundDock } from "./components/SoundDock";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Offers from "./pages/Offers";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Book from "./pages/Book";

function initialPath() {
  const raw = window.location.hash.replace(/^#/, "") || "/";
  const [p] = raw.split("?");
  return p || "/";
}

function Pages() {
  const { path } = useRoute();
  const Page = { "/": Home, "/services": Services, "/offers": Offers, "/gallery": Gallery, "/about": About, "/book": Book }[path] ?? Home;
  return (
    <main key={path}>
      <Page />
    </main>
  );
}

export default function App() {
  const showEntryOnLoad = initialPath() === "/";
  const [entered, setEntered] = useState(!showEntryOnLoad);
  const [showEntry, setShowEntry] = useState(showEntryOnLoad);

  useEffect(() => {
    initScroll();
    initMonsoon();
    lockScroll(showEntry);
  }, []);

  const enter = (sound: boolean) => {
    window.setTimeout(() => {
      setEntered(true);
      setShowEntry(false);
      lockScroll(false);
    }, 900);
    if (sound) setSound(true);
  };

  return (
    <EnteredCtx.Provider value={entered}>
      <RouterProvider>
        <div className="relative min-h-screen bg-ink text-cream">
          <Nav visible={entered} />
          <Pages />
          <Footer />
          <SoundDock visible={entered} />
        </div>
        <Ambient />
        {showEntry ? <Entry onEnter={enter} /> : null}
      </RouterProvider>
    </EnteredCtx.Provider>
  );
}
