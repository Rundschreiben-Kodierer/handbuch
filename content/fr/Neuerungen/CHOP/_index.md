---
title: "Actualisations de la CHOP"
slug: KHB2026
description: "Actualisations en cours d’année de la classification suisse des interventions chirurgicales (CHOP) sous forme de tableaux Excel (DE/FR/IT), avec explication des colonnes."
weight: 303
type: docs
keywords: []
---
{{<printButton>}}


Le chapitre «Actualisations de la CHOP» contient les actualisations en cours d’année de la version annuelle indiquée de la classification suisse des interventions chirurgicales (CHOP). Les actualisations comprennent les adaptations et les corrections apportées à la version CHOP publiée en juillet en allemand et en octobre en français et en italien.

**Version en vigueur :** CHOP 2027 (valable du 01.01.2027 au 31.12.2027).
    
Pour chaque version de la classification, un registre est créé.
Sous ce registre les liens vers les classeurs Excel qui contiennent les actualisations en cours d'année pour la version CHOP correspondante sous forme de tableau ainsi que les «lisez-moi» explicatifs. Le nom du fichier contient la version CHOP, «UP» pour actualisation (Update) et le numéro du paquet d’actualisations.
  
Il est prévu qu’une version YYYY de la CHOP soit valable pendant un an (en l'année YYYY).
Ainsi, pour chaque version, les liens suivants peuvent exister :
<ul>
<li>Valable dès le 01.01.YYYY : do-t-14.04.01-chopYYYY-up-01</li>
<li>Valable dès le 01.07.YYYY : do-t-14.04.01-chopYYYY-up-02</li>
</ul>
<p style="text-align: left;">
La date indique le début de la validité. Dans de rares cas, une adaptation/correction effectuée à un moment X peut faire l'objet d’une nouvelle adaptation à une date ultérieure Z. Veuillez tenir compte des deux tableaux au cours du second semestre. 
  
Les actualisations en cours d’année concernant la CHOP sont également présentées sous forme de texte dans les registres avec la date de début de validité (ceci dès le registre 01.01.2027). L’extrait du tableau et sa conversion en texte ont été générés par IA. En cas de divergence entre la présentation sous forme de texte et celle du tableau, c’est le tableau qui fait foi. Les informations liées à la latéralité et la codabilité ne sont mentionnées que lorsqu’il y a une modification.
  
Les adaptations et corrections indiquées pour une version CHOP YYYY sont reprises dans la version suivante du CHOP YYYY+1 ou supprimées en raison d'une évolution de la classification dans la section correspondante.
  
Les actualisations sont regroupées par thème dans le tableau et numérotées. Chaque thème reçoit un numéro de sous-registre et un titre de sous-registre. Les sous-registres sont classés par ordre croissant selon le numéro du code. Si un sous-registre concerne plusieurs codes, il est classé sous le premier code principalement concerné.
  
La structure du tableau est expliquée dans le texte ci-dessous, ainsi que dans les feuilles «lisez-moi» par langue dans le classeur Excel.
  
Les titres des colonnes du tableau avec les actualisations ont été choisis en anglais, car le tableau est trilingue
  
Chaque sous-registre commence par une ligne contenant les informations suivantes dans les colonnes indiquées :
<ul>  
  <li>
  «Line number for the subregister» : «0»,
  </li>
  <li>
  «Item / Subregister number», «Modification FR / Subregister number», «Modification IT / Subregister number» : numéro du sous-registre, p. ex. «SR1»,
  </li>
  <li>
  «Text DE», «Text FR», «Text IT» : Titre du sous-registre dans la langue correspondante,
  </li>
  <li>
  «New text DE / Comment DE», «New text FR / Comment FR», «New text IT / Comment IT» : Un court texte introductif au sous-registre décrit l’adaptation/la correction dans la langue correspondante.
  </li>
</ul>
Cette ligne est surlignée en gris afin de mieux délimiter les sections.
 <br>
 <br>
   
Le tableau comporte les colonnes suivantes :

- <span class="bund-excel-orange">En orange, les colonnes qui s'appliquent à toutes les langues</span>
- <span class="bund-excel-gelb">En jaune, les colonnes qui s'appliquent à la version allemande.</span>
- <span class="bund-excel-blau">En bleu, les colonnes qui s'appliquent à la version française.</span>
- <span class="bund-excel-gruen">En vert, les colonnes qui s'appliquent à la version italienne.</span>

<table class="bund-spalten">
<thead><tr><th scope="col">Colonnes</th><th scope="col">Description</th></tr></thead>
<tbody>
<tr><th scope="row" class="bund-excel-orange">sequential number over the table</th><td><p>Numérotation continue des lignes</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Date and subregister number</th><td><p>Date de début de validité et numéro du sous-registre,</p><p>p. ex. 01.01.YYYY-SR1</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Line number for the subregister</th><td><p>Numérotation continue des lignes pour ce sous-registre</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">nbchar</th><td><p>Affiche le nombre de caractères des codes correspondants, sans le préfixe «C» ou «Z» ni les points de séparation.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Modification DE</th><td><p>Contient les valeurs suivantes:</p><ul><li>Creation (vert): une nouvelle ligne est créée. Un nouveau code ne peut pas être créé dans le cadre des actualisations de la CHOP en cours d'année. Seules des descriptions complémentaires, des inclusions, des «coder aussi», des exclusions et des «notes» peuvent être créées.</li><li>Mutation (violet): modification du texte allemand et/ou de la latéralité et/ou du marquage pour les codes supplémentaires. Le nouveau texte est indiqué dans la colonne «New text DE», la modification de la latéralité dans la colonne «New laterality» et la modification du marquage pour les codes supplémentaires dans la colonne «New codable». En cas de modification du texte, le passage supprimé est barré en rouge dans la colonne «Text DE» et le nouveau texte est marqué en vert dans la colonne «New text DE». Dans de rares cas, une description complémentaire n'est supprimée que dans une seule langue. La cellule du nouveau texte est alors vide. Voir «Suppression» pour la suppression d'une ligne entière.</li><li>Suppression (rouge): la ligne est supprimée. Un code ne peut pas être supprimé dans le cadre des actualisations de la CHOP en cours d’année. Seules les descriptions complémentaires, les inclusions, les «coder aussi», les exclusions et les «notes» peuvent être supprimées.</li><li>Ignore (noir): aucune modification du texte allemand, de la latéralité ou du marquage pour les codes supplémentaires. Ces lignes sont indiquées afin de refléter le contexte classificatoire. Elles ne sont pas modifiées et restent valables. Si trois points «…» sont indiqués dans les autres colonnes, cette ligne signale que toutes les informations de la classification ne sont pas reproduites ici.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">Zcode</th><td><p>Code CHOP précédé d'un «C» pour les chapitres et d'un «Z» pour tous les codes subordonnés</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Item / Subregister number</th><td><p>Contient soit le numéro du sous-registre,</p><p>soit les valeurs suivantes pour les items (c’est-à-dire le type de ligne dans le contexte l’index systématique de la CHOP) :</p><ul><li>T: Titre du code</li><li>B: Description complémentaire du code</li><li>I: Inclusion</li><li>S: Coder aussi</li><li>X: Exclusion</li><li>N: Note</li></ul><p>S'il s’agit d'une correction de l’introduction de l’index systématique, «Intro» est indiqué.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Text DE / Subregister title</th><td><p>Contient soit le titre du sous-registre,</p><p>soit le texte en allemand publié en juillet YYYY-1 CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">New text DE / Comment DE</th><td><p>Contient soit un court texte d’introduction au sous-registre en allemand.</p><p>soit le nouveau texte en allemand.</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Laterality</th><td><p>Indication de la latéralité:</p><ul><li>Y (= Yes): la latéralité doit être indiquée pour cette intervention.</li><li>N (= No): il n'est pas obligatoire d'indiquer la latéralité, mais cela est possible.</li></ul><p>Cette information ne concerne que les lignes de type «T».</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">New laterality</th><td><p>Nouvelle indication de la latéralité :</p><ul><li>Y (= Yes): si la latéralité doit être indiquée.</li><li>N (= No): si aucune latéralité ne doit être enregistrée ou si l'indication de la latéralité est facultative.</li><li>E (= Equal): aucun changement de la latéralité par rapport à l'indication dans «Laterality»</li></ul><p>Cette information ne concerne que les lignes de type «T».</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Codable</th><td><p>Information sur la codabilité :</p><ul><li>N (not codable): indique au niveau du type d'item «T» (titre) que le code n'est pas codable. Pour les types d'item BISXN, la valeur «N» est paramétrée par défaut.</li><li>C (complement): indique, au niveau du type d'item «T» (titre), qu'il s'agit d'un code supplémentaire et que celui-ci peut être codé comme tel.</li><li>Y (yes, is codable): indique au niveau du type d'item «T» (titre) que le code est codable.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">New codable</th><td><p>Nouvelle information sur la codabilité:</p><ul><li>E (Equal): la même valeur que dans la colonne «Codable» s'applique.</li><li>C (complement): correction de «Codable» «Y» en «C» si le marquage en tant que code supplémentaire manquait.</li><li>Y (yes, is codable): correction de «C ou N» en «Y»</li><li>N (not codable): correction de «Y ou C» en «N»</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Modification FR / Subregister number</th><td><p>Contient soit le numéro du sous-registre,</p><p>soit la modification apportée aux textes en langue française :</p><ul><li>Creation (vert): le texte est nouveau en français.</li><li>Mutation (violet): le texte français est modifié. Dans la colonne «Text FR», le passage supprimé est barré en rouge et, dans la colonne «Nouveau texte FR», le nouveau texte est marqué en vert. Si l’ensemble du texte allemand a été nouvellement créé (colonne «Text DE» vide et texte dans la colonne «New text DE »), la cellule vide de la colonne «Text FR» est mutée vers le nouveau texte français dans la colonne «New text FR». L'ensemble du texte est en vert.</li><li>Suppression (rouge): le texte français est supprimé.</li><li>Ignore (noir): aucune modification du texte français. Ces lignes sont indiquées afin de refléter le contexte de la classification. Elles ne sont pas modifiées et restent valables. Si trois points «…» sont indiqués dans les colonnes suivantes, cette ligne signale que toutes les informations issues de la classification ne sont pas reproduites ici.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Text FR / Subregister title</th><td><p>Contient soit le titre du sous-registre,</p><p>soit le texte en français publié en octobre YYYY-1 CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-blau">New text FR / Comment FR</th><td><p>Contient soit un court texte d’introduction au sous-registre en français,</p><p>soit le nouveau texte en français.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Modification IT / Subregister number</th><td><p>Contient soit le numéro du sous-registre,</p><p>soit la modification apportée aux textes en langue italienne:</p><ul><li>Creation (vert): le texte est nouveau en italien.</li><li>Mutation (violet): le texte italien est modifié. Dans la colonne «Text IT», le passage supprimé est barré en rouge et dans la colonne «New Text IT», le nouveau texte est marqué en vert. Si l’ensemble du texte allemand a été nouvellement créé (colonne «Text DE» vide et texte dans la colonne «New text DE »), la cellule vide de la colonne «Text IT» est mutée vers le nouveau texte italien dans la colonne «New text IT». L'ensemble du texte est en vert.</li><li>Suppression (rouge): le texte italien est supprimé.</li><li>Ignore (noir): aucune modification du texte italien. Ces lignes sont indiquées afin de refléter le contexte de la classification. Elles ne sont pas modifiées et restent valables. Si trois points «…» sont indiqués dans les autres colonnes, cette ligne signale que toutes les informations de la classification ne sont pas reproduites ici.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Text IT / Subregister title</th><td><p>Contient soit le titre du sous-registre,</p><p>soit le texte en italien publié en octobre YYYY-1 CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">New text IT / Comment IT</th><td><p>Contient soit un court texte d'introduction au sous-registre en italien,</p><p>soit le nouveau texte en italien.</p></td></tr>
</tbody>
</table>
<p>&nbsp;</p>


{{<markdown>}}
Le tableau contient la comparaison des corrections dans les trois langues. Le tableau ci-dessous montre l’extrait correspondant à la version française.
{{</markdown>}}

<br>
<br>
<div class="bund-beispiel-scroll bund-beispiel-scroll--breit" role="region" aria-label="Extrait du tableau Excel des actualisations de la CHOP : colonnes de la version française" tabindex="0">
<table class="td-initial bund-beispiel bund-beispiel--breit">
<caption class="visually-hidden">Extrait du tableau Excel des actualisations de la CHOP : colonnes de la version française</caption>
<thead><tr><th scope="col" class="bund-excel-orange">Date and subregister number</th><th scope="col" class="bund-excel-orange">Line number for the subregister</th><th scope="col" class="bund-excel-orange">nbchar</th><th scope="col" class="bund-excel-gelb">Modification DE</th><th scope="col" class="bund-excel-orange">Zcode</th><th scope="col" class="bund-excel-orange">Item / Subregister number</th><th scope="col" class="bund-excel-gelb">Text DE / Subregister title</th><th scope="col" class="bund-excel-gelb">New text DE / Comment DE</th><th scope="col" class="bund-excel-blau bund-beispiel__sprache">Modification FR / Subregister number</th><th scope="col" class="bund-excel-blau">Text FR / Subregister title</th><th scope="col" class="bund-excel-blau">New text FR / Comment FR</th></tr></thead>
<tbody>
<tr class="bund-beispiel__sr"><td>01.01.YYYY-SR1</td><td>0</td><td></td><td></td><td></td><td><span class="bund-beispiel__fett">SR1</span></td><td><span class="bund-beispiel__fett">Titel des Unterregisters</span></td><td>Kurzer einführender Text zum Unterregister.</td><td class="bund-beispiel__sprache"><span class="bund-beispiel__fett">SR1</span></td><td><span class="bund-beispiel__fett">Titre du sous-registre</span></td><td>Court texte introductif au sous-registre.</td></tr>
<tr class="bund-beispiel__ignore"><td>01.01.YYYY-SR1</td><td>1</td><td>6</td><td>Ignore</td><td>ZNN.NN.NN</td><td>T</td><td>Kode-Titel</td><td></td><td class="bund-beispiel__sprache">Ignore</td><td>Titre du code</td><td></td></tr>
<tr class="bund-beispiel__creation"><td>01.01.YYYY-SR1</td><td>2</td><td>6</td><td>Creation</td><td>ZNN.NN.NN</td><td>B</td><td></td><td>Neue ergänzende Beschreibung</td><td class="bund-beispiel__sprache">Mutation</td><td></td><td>Nouvelle description complémentaire</td></tr>
<tr class="bund-beispiel__mutation"><td>01.01.YYYY-SR1</td><td>3</td><td>6</td><td>Mutation</td><td>ZNN.NN.NN</td><td>X</td><td>Text des Exklusivum <del>zu löschender Text im Exklusivum</del> (MM.MM.-)</td><td>Text des Exklusivum (MM.MM.-)</td><td class="bund-beispiel__sprache">Mutation</td><td>Texte de l’exclusion <del>Texte à supprimer dans l’exclusion</del> (MM.MM.-)</td><td>Texte de l’exclusion (MM.MM.-)</td></tr>
</tbody>
</table>
</div>
<br>
<br>
