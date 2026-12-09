import { useEffect } from "react";
import { SiteNav } from "./giesalbon/SiteNav";
import {
  About,
  AboutRiver,
  Hero,
  InitiativeSlides,
  Initiatives,
  Magazine,
  Media,
  Vision,
} from "./giesalbon/Sections";
import { Contact } from "./giesalbon/Contact";
import { BackgroundPage } from "./giesalbon/Background";
import { isBackgroundPage } from "./giesalbon/nav-items";

function App() {
  const onBackground = isBackgroundPage();

  useEffect(() => {
    document.title = onBackground
      ? "Background — Gies Abdelmonim Ahmed Mohamed"
      : "Gies Abdelmonim - Portfolio";
    // Links such as "/#contact" from the Background page: scroll once content exists.
    const id = window.location.hash.slice(1);
    if (!id) return;
    const go = () => document.getElementById(id)?.scrollIntoView();
    requestAnimationFrame(go);
    window.addEventListener("load", go, { once: true });
    return () => window.removeEventListener("load", go);
  }, [onBackground]);

  return (
    <div className="bg-[#102f29]">
      <SiteNav page={onBackground ? "background" : "home"} />
      <main className="gb relative">
        {onBackground ? (
          <BackgroundPage />
        ) : (
          <>
            <Hero />
            <About />
            <AboutRiver />
            <Vision />
            <Initiatives />
            <InitiativeSlides />
            <Magazine />
            <Media />
            <Contact />
          </>
        )}
      </main>
    </div>
  );
}

export default App;
