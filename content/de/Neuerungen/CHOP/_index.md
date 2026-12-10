---
title: "Aktualisierungen zur CHOP"
slug: KHB2026
description: "Unterjährige Aktualisierungen zur Schweizerischen Operationsklassifikation (CHOP) als Excel-Tabellen (DE/FR/IT), mit Erläuterung der Tabellenspalten."
weight: 303
type: docs
keywords: []
---
{{<printButton>}}


Das Kapitel «Aktualisierungen zur CHOP» enthält die unterjährigen Aktualisierungen zur angegebenen Jahresversion der schweizerischen Operationsklassifikation (CHOP). Unter Aktualisierungen versteht man Anpassungen und Korrekturen der im Juli auf Deutsch und im Oktober auf Französisch und Italienisch publizierten CHOP-Version.

**Gültige Version:** CHOP 2027 (gültig vom 01.01.2027 bis 31.12.2027).
    
Zu jeder Version der Klassifikation wird ein Register angelegt. 
Unter diesem Register sind die Excel-Ordner, die die unterjährigen Aktualisierungen zur entsprechenden CHOP-Version im Tabellenformat sowie erklärende «Lies mich» enthalten, per Link verknüpft. Der Dateiname enthält jeweils die CHOP-Version, «UP» für Update und die Nummer des Aktualisierungspakets.  
Voraussichtlich ist eine Version YYYY der CHOP ein Jahr gültig (im Jahr YYYY).  
Je Version können somit folgende Links vorkommen:
<ul>
<li>Gültig ab dem 01.01.YYYY: do-t-14.04.01-chopYYYY-up-01</li>
<li>Gültig ab dem 01.07.YYYY: do-t-14.04.01-chopYYYY-up-02</li>
</ul>
<p style="text-align: left;">
Das Datum gibt jeweils den Beginn der Gültigkeit an. Eine Anpassung / Korrektur zu einem Zeitpunkt X kann in seltenen Fällen zu einem späteren Zeitpunkt Z einer weiteren Anpassung unterliegen. Bitte beachten Sie in der zweiten Jahreshälfte beide Tabellen. 
  
Die unterjährigen Aktualisierungen zur CHOP werden ebenfalls in Textform in den Registern mit dem Datum vom Beginn der Gültigkeit dargestellt (dies ab dem Register 01.01.2027). Der Auszug aus der Tabelle und die Umwandlung in die Textform wurde per KI erstellt. Gibt es einen Unterschied zwischen der Darstellung in der Textform und der Tabelle ist die Tabelle die Referenzversion. Informationen zu Seitigkeit und Kodierbarkeit werden in der Textform nur erwähnt, wenn eine Änderung vorliegt.
  
Die angegebenen Anpassungen und Korrekturen zu einer Version CHOP YYYY werden in der darauffolgenden Version der CHOP YYYY+1 übernommen oder entfallen aufgrund einer Weiterentwicklung der Klassifikation im entsprechenden Klassifikationsabschnitt.
  
Die Aktualisierungen werden in der Tabelle thematisch gruppiert und durchnummeriert. Jedes Thema erhält eine Unterregister-Nummer und einen Unterregister-Titel. Die Unterregister werden aufsteigend nach Kode-Nummer sortiert. Betrifft ein Unterregister mehrere Kodes, erfolgt die Einordnung unter dem ersten, hauptsächlich betroffenen Kode.
  
Die Struktur der Tabelle wird im untenstehenden Text sowie auf «Lies mich»-Blättern pro Sprache im Excel-Ordner erklärt.
  
Die Spalten-Überschriften der Tabelle mit den Aktualisierungen wurden auf Englisch gewählt, weil die Tabelle dreisprachig ist.
  
Zum Beginn jedes Unterregisters befindet sich eine Zeile mit folgenden Angaben in den Spalten:
<ul>  
  <li>
  «Line number for the subregister»: «0»,
  </li>
  <li>
  «Item / Subregister number», «Modification FR / Subregister number», «Modification IT / Subregister number»: Nummer des Unterregisters, z. B. «SR1»,
  </li>
  <li>
  «Text DE», «Text FR», «Text IT»: Titel des Unterregisters in der entsprechenden Sprache,
  </li>
  <li>
  «New text DE / Comment DE», «New text FR / Comment FR», «New text IT / Comment IT»: Ein kurzer einführender Text zum Unterregister beschreibt die Anpassung/Korrektur in der entsprechenden Sprache.
  </li>
