# Vorlagen für neue Seiten der Aktualisierungen

Dieser Ordner wird nicht veröffentlicht. Er enthält je Kapitel und Sprache eine kommentierte
Vorlage für neue Jahres- und Registerseiten.

## So geht's (auch im GitHub-Webeditor)

1. Vorlage öffnen, Inhalt kopieren.
2. Im Ordner `content/<sprache>/Neuerungen/…` die neue Datei anlegen («Add file» › «Create new file»).
   Der Dateipfad steht in der Vorlage in der Zeile `# Ablage:` – der Dateiname ist immer `_index.md`.
3. Inhalt einfügen und alle Platzhalter ersetzen: `JJJJ` (Jahr), `TT.MM.JJJJ` (Datum des Inkrafttretens).
4. Die Zeilen mit `# VORLAGE`, `# Ablage` und `# JJJJ = …` dürfen stehen bleiben oder gelöscht werden;
   die Hinweise `<!-- … -->` im Text erscheinen nicht auf der Website.
5. Dasselbe für FR und IT.

## Vorlagen

| Kapitel                         | Jahres- bzw. Versionsseite         | Register                               |
| ------------------------------- | ---------------------------------- | -------------------------------------- |
| Allgemeine Informationen        | `allgemeine-informationen_jahr_*`  | `allgemeine-informationen_register_*`  |
| Aktualisierungen zum KHB        | `kodierungshandbuch_jahr_*`        | `kodierungshandbuch_register_*`        |
| Aktualisierungen zur CHOP       | `chop_jahr_*` (Tabelle, keine Register) | –                                 |
| Aktualisierungen zur ICD-10-GM  | `icd-10-gm_version_*`              | `icd-10-gm_register_*`                 |

## Regeln für die Angaben im Seitenkopf

| Angabe   | Jahres- bzw. Versionsseite            | Register 01.01. | Register 01.07. |
| -------- | ------------------------------------- | --------------- | --------------- |
| `title`  | z. B. «CHOP 2028»                     | «01.01.2028»    | «01.07.2028»    |
| `slug`   | Jahr, z. B. `2028`                    | `2028a`         | `2028b`         |
| `weight` | minus Jahr, z. B. `-2028` (zuoberst)  | `1`             | `2`             |

- Register ohne Aktualisierungen: Titel mit «Ø», z. B. «01.07.2028 Ø».
- Beim Vorjahr den Titel um die Gültigkeit ergänzen, z. B. «CHOP 2027 (gültig vom 01.01.2027 bis 31.12.2027)», «Allgemeine Informationen 2027 (gültig vom 01.01.2027 bis 31.12.2027)» oder beim Kodierungshandbuch «2027 (gültig vom 01.01.2027 bis 31.12.2027)».
- Die Internetadresse einer Seite ergibt sich aus den Ordnernamen (z. B. `…/neuerungen/icd-10/2026/01.07.2027/`),
  nicht aus `slug`. Bestehende Ordner deshalb nie umbenennen – sonst ändert sich die Adresse, und Links und
  Lesezeichen führen ins Leere. `slug` wird der Einheitlichkeit halber nach dem Muster oben gesetzt.

## Legende und Markierungen

- `{{< legende >}}` setzt die Legende in der Sprache der Seite ein
  (DE «Legende: Neuerungen in grün, Löschungen in rot», FR «Légende : …», IT «Legenda: …»).
- Neuerungen im Text: `<ins class="neu">neuer Text</ins>` (grün).
- Löschungen: `<del>gelöschter Text</del>` (rot, durchgestrichen).

## Arbeitshilfen in Visual Studio Code

Beim Öffnen des Ordners `handbuch` in Visual Studio Code stehen Textbausteine und Befehle bereit
(Dateien `.vscode/bfs.code-snippets` und `.vscode/tasks.json`).

**Textbausteine:** In einer `.md`-Datei das Kürzel tippen und mit Tab oder Enter übernehmen; mit Tab
von Feld zu Feld springen. Um markierten Text zu umschliessen: Ctrl + Shift + P › «Snippet einfügen».

| Kürzel | Fügt ein |
| --- | --- |
| `neu`, `geloescht`, `ersetzt` | Markierung grün, rot oder beides |
| `legende`, `druckknopf`, `markdown`, `kommentar` | Bausteine |
| `kopf-register`, `kopf-jahr` | Seitenkopf |
| `icd-leer-de`, `-fr`, `-it` | Satz für ein ICD-Register «Ø» |
| `faq-de`, `faq-fr`, `faq-it` | Neue FAQ mit Tabelle in der Sprache der Datei |
| `faq-fassung-de`, `-fr`, `-it` | Neue Fassung grün, bisherige Fassung rot durchgestrichen |
| `chop-zeile-de`, `-fr`, `-it` | Zeile der Tabelle «Aktualisierungen zur CHOP» |
| `khb-zeile`, `khb-abschnitt-de`, `-fr`, `-it` | Übersichtszeile und Abschnitt im KHB-Register |
| `link-extern`, `link-intern`, `bild`, `aufklappbar`, `kode` | Links, Bild, aufklappbarer Abschnitt, Kode mit Titel |

**Befehle:** Menü «Terminal» › «Aufgabe ausführen»: «Vorschau starten», «Vorschau im Browser öffnen»,
«Website prüfen», «Inhalte prüfen (schnell)». Gefundene Fehler erscheinen zusätzlich unter «Probleme»
(Ctrl + Shift + M); ein Klick öffnet die Datei an der richtigen Zeile.

**Ohne Visual Studio Code:** Doppelklick auf `Vorschau-starten.cmd` bzw. `Website-pruefen.cmd` im Hauptordner.
