---
title: "01.01.2027"
slug: 2027a
description: ""
weight: 1
type: docs
keywords: []
---

{{<printButton>}}

Les actualisations suivantes de la **«CIM-10-GM 2026»** sont valables à partir du 01.01.2027.

{{< legende >}}

<div class="khb-akt khb-akt--register">

## 1.1 Erratum: Erreurs non pertinentes pour le codage dans les métadonnées (CSV) et le fichier ClaML concernant l’indice systématique de la CIM-10-GM 2026 {#icd-1-1 .khb-akt__regel}

Concerne toutes les versions linguistiques

Le Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM) a publié le 28 janvier 2026 l’erratum «Nicht kodierrelevante Fehler in den Metadaten und der ClaML zum Systematischen Verzeichnis der ICD-10-GM 2026» (Erreurs non pertinentes pour le codage dans les métadonnées et le fichier ClaML concernant l’Indice systématique de l’ICD-10-GM 2026).

Pour la version allemande, il faut tenir compte de l’erratum publié par le BfArM, qui est disponible sous le lien suivant: <a href="https://www.bfarm.de/DE/Kodiersysteme/Services/Downloads/_node.html" target="_blank" rel="noopener noreferrer">BfArM - Downloads</a>

Pour télécharger le fichier, on suivra le chemin suivant: Downloads → ICD-10-GM 2026 → Corrigenda zur ICD-10-GM 2026 (PDF) → Corrigendum vom 28. Januar 2026. Le contenu de cet erratum se trouve aussi sur la page du site (en allemand) de l’OFS consacrée aux actualisations en cours d’année.

Dans les versions françaises et italiennes, l’erratum a été adapté de manière à faire référence aux fichiers publiés par l’OFS.

### Erreurs non pertinentes pour le codage dans les métadonnées (CSV) et le fichier ClaML concernant l’Indice systématique de la CIM-10-GM 2026

Les erreurs suivantes ont été relevées:

Pour les codes U10.90, U10.91, E66.05, E66.15, E66.25, E66.85 et E66.95, on a indiqué par erreur «j017» au lieu de «j018» pour la limite d’âge inférieure ou supérieure de ces codes.

**Erreurs dans les métadonnées (fichier CSV de l’index systématique de la CIM-10-GM 2026) (dz-f-14.04.01-cim10-gm-2026-01-CSV-SI):**

Dans le fichier «CIM10GM2026_CSV_S_FR_versionmétadonnée_codes_20261123» il faut remplacer <del>j017</del> par <ins class="neu">j018</ins> dans le champ de la colonne 16 «Limite d’âge inférieure d’un code» pour le code U10.91.

Dans le fichier «CIM10GM2026_CSV_S_FR_versionmétadonnée_codes_20261123», il faut remplacer <del>j017</del> par <ins class="neu">j018</ins> dans le champ de la colonne 17 «Limite d’âge supérieure d’un code» pour les codes U10.90, E66.05, E66.15, E66.25, E66.85 et E66.95.

**Erreurs dans le format ClaML (dz-f-14.04.01-cim10-gm-2026-02-ClaML-SI):**

Dans le fichier «CIM10GM2026_ClaML_S_FR_20261027», dans l’élément ModifierClass &lt;ModifierClass code=&quot;5&quot; modifier=&quot;S04E66_5&quot;&gt;, la valeur de la métadonnée &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; doit être remplacée par value=&quot;<ins class="neu">j018</ins>&quot; (ligne 1194).

Dans ce même fichier, cette erreur concerne les deux codes suivants, dont les valeurs des métadonnées doivent être corrigées:

- U10.90: &quot;AgeHigh&quot; value=&quot;<del>j017</del>&quot; doit être remplacé par value=&quot;<ins class="neu">j018</ins>&quot;
- U10.91: &quot;AgeLow&quot; value=&quot;<del>j017</del>&quot; doit être remplacé par value=&quot;<ins class="neu">j018</ins>&quot;

Cet erratum concerne les versions et formats suivants:

- Classification internationale des maladies – CIM-10-GM 2026 – index systématique – Version française CSV
- Classification internationale des maladies – CIM-10-GM 2026 – index systématique – Version française ClaML

L’erreur **n’a pas** été corrigée dans les formats en question.

</div>
