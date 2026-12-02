# Portfolio Jan Balaj — "Build. Code. Innovate."

Een donkere one-pager met een ruimtethema: mijn portfolio als full-stack developer.
Gebouwd met **Tailwind CSS v4** (Play CDN), **TypeScript** (leerstof H1–H8) en **GSAP** + ScrollTrigger.

**Live:** https://futurepk.github.io/portfolio-jan-balaj/

## Starten

```bash
npm install      # TypeScript + de types van GSAP
npm run watch    # compileert src/*.ts naar js/*.js bij elke wijziging
```

Open daarna `index.html` met de VS Code-extensie **Live Server** (nodig voor `type="module"`).

| Commando | Wat |
|---|---|
| `npm run check` | typecontrole zonder bestanden te maken (moet 0 fouten geven) |
| `npm run build` | eenmalig compileren naar `js/` |
| `npm run watch` | compileren bij elke wijziging |

## Inhoud aanpassen

Alleen in **`src/data.ts`**: profiel, stats, skills, projecten, ervaring en links.
Een link die `null` is (LinkedIn, CV), wordt op de site verborgen tot je hem invult.

Beelden staan in `img/`. De projectcovers in `img/projecten/` zijn voorlopig: vervang ze door
screenshots van 1600×1200 in `.webp`, met dezelfde bestandsnaam.

## Online zetten

Elke push naar `main` start de workflow `.github/workflows/deploy.yml`: die draait `npm run check`,
compileert met `tsc` en zet `index.html`, `img/` en `js/` op GitHub Pages. `js/` staat daarom in
`.gitignore`: de gecompileerde code wordt nooit met de hand aangepast of gecommit.

## Bestanden

| Bestand | Inhoud | Hoofdstuk |
|---|---|---|
| `index.html` | statische opbouw, `@theme` en componenten (`@layer components`) | — |
| `src/types.ts` | interfaces en unions (`Stat`, `Project`, `Ervaring`, …) | H4, H6 |
| `src/data.ts` | alle inhoud uit het CV, `as const` + `satisfies` | H4, H6, H7 |
| `src/dom.ts` | `vind()`, `vindSvg()`, `maak()`, `alle()`, type predicate `isHtmlElement` | H3, H7 |
| `src/weergave.ts` | bouwt stats, tegels, kaarten en tijdlijn op met `createElement` + `replaceChildren` | H5, H6 |
| `src/carrousel.ts` | klasse `Carrousel` met `#`-velden, getters, setter en `static` | H8 |
| `src/navigatie.ts` | mobiel menu, scrollspy (`data-active`), sectieteller | H3, H6 |
| `src/animaties.ts` | één functie per GSAP-animatie, alles in `gsap.matchMedia()` | GSAP |
| `src/main.ts` | start elk onderdeel apart in een `try`/`catch` | H5, H7 |
