---
title: "01.01.2027"
slug: 2027a
description: ""
weight: 1
type: docs
keywords: []
---

{{<printButton>}}

I seguenti aggiornamenti dell’**«ICD-10-GM 2026»** sono validi a partire dal 01.01.2027.

{{< legende >}}

<div class="khb-akt khb-akt--register">

## 1.1 Correzione: Errori non rilevanti per la codifica nei metadati (CSV) e nel file ClaML relativi all’Indice sistematico dell’ICD-10-GM 2026 {#icd-1-1 .khb-akt__regel}

Riguarda tutte le versioni linguistiche

Il 28 gennaio 2026 il Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM) ha pubblicato la correzione «Nicht kodierrelevante Fehler in den Metadaten und der ClaML zum Systematischen Verzeichnis der ICD-10-GM 2026» (Errori non rilevanti per la codifica nei metadati (CSV) e nel file ClaML concernenti l’Indice sistematico dell’ICD-10-GM 2026).

Per la versione in lingua tedesca è necessario tenere conto della correzione pubblicata dal BfArM, disponibile al seguente link: <a href="https://www.bfarm.de/DE/Kodiersysteme/Services/Downloads/_node.html" target="_blank" rel="noopener noreferrer">BfArM - Downloads</a>

Il percorso per scaricare il file è il seguente: Downloads → ICD-10-GM 2026 → Corrigenda zur ICD-10-GM 2026 (PDF) → Corrigendum vom 28. Januar 2026. Per semplicità il contenuto della correzione del 28 gennaio 2026 è stato riportato sulla pagina in lingua tedesca degli aggiornamenti infrannuali pubblicati dall’UST.

Per le versioni in lingua italiana e in lingua francese, la correzione è stata adeguata con riferimento ai file editi dall’UST.

### Errori non rilevanti per la codifica nei metadati (CSV) e nel file ClaML relativi all’Indice sistematico dell’ICD-10-GM 2026

Sono stati individuati i seguenti errori:

Nei codici U10.90, U10.91, E66.05, E66.15, E66.25, E66.85 e E66.95, per il limite di età inferiore o superiore è stata indicata erroneamente la chiave alfanumerica "j017" invece che "j018".

**Errori nei metadati (file CSV dell’indice sistematico dell’ICD-10-GM 2026) (dz-i-14.04.01-cim10-gm-2026-01-CSV-SI):**

Nel file «ICD10GM2026_CSV_S_IT_versionemetadati_codici_20261123», nel codice U10.91, <del>j017</del> va corretta in <ins class="neu">j018</ins> nella colonna 16 «Limite inferiore di età in un codice».

Nel file «ICD10GM2026_CSV_S_IT_versionemetadati_codici_20261123», nei codici U10.90, E66.05, E66.15, E66.25, E66.85 e E66.95, <del>j017</del> va corretta in <ins class="neu">j018</ins> nella colonna 17 «Limite superiore di età in un codice».

**Errori nel formato ClaML (dz-i-14.04.01-cim10-gm-2026-02-ClaML-SI):**

Nel file «ICD10GM2026_ClaML_S_IT_20261027», nell’elemento ModifierClass &lt;ModifierClass code=&quot;5&quot; modifier=&quot;S04E66_5&quot;&gt;, il valore del metadato &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; deve essere corretto in value=&quot;<ins class="neu">j018</ins>&quot; (riga 1190).

Nello stesso file, l’errore riguarda i due codici di seguito riportati per i quali devono essere corretti i valori dei metadati:

- U10.90: &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; da correggere in value=&quot;<ins class="neu">j018</ins>&quot;
- U10.91: &quot;AgeLow&quot; value=&quot;<del>j017</del>&quot; da correggere in value=&quot;<ins class="neu">j018</ins>&quot;

Sono interessati le versioni e i formati seguenti:

- Classificazione internazionale delle malattie – ICD-10-GM 2026 – Indice sistematico – Versione italiana CSV
- Classificazione internazionale delle malattie – ICD-10-GM 2026 – Indice sistematico – Versione italiana ClaML

Nei formati in questione, l’errore **non** è stato corretto.

</div>
