/**
 * Breite Tabellen auf schmalen Bildschirmen (Entscheid 7.2 A vom 10.12.2026, WCAG 1.4.10):
 * Die Website schneidet seitlich überstehende Inhalte ab. Jede Tabelle im Inhalt kommt darum in eine eigene Hülle,
 * die sich seitlich verschieben lässt; die Seite selbst bleibt fest. Nur wenn die Tabelle wirklich breiter ist als
 * die Hülle, wird die Hülle verschiebbar (Klasse bund-tabscroll--breit), mit der Tastatur erreichbar (tabindex) und als
 * Bereich benannt. Sonst bleibt sie ein gewöhnlicher Block: Darstellung und Fokusrahmen in der Tabelle wie bisher.
 *
 * Ausgenommen: Tabellen des eingebetteten Kodierungshandbuchs (eigene Darstellung), die Revisorenliste (Karten auf
 * schmalen Bildschirmen), verschachtelte Tabellen und Tabellen, die schon in einem verschiebbaren Bereich stehen.
 *
 * Kodierungshandbuch (Entscheid C11 A vom 10.12.2026, WCAG 2.1.1): Das Handbuch legt seine Tabellen selbst in
 * verschiebbare Hüllen (.scroll-x). Diese werden gleich behandelt – erreichbar und benannt, sobald die Tabelle breiter
 * ist als die Hülle –, ohne neue Hülle und ohne die Datei des Handbuchs zu ändern.
 */

const HUELLE = 'bund-tabscroll';
const NAMEN = { de: 'Tabelle, seitlich verschiebbar', fr: 'Tableau, défilement horizontal', it: 'Tabella, scorrimento orizzontale' };

/**
 * Prüft, ob die Tabelle schon in einem seitlich verschiebbaren Bereich steht (z. B. FAQ-Tabellen 0005, 0009).
 * @param {HTMLTableElement} table Die Tabelle.
 * @param {Element} inhalt Der Inhaltsbereich der Seite (Grenze der Suche).
 * @returns {boolean} true, wenn ein Vorfahr innerhalb des Inhalts verschiebbar ist.
 */
function stehtSchonImScrollbereich(table, inhalt) {
  for (let el = table.parentElement; el && el !== inhalt; el = el.parentElement) {
    const ox = getComputedStyle(el).overflowX;
    if (ox === 'auto' || ox === 'scroll') {
      return true;
    }
  }
  return false;
}

/**
 * Namen der Bereiche: Tabellentitel oder die letzte Überschrift davor, dann «Tabelle, seitlich verschiebbar».
 * Mehrere Tabellen unter derselben Überschrift werden durchnummeriert, damit jeder Bereich eindeutig benannt ist.
 * @param {HTMLTableElement[]} tabellen Die Tabellen in der Reihenfolge der Seite.
 * @param {Element} inhalt Der Inhaltsbereich der Seite.
 * @param {string} [titelwahl] Welche Elemente als Titel gelten (im Handbuch auch die Tabellentitel).
 * @returns {string[]} Ein Name je Tabelle.
 */
function namen(tabellen, inhalt, titelwahl = 'h1, h2, h3, h4') {
  const sprache = (document.documentElement.lang || 'de').slice(0, 2);
  const basis = NAMEN[sprache] || NAMEN.de;
  const titel = [...inhalt.querySelectorAll(titelwahl)];
  const gezaehlt = {};
  return tabellen.map(table => {
    let bezug = table.caption ? table.caption.textContent : '';
    if (!bezug) {
      const davor = titel.filter(h => h.compareDocumentPosition(table) & Node.DOCUMENT_POSITION_FOLLOWING);
      bezug = davor.length ? davor[davor.length - 1].textContent : '';
    }
    bezug = bezug.replace(/\s+/g, ' ').trim();
    const name = bezug ? `${bezug} – ${basis}` : basis;
    gezaehlt[name] = (gezaehlt[name] || 0) + 1;
    return gezaehlt[name] > 1 ? `${name} (${gezaehlt[name]})` : name;
  });
}

