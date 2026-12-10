---
title: "01.01.2027"
slug: 2027a
description: ""
weight: 1
type: docs
keywords: []
---

{{<printButton>}}

Die nachfolgenden Aktualisierungen zur **«ICD-10-GM 2026»** sind ab dem 01.01.2027 gültig.

{{< legende >}}

<div class="khb-akt khb-akt--register">

## 1.1 Corrigendum: Nicht kodierrelevante Fehler in den Metadaten (CSV) und der ClaML-Datei zum systematischen Verzeichnis der ICD-10-GM 2026 {#icd-1-1 .khb-akt__regel}

Betrifft alle Sprachversionen

Das Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM) publizierte am 28. Januar 2026 das Corrigendum «Nicht kodierrelevante Fehler in den Metadaten und der ClaML zum Systematischen Verzeichnis der ICD-10-GM 2026».

Für die deutschsprachige Fassung ist das vom BfArM publizierte Corrigendum zu berücksichtigen. Dieses steht zur Verfügung unter folgendem Link: <a href="https://www.bfarm.de/DE/Kodiersysteme/Services/Downloads/_node.html" target="_blank" rel="noopener noreferrer">BfArM - Downloads</a>

Der Pfad zur Datei ist: Downloads → ICD-10-GM 2026 → Corrigenda zur ICD-10-GM 2026 (PDF) → Corrigendum vom 28. Januar 2026. Zur Einfachheit wurde der Inhalt vom Corrigendum vom 28. Januar 2026 auf der deutschsprachigen Seite der unterjährigen Aktualisierungen, die vom BFS publiziert werden, wiedergegeben.

Für die französisch- und italienischsprachigen Fassungen wurde das Corrigendum mit Bezug auf die Dateien, die vom BFS publiziert werden, angepasst.

### Nicht kodierrelevante Fehler in den Metadaten und der ClaML zum Systematischen Verzeichnis der ICD-10-GM 2026

Es wurden folgende Fehler festgestellt:

Bei den Kodes U10.90, U10.91, E66.05, E66.15, E66.25, E66.85 sowie E66.95 wurde für die untere bzw. obere Altersgrenze der Schlüsselnummern anstatt „j018“ irrtümlicherweise „j017“ angegeben.

**Fehler in den Metadaten (icd10gm2026syst-meta.zip):**

In der Datei „icd10gm2026syst_kodes.txt“ muss das Feld 22 „untere Altersgrenze für eine Schlüsselnummer“ bei dem Kode U10.91 von <del>j017</del> auf <ins class="neu">j018</ins> korrigiert werden.

In der Datei „icd10gm2026syst_kodes.txt“ muss das Feld 23 „obere Altersgrenze für eine Schlüsselnummer“ bei den Kodes U10.90, E66.05, E66.15, E66.25, E66.85, E66.95 von <del>j017</del> auf <ins class="neu">j018</ins> korrigiert werden.

**Fehler im ClaML-Format (icd10gm2026syst-claml.zip):**

In der Datei „icd10gm2026syst_claml_20250912.xml“ muss im ModifierClass-Element &lt;ModifierClass code=&quot;5&quot; modifier=&quot;S04E66_5&quot;&gt; der Wert des Metadatums &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; zu value=&quot;<ins class="neu">j018</ins>&quot; korrigiert werden (Zeile 1197).

In der selbigen Datei betrifft der Fehler die folgenden beiden Kodes, bei denen die Werte der Metadaten angepasst werden müssen:

- U10.90: &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; korrigiert zu value=&quot;<ins class="neu">j018</ins>&quot;
- U10.91: &quot;AgeLow&quot; value=&quot;<del>j017</del>&quot; korrigiert zu value=&quot;<ins class="neu">j018</ins>&quot;

Folgende Fassungen und Formate sind betroffen:

- ICD-10-GM 2026 Metadaten TXT (CSV)
- ICD-10-GM 2026 Systematik ClaML/XML

Der Fehler wurde in den betroffenen Formaten **nicht** bereinigt.

</div>
