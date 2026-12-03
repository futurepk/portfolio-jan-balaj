// Eén functie per animatie. Elke functie draait binnen gsap.matchMedia():
// wie "reduce motion" aanzet, krijgt een stille, volledig zichtbare pagina.
// We animeren alleen transform en opacity: dat blijft vloeiend.
import { alle, vind, vindSvg } from "./dom.ts";

const BEWEGING_MAG = "(prefers-reduced-motion: no-preference)";

function alsBewegingMag(animatie: () => void): void {
  gsap.matchMedia().add(BEWEGING_MAG, animatie);
}

function isGeometrie(element: Element): element is SVGGeometryElement {
  return element instanceof SVGGeometryElement;
}

export function startIntro(): void {
  alsBewegingMag(() => {
    const banen = [...document.querySelectorAll(".baan")].filter(isGeometrie);
    // Een baan "tekenen": de streep even lang maken als de baan en dan wegschuiven.
    for (const baan of banen) {
      const lengte = baan.getTotalLength();
      gsap.set(baan, { strokeDasharray: lengte, strokeDashoffset: lengte });
    }

    const tijdlijn = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.9 } });
    tijdlijn
      .from("#kop", { yPercent: -100, opacity: 0 })
      .from("#hero-eyebrow", { y: 20, opacity: 0 }, "-=0.5")
      .from("[data-regel]", { y: 60, opacity: 0, stagger: 0.12 }, "-=0.6")
      .from("#hero-tekst", { y: 30, opacity: 0 }, "-=0.6")
      .from("#hero-scroll", { y: 20, opacity: 0 }, "-=0.6")
      .from("#hero-teller", { opacity: 0 }, "-=0.5")
      .from("#explore", { opacity: 0, x: 20 }, "-=0.6")
      // Parallel met de tekst: planeet en banen.
      .from("#planeet", { scale: 0.92, opacity: 0, duration: 1.6 }, 0.2)
      // Elke baan bestaat uit twee helften (achter en voor de planeet): beide helften
      // van dezelfde baan tegelijk tekenen, de buitenste baan iets later.
      .to(banen, { strokeDashoffset: 0, duration: 2, stagger: (index) => (index % 2) * 0.25, ease: "power2.inOut" }, 0.6)
      .from("#maan", { opacity: 0, scale: 0, transformOrigin: "50% 50%", duration: 0.6 }, 1.8);
  });
}

export function startPlaneet(): void {
  alsBewegingMag(() => {
    // Het maantje volgt de echte ellips. Een gewone rotatie rond het middelpunt
    // zou een cirkel geven, en de baan is schuin en plat.
    const baan = vindSvg("maan-baan");
    const maan = vindSvg("maan");
    // Twee lagen met dezelfde rotatie: één onder de planeet-afbeelding, één erboven.
    const achter = vindSvg("baan-achter");
    const voor = vindSvg("baan-voor");
    if (!isGeometrie(baan)) throw new Error("#maan-baan moet een SVG-vorm zijn");
    const lengte = baan.getTotalLength();
    const START = 0.86; // vertrekpunt rechtsboven de planeet, zoals in het ontwerp
    const MIDDEN_Y = 700; // middelpunt van de baan: erboven = de verre kant
    const positie = { deel: 0 };
    const zetMaan = (): void => {
      const punt = baan.getPointAtLength(((positie.deel + START) % 1) * lengte);
      gsap.set(maan, { x: punt.x, y: punt.y });
      // Op de verre helft van de baan schuift het maantje achter de planeet.
      const laag = punt.y < MIDDEN_Y ? achter : voor;
      if (maan.parentNode !== laag) laag.append(maan);
    };
    zetMaan();
    gsap.to(positie, { deel: 1, duration: 40, ease: "none", repeat: -1, onUpdate: zetMaan });

    gsap.to("#planeet-zweef", { y: -12, duration: 4, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to("#scroll-pijl", { y: 6, duration: 0.8, yoyo: true, repeat: -1, ease: "sine.inOut" });
    gsap.to("#ring-planeet", { y: -10, rotation: 2, duration: 5, yoyo: true, repeat: -1, ease: "sine.inOut" });

    // Parallax: de planeet blijft wat achter en krimpt een beetje bij het scrollen.
    gsap.to("#planeet-wrap", {
      yPercent: 25,
      scale: 0.85,
      ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true },
    });
    // De hero-tekst schuift weg en vervaagt terwijl je verder scrolt.
    gsap.to("#hero-inhoud", {
      y: -80,
      opacity: 0.1,
      ease: "none",
      scrollTrigger: { trigger: "#home", start: "top top", end: "bottom top", scrub: true },
    });
    // De ringplaneet bij Experience drijft tegen de scrollrichting in.
    gsap.fromTo("#ring-wrap", { yPercent: 25, rotation: 6 }, {
      yPercent: -25,
      rotation: -6,
      ease: "none",
      scrollTrigger: { trigger: "#experience", start: "top bottom", end: "bottom top", scrub: true },
    });
    gsap.from("#boog", {
      yPercent: 15,
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: "#skills", start: "top bottom", end: "center center", scrub: true },
    });
  });
}

