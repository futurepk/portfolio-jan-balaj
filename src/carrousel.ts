// De carrousel kent alleen getallen: welke positie, hoeveel posities. Hoe er
// geschoven wordt, beslist de callback (GSAP). Zo blijft de klasse los van de DOM (H8).
import { PROJECTEN } from "./data.ts";
import { vind, tweeCijfers } from "./dom.ts";

type BijWissel = (index: number, zichtbaar: number) => void;

export class Carrousel {
  #index = 0;
  #aantal: number;
  #zichtbaar: number;
  readonly #bijWissel: BijWissel;

  static readonly MIN_ZICHTBAAR = 1;

  constructor(aantal: number, zichtbaar: number, bijWissel: BijWissel) {
    if (aantal < 1) throw new Error("Een carrousel heeft minstens één kaart nodig");
    this.#aantal = aantal;
    this.#zichtbaar = Math.max(Carrousel.MIN_ZICHTBAAR, zichtbaar);
    this.#bijWissel = bijWissel;
  }

  get huidige(): number {
    return this.#index;
  }

  /** Aantal posities: met 4 kaarten en 3 zichtbaar kan je 2 keer stoppen. */
  get posities(): number {
    return Math.max(1, this.#aantal - this.#zichtbaar + 1);
  }

  get teller(): string {
    return `${tweeCijfers(this.#index + 1)} — ${tweeCijfers(this.posities)}`;
  }

  set zichtbaar(waarde: number) {
    this.#zichtbaar = Math.max(Carrousel.MIN_ZICHTBAAR, waarde);
    // Bij een kleiner scherm kan de index buiten de grenzen vallen.
    this.#index = Math.min(this.#index, this.posities - 1);
    this.#bijWissel(this.#index, this.#zichtbaar);
  }

  // Na de laatste positie terug naar het begin: één knop volstaat zo, zoals in het ontwerp.
  volgende(): void {
    this.#index = this.#index + 1 >= this.posities ? 0 : this.#index + 1;
    this.#bijWissel(this.#index, this.#zichtbaar);
  }

  vorige(): void {
    this.#index = this.#index === 0 ? this.posities - 1 : this.#index - 1;
    this.#bijWissel(this.#index, this.#zichtbaar);
  }
}

const SCHERMEN = [
  { query: "(min-width: 1024px)", zichtbaar: 3 },
  { query: "(min-width: 768px)", zichtbaar: 2 },
] as const;

function zichtbaarNu(): number {
  return SCHERMEN.find((scherm) => window.matchMedia(scherm.query).matches)?.zichtbaar ?? 1;
}

export function startCarrousel(): void {
  const spoor = vind("project-spoor");
  const teller = vind("project-teller");
  const knopVolgende = vind("project-volgende");
  const knopVorige = vind("project-vorige");
  const beweging = window.matchMedia("(prefers-reduced-motion: no-preference)");

  const carrousel = new Carrousel(PROJECTEN.length, zichtbaarNu(), (index, zichtbaar) => {
    gsap.to(spoor, {
      xPercent: (-100 * index) / zichtbaar,
      duration: beweging.matches ? 0.6 : 0,
      ease: "power3.inOut",
    });
    teller.textContent = carrousel.teller;
    // Pijlen zijn zinloos als alles al zichtbaar is.
    const nodig = carrousel.posities > 1;
    knopVolgende.toggleAttribute("hidden", !nodig);
    knopVorige.toggleAttribute("hidden", !nodig);
  });
  teller.textContent = carrousel.teller;

  knopVolgende.addEventListener("click", () => carrousel.volgende());
  knopVorige.addEventListener("click", () => carrousel.vorige());

  // Pijltjestoetsen als de focus in de carrousel staat.
  vind("projecten-carrousel").addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") carrousel.volgende();
    if (event.key === "ArrowLeft") carrousel.vorige();
  });

  // Swipen op een gsm: genoeg horizontale beweging = één stap.
  const venster = vind("projecten-venster");
  // Touch-events i.p.v. pointer-events: de browser annuleert pointers zodra hij zelf begint te scrollen.
  const swipe = { startX: 0 };
  venster.addEventListener("touchstart", (event) => {
    swipe.startX = event.changedTouches[0]?.clientX ?? 0;
  }, { passive: true });
  venster.addEventListener("touchend", (event) => {
    const eindX = event.changedTouches[0]?.clientX;
    if (eindX === undefined) return;
    const verschil = eindX - swipe.startX;
    if (verschil < -40) carrousel.volgende();
    if (verschil > 40) carrousel.vorige();
  });

  for (const scherm of SCHERMEN) {
    window.matchMedia(scherm.query).addEventListener("change", () => {
      carrousel.zichtbaar = zichtbaarNu();
    });
  }
  carrousel.zichtbaar = zichtbaarNu();
}