/**
 * Macht die Hülle verschiebbar, erreichbar und benannt, wenn die Tabelle breiter ist als sie; sonst nicht.
 * @param {HTMLElement} huelle Die Hülle um eine Tabelle.
 */
function pruefe(huelle) {
  const zuBreit = huelle.scrollWidth > huelle.clientWidth + 1;
  huelle.classList.toggle(`${HUELLE}--breit`, zuBreit);
  if (zuBreit) {
    huelle.setAttribute('tabindex', '0');
    huelle.setAttribute('role', 'region');
    huelle.setAttribute('aria-label', huelle.dataset.name);
  } else {
    huelle.removeAttribute('tabindex');
    huelle.removeAttribute('role');
    huelle.removeAttribute('aria-label');
  }
}

/**
 * Legt die Hüllen um die Tabellen im Inhalt und beobachtet ihre Breite.
 */
export function initializeScrollableTables() {
  const inhalt = document.querySelector('.td-content');
  if (!inhalt) {
    return;
  }

  const tabellen = [...inhalt.querySelectorAll('table')].filter(table =>
    !table.closest('.khb-main, .khb')
    && !table.classList.contains('bund-rl__tabelle')
    && !table.parentElement.closest('table')
    && !stehtSchonImScrollbereich(table, inhalt));

  const beobachter = 'ResizeObserver' in window
    ? new ResizeObserver(eintraege => eintraege.forEach(e => pruefe(e.target.closest(`.${HUELLE}`))))
    : null;

  const bereichsnamen = namen(tabellen, inhalt);

  tabellen.forEach((table, i) => {
    // Die Abstände der Tabelle gehen an die Hülle, damit sie mit den Nachbarn wie bisher zusammenfallen.
    const stil = getComputedStyle(table);
    const huelle = document.createElement('div');
    huelle.className = HUELLE;
    huelle.dataset.name = bereichsnamen[i];
    huelle.style.marginTop = stil.marginTop;
    huelle.style.marginBottom = stil.marginBottom;
    table.parentNode.insertBefore(huelle, table);
    huelle.appendChild(table);
    table.style.marginTop = '0';
    table.style.marginBottom = '0';
    pruefe(huelle);
    if (beobachter) {
      beobachter.observe(huelle);
      beobachter.observe(table);
    }
  });

  if (!beobachter) {
    window.addEventListener('resize', () => document.querySelectorAll(`.${HUELLE}`).forEach(pruefe));
  }

  initializeKhbScrollAreas();
}

/**
 * Verschiebbare Hüllen des Kodierungshandbuchs (.scroll-x): erreichbar und benannt, sobald die Tabelle zu breit ist.
 * Die Seiten des Handbuchs sind bis zum Aufruf ausgeblendet; der ResizeObserver prüft sie, sobald sie erscheinen.
 */
function initializeKhbScrollAreas() {
  const handbuch = document.querySelector('.td-content .khb-main');
  if (!handbuch) {
    return;
  }
  const huellen = [...handbuch.querySelectorAll('.scroll-x')].filter(h => h.querySelector('table'));
  const bereichsnamen = namen(huellen.map(h => h.querySelector('table')), handbuch, 'h1, h2, h3, h4, .tab-titel');
  const beobachter = 'ResizeObserver' in window
    ? new ResizeObserver(eintraege => eintraege.forEach(e => pruefe(e.target.closest('.scroll-x'))))
    : null;
  huellen.forEach((huelle, i) => {
    huelle.dataset.name = bereichsnamen[i];
    pruefe(huelle);
    if (beobachter) {
      beobachter.observe(huelle);
      beobachter.observe(huelle.querySelector('table'));
    }
  });
  if (!beobachter) {
    window.addEventListener('resize', () => huellen.forEach(pruefe));
  }
}