export function startReveals(): void {
  alsBewegingMag(() => {
    for (const sectie of alle("main > section:not(#home)")) {
      const delen = alle("[data-reveal]", sectie);
      if (delen.length === 0) continue;
      gsap.from(delen, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectie, start: "top 80%", once: true },
      });
    }
    // Foto: eerst tekenen de kaderlijnen zich, dan schuift het beeld open, dan de kruisjes.
    gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#about", start: "top 75%", once: true },
    })
      .from('[data-kader="x"]', { scaleX: 0, duration: 1, stagger: 0.1 })
      .from('[data-kader="y"]', { scaleY: 0, duration: 1, stagger: 0.1 }, 0)
      .fromTo(
        "#about-beeld",
        { clipPath: "inset(0% 100% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power3.inOut", clearProps: "clipPath" },
        0.2,
      )
      .from("#about-foto .frame-corner", { opacity: 0, scale: 0, rotation: -90, duration: 0.5, stagger: 0.08 }, 0.9);

    gsap.from("#stats li", {
      x: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: "#stats", start: "top 85%", once: true },
    });

    gsap.from(".project-kaarten", {
      x: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: "#projects", start: "top 75%", once: true },
    });
    // De kaarten zelf komen een voor een omhoog.
    gsap.from("#project-spoor > li", {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: { trigger: "#projects", start: "top 75%", once: true },
    });
    // Het raketje op een "Coming soon"-kaart zweeft zachtjes.
    gsap.to("[data-binnenkort]", { y: -6, rotation: -6, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut" });

    gsap.from("footer > div > div", {
      y: 24,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: "footer", start: "top 95%", once: true },
    });
  });
}

// Dunne blauwe lijn onder de header die meegroeit met hoe ver je gescrold hebt.
export function startScrollBalk(): void {
  alsBewegingMag(() => {
    gsap.fromTo("#scroll-balk", { scaleX: 0, opacity: 1, transformOrigin: "left center" }, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.3 },
    });
  });
}

export function startTellers(): void {
  alsBewegingMag(() => {
    for (const element of alle("[data-teller]")) {
      const doel = Number(element.dataset.waarde);
      if (Number.isNaN(doel)) throw new Error("data-waarde moet een getal zijn");
      const achtervoegsel = element.dataset.achtervoegsel ?? "";
      const teller = { waarde: 0 };
      element.textContent = `0${achtervoegsel}`;
      gsap.to(teller, {
        waarde: doel,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: element, start: "top 85%", once: true },
        onUpdate: () => {
          element.textContent = `${Math.round(teller.waarde)}${achtervoegsel}`;
        },
      });
    }
    gsap.from("[data-oneindig]", {
      scale: 0.4,
      opacity: 0,
      duration: 0.8,
      ease: "back.out(2)",
      transformOrigin: "left center",
      scrollTrigger: { trigger: "#stats", start: "top 80%", once: true },
    });
  });
}

export function startTegels(): void {
  alsBewegingMag(() => {
    gsap.from("#tegels .tile", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: { each: 0.05, grid: "auto", from: "start" },
      scrollTrigger: { trigger: "#tegels", start: "top 85%", once: true },
      // Daarna geen inline transform laten staan, anders werkt hover:-translate-y-1 niet meer.
      clearProps: "transform,opacity",
    });
  });
}

export function startTijdlijn(): void {
  alsBewegingMag(() => {
    gsap.from("#tijdlijn-lijn", {
      scaleY: 0,
      transformOrigin: "top",
      ease: "none",
      scrollTrigger: { trigger: "#tijdlijn", start: "top 75%", end: "bottom 60%", scrub: true },
    });
    for (const bolletje of alle("[data-bolletje]")) {
      gsap.from(bolletje, {
        scale: 0,
        duration: 0.5,
        ease: "back.out(3)",
        scrollTrigger: { trigger: bolletje, start: "top 80%", once: true },
      });
    }
    gsap.from("#tijdlijn li", {
      x: -20,
      opacity: 0,
      duration: 0.7,
      stagger: 0.15,
      ease: "power3.out",
      scrollTrigger: { trigger: "#tijdlijn", start: "top 80%", once: true },
    });
  });
}

export function startCta(): void {
  alsBewegingMag(() => {
    gsap.timeline({
      defaults: { ease: "power3.out" },
      scrollTrigger: { trigger: "#contact", start: "top 85%", once: true },
    })
      .from("#cta-kader", { y: 40, opacity: 0, scale: 0.98, duration: 1 })
      .from("#cta-kader > div > *", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, 0.3)
      .from("#cta-gloed", { scaleX: 0, opacity: 0, duration: 1.2 }, 0.5);
  });
}

// "and more…" en "View all skills" openen een venster met alle skills uit het CV.
// Een <dialog> met showModal() geeft gratis: focus in het venster, Escape om te sluiten,
// en de rest van de pagina is onbereikbaar zolang het open is.
export function startSkillsVenster(): void {
  const venster = vind("skills-venster");
  if (!(venster instanceof HTMLDialogElement)) throw new Error("#skills-venster moet een <dialog> zijn");
  const inhoud = vind("skills-venster-inhoud");
  const beweging = window.matchMedia(BEWEGING_MAG);

  const open = (): void => {
    venster.showModal();
    if (beweging.matches) {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(inhoud, { y: 24, opacity: 0, scale: 0.98, duration: 0.45 })
        .from(alle("dl > div", inhoud), { y: 14, opacity: 0, stagger: 0.03, duration: 0.4 }, "-=0.2");
    }
  };

  vind("tegel-meer").addEventListener("click", open);
  vind("skills-knop").addEventListener("click", open);
  vind("skills-sluit").addEventListener("click", () => venster.close());
  // Klik naast het venster (op de donkere achtergrond) sluit het ook.
  venster.addEventListener("click", (event) => {
    if (event.target === venster) venster.close();
  });
}