</ul>
Diese Zeile ist zur besseren Abgrenzung der Abschnitte grau markiert.
 <br>
 <br>
   
Folgende Spalten befinden sich in der Tabelle:

- <span class="bund-excel-orange">In Orange die Spalten, die sprachübergreifend gelten.</span>
- <span class="bund-excel-gelb">In Gelb die Spalten, die für die deutschsprachige Version gelten.</span>
- <span class="bund-excel-blau">In Blau die Spalten, die für die französischsprachige Version gelten.</span>
- <span class="bund-excel-gruen">In Grün die Spalten, die für die italienischsprachige Version gelten.</span>



 
<table class="bund-spalten">
<thead><tr><th scope="col">Spalten</th><th scope="col">Beschreibung</th></tr></thead>
<tbody>
<tr><th scope="row" class="bund-excel-orange">sequential number over the table</th><td><p>Fortlaufende Nummerierung der Zeilen</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Date and subregister number</th><td><p>Datum vom Beginn der Gültigkeit und Nummer des Subregisters, z. B. 01.01.YYYY-SR1</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Line number for the subregister</th><td><p>Fortlaufende Nummerierung der Zeilen für dieses Subregister</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">nbchar</th><td><p>Zeigt die Anzahl der Zeichen der entsprechenden Kodes an, ohne das Präfix «C» bzw. «Z» und Trennpunkte.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Modification DE</th><td><p>Enthält folgende Werte:</p><ul><li>Creation (grün): die Zeile wird neu gebildet. Ein neuer Kode kann im Rahmen der unterjährigen CHOP-Aktualisierungen nicht gebildet werden. Nur ergänzende Beschreibungen, Inklusiva, «Kodiere ebenso», Exklusiva und «Beachte» können gebildet werden.</li><li>Mutation (violett): Änderung des deutschen Textes und/oder der Lateralitätsmarkierung und/oder der Kennzeichnung für Zusatzkodes. Der neue Text wird in der Spalte «New text DE» angegeben, die Änderung der Lateralitätsmarkierung in der Spalte «New laterality», die Änderung der Kennzeichnung für Zusatzkodes in der Spalte «New Codable». Bei Text-Änderungen wird in der Spalte «Text DE» der entfernte Textabschnitt rot durchgestrichen und in der Spalte «New Text DE» der neue Text grün markiert. In seltenen Fällen wird eine ergänzende Beschreibung nur in einer Sprache entfernt. Die Zelle des neuen Textes ist dann leer. s. «Suppression» für das Löschen einer gesamten Zeile.</li><li>Suppression (rot): die Zeile wird gelöscht. Ein Kode kann im Rahmen der unterjährigen CHOP-Aktualisierungen nicht gelöscht werden. Nur ergänzende Beschreibungen, Inklusiva, «Kodiere ebenso», Exklusiva und «Beachte» können gelöscht werden.</li><li>Ignore (schwarz): keine Änderung des deutschen Textes, der Lateralitätsmarkierung oder der Kennzeichnung für Zusatzkodes. Diese Zeilen werden angegeben, um den klassifikatorischen Kontext wiederzugeben. Sie werden nicht geändert und gelten weiterhin. Werden drei Punkte «…» in den weiteren Spalten angegeben, weist diese Zeile darauf, dass nicht sämtliche Informationen aus der Klassifikation hier wiedergegeben sind.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">Zcode</th><td><p>CHOP-Kode mit vorangestelltem «C» für die Kapitel und «Z» für alle darunter liegenden Kodes</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Item / Subregister number</th><td><p>Enthält entweder die Nummer des Unterregisters</p><p>oder folgende Werte für die Items (d. h. Zeilen-Typ im Kontext des systematischen Verzeichnisses der CHOP):</p><ul><li>T: Titel des Kodes</li><li>B: Ergänzende Beschreibung zum Kode</li><li>I: Inklusivum</li><li>S: Kodiere ebenso</li><li>X: Exklusivum</li><li>N: Beachte</li></ul><p>Handelt es sich um eine Korrektur der Einleitung des systematischen Verzeichnisses wird «Intro» angegeben.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Text DE / Subregister title</th><td><p>Enthält entweder den Titel des Unterregisters</p><p>oder</p><p>den Text auf Deutsch der im Juli YYYY-1 publizierten CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">New text DE / Comment DE</th><td><p>Enthält entweder einen kurzen einführenden Text zum Unterregister auf Deutsch</p><p>oder</p><p>den neuen Text auf Deutsch.</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Laterality</th><td><p>Angabe für die Seitigkeit:</p><ul><li>Y (= Yes): Die Seitigkeit ist für diesen Eingriff anzugeben.</li><li>N (= No): Die Angabe der Seitigkeit muss nicht, aber kann angegeben werden.</li></ul><p>Diese Information ist nur für Zeilen vom Item-Typ «T» relevant.</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">New laterality</th><td><p>Neue Angabe für die Seitigkeit:</p><ul><li>Y (= Yes): falls eine Lateralitätsmarkierung aufzunehmen ist.</li><li>N (= No): falls keine Lateralitätsmarkierung aufzunehmen ist oder die Angabe der Lateralität freiwillig ist.</li><li>E (= Equal): keine Veränderung der Lateralitätsmarkierung im Vergleich zur Angabe in «Laterality».</li></ul><p>Diese Information ist nur für Zeilen vom Item-Typ «T» relevant.</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Codable</th><td><p>Angabe zur Kodierbarkeit:</p><ul><li>N (not codable): Zeigt auf der Ebene des Item-Typs «T» (Titel) an, dass der Kode nicht kodierbar ist. Bei den Item-Typen BISXN ist der Wert «N» standardmässig eingetragen.</li><li>C (complement): Zeigt auf der Ebene des Item-Typs «T» (Titel) an, dass es sich um ein Zusatzkode handelt und dieser als Zusatzkode kodierbar ist.</li><li>Y (yes, is codable): Zeigt auf der Ebene des Item-Typs «T» (Titel) an, dass der Kode kodierbar ist.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">New codable</th><td><p>Neue Angabe zur Kodierbarkeit:</p><ul><li>E (Equal): Der gleiche Wert, wie in der Spalte «Codable» gilt.</li><li>C (complement): Korrektur von «Codable» «Y» auf «C», falls die Kennzeichnung als Zusatzkode fehlte.</li><li>Y (yes, is codable): Korrektur von «C oder N» auf «Y»</li><li>N (not codable): Korrektur von «Y oder C» auf «N»</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Modification FR / Subregister number</th><td><p>Enthält entweder die Nummer des Unterregisters</p><p>oder</p><p>die Änderung, die auf die französischsprachigen Texte erfolgt:</p><ul><li>Creation (grün): Der Text wird neu auf Französisch aufgenommen.</li><li>Mutation (violett): Der französische Text wird geändert. In der Spalte «Text FR» wird der entfernte Textabschnitt rot durchgestrichen und in der Spalte «New Text FR» der neue Text grün markiert. Wenn der ganze deutsche Text neu gebildet wurde (Spalte «Text DE» leer und Text in der Spalte «New text DE»), wird die leere Zelle der Spalte «Text FR» auf den neuen Text Französisch in der Spalte «New text FR» mutiert. Der ganze Text ist grün.</li><li>Suppression (rot): Der französische Text wird gestrichen.</li><li>Ignore (schwarz): Keine Änderung des französischen Textes. Diese Zeilen werden angegeben, um den klassifikatorischen Kontext wiederzugeben. Sie werden nicht geändert und gelten weiterhin. Werden drei Punkte «…» in den weiteren Spalten angegeben, weist diese Zeile darauf, dass nicht sämtliche Informationen aus der Klassifikation hier wiedergegeben sind.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Text FR / Subregister title</th><td><p>Enthält entweder den Titel des Unterregisters</p><p>oder</p><p>den Text auf Französisch der im Oktober YYYY-1 publizierten CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-blau">New text FR / Comment FR</th><td><p>Enthält entweder einen kurzen einführenden Text zum Unterregister auf Französisch</p><p>oder</p><p>den neuen Text auf Französisch.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Modification IT / Subregister number</th><td><p>Enthält entweder die Nummer des Unterregisters</p><p>oder</p><p>die Änderung, die auf die italienischsprachigen Texte erfolgt</p><ul><li>Creation (grün): Der Text wird neu auf Italienisch aufgenommen.</li><li>Mutation (violett): Der italienische Text wird geändert. In der Spalte «Text IT» wird der entfernte Textabschnitt rot durchgestrichen und in der Spalte «New Text IT» der neue Text grün markiert. Wenn der ganze deutsche Text neu gebildet wurde (Spalte «Text DE» leer und Text in der Spalte «New text DE»), wird die leere Zelle der Spalte «Text IT» auf den neuen Text Italienisch in der Spalte «New text IT» mutiert. Der ganze Text ist grün.</li><li>Suppression (rot): Der italienische Text wird gestrichen.</li><li>Ignore (schwarz): Keine Änderung des italienischen Textes. Diese Zeilen werden angegeben, um den klassifikatorischen Kontext wiederzugeben. Sie werden nicht geändert und gelten weiterhin. Werden drei Punkte «…» in den weiteren Spalten angegeben, weist diese Zeile darauf, dass nicht sämtliche Informationen aus der Klassifikation hier wiedergegeben sind.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Text IT / Subregister title</th><td><p>Enthält entweder den Titel des Unterregisters</p><p>oder</p><p>den Text auf Italienisch der im Oktober YYYY-1 publizierten CHOP YYYY.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">New text IT / Comment IT</th><td><p>Enthält entweder einen kurzen einführenden Text zum Unterregister auf Italienisch</p><p>oder</p><p>den neuen Text auf Italienisch.</p></td></tr>
</tbody>
</table>
<p>&nbsp;</p>




