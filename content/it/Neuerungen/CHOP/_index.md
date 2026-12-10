---
title: "Aggiornamenti della CHOP"
slug: KHB2026
description: "Aggiornamenti in corso d’anno della Classificazione svizzera degli interventi chirurgici (CHOP) in tabelle Excel (DE/FR/IT), con spiegazione delle colonne."
weight: 303
type: docs
keywords: []
---
{{<printButton>}}


Il capitolo «Aggiornamenti della CHOP» contiene gli aggiornamenti in corso d’anno relativi alla versione annuale indicata della classificazione svizzera degli interventi chirurgici (CHOP). Per aggiornamenti si intendono gli adeguamenti e le correzioni apportati alla versione CHOP pubblicata in tedesco a luglio e in francese e italiano a ottobre.

**Versione in vigore:** CHOP 2027 (valida dal 01.01.2027 al 31.12.2027).
    
Per ogni versione della classificazione viene creato un registro.
In questo registro sono collegati tramite link i file Excel contenenti gli aggiornamenti in corso d’anno alla versione CHOP corrispondente in formato tabella e le note esplicative «Leggimi». Il nome del file contiene la versione CHOP, «UP» per aggiornamento (Update) e il numero del pacchetto di aggiornamenti.
  
Si prevede che una versione YYYY della CHOP sia valida per un anno (nell’anno YYYY).
A seconda della versione possono quindi essere presenti i seguenti link:
<ul>
<li>Valido a partire dal 01.01.YYYY: do-t-14.04.01-chopYYYY-up-01</li>
<li>Valido a partire dal 01.07.YYYY: do-t-14.04.01-chopYYYY-up-02</li>
</ul>
<p style="text-align: left;">
La data indica l’inizio della validità. In rari casi, una modifica/correzione effettuata in un determinato momento X può essere soggetta a un’ulteriore modifica in un momento successivo Z. Si prega di tenere conto di entrambe le tabelle nella seconda metà dell’anno.
  
Anche gli aggiornamenti in corso d’anno relativi alla CHOP vengono riportati in forma testuale nei registri con la data di inizio della validità (a partire dal registro del 01.01.2027). L’estratto dalla tabella e la conversione in forma testuale sono stati generati tramite intelligenza artificiale. In caso di discrepanza tra la versione testuale e quella tabellare, fa fede la tabella. Le informazioni relative alla lateralità e alla codificabilità vengono menzionate nel testo solo in caso di modifiche.
  
Le modifiche e le correzioni indicate per una versione CHOP YYYY vengono riprese nella versione successiva della CHOP YYYY+1 oppure vengono eliminate a causa di un ulteriore sviluppo della classificazione nella sezione di classificazione corrispondente.
  
Gli aggiornamenti sono raggruppati per argomento nella tabella e numerati in ordine progressivo. Ogni argomento riceve un numero di sottoregistro e un titolo di sottoregistro. I sottoregistri sono ordinati in ordine crescente in base al numero di codice. Se un sottoregistro riguarda più codici, la classificazione avviene in base al primo codice principalmente interessato.  

La struttura della tabella è spiegata nel testo sottostante e nei fogli «Leggimi» per ciascuna lingua nella cartella Excel.
  
Le intestazioni delle colonne della tabella con gli aggiornamenti sono state scelte in inglese perché la tabella è trilingue. 
  
All’inizio di ogni sotto registro è presente una riga con le seguenti informazioni nelle colonne:
<ul>  
  <li>
  «Line number for the subregister»: «0», 
  </li>
  <li>
  «Item / Subregister number», «Modification FR / Subregister number», «Modification IT / Subregister number»: Numero del sottoregistro, p. es. «SR1», 
  </li>
  <li>
  «Text DE», «Text FR», «Text IT»: Titolo del sottoregistro nella lingua corrispondente,
  </li>
  <li>
  «New text DE / Comment DE», «New text FR / Comment FR», «New text IT / Comment IT»: Un breve testo introduttivo al sottoregistro descrive l’adeguamento/la correzione nella lingua corrispondente.
  </li>
</ul>
Questa riga è evidenziata in grigio per distinguere meglio le sezioni.
 <br>
 <br>
   
