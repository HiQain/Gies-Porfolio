import { Fragment, useEffect, useState, type CSSProperties } from "react";
import { at } from "./shared";
import { Menu, X } from "lucide-react";
import { BACKGROUND_PATH, NAV_MAIN, scrollToSection } from "./nav-items";

/**
 * Fixed site header, identical at the top of the page and while scrolling:
 * transparent over the hero, solid green once scrolled (always on /background).
 */
export function SiteNav({ page }: { page: "home" | "background" }) {
  const onBackground = page === "background";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(onBackground ? "background" : "home");

  useEffect(() => {
    if (onBackground) return;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onBackground]);

  useEffect(() => {
    if (onBackground) return;
    const groupOf: Record<string, string> = {
      "about-secoto": "about",
      "green-cups": "initiatives",
      "one-tree-per-fan": "initiatives",
      "eco-sports-clubs": "initiatives",
      "sports-for-nature-museum": "initiatives",
      "solar-for-communities": "initiatives",
      "secoto-magazine": "initiatives",
    };
    const ids = [...NAV_MAIN.map((n) => n.id), ...Object.keys(groupOf)];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(groupOf[e.target.id] ?? e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [onBackground]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const go = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  const solid = onBackground || scrolled;
  // The design shows no active state at the top of the page; highlight once scrolled.
  const isActive = (id: string) => solid && active === id;
  const itemCls = (on: boolean) =>
    `leading-[1.2] transition-colors hover:text-[#c6a66b] ${on ? "text-[#c6a66b]" : ""}`;

  return (
    <div>
      {/*
        One header everywhere: the design's own header (same positions and sizes as
        the Canva hero, scaled to the viewport). Transparent over the hero at the
        top of the main page; solid green once the page scrolls, and on /background.
      */}
      <header
        className={`gb fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          solid
            ? "bg-[#102f29]/95 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
            : "bg-transparent"
        }`}
      >
        {/* Desktop: design header */}
        <div
          className="relative hidden md:block"
          style={{ "--u": "calc(100cqw / 1366)", height: "calc(86 * var(--u))" } as CSSProperties}
        >
          <button
            type="button"
            onClick={() => go("home")}
            className="gb-a gb-f cursor-pointer text-left font-bold text-[#c6a66b]"
            style={at(56, 27, { w: 171, fs: 26.1 })}
          >
            GIESALBON.
          </button>
          <nav
            aria-label="Main"
            className="gb-a gb-f gb-gap flex text-[#f5f2e9]"
            style={at(427, 36, { fs: 16.6, gap: 24.6 })}
          >
            {NAV_MAIN.map((item) => (
              <Fragment key={item.id}>
                {item.id === "contact" && (
                  <a href={BACKGROUND_PATH} className={itemCls(isActive("background"))}>
                    BACKGROUND
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => go(item.id)}
                  className={`cursor-pointer ${itemCls(isActive(item.id))}`}
                >
                  {item.label.toUpperCase()}
                </button>
              </Fragment>
            ))}
          </nav>
          <div className="gb-a bg-[#c6a66b]" style={at(56, 84, { w: 1254, h: 2 })} />
        </div>

        {/* Mobile bar */}
        <div className="md:hidden">
          <div className="flex h-16 items-center justify-between px-6">
            <button
              type="button"
              onClick={() => go("home")}
              className="cursor-pointer text-[20px] font-bold text-[#c6a66b]"
            >
              GIESALBON.
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#f5f2e9]"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
          <div className="mx-6 h-px bg-[#c6a66b]" />
        </div>
      </header>

      {menuOpen && (
        <div className="gb fixed inset-0 z-[60] overflow-y-auto bg-[#102f29] px-6 pb-10 md:hidden">
          <div className="flex h-16 items-center justify-between">
            <span className="text-[20px] font-bold text-[#c6a66b]">GIESALBON.</span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#f5f2e9]"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="h-px bg-[#c6a66b]" />
          <nav
            aria-label="Mobile"
            className="mt-8 flex flex-col gap-1"
            style={{ fontFamily: '"Gelasio", Georgia, serif' }}
          >
            {NAV_MAIN.slice(0, -1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={`cursor-pointer py-2 text-left text-[26px] ${
                  active === item.id ? "text-[#c6a66b]" : "text-[#f5f2e9]"
                }`}
              >
                {item.label}
              </button>
            ))}
            <a
              href={BACKGROUND_PATH}
              className={`py-2 text-left text-[26px] ${
                active === "background" ? "text-[#c6a66b]" : "text-[#f5f2e9]"
              }`}
            >
              Background
            </a>
            <button
              type="button"
              onClick={() => go("contact")}
              className={`cursor-pointer py-2 text-left text-[26px] ${
                active === "contact" ? "text-[#c6a66b]" : "text-[#f5f2e9]"
              }`}
            >
              Contact
            </button>
          </nav>
        </div>
      )}
    </div>
  );
}
