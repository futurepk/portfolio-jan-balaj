# Waarom zo?

Per keuze: het **probleem** en **waarom** deze oplossing.

## Opbouw

**Inhoud op één plek.** Probleem: als teksten verspreid staan over HTML en TS, vergeet je er altijd één.
Waarom zo: alles uit het CV staat in `data.ts`. De HTML heeft lege containers met een `id` en `weergave.ts` vult ze.

**`as const` + `satisfies`.** Probleem: een tikfout in de gegevens (`soort: "werkk"`) moet meteen opvallen.
Waarom zo: `satisfies` controleert de vorm tegen de types, `as const` houdt de letterlijke waarden.

**Discriminated union voor `Stat`.** Probleem: `∞` is geen getal en kan je niet laten optellen.
Waarom zo: `soort: "getal" | "oneindig"`. De `switch` met een `never`-controle wordt een compileerfout als er ooit een soort bijkomt.

**`null` voor links die nog ontbreken.** Probleem: een placeholder-link op een live site is een dode link.
Waarom zo: `linkedin: null` en `cv: null` laten het icoon of de knop verdwijnen (`hidden`). Vul je ze in, dan verschijnen ze vanzelf.

**`vind()` gooit een fout.** Probleem: `getElementById` kan `null` geven, en dan crasht de code later op een onduidelijke plek.
Waarom zo: de fout komt meteen, met het ontbrekende id erbij. Zo is er ook geen `!` nodig.

**Elk onderdeel in een eigen `try`/`catch` (`main.ts`).** Probleem: één fout mag de rest van de pagina niet stilleggen.
Waarom zo: een lijst van tuples `[naam, start]`. Een fout komt in de console met de naam van het onderdeel, en de rest draait gewoon verder.

**Klasse `Carrousel` zonder DOM.** Probleem: de logica (grenzen, teller) en de animatie lopen door elkaar.
Waarom zo: de klasse kent alleen getallen (`#index`, `#aantal`, `#zichtbaar`). Het schuiven gebeurt in een callback met GSAP. De setter `zichtbaar` houdt de index binnen de grenzen als het scherm kleiner wordt.

**Swipen met touch-events.** Probleem: pointer-events worden geannuleerd (`pointercancel`) zodra de browser zelf begint te scrollen.
Waarom zo: `touchstart`/`touchend` met `changedTouches[0]?.clientX`. Het `?.` is nodig door `noUncheckedIndexedAccess`.

**De hele projectkaart is één link.** Probleem: alleen het kleine rondje was klikbaar, en een knop in een link mag niet.
Waarom zo: de `<a>` omvat de hele kaart en de pijl is versiering (`aria-hidden`). `draggable = false` zorgt dat swipen niet de link meesleept.

**Alle skills in een `<dialog>`.** Probleem: 11 tegels tonen maar een deel van wat er in het CV staat.
Waarom zo: "and more…" en "View all skills" openen hetzelfde venster. `showModal()` geeft gratis: focus in het venster, Escape om te sluiten, en de pagina erachter is onbereikbaar. `::backdrop` heeft geen variant in mijn lijst, dus gewone CSS in een component.

## Animaties (GSAP)

**Alles in `gsap.matchMedia()`.** Probleem: beweging kan mensen misselijk maken.
Waarom zo: bij "reduce motion" draait er niets en staat alle inhoud er meteen. De tellers tonen dan hun eindwaarde, want die staat al in de HTML.

**Het maantje volgt `getPointAtLength()` in plaats van `rotation` + `svgOrigin`.** Probleem: een rotatie rond het middelpunt tekent een cirkel, maar de baan is een schuine, platte ellips.
Waarom zo: een tween op `{ deel: 0 → 1 }` en in `onUpdate` het punt op de ellips opvragen. We animeren nog altijd alleen `transform` (`x`, `y`).

**`clearProps` op de tegels.** Probleem: na een GSAP-`from` blijft er een inline `transform` staan, en dan werkt `hover:-translate-y-1` niet meer.
Waarom zo: GSAP ruimt de inline stijl op zodra de animatie klaar is.

**Scrollspy met ScrollTrigger, ook zonder animaties.** Probleem: de actieve link moet ook kloppen bij "reduce motion".
Waarom zo: `ScrollTrigger.create` met `onToggle` staat buiten `matchMedia`. Het is geen animatie.

**Hover-effecten met Tailwind.** Probleem: GSAP voor elke hover is veel code voor iets kleins.
Waarom zo: `transition`, `hover:-translate-y-1` en `group-hover:` doen het in CSS.

## Tailwind

**Gloed met een willekeurige waarde.** Probleem: `blur-*`-filters en kleurverlopen vallen buiten mijn leerstof.
Waarom zo: `shadow-[0_0_24px_rgb(61_107_245/0.45)]`. De gloed rond planeten en het maantje staat in de SVG zelf (`feGaussianBlur`): dat is SVG, geen Tailwind.

**`.vertical-label` met `writing-mode`.** Probleem: daar bestaat geen Tailwind-klasse voor, en willekeurige eigenschappen zijn niet toegelaten.
Waarom zo: gewone CSS in een component in `@layer components`.

**`.eyebrow::after` voor het bolletje.** Probleem: elk label een extra `<span>` geven maakt de HTML druk.
Waarom zo: een pseudo-element met `@apply` in het component.

**`overflow-hidden` op `<main>`.** Probleem: de planeet loopt uit de rand en zou een horizontale scrollbalk geven.
Waarom zo: `main` knipt het af. De sticky header staat buiten `main`, dus die blijft werken. Op `body` zou het scrollen kapotgaan.

## Beelden

De planeten, het about-beeld, de sterrenhemel en de projectcovers zijn met een script gegenereerd (SVG → `.webp`).
Het zijn voorlopige beelden: vervang `img/about.webp` door je eigen portret en de covers door echte screenshots.
De tech-logo's komen van Simple Icons (CC0) als losse `.svg`. Prisma is lichter gemaakt, anders is het onzichtbaar op de donkere achtergrond.

Bewust **niet** op de site: je telefoonnummer en geboortedatum uit het CV. Een publieke pagina wordt door bots gelezen.

## Bewust níét gebruikt

| Niet | Waarom niet | Professioneel zou je… |
|---|---|---|
| `async`/`await`, `fetch`, `setTimeout` (H16) | leerstof na H8; alle gegevens staan in de code, timing doet GSAP | gegevens uit een CMS of API halen |
| eigen generics, `keyof` (H12) | leerstof na H8 | één generieke `vind<T>()` maken |
| `Record`, `Partial` (H18) | leerstof na H8 | `Record<string, string \| null>` i.p.v. een index signature |
| eigen foutklassen (H13) | leerstof na H8 | `class OntbrekendElementFout extends Error` |
| `Map`, `Set`, `enum` | buiten de leerstof | — |
| erven, `abstract`, `implements` (H10–11) | één klasse volstaat | — |
| Tailwind Play CDN in productie | gekend uit Roast & Co. | de Tailwind CLI of Vite gebruiken: kleinere CSS, geen JIT in de browser |
| `first:`, `last:`, `bg-linear-*`, `blur-*` | niet in mijn lijst van gekende features | — |
| bundler (Vite) | `tsc` + ES-modules volstaan | Vite voor bundelen, minify en hashing |

## Eindcontrole

- [x] `npm run check`: 0 fouten
- [x] geen `any`, geen `!.`, geen `as` buiten `as const`
- [x] geen `innerHTML`
- [x] responsive getest op 375 px en 1280 px (geen horizontale scroll)
- [x] reduced motion: alles zichtbaar en stil
