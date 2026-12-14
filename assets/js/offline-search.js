/* global lunr */
// Suche der Website (ersetzt die Offlinesuche von Docsy; Lunr-Index je Sprache, assets/json/offline-search-index.json).
// Ursprünglich nach dem Code von Matt Walters https://www.mattwalters.net/posts/2018-03-28-hugo-and-lunr/
//
// Entscheide 6.4 und 6.5 A vom 10.12.2026 (Trefferseite wie «Search Results» des Design Systems):
// - Die Eingabetaste im Suchfeld des Kopfs (auch im Feld unter dem Kopf auf dem Handy) öffnet die Trefferseite der
//   Sprache mit dem Suchbegriff (…/suche/?q=…, FR …/recherche/, IT …/ricerca/).
// - Die Trefferseite (layouts/docs/suche.html) lädt den Index, sucht, zeigt die Anzahl und die Treffer als Liste
//   (Bereich, Titel als Link, Auszug mit markiertem Suchwort) und setzt den Fokus auf die Anzahl: Screenreader lesen
//   sie vor, der erste Treffer ist einen Tab entfernt. Eine neue Suche auf der Seite ändert die Adresse (Zurück geht).
// - In der Vorschau-Datei (eine Datei für die ganze Website) gibt es keine Adressen mit «?q=»: Dort liefert die
//   Vorschau den Suchbegriff (window.__vzSuche), den Index (window.__VZ_IDX) und den Seitenwechsel (window.__vzGo).

