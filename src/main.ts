// Startpunt. Elk onderdeel start apart in een eigen try/catch: één fout
// (bv. een ontbrekend id) legt zo niet de hele pagina stil.
import {
  startCta,
  startIntro,
  startPlaneet,
  startReveals,
  startScrollBalk,
  startSkillsVenster,
  startTegels,
  startTellers,
  startTijdlijn,
} from "./animaties.ts";
import { startCarrousel } from "./carrousel.ts";
import { startMenu, startScrollspy } from "./navigatie.ts";
import { toonAlles } from "./weergave.ts";

gsap.registerPlugin(ScrollTrigger);

// Volgorde telt: eerst de inhoud opbouwen, dan pas animeren wat er staat.
const ONDERDELEN: readonly (readonly [string, () => void])[] = [
  ["weergave", toonAlles],
  ["menu", startMenu],
  ["scrollspy", startScrollspy],
  ["carrousel", startCarrousel],
  ["skills-venster", startSkillsVenster],
  ["intro", startIntro],
  ["planeet", startPlaneet],
  ["reveals", startReveals],
  ["scroll-balk", startScrollBalk],
  ["tellers", startTellers],
  ["tegels", startTegels],
  ["tijdlijn", startTijdlijn],
  ["cta", startCta],
];

for (const [naam, start] of ONDERDELEN) {
  try {
    start();
  } catch (fout) {
    console.error(`Onderdeel "${naam}" kon niet starten:`, fout);
  }
}
