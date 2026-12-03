// Alle vormen van gegevens op één plek. Zo ziet de compiler het meteen
// als data.ts iets vergeet of een tikfout bevat.

export interface Profiel {
  readonly naam: string;
  readonly initialen: string;
  readonly functie: string;
  readonly bio: string;
  readonly email: string;
}

// Discriminated union: een "oneindig"-stat heeft geen getal, dus kan je er
// ook niet per ongeluk mee rekenen.
export type Stat =
  | { readonly soort: "getal"; readonly waarde: number; readonly achtervoegsel: string; readonly label: string }
  | { readonly soort: "oneindig"; readonly label: string };

export interface Skill {
  readonly naam: string;
  /** bestandsnaam in img/tech/, zonder extensie */
  readonly logo: string;
}

export interface SkillGroep {
  readonly groep: string;
  readonly items: readonly string[];
}

export type ProjectSoort = "Website" | "Web Design" | "Web App" | "Landing Page" | "Product Page";

// Discriminated union: een project dat nog niet af is, heeft (nog) geen titel,
// link of beeld. De kaart toont dan "Coming soon".
export type Project = AfgewerktProject | KomendProject;

export interface KomendProject {
  readonly status: "binnenkort";
}

export interface AfgewerktProject {
  readonly status: "klaar";
  readonly titel: string;
  readonly soort: ProjectSoort;
  readonly uitleg: string;
  /** waar de ronde pijlknop naartoe gaat: de live site, of anders de repo */
  readonly link: string;
  /** optioneel: niet elke repo is publiek */
  readonly github?: string;
  /** bestandsnaam in img/projecten/ */
  readonly beeld: string;
}

export interface Ervaring {
  readonly soort: "werk" | "opleiding" | "stage";
  readonly periode: string;
  readonly organisatie: string;
  readonly functie: string;
}

export interface Links {
  readonly github: string;
  /** null = nog niet ingevuld: het icoon of de knop wordt dan verborgen */
  readonly linkedin: string | null;
  readonly cv: string | null;
  readonly alleProjecten: string;
}
