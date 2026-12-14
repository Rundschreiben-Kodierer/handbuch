// Aufklappmenü der Hauptnavigation im Design der Bundesverwaltung (Design System der Schweizerischen
// Eidgenossenschaft, «Navy»): Ein Klick auf einen Bereich öffnet eine Tafel mit seinen Unterseiten,
// tiefere Ebenen öffnen sich in derselben Tafel («Zurück» führt eine Ebene hinauf).
// Grosse Bildschirme: Tafel unter der Hauptnavigation, Seite abgedunkelt.
// Kleine Bildschirme (Handymenü des Design Systems, Entscheide 3.2/3.3 A vom 09.12.2026): Das Menü füllt den
// Bildschirm unter dem Kopf; die Tafeln schieben sich anstelle der Liste der Bereiche von rechts herein.
// Ohne JavaScript führen die Links direkt auf die Übersichtsseiten der Bereiche.

const nav = document.getElementById('bund-mainnav');
const drawer = document.getElementById('bund-drawer');
const backdrop = document.querySelector('.bund-drawer-backdrop');
const gross = window.matchMedia('(min-width: 1024px)');
let opener = null;

/**
 * Merkt die Richtung für die Animation im Handymenü (vor: von rechts herein, zurück: von links).
 * @param {string} richtung «vor» oder «zurueck»
 */
const richtung = (richtung) => {
  if (nav) {
    nav.dataset.richtung = richtung;
  }
};

/**
 * Liefert die Tafel mit der angegebenen ID.
 * @param {string} id ID der Tafel
 * @returns {HTMLElement|null} Tafel oder null
 */
const tafel = (id) => (id ? document.getElementById(id) : null);

/**
 * Richtet die Tafel unter dem geöffneten Bereich aus, ohne über den Inhaltsbereich hinauszuragen.
 */
function platziere() {
  if (!gross.matches || !opener) {
    drawer.style.left = '';
    return;
  }
  const inner = nav.querySelector('.bund-mainnav__inner');
  const stil = window.getComputedStyle(inner);
  const navBox = nav.getBoundingClientRect();
  const innerBox = inner.getBoundingClientRect();
  const min = innerBox.left + parseFloat(stil.paddingLeft) - navBox.left;
  const max = innerBox.right - parseFloat(stil.paddingRight) - navBox.left - drawer.offsetWidth;
  const links = opener.getBoundingClientRect().left - navBox.left;
  drawer.style.left = `${Math.max(min, Math.min(links, max))}px`;
}

/**
 * Zeigt eine Tafel und blendet alle anderen aus.
 * @param {HTMLElement|null} ziel Tafel, die gezeigt wird
 * @param {boolean} fokus Fokus auf den ersten Eintrag setzen (Bedienung mit der Tastatur)
 */
function zeige(ziel, fokus) {
  if (!ziel) {
    return;
  }
  drawer.querySelectorAll('.bund-drawer__panel').forEach((t) => {
    t.hidden = t !== ziel;
  });
  drawer.querySelectorAll('.bund-drawer__next').forEach((b) => {
    b.setAttribute('aria-expanded', String(b.getAttribute('data-bund-panel') === ziel.id));
  });
  drawer.hidden = false;
  nav.classList.add('is-drilled');
  if (fokus) {
    const erstes = ziel.querySelector('.bund-drawer__link');
    if (erstes) {
      erstes.focus();
    }
  }
  platziere();
}

/**
 * Öffnet die Tafel eines Bereichs der Hauptnavigation.
 * @param {HTMLElement} link Link des Bereichs in der Hauptnavigation
 * @param {boolean} fokus Fokus in die Tafel setzen
 */
function oeffne(link, fokus) {
  const oben = tafel(link.getAttribute('data-bund-panel'));
  if (!oben) {
    return;
  }
  if (opener && opener !== link) {
    opener.setAttribute('aria-expanded', 'false');
    opener.classList.remove('is-open');
  }
  opener = link;
  link.setAttribute('aria-expanded', 'true');
  link.classList.add('is-open');
  if (gross.matches && backdrop) {
    backdrop.hidden = false;
  }
  // Liegt die aktuelle Seite in diesem Bereich, gleich auf ihrer Ebene öffnen
  const start = drawer.querySelector(`.bund-drawer__panel[data-start][data-section="${oben.id}"]`);
  zeige(start || oben, fokus);
}

