/* global process */
// Prüft die Inhaltsdateien (Ordner content) auf Fehler, die Hugo selbst nicht meldet:
//   1. Jede Markierung <ins …> bzw. <del …> ist wieder geschlossen (</ins>, </del>).
//   2. Jede Datei hat einen Seitenkopf mit Titel.
//   3. Jede Seite gibt es in allen drei Sprachen (content/de, content/fr, content/it).
//   4. slug und weight sind in allen drei Sprachen gleich.
//   5. Register mit «Ø» im Titel enthalten keine Neuerungen.
//   Seiten im Entwurf (draft: true) werden als Hinweis aufgelistet: Sie erscheinen online nicht.
// Aufruf: node .github/scripts/inhalte-pruefen.mjs   (oder: npm run pruefen:inhalte)
// Ergebnis: je Fund eine Zeile «Datei:Zeile: Fehler|Warnung|Hinweis: Text»; Exit-Code 1, sobald ein Fehler gefunden wird.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const WURZEL = 'content';
const SPRACHEN = ['de', 'fr', 'it'];
const ART_REIHENFOLGE = { Fehler: 0, Warnung: 1, Hinweis: 2 };

/** @type {{datei: string, zeile: number, art: string, text: string}[]} */
const funde = [];

/**
 * Einen Fund festhalten
 * @param {string} datei - Pfad der Datei
 * @param {number} zeile - Zeilennummer (ab 1)
 * @param {string} art - Fehler, Warnung oder Hinweis
 * @param {string} text - Beschreibung
 */
function melde(datei, zeile, art, text) {
  funde.push({ datei: datei.split(sep).join('/'), zeile, art, text });
}

/**
 * Alle Markdown-Dateien eines Ordners (rekursiv)
 * @param {string} dir - Ordner
 * @returns {string[]} Pfade
 */
function mdDateien(dir) {
  if (!existsSync(dir)) {
    return [];
  }
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      return mdDateien(p);
    }
    return e.name.endsWith('.md') ? [p] : [];
  });
}

/**
 * HTML-Kommentare durch Leerzeichen ersetzen (Zeilennummern bleiben gleich)
 * @param {string} text - Dateiinhalt
 * @returns {string} Inhalt ohne Kommentare
 */
function ohneKommentare(text) {
  return text.replace(/<!--[\s\S]*?-->/g, (k) => k.replace(/[^\n]/g, ' '));
}

/**
 * Zeilennummer zu einer Position im Text
 * @param {string} text - Dateiinhalt
 * @param {number} pos - Position
 * @returns {number} Zeilennummer (ab 1)
 */
function zeileVon(text, pos) {
  let n = 1;
  for (let i = 0; i < pos; i += 1) {
    if (text.charCodeAt(i) === 10) {
      n += 1;
    }
  }
  return n;
}

/**
 * Seitenkopf lesen (einfache Angaben «name: wert»)
 * @param {string} text - Dateiinhalt
 * @returns {{kopf: Object<string, string>, ende: number}|null} Angaben und Länge des Kopfs in Zeichen
 */