Die Tabelle enthält die Gegenüberstellung der Korrektur in den drei Sprachen. Die folgende Tabelle zeigt den Auszug für die deutschsprachige Version.
<br>
<br>
<div class="bund-beispiel-scroll" role="region" aria-label="Auszug aus der Excel-Tabelle der CHOP-Aktualisierungen: Spalten für die deutschsprachige Version mit einem Unterregister und einer Mutation" tabindex="0">
<table class="td-initial bund-beispiel">
<caption class="visually-hidden">Auszug aus der Excel-Tabelle der CHOP-Aktualisierungen: Spalten für die deutschsprachige Version mit einem Unterregister und einer Mutation</caption>
<thead><tr><th scope="col" class="bund-excel-orange">Date and subregister number</th><th scope="col" class="bund-excel-orange">Line number for the subregister</th><th scope="col" class="bund-excel-orange">nbchar</th><th scope="col" class="bund-excel-gelb">Modification DE</th><th scope="col" class="bund-excel-orange">Zcode</th><th scope="col" class="bund-excel-orange">Item / Subregister number</th><th scope="col" class="bund-excel-gelb">Text DE / Subregister title</th><th scope="col" class="bund-excel-gelb">New text DE / Comment DE</th></tr></thead>
<tbody>
<tr class="bund-beispiel__sr"><td>01.01.YYYY-SR1</td><td>0</td><td></td><td></td><td></td><td><span class="bund-beispiel__fett">SR1</span></td><td><span class="bund-beispiel__fett">Titel des Unterregisters</span></td><td>Kurzer einführender Text zum Unterregister.</td></tr>
<tr class="bund-beispiel__ignore"><td>01.01.YYYY-SR1</td><td>1</td><td>6</td><td>Ignore</td><td>ZNN.NN.NN</td><td>T</td><td>Kode-Titel</td><td></td></tr>
<tr class="bund-beispiel__creation"><td>01.01.YYYY-SR1</td><td>2</td><td>6</td><td>Creation</td><td>ZNN.NN.NN</td><td>B</td><td></td><td>Neue ergänzende Beschreibung</td></tr>
<tr class="bund-beispiel__mutation"><td>01.01.YYYY-SR1</td><td>3</td><td>6</td><td>Mutation</td><td>ZNN.NN.NN</td><td>X</td><td>Text des Exklusivum <del>zu löschender Text im Exklusivum</del> (MM.MM.-)</td><td>Text des Exklusivum (MM.MM.-)</td></tr>
</tbody>
</table>
</div>
<br>
<br>