/**
 * Schliesst das Aufklappmenü.
 * @param {boolean} fokusZurueck Fokus zurück auf den Bereich in der Hauptnavigation setzen
 */
function schliesse(fokusZurueck) {
  drawer.hidden = true;
  drawer.querySelectorAll('.bund-drawer__panel').forEach((t) => {
    t.hidden = true;
  });
  nav.classList.remove('is-drilled');
  if (backdrop) {
    backdrop.hidden = true;
  }
  if (opener) {
    opener.setAttribute('aria-expanded', 'false');
    opener.classList.remove('is-open');
    if (fokusZurueck) {
      opener.focus();
    }
  }
  opener = null;
}

/**
 * Verarbeitet Klicks in der Hauptnavigation und im Aufklappmenü.
 * @param {MouseEvent} e Klick
 */
function klick(e) {
  const tastatur = e.detail === 0;
  const link = e.target.closest('.bund-mainnav__link[data-bund-panel]');
  if (link) {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) {
      return;
    }
    e.preventDefault();
    richtung('vor');
    if (opener === link && !drawer.hidden) {
      schliesse(false);
    } else {
      oeffne(link, tastatur);
    }
    return;
  }
  const weiter = e.target.closest('.bund-drawer__next');
  if (weiter) {
    richtung('vor');
    zeige(tafel(weiter.getAttribute('data-bund-panel')), tastatur);
    return;
  }
  const zurueck = e.target.closest('.bund-drawer__back');
  if (zurueck) {
    richtung('zurueck');
    const ziel = tafel(zurueck.getAttribute('data-bund-back'));
    if (ziel) {
      zeige(ziel, tastatur);
    } else {
      // oberste Ebene (nur im Handymenü): zurück zur Liste der Bereiche
      schliesse(true);
    }
    return;
  }
  if (e.target.closest('.bund-drawer__close')) {
    schliesse(true);
    return;
  }
  // Sprung innerhalb der Seite (z. B. «Kontakt» in der Fusszeile): Handymenü zuerst schliessen
  const sprung = e.target.closest('a[href^="#"]');
  if (sprung && nav.classList.contains('show')) {
    handymenue(false, false);
  }
}

if (nav && drawer) {
  nav.addEventListener('click', klick);

  if (backdrop) {
    backdrop.addEventListener('click', () => schliesse(false));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') {
      return;
    }
    if (nav.classList.contains('show') && !gross.matches) {
      handymenue(false, true);
    } else if (!drawer.hidden) {
      schliesse(true);
    }
  });

  document.addEventListener('click', (e) => {
    if (!drawer.hidden && gross.matches && !nav.contains(e.target)) {
      schliesse(false);
    }
  });

  window.addEventListener('resize', () => {
    if (!drawer.hidden) {
      platziere();
    }
  });

  gross.addEventListener('change', () => {
    schliesse(false);
    handymenue(false, false);
    suche(false, false);
  });
}

// ---------------------------------------------------------------------------
// Handymenü (Design System: «Mobile Menu», Entscheide 3.2 und 3.5 A vom 09.12.2026): Der Burger öffnet das Menü
// über dem ganzen Bildschirm unter dem Kopf. Die Top-Bar schiebt sich weg, das Logo blendet aus, die Seite
// dahinter scrollt nicht mit und ist für Tastatur und Screenreader gesperrt (inert). Escape schliesst.
// Suche (Entscheid 3.4 A): Die Lupe im Kopf öffnet das Suchfeld unter dem Kopf über die ganze Breite.
// ---------------------------------------------------------------------------
const burger = document.querySelector('.bund-burger');
const kopf = document.querySelector('.bund-header');
const topbar = document.querySelector('.bund-topbar');
const seite = document.querySelector('.layout-wrapper');
const sprunglink = document.querySelector('.bund-skip-link');
const suchknopf = document.querySelector('.bund-suchknopf');
const sucheMobil = document.getElementById('bund-suche-mobil');

/**
 * Hält die Masse für das Handymenü aktuell (Höhe der Top-Bar und des Kopfs).
 */