Nella tabella sono presenti le seguenti colonne:

- <span class="bund-excel-orange">In arancione le colonne valide per tutte le lingue.</span>
- <span class="bund-excel-gelb">In giallo le colonne valide per la versione in lingua tedesca.</span>
- <span class="bund-excel-blau">In blu le colonne valide per la versione in lingua francese.</span>
- <span class="bund-excel-gruen">In verde le colonne valide per la versione in lingua italiana.</span>

<table class="bund-spalten">
<thead><tr><th scope="col">Colonne</th><th scope="col">Descrizione</th></tr></thead>
<tbody>
<tr><th scope="row" class="bund-excel-orange">sequential number over the table</th><td><p>Numerazione progressiva delle righe</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Date and subregister number</th><td><p>Data di inizio validità e numero del sottoregistro, p. es. 01.01.YYYY-SR1</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Line number for the subregister</th><td><p>Numerazione progressiva delle righe per questo sottoregistro</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">nbchar</th><td><p>Mostra il numero di caratteri dei codici corrispondenti, senza il prefisso «C» o «Z» e i punti di separazione.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Modification DE</th><td><p>Contiene i seguenti valori:</p><ul><li>Creation (verde): la riga viene creata ex novo. Non è possibile creare un nuovo codice nell’ambito degli aggiornamenti CHOP infrannuali. È possibile creare solo</li></ul><p>descrizione complementare, inclusione, «codificare anche», esclusioni e «nota».</p><ul><li>Mutation (viola): modifica del testo tedesco e/o dell’indicazione di lateralità e/o dell’indicazione dei codici aggiuntivi. Il nuovo testo viene indicato nella colonna «New text DE», la modifica dell’indicazione di lateralità nella colonna «New laterality», la modifica dell’indicazione dei codici aggiuntivi nella colonna «New codable». In caso di modifiche al testo, nella colonna «Text DE» la parte di testo rimossa viene barrata in rosso e nella colonna «New text DE» il nuovo testo viene evidenziato in verde. In rari casi, una descrizione aggiuntiva viene rimossa solo in una lingua. La cella del nuovo testo rimane quindi vuota. Vedi «Suppression» per la cancellazione di un’intera riga.</li><li>Suppression (rosso): la riga viene cancellata. Un codice non può essere cancellato nell’ambito degli aggiornamenti CHOP infrannuali. Possono essere cancellate solo le descrizioni complementari, le inclusioni, le «codificare anche», le esclusioni e le «Note».</li><li>Ignore (nero): nessuna modifica al testo tedesco, all’indicazione di lateralità o alla marcatura dei codici aggiuntivi. Queste righe sono indicate per riprodurre il contesto classificatorio. Non vengono modificate e continuano ad essere valide. Se nelle colonne successive sono indicati tre punti «...», questa riga indica che non tutte le informazioni della classificazione sono riportate qui.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">Zcode</th><td><p>Codice CHOP preceduto da «C» per i capitoli e «Z» per tutti i codici sottostanti</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Item / Subregister number</th><td><p>Contiene il numero del sottoregistro</p><p>o i seguenti valori per gli items (ovvero il tipo di riga nel contesto dell’indice sistematico del CHOP):</p><ul><li>T: Titolo del codice</li><li>B: Descrizione complementare al codice</li><li>I: Inclusione</li><li>S: Codificare anche</li><li>X: Esclusione</li><li>N: Nota</li></ul><p>Se si tratta di una correzione dell’introduzione dell’indice sistematico, viene indicato «Intro».</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">Text DE / Subregister title</th><td><p>Contiene il titolo del sottoregistro</p><p>o il testo in tedesco pubblicato per la CHOP YYYY in luglio YYYY-1.</p></td></tr>
<tr><th scope="row" class="bund-excel-gelb">New text DE / Comment DE</th><td><p>Contiene un breve testo introduttivo al sottoregistro in tedesco</p><p>o il nuovo testo in tedesco.</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Laterality</th><td><p>Indicazione per la lateralità:</p><ul><li>Y (= Yes): Per questo intervento è necessario specificare la lateralità.</li><li>N (= No): Non è obbligatorio indicare la lateralità, ma è possibile farlo.</li></ul><p>Questa informazione è rilevante solo per le righe del tipo di articolo «T».</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">New laterality</th><td><p>Nuova indicazione per la lateralità:</p><ul><li>Y (= Yes): Se è necessario registrare un segno di lateralità.</li><li>N (= No): Se non è obbligatorio indicare la lateralità o se l’indicazione della lateralità è facoltativa.</li><li>E (= Equal): Nessuna modifica della marcatura di lateralità rispetto all’indicazione in «Laterality».</li></ul><p>Questa informazione è rilevante solo per le righe del tipo di articolo «T».</p></td></tr>
<tr><th scope="row" class="bund-excel-orange">Codable</th><td><p>Indicazioni sulla codificabilità:</p><ul><li>N (not codable): Indica a livello del tipo di item «T» (titolo) che il codice non è codificabile. Per i tipi di item BISXN, il valore «N» è inserito di default.</li><li>C (complement): Indica, a livello del tipo di item «T» (titolo), che si tratta di un codice aggiuntivo e che questo può essere codificato come codice aggiuntivo.</li><li>Y (yes, is codable): Indica a livello del tipo di item «T» (titolo) che il codice è codificabile.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-orange">New codable</th><td><p>Nuova indicazione sulla codificabilità:</p><ul><li>E (Equal): Si applica lo stesso valore indicato nella colonna «Codable».</li><li>C (complement): Correzione di «Codable» «Y» in «C», qualora mancasse l’indicazione di codice aggiuntivo.</li><li>Y (yes, is codable): Correzione da «C o N» a «Y»</li><li>N (not codable): Correzione da «Y o C» a «N»</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Modification FR / Subregister number</th><td><p>Contiene il numero del sottoregistro</p><p>o la modifica apportata ai testi in lingua francese:</p><ul><li>Creation (verde): il testo viene aggiunto alla versione francese.</li><li>Mutation (viola): il testo francese viene modificato. Nella colonna «Text FR» il testo rimosso viene barrato in rosso e nella colonna «New text FR» il nuovo testo viene evidenziato in verde. Se l’intero testo tedesco è stato creato ex novo (colonna «Text DE» vuota e testo presente nella colonna «New text DE»), la cella vuota della colonna «Text FR» viene traslata con il nuovo testo francese nella colonna «New text FR». L’intero testo è verde.</li><li>Suppression (rosso): il testo francese viene cancellato.</li><li>Ignore (nero): nessuna modifica al testo francese. Queste righe sono indicate per riprodurre il contesto classificatorio. Non vengono modificate e continuano ad essere valide. Se nelle colonne successive sono indicati tre punti «...», questa riga indica che non tutte le informazioni della classificazione sono riportate qui.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-blau">Text FR / Subregister title</th><td><p>Contiene il titolo del sottoregistro</p><p>o il testo in francese della CHOP YYYY pubblicato nell’ottobre YYYY-1.</p></td></tr>
<tr><th scope="row" class="bund-excel-blau">New text FR / Comment FR</th><td><p>Contiene un breve testo introduttivo al sottoregistro in francese</p><p>o il nuovo testo in francese.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Modification IT / Subregister number</th><td><p>Contiene il numero del sottoregistro</p><p>o la modifica apportata ai testi in lingua italiana</p><ul><li>Creation (verde): il testo viene aggiunto in italiano.</li><li>Mutation (viola): il testo italiano viene modificato. Nella colonna «Text IT» il testo rimosso viene barrato in rosso e nella colonna «New Text IT» il nuovo testo viene evidenziato in verde. Se l’intero testo tedesco è stato creato ex novo (colonna «Text DE» vuota e testo nella colonna «New text DE»), la cella vuota della colonna «Text IT» viene traslata con il nuovo testo italiano nella colonna «New text IT». L’intero testo è verde.</li><li>Suppression (rosso): il testo italiano viene cancellato.</li><li>Ignore (nero): nessuna modifica al testo italiano. Queste righe sono indicate per riprodurre il contesto classificatorio. Non vengono modificate e continuano ad essere valide. Se nelle colonne successive sono indicati tre punti «...», questa riga indica che non tutte le informazioni della classificazione sono riportate qui.</li></ul></td></tr>
<tr><th scope="row" class="bund-excel-gruen">Text IT / Subregister title</th><td><p>Contiene il titolo del sottoregistro</p><p>o il testo in italiano della CHOP YYYY pubblicato nell’ottobre YYYY-1.</p></td></tr>
<tr><th scope="row" class="bund-excel-gruen">New text IT / Comment IT</th><td><p>Contiene un breve testo introduttivo al sottoregistro in italiano</p><p>o il nuovo testo in italiano.</p></td></tr>
</tbody>
</table>
<p>&nbsp;</p>








