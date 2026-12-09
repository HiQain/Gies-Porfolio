/** Navigation from the Canva design, plus the Background page. */
export const NAV_MAIN = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "vision", label: "Vision" },
  { id: "initiatives", label: "Initiatives" },
  { id: "media", label: "Media" },
  { id: "contact", label: "Contact" },
];

/** Separate page with the earlier portfolio content, restyled to the Canva theme. */
export const BACKGROUND_PATH = "/background";

export const BACKGROUND_CHAPTERS = [
  { id: "technology", label: "Technology" },
  { id: "blockchain", label: "Blockchain" },
  { id: "legal", label: "Legal" },
  { id: "education", label: "Education" },
];

export function isBackgroundPage() {
  return window.location.pathname.replace(/\/+$/, "") === BACKGROUND_PATH;
}

/** Scroll to a section on the current page, or open the main page at that section. */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  window.location.href = `/#${id}`;
}
