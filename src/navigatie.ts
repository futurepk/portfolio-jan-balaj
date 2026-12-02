// Mobiel menu, actieve nav-link (scrollspy) en de sectieteller in de hero.
import { alle, tweeCijfers, vind } from "./dom.ts";

export function startMenu(): void {
  const knop = vind("menu-knop");
  const menu = vind("mobiel-menu");
  const icoon = vind("menu-icoon");

  const zet = (open: boolean): void => {
    knop.setAttribute("aria-expanded", String(open));
    knop.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.toggleAttribute("hidden", !open);
    icoon.className = open ? "bi bi-x-lg" : "bi bi-list";
  };

  knop.addEventListener("click", () => zet(knop.getAttribute("aria-expanded") !== "true"));
  // Na een klik op een link moet het menu weg, anders bedekt het de sectie.
  for (const link of alle("a", menu)) {
    link.addEventListener("click", () => zet(false));
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") zet(false);
  });
}

// ScrollTrigger weet het precieste wanneer een sectie het midden van het scherm passeert.
// Dit is geen animatie, dus het draait ook bij "reduce motion".
export function startScrollspy(): void {
  const secties = alle("main > section[id]");
  const links = alle("[data-nav]");
  const teller = vind("sectie-teller");
  vind("sectie-totaal").textContent = tweeCijfers(secties.length);

  const activeer = (id: string, nummer: number): void => {
    for (const link of links) {
      link.toggleAttribute("data-active", link.dataset.nav === id);
      if (link.dataset.nav === id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    teller.textContent = tweeCijfers(nummer);
  };

  secties.forEach((sectie, index) => {
    ScrollTrigger.create({
      trigger: sectie,
      start: "top center",
      end: "bottom center",
      onToggle: (zelf) => {
        if (zelf.isActive) activeer(sectie.id, index + 1);
      },
    });
  });
  activeer("home", 1);
}
