// Kleine hulpjes rond de DOM. Ze gooien liever meteen een duidelijke fout
// dan later stil `null` door te geven (H7).

export function vind(id: string): HTMLElement {
  const element = document.getElementById(id);
  if (!(element instanceof HTMLElement)) {
    throw new Error(`Element #${id} ontbreekt in index.html`);
  }
  return element;
}

// SVG-elementen zijn geen HTMLElement, daarom een eigen variant.
export function vindSvg(id: string): SVGGraphicsElement {
  const element = document.getElementById(id);
  if (!(element instanceof SVGGraphicsElement)) {
    throw new Error(`SVG-element #${id} ontbreekt in index.html`);
  }
  return element;
}

export function maak(tag: string, klassen: string, tekst?: string): HTMLElement {
  const element = document.createElement(tag);
  element.className = klassen;
  if (tekst !== undefined) element.textContent = tekst;
  return element;
}

// Alle HTMLElements onder een ouder die met de selector overeenkomen.
export function alle(selector: string, ouder: ParentNode = document): HTMLElement[] {
  return [...ouder.querySelectorAll(selector)].filter(isHtmlElement);
}

export function isHtmlElement(element: Element): element is HTMLElement {
  return element instanceof HTMLElement;
}

export function tweeCijfers(getal: number): string {
  return String(getal).padStart(2, "0");
}
