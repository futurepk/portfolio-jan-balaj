// Bouwt de herhaalde onderdelen op uit data.ts. De HTML bevat alleen lege
// containers: zo staat de inhoud op één plek en blijft de HTML kort.
import { ALLE_SKILLS, ERVARING, LINKS, PROFIEL, PROJECTEN, SKILLS, STATS } from "./data.ts";
import { alle, maak, vind } from "./dom.ts";
import type { AfgewerktProject, Ervaring, Project, Skill, SkillGroep, Stat } from "./types.ts";

function maakStat(stat: Stat): HTMLElement {
  const item = maak("li", "py-5 lg:py-6");
  let getal: HTMLElement;
  switch (stat.soort) {
    case "getal":
      // De eindwaarde staat er meteen: zonder animatie (reduced motion) klopt de tekst al.
      getal = maak("p", "font-display text-3xl text-star lg:text-4xl", `${stat.waarde}${stat.achtervoegsel}`);
      getal.dataset.teller = "";
      getal.dataset.waarde = String(stat.waarde);
      getal.dataset.achtervoegsel = stat.achtervoegsel;
      break;
    case "oneindig":
      getal = maak("p", "font-display text-3xl text-star lg:text-4xl", "∞");
      getal.dataset.oneindig = "";
      getal.setAttribute("aria-label", "Infinite");
      break;
    default: {
      // Komt er ooit een nieuwe soort bij, dan wordt dit een compileerfout.
      const nooit: never = stat;
      throw new Error(`Onbekende stat: ${JSON.stringify(nooit)}`);
    }
  }
  item.append(getal, maak("p", "mt-1 text-xs text-dust", stat.label));
  return item;
}

function maakTegel(skill: Skill): HTMLElement {
  const tegel = maak("li", "tile");
  const logo = document.createElement("img");
  logo.src = `img/tech/${skill.logo}.svg`;
  logo.alt = ""; // de naam staat er al naast
  logo.width = 36;
  logo.height = 36;
  logo.loading = "lazy";
  logo.className = "size-7 lg:size-9";
  tegel.append(logo, maak("span", "", skill.naam));
  return tegel;
}

function maakSkillGroep(groep: SkillGroep): HTMLElement {
  const blok = maak("div", "border-t border-white/10 pt-3");
  blok.append(
    maak("dt", "text-xs uppercase tracking-[0.2em] text-star/80", groep.groep),
    maak("dd", "mt-1 text-sm text-dust", groep.items.join(" · ")),
  );
  return blok;
}

function maakProjectkaart(project: Project): HTMLElement {
  const item = maak("li", "w-full shrink-0 px-2 py-1 md:w-1/2 lg:w-1/3");
  switch (project.status) {
    case "klaar":
      item.append(maakProjectLink(project));
      break;
    case "binnenkort":
      item.append(maakBinnenkortKaart());
      break;
    default: {
      const nooit: never = project;
      throw new Error(`Onbekende projectstatus: ${JSON.stringify(nooit)}`);
    }
  }
  return item;
}

// Een project in de maak: zelfde vorm als een gewone kaart, maar geen link.
function maakBinnenkortKaart(): HTMLElement {
  const kaart = maak("div", "flex h-full flex-col overflow-hidden rounded-xl border border-dashed border-white/15 bg-void/60");

  const vlak = maak("div", "relative grid aspect-16/10 w-full place-items-center border-b border-dashed border-white/10 bg-orbit/40");
  const midden = maak("div", "flex flex-col items-center gap-3 text-center");
  const raket = maak("span", "grid size-14 place-items-center rounded-full border border-nebula/50 bg-nebula/10 text-xl text-nebula-light shadow-[0_0_24px_rgb(61_107_245/0.35)]");
  raket.dataset.binnenkort = "";
  raket.setAttribute("aria-hidden", "true");
  raket.append(maak("i", "bi bi-rocket-takeoff"));
  midden.append(raket, maak("p", "eyebrow", "Stay tuned"));
  vlak.append(midden);

  const tekst = maak("div", "min-w-0");
  tekst.append(
    maak("h3", "font-display text-sm text-star", "Coming soon"),
    maak("p", "mt-0.5 text-xs text-dust", "Currently in progress"),
  );
  const klok = maak("span", "grid size-10 shrink-0 place-items-center rounded-full border border-white/10 text-dust");
  klok.setAttribute("aria-hidden", "true");
  klok.append(maak("i", "bi bi-hourglass-split"));

  const balk = maak("div", "flex items-center justify-between gap-3 p-4");
  balk.append(tekst, klok);
  kaart.append(vlak, balk);
  return kaart;
}

