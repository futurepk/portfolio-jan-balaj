// De ENIGE plaats waar je inhoud aanpast. Alles komt uit het CV van Jan Balaj
// en uit zijn publieke GitHub-repo's. `satisfies` controleert de vorm zonder
// de precieze (literal) types kwijt te spelen.
import type { Ervaring, Links, Profiel, Project, Skill, SkillGroep, Stat } from "./types.ts";

export const PROFIEL = {
  naam: "Jan Balaj",
  initialen: "JB",
  functie: "Full-Stack Developer",
  bio:
    "I'm a full-stack developer in training at Syntra West, with a bachelor's degree in applied psychology. " +
    "That background makes me care about how people actually use what I build: clear, accessible and well-typed web apps.",
  email: "janbalaj2002@gmail.com",
} as const satisfies Profiel;

export const STATS = [
  { soort: "getal", waarde: 10, achtervoegsel: "+", label: "GitHub Repositories" },
  { soort: "getal", waarde: 4, achtervoegsel: "", label: "Languages Spoken" },
  { soort: "oneindig", label: "Learning Never Stops" },
] as const satisfies readonly Stat[];

// De 11 tegels uit het ontwerp; de 12de tegel ("and more…") staat vast in de HTML.
export const SKILLS = [
  { naam: "React", logo: "react" },
  { naam: "TypeScript", logo: "typescript" },
  { naam: "JavaScript", logo: "javascript" },
  { naam: "Tailwind CSS", logo: "tailwindcss" },
  { naam: "Node.js", logo: "nodedotjs" },
  { naam: "PostgreSQL", logo: "postgresql" },
  { naam: "Prisma", logo: "prisma" },
  { naam: "Git", logo: "git" },
  { naam: "Vite", logo: "vite" },
  { naam: "Zod", logo: "zod" },
  { naam: "Vitest", logo: "vitest" },
] as const satisfies readonly Skill[];

// Volledige lijst uit het CV, voor "View all skills".
export const ALLE_SKILLS = [
  { groep: "Languages", items: ["HTML", "CSS", "JavaScript", "TypeScript", "SQL"] },
  { groep: "Data formats", items: ["JSON", "JSON-LD"] },
  { groep: "Frontend", items: ["React", "React Router", "Zustand", "Vite", "Tailwind CSS", "Bootstrap"] },
  { groep: "Backend", items: ["Node.js", "Prisma (ORM)", "Zod", "JWT", "bcrypt"] },
  { groep: "Databases", items: ["PostgreSQL", "Prisma Studio", "DBeaver"] },
  { groep: "Testing & APIs", items: ["Vitest", "Testing Library", "MSW", "Postman"] },
  { groep: "Package management", items: ["npm", "pnpm"] },
  { groep: "Version control & DevOps", items: ["Git", "GitHub", "GitHub Actions", "Netlify"] },
  { groep: "Automation & AI", items: ["No-code & low-code platforms", "Webhooks", "LLM APIs", "AI coding assistants"] },
  { groep: "SaaS & integrations", items: ["Stripe", "Google Workspace", "Slack", "Notion"] },
  { groep: "Tooling", items: ["VS Code", "Chrome DevTools", "React Developer Tools", "axe DevTools", "Prettier", "oxlint"] },
] as const satisfies readonly SkillGroep[];

// Projecten. FMAB en Moniva hebben echte screenshots; de andere covers zijn
// voorlopig: vervang ze door screenshots (1600×1200, .webp) met dezelfde bestandsnaam.
export const PROJECTEN = [
  {
    titel: "FMA: Brotherhood",
    soort: "Website",
    uitleg: "Fullmetal Alchemist: Brotherhood — a cinematic fan tribute site with series, characters, world, gallery, blog and shop pages.",
    link: "https://syntrawestcloud.be/fullstack/2026/jan/fmab/",
    beeld: "fmab",
  },
  {
    titel: "Moniva",
    soort: "Web App",
    uitleg: "A budget planner for students and starters that shows what you can still safely spend this month.",
    link: "https://moniva-budgetplanner.netlify.app",
    beeld: "moniva",
  },
  {
    titel: "Coffee Bootstrap",
    soort: "Web Design",
    uitleg: "A coffee website built with Bootstrap.",
    link: "https://github.com/futurepk/coffeebootstrap",
    github: "https://github.com/futurepk/coffeebootstrap",
    beeld: "koffie",
  },
  {
    titel: "Nike Air Force",
    soort: "Product Page",
    uitleg: "A product page built during the Bootstrap 5 course.",
    link: "https://github.com/futurepk/nikeairforce",
    github: "https://github.com/futurepk/nikeairforce",
    beeld: "sneaker",
  },
  {
    titel: "Budget Planner",
    soort: "Web App",
    uitleg: "A budget planner built during Hell Week.",
    link: "https://github.com/futurepk/budgetPlannerHellWeek",
    github: "https://github.com/futurepk/budgetPlannerHellWeek",
    beeld: "budget",
  },
  {
    titel: "This Portfolio",
    soort: "Landing Page",
    uitleg: "TypeScript, Tailwind CSS and GSAP, deployed with GitHub Actions.",
    link: "https://futurepk.github.io/portfolio-jan-balaj/",
    github: "https://github.com/futurepk/portfolio-jan-balaj",
    beeld: "portfolio",
  },
] as const satisfies readonly Project[];

export const ERVARING = [
  { soort: "opleiding", periode: "2026 – Present", organisatie: "Syntra West, Roeselare", functie: "Full-Stack Developer" },
  { soort: "stage", periode: "2025", organisatie: "De Kleine Prins, Menen", functie: "Internship · Assessment & care support" },
  { soort: "opleiding", periode: "2021 – 2025", organisatie: "Hogeschool VIVES, Kortrijk", functie: "Bachelor Applied Psychology" },
  { soort: "opleiding", periode: "2018 – 2020", organisatie: "Guldensporencollege, Kortrijk", functie: "IT Management" },
] as const satisfies readonly Ervaring[];

export const LINKS = {
  github: "https://github.com/futurepk",
  linkedin: null, // [JOUW LINKEDIN-URL]
  cv: null, // [JOUW CV-URL] — bv. een PDF zonder telefoonnummer en geboortedatum
  alleProjecten: "https://github.com/futurepk?tab=repositories",
} as const satisfies Links;