(function () {
  'use strict';

  /**
   * Entfernt Satzzeichen am Wortanfang und -ende; Buchstaben mit Umlaut oder Akzent bleiben erhalten
   * (der Trimmer von Lunr kennt nur a–z und schnitt z. B. «über» zu «ber»).
   * @param {string} text - Wort
   * @returns {string} Wort ohne Satzzeichen am Rand
   */
  function ohneRand(text) {
    return text.replace(/^[^\p{L}\p{N}*]+|[^\p{L}\p{N}*]+$/gu, '');
  }

  /**
   * Lunr-Pipeline-Funktion mit ohneRand()
   * @param {object} token - Lunr-Token
   * @returns {object} bereinigtes Token
   */
  function trimmerUnicode(token) {
    return token.update((s) => ohneRand(s));
  }

  /**
   * Öffnet eine Seite der Website (in der Vorschau-Datei über die Vorschau).
   * @param {string} ziel - Adresse, z. B. /de/suche/?q=Stent
   */
  function geheZu(ziel) {
    if (typeof window.__vzGo === 'function') {
      window.__vzGo(ziel);
    } else {
      window.location.assign(ziel);
    }
  }

  // Erst nach dem Laden der Seite starten: Lunr wird mit «defer» geladen.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  /**
   * Suchfelder und Trefferseite einrichten
   */
  function start() {
  // ---------------------------------------------------------------------------
  // Suchfeld im Kopf: Eingabetaste öffnet die Trefferseite
  // ---------------------------------------------------------------------------
    document.querySelectorAll('.td-search input[data-suchseite]').forEach((feld) => {
      feld.addEventListener('keydown', (ereignis) => {
        if (ereignis.key !== 'Enter' || ereignis.isComposing) {
          return;
        }
        ereignis.preventDefault();
        const begriff = feld.value.trim();
        if (begriff) {
          geheZu(`${feld.dataset.suchseite}?q=${encodeURIComponent(begriff)}`);
        }
      });
    });

    // ---------------------------------------------------------------------------
    // Trefferseite
    // ---------------------------------------------------------------------------
    const seitenFeld = document.getElementById('bund-suche-seite');
    const bereich = document.querySelector('.bund-treffer');
    if (!seitenFeld || !bereich || typeof lunr === 'undefined') {
      return;
    }
    const formular = seitenFeld.form;
    const anzahl = bereich.querySelector('.bund-treffer__anzahl');
    const tipp = bereich.querySelector('.bund-treffer__tipp');
    const liste = bereich.querySelector('.bund-treffer__liste');
    const texte = bereich.dataset;
    const hoechstens = Number(seitenFeld.dataset.offlineSearchMaxResults) || 100;
    const sprache = document.documentElement.lang || 'de';

    let index = null;
    const eintraege = new Map();

    /**
     * Suchbegriff aus der Adresse (?q=…)
     * @returns {string} Suchbegriff
     */
    function begriffAusAdresse() {
      const suche = typeof window.__vzSuche === 'string' ? window.__vzSuche : window.location.search;
      return (new URLSearchParams(suche).get('q') || '').trim();
    }

    /**
     * Text mit Platzhaltern {n} und {q}
     * @param {string} vorlage - Text aus den Übersetzungen
     * @param {number} n - Anzahl
     * @param {string} q - Suchbegriff
     * @returns {string} Text
     */
    function text(vorlage, n, q) {
      return vorlage.replace('{n}', String(n)).replace('{q}', q);
    }

    /**
     * Wörter des Suchbegriffs (wie für die Suche zerlegt, ohne Satzzeichen und *)
     * @param {string} q - Suchbegriff
     * @returns {string[]} Wörter
     */
    function woerter(q) {
      return lunr.tokenizer(q.toLowerCase()).map((t) => ohneRand(t.toString()).replace(/\*/g, '')).filter(Boolean);
    }

    /**
     * Regulärer Ausdruck für Wortanfänge der Suchwörter
     * @param {string[]} liste - Wörter
     * @returns {RegExp} Ausdruck (Gruppe 1: Zeichen davor, Gruppe 2: Treffer)
     */
    function wortanfang(liste) {
      const teile = liste.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
      return new RegExp(`(^|[^\\p{L}\\p{N}])(${teile.join('|')})`, 'giu');
    }

    /**
     * Auszug um die erste Fundstelle, an Wortgrenzen gekürzt
     * @param {string} body - Text des Eintrags
     * @param {string[]} liste - Suchwörter
     * @returns {string} Auszug oder leer
     */
    function auszug(body, liste) {
      if (!body || !liste.length) {
        return '';
      }
      const re = wortanfang(liste);
      const fund = re.exec(body);
      if (!fund) {
        return '';
      }
      const stelle = fund.index + fund[1].length;
      let anfang = Math.max(0, stelle - 90);
      let ende = Math.min(body.length, stelle + 140);
      if (anfang > 0) {
        const leer = body.indexOf(' ', anfang);
        anfang = leer > -1 && leer < stelle ? leer + 1 : anfang;
      }
      if (ende < body.length) {
        const leer = body.lastIndexOf(' ', ende);
        ende = leer > stelle ? leer : ende;
      }
      return `${anfang > 0 ? '… ' : ''}${body.slice(anfang, ende)}${ende < body.length ? ' …' : ''}`;
    }

    /**
     * Hängt Text an ein Element an und markiert die Suchwörter (<mark>)
     * @param {Element} ziel - Element
     * @param {string} inhalt - Text
     * @param {string[]} liste - Suchwörter
     */
    function mitMarkierung(ziel, inhalt, liste) {
      const re = wortanfang(liste);
      let pos = 0;
      let fund = re.exec(inhalt);
      while (fund) {
        const start = fund.index + fund[1].length;
        ziel.append(inhalt.slice(pos, start));
        const mark = document.createElement('mark');
        mark.textContent = fund[2];
        ziel.append(mark);
        pos = start + fund[2].length;
        fund = re.exec(inhalt);
      }
      ziel.append(inhalt.slice(pos));
    }

    /**
     * Ergänzt die Abfrage um die Wörter des Suchbegriffs (ganzes Wort stark, Wortanfang schwächer gewichtet)
     * @param {object} abfrage - Lunr-Abfrage
     * @param {string} q - Suchbegriff
     */
    function abfrageMit(abfrage, q) {
      lunr.tokenizer(q.toLowerCase()).forEach((token) => {
        const wort = ohneRand(token.toString());
        if (!wort) {
          return;
        }
        if (wort.includes('*')) {
          abfrage.term(wort, {
            wildcard: lunr.Query.wildcard.LEADING | lunr.Query.wildcard.TRAILING,
            boost: 10,
            usePipeline: false,
          });
        } else {
          abfrage.term(wort, { boost: 100, usePipeline: false });
          // Wortanfang genügt («Seps» findet «Sepsis»)
          abfrage.term(wort, { wildcard: lunr.Query.wildcard.TRAILING, boost: 10, usePipeline: false });
        }
      });
    }

    /**
     * Sucht und zeigt die Treffer
     * @param {string} q - Suchbegriff
     * @param {boolean} fokus - Fokus auf die Anzahl setzen
     */
    function suchen(q, fokus) {
      liste.replaceChildren();
      tipp.hidden = true;
      if (!q) {
        anzahl.textContent = texte.textLeer;
        return;
      }
      let treffer;
      try {
        treffer = index.query((abfrage) => abfrageMit(abfrage, q)).slice(0, hoechstens);
      } catch {
        // Ungültige Eingabe für Lunr (z. B. nur «:»): keine Treffer
        treffer = [];
      }
      const such = woerter(q);
      treffer.forEach((t) => {
        const e = eintraege.get(t.ref);
        const li = document.createElement('li');
        li.className = 'bund-treffer__eintrag';
        const div = document.createElement('div');
        div.className = 'bund-treffer__inhalt';
        if (e.pfad && e.pfad.length) {
          const pfad = document.createElement('p');
          pfad.className = 'bund-treffer__pfad';
          pfad.textContent = e.pfad.join(' › ');
          div.append(pfad);
        }
        const titel = document.createElement('h2');
        titel.className = 'bund-treffer__titel';
        const link = document.createElement('a');
        link.className = 'bund-treffer__link';
        link.href = t.ref;
        link.textContent = e.title;
        titel.append(link);
        div.append(titel);
        const kurz = e.ohneauszug ? '' : auszug(e.body, such);
        if (kurz) {
          const p = document.createElement('p');
          p.className = 'bund-treffer__auszug';
          mitMarkierung(p, kurz, such);
          div.append(p);
        }
        li.append(div);
        liste.append(li);
      });
      const n = treffer.length;
      anzahl.textContent = text(n === 0 ? texte.textKeine : n === 1 ? texte.textEins : texte.textMehr, n, q);
      tipp.hidden = n > 0;
      if (fokus) {
        anzahl.focus();
      }
    }

    /**
     * Baut den Index der Sprache
     * @param {object[]} daten - Einträge aus offline-search-index.<sprache>.json
     */
    function baueIndex(daten) {
      index = lunr(function () {
      // Deutsch, Französisch, Italienisch: ohne englischen Wortstamm (aus «Sepsis» wurde «sepsi», die Suche
      // fand das Wort nicht mehr) und mit einem Trimmer, der Umlaute und Akzente als Buchstaben behandelt
        if (!lunr.Pipeline.registeredFunctions.trimmerUnicode) {
          lunr.Pipeline.registerFunction(trimmerUnicode, 'trimmerUnicode');
        }
        this.pipeline.reset();
        this.pipeline.add(trimmerUnicode);
        this.searchPipeline.reset();
        this.ref('ref');
        this.field('title', { boost: 5 });
        this.field('categories', { boost: 3 });
        this.field('tags', { boost: 3 });
        this.field('description', { boost: 2 });
        this.field('body');
        daten.filter((d) => d.ref.startsWith(`/${sprache}/`)).forEach((d) => {
          this.add(d);
          eintraege.set(d.ref, d);
        });
      });
    }

    const begriff = begriffAusAdresse();
    seitenFeld.value = begriff;
    anzahl.textContent = begriff ? texte.textLaedt : texte.textLeer;

    const laden = window.__VZ_IDX
      ? Promise.resolve(window.__VZ_IDX)
      : fetch(seitenFeld.dataset.offlineSearchIndexJsonSrc).then((antwort) => antwort.json());
    laden.then((daten) => {
      baueIndex(daten);
      suchen(begriffAusAdresse(), Boolean(begriffAusAdresse()));
    });

    formular.addEventListener('submit', (ereignis) => {
      ereignis.preventDefault();
      const q = seitenFeld.value.trim();
      const ziel = `${texte.seite}${q ? `?q=${encodeURIComponent(q)}` : ''}`;
      if (typeof window.__vzGo === 'function') {
        window.__vzGo(ziel);
        return;
      }
      window.history.pushState(null, '', ziel);
      if (index) {
        suchen(q, true);
      }
    });

    window.addEventListener('popstate', () => {
      const q = begriffAusAdresse();
      seitenFeld.value = q;
      if (index) {
        suchen(q, true);
      }
    });
  }
}());