function maakProjectLink(project: AfgewerktProject): HTMLElement {
  // De hele kaart is één link: een groter klikvlak, en geen geneste knoppen in een link.
  const kaart = document.createElement("a");
  kaart.href = project.link;
  kaart.target = "_blank";
  kaart.rel = "noopener";
  kaart.title = project.uitleg;
  kaart.draggable = false; // anders sleept de browser de link mee bij het swipen met een muis
  kaart.className = "group block h-full overflow-hidden rounded-xl border border-white/10 bg-void/80 transition duration-300 hover:-translate-y-1 hover:border-nebula/50 focus:outline-none focus:ring-2 focus:ring-nebula-light";

  const beeld = document.createElement("img");
  beeld.src = `img/projecten/${project.beeld}.webp`;
  beeld.alt = `Cover image for ${project.titel}`;
  beeld.width = 1600;
  beeld.height = 1000;
  beeld.loading = "lazy";
  beeld.className = "aspect-16/10 w-full object-cover opacity-90 transition duration-500 group-hover:scale-105 group-hover:opacity-100";
  const beeldKader = maak("div", "overflow-hidden");
  beeldKader.append(beeld);

  const tekst = maak("div", "min-w-0");
  tekst.append(
    maak("h3", "font-display text-sm text-star", project.titel),
    maak("p", "mt-0.5 text-xs text-dust", project.soort),
    maak("p", "sr-only", `${project.uitleg} (opens in a new tab)`),
  );

  // De pijl is nu versiering: de link is de kaart zelf.
  const pijl = maak("span", "btn-round group-hover:border-nebula group-hover:bg-nebula/20");
  pijl.setAttribute("aria-hidden", "true");
  pijl.append(maak("i", "bi bi-arrow-up-right transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"));

  const balk = maak("div", "flex items-center justify-between gap-3 p-4");
  balk.append(tekst, pijl);
  kaart.append(beeldKader, balk);
  return kaart;
}

function maakTijdlijnItem(ervaring: Ervaring): HTMLElement {
  const item = maak("li", "relative pb-9 pl-8");
  item.dataset.soort = ervaring.soort;
  const bolletje = maak("span", "absolute left-0 top-1 size-2.5 rounded-full bg-nebula shadow-[0_0_12px_rgb(61_107_245/0.9)]");
  bolletje.dataset.bolletje = "";
  bolletje.setAttribute("aria-hidden", "true");

  const functie = maak("p", "mt-0.5 text-xs text-dust", ervaring.functie);
  functie.append(maak("span", "ml-2 text-dust/60", "›"));

  item.append(
    bolletje,
    maak("p", "text-xs text-dust", ervaring.periode),
    maak("p", "mt-1 text-sm font-medium text-star", ervaring.organisatie),
    functie,
  );
  return item;
}

// Links die in data.ts nog `null` zijn, verbergen we in plaats van een dode link te tonen.
function zetLinks(): void {
  const doelen: { [naam: string]: string | null } = {
    github: LINKS.github,
    linkedin: LINKS.linkedin,
    cv: LINKS.cv,
    projecten: LINKS.alleProjecten,
    email: `mailto:${PROFIEL.email}`,
  };
  for (const link of alle("[data-link]")) {
    const doel = doelen[link.dataset.link ?? ""];
    if (doel === undefined) throw new Error(`Onbekende data-link: ${link.dataset.link ?? ""}`);
    if (doel === null) {
      link.hidden = true;
    } else if (link instanceof HTMLAnchorElement) {
      link.href = doel;
    }
  }
}

export function toonAlles(): void {
  vind("stats").replaceChildren(...STATS.map(maakStat));

  const meer = vind("tegel-meer-item");
  vind("tegels").replaceChildren(...SKILLS.map(maakTegel), meer);
  vind("alle-skills").replaceChildren(...ALLE_SKILLS.map(maakSkillGroep));

  vind("project-spoor").replaceChildren(...PROJECTEN.map(maakProjectkaart));
  vind("tijdlijn").replaceChildren(...ERVARING.map(maakTijdlijnItem));

  vind("bio").textContent = PROFIEL.bio;
  vind("jaar").textContent = String(new Date().getFullYear());
  zetLinks();
}