function menuemasse() {
  const html = document.documentElement;
  if (topbar) {
    html.style.setProperty('--bund-topbar-hoehe', `${topbar.offsetHeight}px`);
  }
  if (kopf) {
    html.style.setProperty('--bund-kopf-hoehe', `${kopf.offsetHeight}px`);
  }
}

/**
 * Öffnet oder schliesst das Suchfeld unter dem Kopf (Handy und Tablet).
 * @param {boolean} offen Suchfeld öffnen
 * @param {boolean} fokus beim Schliessen den Fokus auf die Lupe zurücksetzen
 */
function suche(offen, fokus) {
  if (!suchknopf || !sucheMobil) {
    return;
  }
  const feld = sucheMobil.querySelector('input');
  if (!offen && feld && window.bootstrap) {
    const treffer = window.bootstrap.Popover.getInstance(feld);
    if (treffer) {
      treffer.hide();
    }
  }
  sucheMobil.hidden = !offen;
  suchknopf.setAttribute('aria-expanded', String(offen));
  if (offen) {
    if (nav && nav.classList.contains('show')) {
      handymenue(false, false);
    }
    if (feld) {
      feld.focus();
    }
  } else if (fokus) {
    suchknopf.focus();
  }
}

/**
 * Öffnet oder schliesst das Handymenü.
 * @param {boolean} offen Menü öffnen
 * @param {boolean} fokus beim Schliessen den Fokus auf den Burger zurücksetzen
 */
function handymenue(offen, fokus) {
  if (!nav || !burger) {
    return;
  }
  const html = document.documentElement;
  if (offen) {
    suche(false, false);
    if (behoerdenTafel && !behoerdenTafel.hidden) {
      behoerden(false, false);
    }
    menuemasse();
    window.scrollTo(0, 0);
  }
  nav.classList.toggle('show', offen);
  html.classList.toggle('bund-menue-offen', offen);
  burger.setAttribute('aria-expanded', String(offen));
  [seite, topbar, sprunglink].forEach((bereich) => {
    if (bereich) {
      bereich.inert = offen;
    }
  });
  if (offen) {
    menuemasse();
  } else {
    if (drawer) {
      schliesse(false);
    }
    if (fokus) {
      burger.focus();
    }
  }
}

if (burger && nav) {
  burger.addEventListener('click', () => handymenue(!nav.classList.contains('show'), false));
  window.addEventListener('resize', () => {
    if (nav.classList.contains('show')) {
      menuemasse();
    }
  });
}

if (suchknopf && sucheMobil) {
  suchknopf.addEventListener('click', () => suche(sucheMobil.hidden, false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !sucheMobil.hidden) {
      suche(false, true);
    }
  });
}

// ---------------------------------------------------------------------------
// Tafel «Alle Schweizer Bundesbehörden» unter der Top-Bar (Design System: «top-bar__drawer»).
// Ohne JavaScript führt der Eintrag direkt auf admin.ch.
// ---------------------------------------------------------------------------
const behoerdenLink = document.querySelector('[data-bund-behoerden]');
const behoerdenTafel = document.getElementById('bund-behoerden');

/**
 * Öffnet oder schliesst die Tafel der Bundesbehörden.
 * @param {boolean} offen Tafel öffnen
 * @param {boolean} fokus Fokus verschieben (in die Tafel bzw. zurück auf den Eintrag der Top-Bar)
 */
function behoerden(offen, fokus) {
  behoerdenTafel.hidden = !offen;
  behoerdenLink.setAttribute('aria-expanded', String(offen));
  if (!fokus) {
    return;
  }
  if (offen) {
    const erstes = behoerdenTafel.querySelector('a');
    if (erstes) {
      erstes.focus();
    }
  } else {
    behoerdenLink.focus();
  }
}

if (behoerdenLink && behoerdenTafel) {
  behoerdenLink.addEventListener('click', (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) {
      return;
    }
    e.preventDefault();
    behoerden(behoerdenTafel.hidden, e.detail === 0);
  });

  behoerdenTafel.querySelector('.bund-behoerden__close').addEventListener('click', () => behoerden(false, true));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !behoerdenTafel.hidden) {
      behoerden(false, true);
    }
  });
}