La tabella contiene il confronto delle correzioni nelle tre lingue. La tabella seguente mostra l’estratto relativo alla versione in lingua italiana.
<br>
<br>
<div class="bund-beispiel-scroll bund-beispiel-scroll--breit" role="region" aria-label="Estratto della tabella Excel degli aggiornamenti della CHOP: colonne della versione italiana" tabindex="0">
<table class="td-initial bund-beispiel bund-beispiel--breit">
<caption class="visually-hidden">Estratto della tabella Excel degli aggiornamenti della CHOP: colonne della versione italiana</caption>
<thead><tr><th scope="col" class="bund-excel-orange">Date and subregister number</th><th scope="col" class="bund-excel-orange">Line number for the subregister</th><th scope="col" class="bund-excel-orange">nbchar</th><th scope="col" class="bund-excel-gelb">Modification DE</th><th scope="col" class="bund-excel-orange">Zcode</th><th scope="col" class="bund-excel-orange">Item / Subregister number</th><th scope="col" class="bund-excel-gelb">Text DE / Subregister title</th><th scope="col" class="bund-excel-gelb">New text DE / Comment DE</th><th scope="col" class="bund-excel-gruen bund-beispiel__sprache">Modification IT / Subregister number</th><th scope="col" class="bund-excel-gruen">Text IT / Subregister title</th><th scope="col" class="bund-excel-gruen">New text IT / Comment IT</th></tr></thead>
<tbody>
<tr class="bund-beispiel__sr"><td>01.01.YYYY-SR1</td><td>0</td><td></td><td></td><td></td><td><span class="bund-beispiel__fett">SR1</span></td><td><span class="bund-beispiel__fett">Titel des Unterregisters</span></td><td>Kurzer einführender Text zum Unterregister.</td><td class="bund-beispiel__sprache"><span class="bund-beispiel__fett">SR1</span></td><td><span class="bund-beispiel__fett">Titolo del sottoregistro</span></td><td>Breve testo introduttivo al sottoregistro.</td></tr>
<tr class="bund-beispiel__ignore"><td>01.01.YYYY-SR1</td><td>1</td><td>6</td><td>Ignore</td><td>ZNN.NN.NN</td><td>T</td><td>Kode-Titel</td><td></td><td class="bund-beispiel__sprache">Ignore</td><td>Titolo del codice</td><td></td></tr>
<tr class="bund-beispiel__creation"><td>01.01.YYYY-SR1</td><td>2</td><td>6</td><td>Creation</td><td>ZNN.NN.NN</td><td>B</td><td></td><td>Neue ergänzende Beschreibung</td><td class="bund-beispiel__sprache">Mutation</td><td></td><td>Nuova descrizione complementare</td></tr>
<tr class="bund-beispiel__mutation"><td>01.01.YYYY-SR1</td><td>3</td><td>6</td><td>Mutation</td><td>ZNN.NN.NN</td><td>X</td><td>Text des Exklusivum <del>zu löschender Text im Exklusivum</del> (MM.MM.-)</td><td>Text des Exklusivum (MM.MM.-)</td><td class="bund-beispiel__sprache">Mutation</td><td>Testo dell’esclusione <del>Testo da cancellare nell’esclusione</del> (MM.MM.-)</td><td>Testo dell’esclusione (MM.MM.-)</td></tr>
</tbody>
</table>
</div>
<br>
<br>
