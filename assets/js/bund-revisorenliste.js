// Revisorenliste: Suchfeld und Sprachfilter über der Tabelle.
// Ohne JavaScript bleibt die ganze Liste sichtbar und die Filterfelder bleiben verborgen.

/**
 * Text für den Vergleich vereinheitlichen: Kleinbuchstaben, ohne Akzente («Genève» = «geneve»)
 * @param {string} text - Text
 * @returns {string} vereinheitlichter Text
 */
const normalisieren = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

document.querySelectorAll('[data-bund-rl]').forEach((liste) => {
  const filter = liste.querySelector('.bund-rl__filter');
  const feld = liste.querySelector('.bund-rl__suche');
  const sprache = liste.querySelector('.bund-rl__sprache');
  const anzahl = liste.querySelector('[data-bund-rl-anzahl]');
  const leer = liste.querySelector('.bund-rl__leer');
  const zeilen = [...liste.querySelectorAll('tbody tr')];
  if (!filter || !feld || !sprache || !anzahl || !zeilen.length) {
    return;
  }
  const texte = zeilen.map((zeile) => normalisieren(zeile.textContent));
  const total = zeilen.length;

  const anwenden = () => {
    const begriffe = normalisieren(feld.value).split(/\s+/).filter(Boolean);
    const code = sprache.value;
    let gezeigt = 0;
    zeilen.forEach((zeile, i) => {
      const sprachen = (zeile.dataset.sprachen || '').split(' ');
      const passt = begriffe.every((b) => texte[i].includes(b)) && (!code || sprachen.includes(code));
      zeile.hidden = !passt;
      if (passt) {
        gezeigt += 1;
      }
    });
    anzahl.textContent = gezeigt === total
      ? `${total} ${anzahl.dataset.eintraege}`
      : `${gezeigt} ${anzahl.dataset.von} ${total} ${anzahl.dataset.eintraegeVon}`;
    if (leer) {
      leer.hidden = gezeigt > 0;
    }
  };

  filter.hidden = false;
  feld.addEventListener('input', anwenden);
  sprache.addEventListener('change', anwenden);

  // Ein Buchstabe der Leiste zeigt wieder die ganze Liste, damit das Sprungziel sichtbar ist
  liste.querySelectorAll('.bund-alphabet a').forEach((link) => {
    link.addEventListener('click', () => {
      if (feld.value || sprache.value) {
        feld.value = '';
        sprache.value = '';
        anwenden();
      }
    });
  });
});