function seitenkopf(text) {
  const m = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/.exec(text);
  if (!m) {
    return null;
  }
  const kopf = {};
  for (const zeile of m[1].split(/\r?\n/)) {
    const t = /^([A-Za-z_]+):\s*(.*)$/.exec(zeile);
    if (!t) {
      continue;
    }
    let wert = t[2];
    if (wert.startsWith('"')) {
      const e = wert.indexOf('"', 1);
      wert = e > 0 ? wert.slice(1, e) : wert;
    } else {
      wert = wert.replace(/\s+#.*$/, '').trim();
    }
    kopf[t[1]] = wert;
  }
  return { kopf, ende: m[0].length };
}

/**
 * Prüft, ob jede Markierung <ins>/<del> geschlossen ist
 * @param {string} datei - Pfad
 * @param {string} text - Inhalt ohne Kommentare
 */
function pruefeMarkierungen(datei, text) {
  const stapel = [];
  const muster = /<(\/?)(ins|del)(?=[\s>])[^>]*>/g;
  let m;
  while ((m = muster.exec(text)) !== null) {
    const zeile = zeileVon(text, m.index);
    const tag = m[2];
    if (m[1] === '') {
      stapel.push({ tag, zeile });
      continue;
    }
    const offen = stapel.pop();
    if (!offen) {
      melde(datei, zeile, 'Fehler', `</${tag}> ohne vorangehendes <${tag}>`);
    } else if (offen.tag !== tag) {
      melde(datei, zeile, 'Fehler', `</${tag}> schliesst das <${offen.tag}> aus Zeile ${offen.zeile} – dort fehlt </${offen.tag}>`);
    }
  }
  for (const offen of stapel) {
    melde(datei, offen.zeile, 'Fehler', `<${offen.tag}> wird nicht geschlossen – </${offen.tag}> fehlt (sonst bleibt der Rest der Seite ${offen.tag === 'ins' ? 'grün' : 'rot'})`);
  }
}

/** @type {Map<string, Object<string, {kopf: Object<string, string>}>>} */
const seiten = new Map();
let anzahl = 0;

for (const sprache of SPRACHEN) {
  const basis = join(WURZEL, sprache);
  for (const datei of mdDateien(basis)) {
    anzahl += 1;
    const roh = readFileSync(datei, 'utf8');
    const text = ohneKommentare(roh);
    const sk = seitenkopf(roh);
    if (!sk) {
      melde(datei, 1, 'Fehler', 'Seitenkopf fehlt – die Datei muss mit einer Zeile --- beginnen und den Kopf mit --- abschliessen');
    } else {
      if (!sk.kopf.title) {
        melde(datei, 1, 'Fehler', 'Seitenkopf ohne title');
      }
      if (sk.kopf.draft === 'true') {
        melde(datei, 1, 'Hinweis', 'Entwurf (draft: true) – erscheint nur in der lokalen Vorschau, nicht online');
      }
      const rumpf = text.slice(sk.ende);
      if ((sk.kopf.title || '').includes('Ø') && /<ins[\s>]/.test(rumpf)) {
        melde(datei, 2, 'Warnung', `Titel «${sk.kopf.title}» mit Ø, aber die Seite enthält Neuerungen – Ø entfernen?`);
      }
    }
    pruefeMarkierungen(datei, text);
    const rel = relative(basis, datei).split(sep).join('/');
    if (!seiten.has(rel)) {
      seiten.set(rel, {});
    }
    seiten.get(rel)[sprache] = { kopf: sk ? sk.kopf : {} };
  }
}

for (const [rel, je] of seiten) {
  const vorhanden = SPRACHEN.filter((s) => je[s]);
  const fehlend = SPRACHEN.filter((s) => !je[s]);
  const erste = join(WURZEL, vorhanden[0], rel);
  if (fehlend.length) {
    melde(erste, 1, 'Warnung', `Seite fehlt in ${fehlend.map((s) => s.toUpperCase()).join(' und ')} (${fehlend.map((s) => `${WURZEL}/${s}/${rel}`).join(', ')})`);
  }
  for (const angabe of ['slug', 'weight']) {
    const werte = vorhanden.map((s) => `${s.toUpperCase()} «${je[s].kopf[angabe] ?? ''}»`);
    const verschieden = new Set(vorhanden.map((s) => je[s].kopf[angabe] ?? ''));
    if (verschieden.size > 1) {
      melde(erste, 1, 'Warnung', `${angabe} ist nicht in allen Sprachen gleich: ${werte.join(', ')}`);
    }
  }
}

funde.sort((a, b) => ART_REIHENFOLGE[a.art] - ART_REIHENFOLGE[b.art] || a.datei.localeCompare(b.datei) || a.zeile - b.zeile);
for (const f of funde) {
  process.stdout.write(`${f.datei}:${f.zeile}: ${f.art}: ${f.text}\n`);
}
const zahl = (art) => funde.filter((f) => f.art === art).length;
process.stdout.write(`Inhaltsprüfung: ${anzahl} Dateien geprüft, ${zahl('Fehler')} Fehler, ${zahl('Warnung')} Warnungen, ${zahl('Hinweis')} Hinweise\n`);
if (zahl('Fehler') > 0) {
  process.exit(1);
}
