# Revisorenliste – Daten

Die drei Listen der Revisorinnen und Revisoren stehen je in einer Datei. Jede Datei gilt für alle
drei Sprachen. Die Website erzeugt daraus die Tabelle, die Buchstabenleiste, die Anzahl Einträge,
den Stand der Daten und die Quellenangabe.

| Datei          | Seite                                  |
| -------------- | -------------------------------------- |
| `swissdrg.csv` | Revisorenliste › SwissDRG (DE/FR/IT)   |
| `tarpsy.csv`   | Revisorenliste › TARPSY (DE/FR/IT)     |
| `st-reha.csv`  | Revisorenliste › ST Reha (DE/FR/IT)    |
| `stand.toml`   | Stand der Daten je Liste               |

## Eine Liste ändern

1. Die CSV-Datei in Excel öffnen (Doppelklick; Trennzeichen Semikolon).
2. Zeile ändern, einfügen oder löschen. Die Reihenfolge der Zeilen ist die Reihenfolge auf der Website
   (alphabetisch nach Name).
3. Speichern unter → Dateityp **«CSV UTF-8 (durch Trennzeichen getrennt)»**. Andere CSV-Formate
   verlieren die Umlaute und Akzente.
4. In `stand.toml` das Datum der betreffenden Liste anpassen.
5. Beide Dateien hochladen (GitHub: «Add file» › «Upload files» im Ordner `assets/revisorenliste`).

Kleine Änderungen gehen auch direkt im GitHub-Webeditor (Stift-Symbol); Semikolons und
Anführungszeichen dabei nicht löschen.

## Spalten

| Spalte                     | Inhalt                                                                  |
| -------------------------- | ----------------------------------------------------------------------- |
| `name`, `vorname`          | Name und Vorname                                                        |
| `adresse`                  | Adresse; mehrere Zeilen in derselben Zelle (Excel: Alt+Enter)           |
| `email`                    | E-Mail-Adresse; mehrere Adressen je auf einer eigenen Zeile in der Zelle |
| `telefon`                  | Telefonnummer; mehrere Nummern je auf einer eigenen Zeile in der Zelle  |
| `sprachen`                 | Revisionssprachen als Kürzel, z. B. `de` oder `fr it` (Reihenfolge bleibt) |
| `fachausweis`              | `ja` = Eidg. Fachausweis bzw. Gleichwertigkeitsbescheinigung bestätigt  |
| `weiterbildung_spezifisch` | nur TARPSY/ST Reha: `ja` = spezifische Weiterbildung, sonst leer        |
| `berufserfahrung`          | nur TARPSY/ST Reha: `ja` = mindestens 1 Jahr Berufserfahrung, sonst leer |
| `kanton_de`, `kanton_fr`, `kanton_it` | Gewünschter Arbeitskanton in der jeweiligen Sprache (freiwillig) |
| `weiterbildungen`          | `ja` = regelmässige Teilnahme an Weiterbildungen bestätigt              |
| `aufnahme`                 | Datum der Aufnahme in die Liste (TT.MM.JJJJ)                            |

Spaltentitel, Erläuterungen und übersetzte Werte (z. B. «Bestätigt», «Deutsch») stehen in
`i18n/de.toml`, `i18n/fr.toml` und `i18n/it.toml` (Schlüssel `rl_…`).