// ---------------------------------------------------------------------------
// Knopf «Nach oben» unten rechts (Design System: «Back to top»): erscheint, sobald der erste
// Bildschirm verlassen ist. Mit der Tastatur bedient, springt der Fokus an den Seitenanfang.
// Ist der Fussbereich im Bild, bleibt der Knopf über ihm stehen und verdeckt keine Links.
// ---------------------------------------------------------------------------
const nachOben = document.querySelector('.bund-nach-oben');
const nachObenFuss = document.querySelector('.bund-footer');

/**
 * Zeigt den Knopf erst unterhalb des ersten Bildschirms und hält ihn über dem Fussbereich.
 */
function nachObenZeigen() {
  nachOben.hidden = window.scrollY < window.innerHeight * 0.8;
  if (nachObenFuss) {
    const imBild = Math.max(0, Math.round(window.innerHeight - nachObenFuss.getBoundingClientRect().top));
    nachOben.style.setProperty('--nach-oben-fuss', `${imBild}px`);
  }
}

if (nachOben) {
  window.addEventListener('scroll', nachObenZeigen, { passive: true });
  window.addEventListener('resize', nachObenZeigen);
  nachObenZeigen();
  nachOben.addEventListener('click', (e) => {
    const ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: ruhig ? 'auto' : 'smooth' });
    if (e.detail === 0) {
      const anfang = document.querySelector('.bund-header a');
      if (anfang) {
        anfang.focus({ preventScroll: true });
      }
    }
  });
}

// ---------------------------------------------------------------------------
// Drucken und «Als PDF speichern»: eingeklappte Abschnitte (<details>) vorübergehend öffnen, damit ihr
// Text mitgedruckt wird; danach wieder schliessen. Das Kodierungshandbuch druckt mit eigenen Regeln.
// ---------------------------------------------------------------------------
const fuerDruckGeoeffnet = [];

window.addEventListener('beforeprint', () => {
  document.querySelectorAll('.td-content details:not([open])').forEach((abschnitt) => {
    if (abschnitt.closest('.khb')) {
      return;
    }
    abschnitt.open = true;
    fuerDruckGeoeffnet.push(abschnitt);
  });
});

window.addEventListener('afterprint', () => {
  fuerDruckGeoeffnet.splice(0).forEach((abschnitt) => {
    abschnitt.open = false;
  });
});

// ---------------------------------------------------------------------------
// Sprachwahl (Language Switcher des Design Systems, Entscheid 2.1 A vom 09.12.2026): Mit der Maus wechselt die
// Seite beim Auswählen. Mit der Tastatur ändern Pfeil- und Buchstabentasten nur die Auswahl; die Seite wechselt
// erst mit Enter (WCAG 3.2.2). Wer das Feld ohne Enter verlässt, behält die aktuelle Sprache.
// Der Wechsel läuft über einen Link, damit er sich wie jeder andere Link verhält (auch in der Vorschau).
// ---------------------------------------------------------------------------
const sprachwahl = document.getElementById('bund-lang-select');

if (sprachwahl) {
  const aktuell = sprachwahl.selectedIndex;
  let perTastatur = false;

  const wechsle = () => {
    const option = sprachwahl.options[sprachwahl.selectedIndex];
    if (!option || option.disabled || !option.value || sprachwahl.selectedIndex === aktuell) {
      return;
    }
    const link = document.createElement('a');
    // Auf der Trefferseite der Suche bleibt der Suchbegriff (?q=…) beim Sprachwechsel erhalten.
    let suche = '';
    if (document.getElementById('bund-suche-seite')) {
      suche = typeof window.__vzSuche === 'string' ? window.__vzSuche : window.location.search;
    }
    link.href = option.value + suche;
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  sprachwahl.addEventListener('pointerdown', () => {
    perTastatur = false;
  });
  sprachwahl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      wechsle();
    } else if (e.key !== 'Tab' && e.key !== 'Shift') {
      perTastatur = true;
    }
  });
  sprachwahl.addEventListener('change', () => {
    if (!perTastatur) {
      wechsle();
    }
  });
  sprachwahl.addEventListener('blur', () => {
    perTastatur = false;
    sprachwahl.selectedIndex = aktuell;
  });
}
