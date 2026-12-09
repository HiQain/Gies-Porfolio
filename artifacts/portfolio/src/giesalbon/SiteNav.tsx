import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BACKGROUND_PATH, NAV_MAIN, scrollToSection } from "./nav-items";

/**
 * Fixed navigation.
 * Main page, desktop: the design's own header sits inside the hero, so this bar
 * only appears once the hero has scrolled away. Mobile: always present.
 * Background page: always present.
 */
export function SiteNav({ page }: { page: "home" | "background" }) {
  const onBackground = page === "background";
  const [pastHero, setPastHero] = useState(onBackground);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState(onBackground ? "background" : "home");

  useEffect(() => {
    if (onBackground) return;
    const onScroll = () => {
      const hero = document.getElementById("home");
      const heroH = hero?.offsetHeight ?? 600;
      setPastHero(window.scrollY > heroH - 80);
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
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

  const itemCls = (on: boolean) =>
    `cursor-pointer text-[13px] transition-colors hover:text-[#c6a66b] lg:text-[14px] ${
      on ? "text-[#c6a66b]" : "text-[#f5f2e9]"
    }`;

  return (
    <div
      style={{
        fontFamily: '"Hanken Grotesk", ui-sans-serif, system-ui, sans-serif',
        letterSpacing: 0,
      }}
    >
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          pastHero
            ? "translate-y-0 bg-[#102f29]/95 shadow-[0_10px_30px_-20px_rgba(0,0,0,0.8)] backdrop-blur-md"
            : `md:pointer-events-none md:-translate-y-full md:opacity-0 ${
                scrolled ? "bg-[#102f29]/95 backdrop-blur-md" : "bg-transparent"
              }`
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1366px] items-center justify-between px-6 md:px-[4.1%]">
          <button
            type="button"
            onClick={() => go("home")}
            className="cursor-pointer text-[20px] font-bold text-[#c6a66b] md:text-[22px]"
          >
            GIESALBON.
          </button>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex lg:gap-9">
            {NAV_MAIN.slice(0, -1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className={itemCls(active === item.id)}
              >
                {item.label.toUpperCase()}
              </button>
            ))}
            <a href={BACKGROUND_PATH} className={itemCls(active === "background")}>
              BACKGROUND
            </a>
            <button
              type="button"
              onClick={() => go("contact")}
              className={itemCls(active === "contact")}
            >
              CONTACT
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#f5f2e9] md:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        <div className="mx-6 h-px bg-[#c6a66b] md:hidden" />
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-[#102f29] px-6 pb-10 md:hidden">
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
