/* global process */
// Prüft im fertig gebauten Website-Ordner alle internen Links und Sprungmarken (#…).
// Aufruf: node .github/scripts/interne-links.mjs <ordner> <baseURL>
//   z. B. node .github/scripts/interne-links.mjs public https://www.medical-classifications.bfs.admin.ch/
// Ergebnis: Liste der Links, die ins Leere führen; Exit-Code 1, sobald einer gefunden wird.
import { readdirSync, readFileSync, existsSync, statSync } from 'node:fs';
import { join, posix } from 'node:path';

const [ordner = 'public', baseURL = '/'] = process.argv.slice(2);
const basis = new URL(baseURL, 'http://lokal/');
const basisPfad = basis.pathname.endsWith('/') ? basis.pathname : `${basis.pathname}/`;
const eigeneHosts = new Set([basis.host, 'lokal']);

/**
 * Alle HTML-Dateien eines Ordners (rekursiv)
 * @param {string} dir - Ordner
 * @returns {string[]} Pfade
 */
function htmlDateien(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    if (e.isDirectory()) {
      return htmlDateien(p);
    }
    return e.name.endsWith('.html') ? [p] : [];
  });
}

const idCache = new Map();
/**
 * Sprungziele (id und name) einer HTML-Datei
 * @param {string} datei - Pfad
 * @returns {Set<string>} Ziele
 */
function ziele(datei) {
  if (!idCache.has(datei)) {
    const html = readFileSync(datei, 'utf8');
    const ids = new Set();
    for (const m of html.matchAll(/\s(?:id|name)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      ids.add(m[1] ?? m[2] ?? m[3]);
    }
    idCache.set(datei, ids);
  }
  return idCache.get(datei);
}

/**
 * Datei zu einem Pfad der Website
 * @param {string} pfad - URL-Pfad ohne Basispfad
 * @returns {string|null} Datei oder null
 */
function zielDatei(pfad) {
  const roh = join(ordner, decodeURIComponent(pfad));
  const kandidaten = pfad.endsWith('/') ? [join(roh, 'index.html')] : [roh, join(roh, 'index.html'), `${roh}.html`];
  return kandidaten.find((k) => existsSync(k) && statSync(k).isFile()) || null;
}

const fehler = [];
let geprueft = 0;
const seiten = htmlDateien(ordner);
for (const datei of seiten) {
  // Skripte nicht prüfen: dort stehen Links als Programmtext (z. B. '#' + id)
  const html = readFileSync(datei, 'utf8').replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  const seitenPfad = `/${posix.relative(ordner, datei.split('\\').join('/'))}`;
  for (const m of html.matchAll(/\s(href|src)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
    const roh = (m[2] ?? m[3] ?? m[4]).replace(/&amp;/g, '&');
    if (!roh || /^(mailto:|tel:|javascript:|data:|#$)/i.test(roh)) {
      continue;
    }
    let url;
    try {
      url = new URL(roh, `http://lokal${basisPfad}${seitenPfad.slice(1)}`);
    } catch {
      continue;
    }
    if (!eigeneHosts.has(url.host)) {
      continue;
    }
    let pfad = url.pathname;
    if (!pfad.startsWith(basisPfad)) {
      fehler.push(`${seitenPfad}: ${roh} (ausserhalb der Website)`);
      continue;
    }
    pfad = pfad.slice(basisPfad.length);
    geprueft += 1;
    const ziel = roh.startsWith('#') ? datei : zielDatei(pfad || '/');
    if (!ziel) {
      fehler.push(`${seitenPfad}: ${roh} (Seite fehlt)`);
      continue;
    }
    // Das Kodierungshandbuch verwendet «#Seite@Stelle»: beide Teile müssen als Sprungziel existieren
    const anker = decodeURIComponent(url.hash.slice(1)).split('@').filter(Boolean);
    if (ziel.endsWith('.html') && anker.some((a) => !ziele(ziel).has(a))) {
      fehler.push(`${seitenPfad}: ${roh} (Sprungmarke fehlt)`);
    }
  }
}

process.stdout.write(`Interne Links: ${geprueft} geprüft in ${seiten.length} Seiten, ${fehler.length} Fehler\n`);
if (fehler.length) {
  process.stdout.write(`${fehler.map((f) => `  ${f}`).join('\n')}\n`);
  process.exit(1);
}
