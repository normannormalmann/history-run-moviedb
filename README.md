# Filmzeitreise

Deutsch · [English](README.en.md)

![Ein Reisender blickt über ein Tal mit Pyramiden, römischen Bögen und einer modernen Skyline.](panorama.webp)

Eine chronologische Reise von der Eiszeit bis in die Gegenwart. Der Katalog enthält **210 Spielfilme und 27 Serien oder Mehrteiler**. Die meisten Produktionen stammen aus der Zeit ab 2000. Dazu kommen ältere Klassiker, vor allem aus Afrika, Asien und Südamerika. Dokumentarfilme sind ausgenommen. Als zeitlicher Anker dient jeweils der Schwerpunkt der Handlung.

**[Filmzeitreise im Browser öffnen](https://normannormalmann.github.io/history-run-moviedb/)**

## Start

Öffne `index.html` in einem aktuellen Browser. Die Anwendung funktioniert als statische Seite direkt aus dem Projektordner. Die Bilder der Filme und Serien benötigen eine Internetverbindung. Die Webseite zeigt zuerst gestaltete Titelkarten. Mit **Plakate laden** kommen 74 Vorschauen von MoviePosterDB dazu. Bei einem Ladefehler bleibt eine gestaltete Titelkarte mit Titel und Jahr sichtbar.

- **EN** oben rechts stellt die Seite auf Englisch um, **DE** zurück auf Deutsch. Beim ersten Besuch entscheidet die Sprache des Browsers.
- Der **Zeitstrahl** bleibt beim Scrollen oben stehen und zeigt, in welcher Zeit du gerade bist. Ein Tippen oder Ziehen springt in eine andere Zeit. Mit den Pfeiltasten geht es Reihe für Reihe weiter.
- Die **Weltkarte** (Globus neben der Ansichtsauswahl) zeigt jeden Titel an einem wichtigen Schauplatz. Beim Ziehen am Zeitstrahl wandert die Reise über die Karte. Mit einem Regionenfilter zoomt sie auf das Gebiet.
- **Was schauen wir heute?** öffnet einen zufälligen ungesehenen Titel, passend zu den gesetzten Filtern.
- In der Detailansicht führt **Wo läuft das?** zur Suche von JustWatch. Jeder Titel hat eine eigene Adresse, die du teilen kannst.
- **Weltreise** zeigt die 137 später aufgenommenen Filme und Serien. Mit **Alle Routen** kehrst du zu allen 237 Titeln zurück.
- Im **Regionenfilter** kannst du zum Beispiel Südostasien wählen oder ganz Asien erkunden. Er erfasst Handlungsorte und erzählte Perspektiven. Mehrere Zuordnungen sind möglich. Die Zuordnung sagt nichts über das Produktionsland aus.
- Unter **24 Doppelabende entdecken** findest du thematische Paare. Über **Perspektivwechsel** in der Detailansicht gelangst du direkt zum zweiten Film.
- Die **Kurzroute** markiert 30 persönliche Empfehlungen. Ein Stern auf dem Plakat kennzeichnet diese Titel.
- Die Route **Napoleon bis 1848** verbindet den Vierteiler mit Christian Clavier unter anderem mit *Peterloo*, *Der Graf von Monte Christo* und *Les Misérables*.
- In der Detailansicht stehen historische Freiheiten und Quellen direkt beim Film. Die drei Kategorien lauten „Reale Ereignisse“, „Freie Handlung“ und „Stark stilisiert“.
- Mit den Pfeiltasten wechselst du in der Detailansicht den Titel. Escape schließt das Fenster. Mit der Taste / gelangst du zur Suche.

## Drei Doppelabende zum Einstieg

| Erster Titel | Zweiter Titel | Worauf du achten kannst |
| --- | --- | --- |
| 1492 – Die Eroberung des Paradieses | Und dann der Regen | Wer bestimmt das Bild von Kolumbus und wer darf beim Filmdreh in Bolivien mitreden? |
| Der mit dem Wolf tanzt | Begrabt mein Herz am Wounded Knee | Wie verändert sich der Blick auf die Lakota, wenn die Geschichte den Armeeposten verlässt? |
| Flags of Our Fathers | Letters from Iwo Jima | Wie erzählt derselbe Regisseur die Schlacht aus amerikanischer und japanischer Sicht? |

Die Kapitel dienen zur Orientierung. Für die Inuit-Legende *Atanarjuat* und das Māori-Abenteuer *The Dead Lands* gibt es keine genaue Jahresangabe. Ihre Positionen auf dem Zeitstrahl sind angenähert.

## Deine Listen

Fortschritt und Merkliste speichert der Browser lokal. Unter **Fortschritt & Einstellungen** kannst du beide Listen als JSON exportieren und später wieder einlesen. Beim Import werden die Listen zusammengeführt. Bei einem Wechsel des Speicherorts, Browsers oder Geräts empfiehlt sich ein vorheriger Export. Alle bisherigen 100 IDs bleiben erhalten. Die Nummer auf der Karte zeigt die aktuelle Position in der Chronologie. Gespeichert wird die unveränderliche ID des Titels.

## Projektstruktur

| Datei | Aufgabe |
| --- | --- |
| `katalog.js` | Titel, historische Anmerkungen, Quellen, Bildadressen und feste IDs |
| `englisch.js` | Englische Titel, Texte und Beschriftungen |
| `app.js` | Filter, Epochen, Ansichten, Merkliste, Fortschritt und Datensicherung |
| `index.html`, `stil.css` | Seitenstruktur und Layout für Desktop und Smartphone |
| `impressum.html`, `datenschutz.html` | Impressum und Datenschutzerklärung der Webseite |
| `karte.js` | Umrisse der Weltkarte ([Natural Earth](https://www.naturalearthdata.com/), gemeinfrei) und ein Schauplatz je Titel |
| `panorama.webp`, `blende.svg` | Titelmotiv und Markenzeichen, `panorama.png` ist das Original |
| `vorschau.jpg` | Vorschaubild für geteilte Links |
| `katalog.test.js` | Daten- und Funktionstests |
| `build.js` | Erzeugt eine einzelne HTML-Datei mit den lokalen Ressourcen |
| `.githooks/pre-push` | Stoppt einen Push, wenn Tests fehlschlagen. Einmal einschalten: `git config core.hooksPath .githooks` |
| `.github/workflows/seite.yml` | Testen und Veröffentlichen über GitHub Actions, startet nur von Hand |
| `readme.js` | Schreibt den Katalog in beiden README-Dateien und die Tabelle der Bildnachweise neu |

## Entwicklung

Für Tests und den Bau der Einzeldatei genügt Node.js ab Version 20. Es gibt keine zusätzlichen Paketabhängigkeiten.

```sh
node katalog.test.js
node build.js
```

Die erzeugte Datei liegt unter `dist/Filmzeitreise.html`. Das Titelpanorama ist eingebettet. Die Plakate bleiben externe Verweise.

## Bildrechte und Datenschutz

[Alle 237 Bildnachweise](BILDNACHWEISE.md) sind auch in der Anwendung verlinkt. © Filmplakate und Seriencover bei den jeweiligen Rechteinhabern. Quellenhinweise ersetzen keine Veröffentlichungserlaubnis. Für 74 Titel kommt die [Vorschau-Einbettung von MoviePosterDB](https://movieposterdb.com/it/embed/docs) zum Einsatz. Bei den übrigen 163 Motiven ist eine öffentliche Nutzung nicht geklärt. Webseite und README zeigen sie deshalb nicht.

Beim Abruf der Bilder erhält der jeweilige Anbieter die üblichen Verbindungsdaten. Auf der Webseite laden Plakate deshalb erst nach Zustimmung. Die Wahl speichert der Browser lokal. Das Projekt enthält keine Analyse- oder Tracking-Skripte. Unter **Fortschritt & Einstellungen** lässt sie sich jederzeit ändern. Die lokale Datei lädt alle Motive ohne Rückfrage. Vor öffentlicher Bereitstellung sind die Nutzungsbedingungen und Rechte für den konkreten Einsatz zu prüfen.

<!-- KATALOG:START -->
## Katalog

Gezeigt werden nur die Vorschauen von MoviePosterDB. Ein Klick auf ein Plakat führt zur Bildquelle. ★ kennzeichnet die Kurzroute.

### Frühzeit & Antike

Vor rund 20.000 Jahren – 415 · 13 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/alpha-2018/p/01DXF5RN7R10ZVEDCA2GEWJ447"><img src="https://posters.movieposterdb.com/20_01/2018/4244998/s_4244998_9fd34664.jpg?v=2" width="140" alt="Plakat zu Alpha"></a><br><b>Alpha</b> ★<br><sub>vor rund 20.000 Jahren<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Der Mann aus dem Eis</b><br><sub>um 3300 v. Chr.<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/tut"><img src="https://posters.movieposterdb.com/15_04/2015/3214310/s_3214310_3a0889ed.jpg?v=2" width="140" alt="Plakat zu Tut – Der größte Pharao aller Zeiten"></a><br><b>Tut – Der größte Pharao aller Zeiten</b> ★<br><sub>14. Jh. v. Chr.<br>Serie · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/troja"><img src="https://posters.movieposterdb.com/04_12/2004/0332452/s_308_0332452_8a38e6b8.jpg?v=2" width="140" alt="Plakat zu Troja"></a><br><b>Troja</b> ★<br><sub>um 1200 v. Chr. · Sagenzeit<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/300"><img src="https://posters.movieposterdb.com/07_12/2006/416449/s_416449_5fbcef24.jpg?v=2" width="140" alt="Plakat zu 300"></a><br><b>300</b><br><sub>480 v. Chr.<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/alexander"><img src="https://posters.movieposterdb.com/12_03/2004/346491/s_346491_39984823.jpg?v=2" width="140" alt="Plakat zu Alexander"></a><br><b>Alexander</b><br><sub>336–323 v. Chr.<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Asoka – Der Weg des Kriegers</b><br><sub>3. Jh. v. Chr.<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/hero"><img src="https://posters.movieposterdb.com/05_01/2002/0299977/s_5226_0299977_936125c2.jpg?v=2" width="140" alt="Plakat zu Hero"></a><br><b>Hero</b><br><sub>3. Jh. v. Chr.<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/rome"><img src="https://posters.movieposterdb.com/08_08/2005/384766/s_384766_2a72266d.jpg?v=2" width="140" alt="Plakat zu Rom"></a><br><b>Rom</b> ★<br><sub>52–29 v. Chr.<br>Serie · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/barbarians-2020"><img src="https://posters.movieposterdb.com/21_11/2020/9184986/s_9184986_cad0c2a2.jpg?v=2" width="140" alt="Plakat zu Barbaren"></a><br><b>Barbaren</b><br><sub>9 n. Chr.<br>Serie · 2020</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/gladiator"><img src="https://posters.movieposterdb.com/11_05/2000/172495/s_172495_d5884014.jpg?v=2" width="140" alt="Plakat zu Gladiator"></a><br><b>Gladiator</b> ★<br><sub>ab 180 n. Chr.<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/chi-bi/p/013YB0375GE7AW51M5D8MX4A2Z"><img src="https://posters.movieposterdb.com/09_02/2008/425637/s_425637_9d10b864.jpg?v=2" width="140" alt="Plakat zu Red Cliff"></a><br><b>Red Cliff</b><br><sub>208 n. Chr.<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/agora-die-saulen-des-himmels"><img src="https://posters.movieposterdb.com/10_02/2009/1186830/s_1186830_1e7b5e96.jpg?v=2" width="140" alt="Plakat zu Agora – Die Säulen des Himmels"></a><br><b>Agora – Die Säulen des Himmels</b><br><sub>um 391–415<br>Film · 2009</sub></td>
</tr>
</table>

### Mittelalter

645 – um 1500 · 18 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/the-great-battle"><img src="https://posters.movieposterdb.com/20_01/2018/6931414/s_6931414_64cd9b7a.jpg?v=2" width="140" alt="Plakat zu The Great Battle"></a><br><b>The Great Battle</b><br><sub>645<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/vikings"><img src="https://posters.movieposterdb.com/14_05/2013/2306299/s_2306299_fb7d96ff.jpg?v=2" width="140" alt="Plakat zu Vikings"></a><br><b>Vikings</b><br><sub>ab 793<br>Serie · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/the-last-kingdom/p/019TVEJBN04QD3GXB8GKNMF8T4"><img src="https://posters.movieposterdb.com/15_07/2015/4179452/s_4179452_80ee4fd1.jpg?v=2" width="140" alt="Plakat zu The Last Kingdom"></a><br><b>The Last Kingdom</b> ★<br><sub>9. Jh., bis 878<br>Serie · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-northman/p/01GX1PDYKRT6XQJC2EAXS8HETK"><img src="https://posters.movieposterdb.com/23_04/2022/11138512/s_the-northman-movie-poster_8a2c67a2.jpg?v=2" width="140" alt="Plakat zu The Northman"></a><br><b>The Northman</b><br><sub>um 900<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><b>Atanarjuat – Die Legende vom schnellen Läufer</b><br><sub>Inuit-Legende · undatiert<br>Film · 2001</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-physician/p/017ZC4K4X0E2HXPS15Y8Q9BPEH"><img src="https://posters.movieposterdb.com/13_07/2013/2101473/s_2101473_00c4b14c.jpg?v=2" width="140" alt="Plakat zu Der Medicus"></a><br><b>Der Medicus</b><br><sub>11. Jh.<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/i-pilastri-della-terra"><img src="https://posters.movieposterdb.com/10_11/2010/1453159/s_1453159_72987be8.jpg?v=2" width="140" alt="Plakat zu Die Säulen der Erde"></a><br><b>Die Säulen der Erde</b><br><sub>12. Jh.<br>Serie · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/kingdom-of-heaven/p/013XJJ1WM060E2RQ2VJDGDYV0D"><img src="https://posters.movieposterdb.com/09_02/2005/320661/s_320661_7819a0c2.jpg?v=2" width="140" alt="Plakat zu Königreich der Himmel"></a><br><b>Königreich der Himmel</b> ★<br><sub>1184–1187<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/mongol"><img src="https://posters.movieposterdb.com/08_08/2007/416044/s_416044_16732104.jpg?v=2" width="140" alt="Plakat zu Der Mongole"></a><br><b>Der Mongole</b><br><sub>spätes 12. Jh. bis 1206<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Keïta! L’héritage du griot</b><br><sub>13. Jh. · Rahmen in den 1990ern<br>Film · 1995</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Yeelen – Das Licht</b><br><sub>etwa 13. Jh. · nicht genau datiert<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/outlaw-king/p/01DXF5R9GRDYVEDT3SEF7B1YVS"><img src="https://posters.movieposterdb.com/20_01/2018/6679794/s_6679794_c2f7de07.jpg?v=2" width="140" alt="Plakat zu Outlaw King"></a><br><b>Outlaw King</b><br><sub>1304–1307<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Der Name der Rose</b><br><sub>1327<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-duel"><img src="https://posters.movieposterdb.com/21_11/2021/4244994/s_4244994_5e36f0ea.jpg?v=2" width="140" alt="Plakat zu The Last Duel"></a><br><b>The Last Duel</b> ★<br><sub>1386<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><b>The King</b><br><sub>1415<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Die Medici – Herrscher von Florenz</b><br><sub>ab 1429<br>Serie · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>1492 – Die Eroberung des Paradieses</b><br><sub>ab 1492<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/apocalypto"><img src="https://posters.movieposterdb.com/06_09/2006/0472043/s_135275_0472043_3a1b3635.jpg?v=2" width="140" alt="Plakat zu Apocalypto"></a><br><b>Apocalypto</b><br><sub>um 1500 · sehr frei<br>Film · 2006</sub></td>
</tr>
</table>

### Frühe Neuzeit

1502 – 1803 · 33 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><b>The Last Queen</b><br><sub>1516<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lutero/p/011BTHKWFRQNX0FA842B4Z5F0B"><img src="https://posters.movieposterdb.com/06_05/2003/0309820/s_110360_0309820_a4ab6f95.jpg?v=2" width="140" alt="Plakat zu Luther"></a><br><b>Luther</b><br><sub>Schwerpunkt 1517–1521<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>Hernán</b><br><sub>1519–1521<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>Urumi</b><br><sub>1502–1524 · Schwerpunkt 1524<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><b>Wölfe – Wolf Hall</b> ★<br><sub>um 1529–1536<br>Serie · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Legend of Suriyothai</b><br><sub>Schwerpunkt 1548<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>Mein kleiner Franzose war sehr lecker</b><br><sub>Mitte des 16. Jh.<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><b>Aguirre, der Zorn Gottes</b><br><sub>1560–1561<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/jodhaa-akbar"><img src="https://posters.movieposterdb.com/08_11/2007/449994/s_449994_cf2b012e.jpg?v=2" width="140" alt="Plakat zu Jodhaa Akbar"></a><br><b>Jodhaa Akbar</b><br><sub>16. Jh., ab den 1560ern<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><b>Die sieben Samurai</b><br><sub>Ende des 16. Jh.<br>Film · 1954</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Der Admiral – Roaring Currents</b><br><sub>1597<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/shogun/p/01HHA5Y3M8AE9YPDPEVD785BB3"><img src="https://posters.movieposterdb.com/23_12/2023/2788316/s_shogun-movie-poster_0c0e7812.jpg?v=2" width="140" alt="Plakat zu Shōgun"></a><br><b>Shōgun</b> ★<br><sub>um 1600<br>Serie · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Mughal-e-Azam</b><br><sub>um 1600<br>Film · 1960</sub></td>
<td align="center" valign="top" width="20%"><b>The New World</b><br><sub>ab 1607<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>Die drei Musketiere – D’Artagnan</b><br><sub>1620er-Jahre<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Sultan Agung</b><br><sub>1613–1629 · Schwerpunkt 1628<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/namhansanseong"><img src="https://posters.movieposterdb.com/19_12/2017/7160176/s_7160176_6c21a702.jpg?v=2" width="140" alt="Plakat zu The Fortress"></a><br><b>The Fortress</b><br><sub>Winter 1636/37<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Silence</b><br><sub>um 1640<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-madchen-mit-einem-perlenohrring"><img src="https://posters.movieposterdb.com/08_01/2003/335119/s_335119_68541c5a.jpg?v=2" width="140" alt="Plakat zu Das Mädchen mit dem Perlenohrring"></a><br><b>Das Mädchen mit dem Perlenohrring</b><br><sub>1665<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/versailles-2015/p/01A5P5GK98W0HQMRAAVZD7PZWE"><img src="https://posters.movieposterdb.com/15_12/2015/3830558/s_3830558_42aa01c6.jpg?v=2" width="140" alt="Plakat zu Versailles"></a><br><b>Versailles</b><br><sub>ab 1667<br>Serie · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Quilombo</b><br><sub>17. Jh. · bis 1695<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Adanggaman</b><br><sub>Ende des 17. Jh.<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Ceddo</b><br><sub>17. und 18. Jh. · verdichtet<br>Film · 1977</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-favourite/p/01GA3YHJ10S20X196D6GSSK0BV"><img src="https://posters.movieposterdb.com/22_08/2018/5083738/s_5083738_2926cefe.png?v=2" width="140" alt="Plakat zu The Favourite – Intrigen und Irrsinn"></a><br><b>The Favourite – Intrigen und Irrsinn</b><br><sub>frühes 18. Jh.<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>The Dead Lands</b><br><sub>Vor der Kolonisierung · undatiert<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Mission</b><br><sub>1750er-Jahre<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><b>Bang Rajan – Kampf der Verlorenen</b><br><sub>1765–1767<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/royal-affair"><img src="https://posters.movieposterdb.com/12_02/2012/1276419/s_1276419_690851b6.jpg?v=2" width="140" alt="Plakat zu Die Königin und der Leibarzt"></a><br><b>Die Königin und der Leibarzt</b><br><sub>1768–1772<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>John Adams</b><br><sub>1770–1776<br>Serie · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/adios-a-la-reina"><img src="https://posters.movieposterdb.com/12_04/2012/1753813/s_1753813_e42f61e6.jpg?v=2" width="140" alt="Plakat zu Leb wohl, meine Königin!"></a><br><b>Leb wohl, meine Königin!</b><br><sub>Juli 1789<br>Film · 2012</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Ein Volk und sein König</b> ★<br><sub>1789–1793<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Zama</b><br><sub>1790er-Jahre<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Toussaint Louverture</b><br><sub>1791–1803<br>Serie · 2012</sub></td>
</tr>
</table>

### 19. Jahrhundert

1795 – um 1900 · 39 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/napoleon-2002"><img src="https://posters.movieposterdb.com/05_10/2002/0253839/s_61261_0253839_4ac48582.jpg?v=2" width="140" alt="Plakat zu Napoleon"></a><br><b>Napoleon</b> ★<br><sub>1795–1815, mit Epilog<br>Serie · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Adieu Bonaparte</b><br><sub>1798–1799<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/master-and-commander-bis-ans-ende-der-welt"><img src="https://posters.movieposterdb.com/06_05/2003/0311113/s_114869_0311113_bdd9cdb3.jpg?v=2" width="140" alt="Plakat zu Master and Commander – Bis ans Ende der Welt"></a><br><b>Master and Commander – Bis ans Ende der Welt</b><br><sub>1805<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/war-peace"><img src="https://posters.movieposterdb.com/16_01/2016/3910804/s_3910804_2a3cb7f7.jpg?v=2" width="140" alt="Plakat zu Krieg und Frieden"></a><br><b>Krieg und Frieden</b><br><sub>1805–1812 mit Ausblick<br>Serie · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>The Liberator</b><br><sub>ab 1810<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/taboo-tt3647998"><img src="https://posters.movieposterdb.com/26_06/2017/3647998/s_taboo-movie-poster_5007b871.jpg?v=2" width="140" alt="Plakat zu Taboo"></a><br><b>Taboo</b><br><sub>1814<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Peterloo</b> ★<br><sub>1815–1819<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Der Graf von Monte Christo</b> ★<br><sub>ab 1815<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Shaka Zulu</b><br><sub>1816–1828 mit Rückblenden<br>Serie · 1986</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-woman-king"><img src="https://posters.movieposterdb.com/23_04/2022/8093700/s_the-woman-king-movie-poster_1ea5d2bc.jpg?v=2" width="140" alt="Plakat zu The Woman King"></a><br><b>The Woman King</b><br><sub>1823<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Revenant – Der Rückkehrer</b><br><sub>1823<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/les-miserables-2012"><img src="https://posters.movieposterdb.com/12_11/2012/1707386/s_1707386_a47139df.jpg?v=2" width="140" alt="Plakat zu Les Misérables"></a><br><b>Les Misérables</b> ★<br><sub>Schwerpunkt 1832<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>The Convert</b><br><sub>1830er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/12-years-a-slave"><img src="https://posters.movieposterdb.com/13_12/2013/2024544/s_2024544_44bb40fe.jpg?v=2" width="140" alt="Plakat zu 12 Years a Slave"></a><br><b>12 Years a Slave</b> ★<br><sub>1841–1853<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Die andere Heimat – Chronik einer Sehnsucht</b><br><sub>ab 1842<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Der junge Karl Marx</b><br><sub>1843–1848<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Camila – Das Mädchen und der Priester</b><br><sub>1847–1848<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Harriet – Der Weg in die Freiheit</b><br><sub>ab 1849<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>Die Kaiserin</b><br><sub>ab 1853<br>Serie · 2022</sub></td>
<td align="center" valign="top" width="20%"><b>Die Schachspieler</b><br><sub>1856<br>Film · 1977</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Der Leopard</b><br><sub>ab 1860<br>Serie · 2025</sub></td>
<td align="center" valign="top" width="20%"><b>Der mit dem Wolf tanzt</b><br><sub>ab 1863<br>Film · 1990</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lincoln"><img src="https://posters.movieposterdb.com/13_01/2012/443272/s_443272_1026aa8c.jpg?v=2" width="140" alt="Plakat zu Lincoln"></a><br><b>Lincoln</b><br><sub>Anfang 1865<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>GomBurZa</b><br><sub>1872<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-samurai"><img src="https://posters.movieposterdb.com/04_12/2003/0325710/s_506_0325710_41283dce.jpg?v=2" width="140" alt="Plakat zu Last Samurai"></a><br><b>Last Samurai</b> ★<br><sub>1876–1877<br>Film · 2003</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Begrabt mein Herz am Wounded Knee</b><br><sub>1876–1890<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Al-Mummia</b><br><sub>1881<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><b>Charité</b><br><sub>ab 1888<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Lagaan – Es war einmal in Indien</b><br><sub>1893<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>Der vermessene Mensch</b><br><sub>1896 bis Anfang des 20. Jh.<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>José Rizal</b><br><sub>1861–1896 · Schwerpunkt 1896<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><b>Guerra de Canudos</b><br><sub>1896–1897<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/there-will-be-blood"><img src="https://posters.movieposterdb.com/07_11/2007/469494/s_469494_95a68147.jpg?v=2" width="140" alt="Plakat zu There Will Be Blood"></a><br><b>There Will Be Blood</b><br><sub>ab 1898<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Heneral Luna</b><br><sub>1899<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>Tjoet Nja’ Dhien</b><br><sub>1899 bis Anfang des 20. Jh.<br>Film · 1988</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Sarraounia</b><br><sub>1899<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><b>Goyo: The Boy General</b><br><sub>Juni bis Dezember 1899<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Kartini</b><br><sub>um 1900<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Fitzcarraldo</b><br><sub>um 1900<br>Film · 1982</sub></td>
</tr>
</table>

### Zeitalter der Weltkriege

1901 – 1945 · 45 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><b>Colonos</b><br><sub>1901<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Morenga</b><br><sub>1904–1907<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><b>Der letzte Kaiser</b><br><sub>1908–1967<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><b>Der Schamane und die Schlange</b><br><sub>1909 und 1940<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/les-suffragettes"><img src="https://posters.movieposterdb.com/15_09/2015/3077214/s_3077214_bb8316f8.jpg?v=2" width="140" alt="Plakat zu Suffragette – Taten statt Worte"></a><br><b>Suffragette – Taten statt Worte</b><br><sub>1912–1913<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wei%C3%9Fe-band-eine-deutsche-kindergeschichte"><img src="https://posters.movieposterdb.com/09_10/2009/1149362/s_1149362_189d1bf5.jpg?v=2" width="140" alt="Plakat zu Das weiße Band – Eine deutsche Kindergeschichte"></a><br><b>Das weiße Band – Eine deutsche Kindergeschichte</b><br><sub>1913–1914<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Gandhi</b><br><sub>1893–1948<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>Theeb</b><br><sub>1916<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/1917/p/01EWR2ET38A2ZAJQ0G3FP87GM1"><img src="https://posters.movieposterdb.com/21_01/2019/8579674/s_8579674_0d3547f1.jpg?v=2" width="140" alt="Plakat zu 1917"></a><br><b>1917</b> ★<br><sub>April 1917<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/a-louest-rien-de-nouveau-tt1016150"><img src="https://posters.movieposterdb.com/25_11/2022/1016150/s_im-westen-nichts-neues-movie-poster_21be6cd4.jpg?v=2" width="140" alt="Plakat zu Im Westen nichts Neues"></a><br><b>Im Westen nichts Neues</b><br><sub>1917–1918<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/peaky-blinders-gangs-of-birmingham"><img src="https://posters.movieposterdb.com/14_08/2013/2442560/s_2442560_57ca968f.jpg?v=2" width="140" alt="Plakat zu Peaky Blinders – Gangs of Birmingham"></a><br><b>Peaky Blinders – Gangs of Birmingham</b><br><sub>1919<br>Serie · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Killers of the Flower Moon</b><br><sub>frühe 1920er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Aufstand in Patagonien</b><br><sub>1920–1922<br>Film · 1974</sub></td>
<td align="center" valign="top" width="20%"><b>The Rebel</b><br><sub>1922<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Lebewohl, meine Konkubine</b><br><sub>1924–1977<br>Film · 1993</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/babylon-berlin"><img src="https://posters.movieposterdb.com/24_03/2018/4378376/s_babylon-berlin-movie-poster_a44b6d01.jpg?v=2" width="140" alt="Plakat zu Babylon Berlin"></a><br><b>Babylon Berlin</b> ★<br><sub>Frühjahr 1929<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Omar Mukhtar – Löwe der Wüste</b><br><sub>1929–1931<br>Film · 1981</sub></td>
<td align="center" valign="top" width="20%"><b>Indochine</b><br><sub>1930–1954<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><b>Long Walk Home</b><br><sub>1931<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Hamaca paraguaya</b><br><sub>14. Juni 1935<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Olga</b><br><sub>1934–1942<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>City of Life and Death</b><br><sub>Dezember 1937<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Kundun</b><br><sub>1937–1959<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><b>München – Im Angesicht des Krieges</b><br><sub>September 1938<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/le-discours-dun-roi"><img src="https://posters.movieposterdb.com/10_12/2010/1504320/s_1504320_65b7a052.jpg?v=2" width="140" alt="Plakat zu The King’s Speech – Die Rede des Königs"></a><br><b>The King’s Speech – Die Rede des Königs</b><br><sub>Schwerpunkt 1939<br>Film · 2010</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-pianist"><img src="https://posters.movieposterdb.com/05_12/2002/0253474/s_74021_0253474_0789ca82.jpg?v=2" width="140" alt="Plakat zu Der Pianist"></a><br><b>Der Pianist</b> ★<br><sub>1939–1945<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Chronik der Jahre der Glut</b><br><sub>1939–1954<br>Film · 1975</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/dunkirk/p/01GR6G53T80FYJ7TQP9Y38NP87"><img src="https://posters.movieposterdb.com/23_02/2017/5013056/s_dunkirk-movie-poster_4e89cfce.jpg?v=2" width="140" alt="Plakat zu Dunkirk"></a><br><b>Dunkirk</b><br><sub>Mai und Juni 1940<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Oro, Plata, Mata</b><br><sub>1941–1945<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>Die Wannseekonferenz</b><br><sub>20. Januar 1942<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Leftenan Adnan</b><br><sub>1941–1942<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Emitaï – Gott des Donners</b><br><sub>um 1942<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/sophie-scholl-die-letzten-tage"><img src="https://posters.movieposterdb.com/09_02/2005/426578/s_426578_f1fe5ca2.jpg?v=2" width="140" alt="Plakat zu Sophie Scholl – Die letzten Tage"></a><br><b>Sophie Scholl – Die letzten Tage</b><br><sub>Februar 1943<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>Tage des Ruhms</b><br><sub>1943–1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Ferner Donner</b><br><sub>1943<br>Film · 1973</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/hermanos-de-sangre"><img src="https://posters.movieposterdb.com/05_08/2001/0185906/s_47934_0185906_e530b563.jpg?v=2" width="140" alt="Plakat zu Band of Brothers – Wir waren wie Brüder"></a><br><b>Band of Brothers – Wir waren wie Brüder</b><br><sub>1944–1945<br>Serie · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>Camp der Verlorenen</b><br><sub>November und Dezember 1944<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Flags of Our Fathers</b><br><sub>Februar 1945 und danach<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Letters from Iwo Jima</b><br><sub>Februar und März 1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/der-untergang/p/0104ASFM6G89M5YJN2547A6GBB"><img src="https://posters.movieposterdb.com/04_12/2004/0363163/s_2147_0363163_8e4dc6a1.jpg?v=2" width="140" alt="Plakat zu Der Untergang"></a><br><b>Der Untergang</b> ★<br><sub>April und Mai 1945<br>Film · 2004</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/oppenheimer"><img src="https://posters.movieposterdb.com/23_06/2023/15398776/s_oppenheimer-movie-poster_22ad489e.jpg?v=2" width="140" alt="Plakat zu Oppenheimer"></a><br><b>Oppenheimer</b> ★<br><sub>Schwerpunkt Juli 1945<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>In This Corner of the World</b><br><sub>1944–1945 · Schwerpunkt August 1945<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>Die letzten Glühwürmchen</b><br><sub>Juni bis September 1945<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Soekarno</b><br><sub>bis 17. August 1945<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Die Harfe von Burma</b><br><sub>ab Juli 1945<br>Film · 1956</sub></td>
</tr>
</table>

### Nachkriegszeit

1946 – 1990 · 64 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><b>Manto</b><br><sub>1946–1950<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Leben!</b><br><sub>1940er- bis 1970er-Jahre<br>Film · 1994</sub></td>
<td align="center" valign="top" width="20%"><b>Earth</b><br><sub>1947<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><b>Eine Stadt der Traurigkeit</b><br><sub>1945–1949<br>Film · 1989</sub></td>
<td align="center" valign="top" width="20%"><b>Farha</b><br><sub>1948<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Der Duft der grünen Papaya</b><br><sub>1951 und zehn Jahre später<br>Film · 1993</sub></td>
<td align="center" valign="top" width="20%"><b>Die Reise des jungen Che</b><br><sub>1952<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Der stille Amerikaner</b><br><sub>1952<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wunder-von-bern"><img src="https://posters.movieposterdb.com/05_10/2003/0326429/s_55847_0326429_4509eb86.jpg?v=2" width="140" alt="Plakat zu Das Wunder von Bern"></a><br><b>Das Wunder von Bern</b><br><sub>1954<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>Schlacht um Algier</b><br><sub>1954–1957 mit Ausblick bis 1962<br>Film · 1966</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-revolution-silencieuse"><img src="https://posters.movieposterdb.com/20_01/2018/6576556/s_6576556_665fc4d3.jpg?v=2" width="140" alt="Plakat zu Das schweigende Klassenzimmer"></a><br><b>Das schweigende Klassenzimmer</b><br><sub>1956<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Der Staat gegen Fritz Bauer</b><br><sub>ab 1957<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>Lumumba</b><br><sub>1960–1961<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Sambizanga</b><br><sub>1961<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/bridge-of-spies"><img src="https://posters.movieposterdb.com/15_09/2015/3682448/s_3682448_e6943df5.jpg?v=2" width="140" alt="Plakat zu Bridge of Spies – Der Unterhändler"></a><br><b>Bridge of Spies – Der Unterhändler</b><br><sub>Schwerpunkt 1962<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Hidden Figures – Unerkannte Heldinnen</b><br><sub>1961–1962<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>Mandela – Der lange Weg zur Freiheit</b><br><sub>1940er-Jahre bis 1994<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Selma</b><br><sub>1965<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><b>Die Schwarze aus Dakar</b><br><sub>Mitte der 1960er-Jahre<br>Film · 1966</sub></td>
<td align="center" valign="top" width="20%"><b>Ein Jahr in der Hölle</b><br><sub>1965<br>Film · 1982</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Gie</b><br><sub>Ende der 1950er bis 1969<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>Half of a Yellow Sun</b><br><sub>1967–1970<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Tunnels: Sun in the Dark</b><br><sub>1967<br>Film · 2025</sub></td>
<td align="center" valign="top" width="20%"><b>Das Blut des Condors</b><br><sub>1960er-Jahre<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><b>Birds of Passage – Das grüne Gold der Wayuu</b><br><sub>1968–1980<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/first-man"><img src="https://posters.movieposterdb.com/26_09/2018/1213641/s_first-man-movie-poster_dc370c23.webp?v=2" width="140" alt="Plakat zu Aufbruch zum Mond"></a><br><b>Aufbruch zum Mond</b> ★<br><sub>1961–1969<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Vier Tage im September</b><br><sub>September 1969<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><b>City of God</b><br><sub>Ende der 1960er bis Anfang der 1980er<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>The Clay Bird</b><br><sub>Ende der 1960er bis 1971<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Roma</b><br><sub>1970–1971<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/el-ultimo-rey-de-escocia"><img src="https://posters.movieposterdb.com/07_01/2006/0455590/s_151015_0455590_dff8d0d0.jpg?v=2" width="140" alt="Plakat zu Der letzte König von Schottland"></a><br><b>Der letzte König von Schottland</b><br><sub>ab 1971<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Für immer hier</b><br><sub>ab 1971<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>September 5 – The Day Terror Went Live</b><br><sub>5. September 1972<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Die Schneegesellschaft</b><br><sub>Oktober bis Dezember 1972<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Das Mädchen aus Hanoi</b><br><sub>Dezember 1972<br>Film · 1974</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Dekada ’70</b><br><sub>1970er-Jahre · Kriegsrecht ab 1972<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Machuca, mein Freund</b><br><sub>1973<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Mortu Nega – Vom Tod verschmäht</b><br><sub>1973–1977<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Vermißt</b><br><sub>September und Oktober 1973<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>La noche de 12 años</b><br><sub>1973–1985<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Morgentau</b><br><sub>1970er-Jahre bis um 1990<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><b>Der weite Weg der Hoffnung</b><br><sub>1975–1979<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>The Killing Fields – Schreiendes Land</b><br><sub>1973–1979<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Funan</b><br><sub>1975–1979<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Balibo</b><br><sub>Oktober bis Dezember 1975<br>Film · 2009</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Beatriz’s War</b><br><sub>1975 bis nach 1999<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Flame</b><br><sub>1970er-Jahre und danach<br>Film · 1996</sub></td>
<td align="center" valign="top" width="20%"><b>Sarafina!</b><br><sub>1976<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><b>1976</b><br><sub>Winter 1976<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/der-baader-meinhof-komplex/p/0139YD6ACR20KM5M4H4WAN3GZK"><img src="https://posters.movieposterdb.com/08_06/2008/765432/s_765432_1cb6bff7.jpg?v=2" width="140" alt="Plakat zu Der Baader Meinhof Komplex"></a><br><b>Der Baader Meinhof Komplex</b><br><sub>1967–1977 · Schwerpunkt 1977<br>Film · 2008</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Schrei nach Freiheit</b><br><sub>1975–1977<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><b>Persepolis</b><br><sub>ab 1978 · Revolution 1979<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/argo"><img src="https://posters.movieposterdb.com/12_10/2012/1024648/s_1024648_79be3161.jpg?v=2" width="140" alt="Plakat zu Argo"></a><br><b>Argo</b><br><sub>1979–1980<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>When the Tenth Month Comes</b><br><sub>um 1980<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>A Taxi Driver</b><br><sub>Mai 1980<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Die offizielle Geschichte</b><br><sub>1983<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-vie-des-autres/p/012PFGJ4Q83TD3M3F9VS0EH0BB"><img src="https://posters.movieposterdb.com/07_10/2006/405094/s_405094_65e8fb4d.jpg?v=2" width="140" alt="Plakat zu Das Leben der Anderen"></a><br><b>Das Leben der Anderen</b> ★<br><sub>ab 1984<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Argentinien, 1985 – Nie wieder</b><br><sub>1985<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/chernobyl-2019/p/01G8YQ42D0DDFR5NZ7HKTGE9BA"><img src="https://posters.movieposterdb.com/22_07/2019/7366338/s_7366338_0ad49661.jpg?v=2" width="140" alt="Plakat zu Chernobyl"></a><br><b>Chernobyl</b> ★<br><sub>1986–1987<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>1987: When the Day Comes</b><br><sub>Januar bis Juni 1987<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>No!</b><br><sub>1988<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>The Lady – Ein geteiltes Herz</b><br><sub>ab 1988<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><b>Bornholmer Straße</b><br><sub>9. November 1989<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/good-bye-lenin"><img src="https://posters.movieposterdb.com/05_07/2003/0301357/s_29118_0301357_7d470b1d.jpg?v=2" width="140" alt="Plakat zu Good Bye, Lenin!"></a><br><b>Good Bye, Lenin!</b> ★<br><sub>1989–1990<br>Film · 2003</sub></td>
</tr>
</table>

### Zeitgeschichte

1994 – heute · 25 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/hotel-rwanda/p/010BQ2183GAVRD1AC59YWJGWZB"><img src="https://posters.movieposterdb.com/05_03/2004/0395169/s_10617_0395169_4510c281.jpg?v=2" width="140" alt="Plakat zu Hotel Ruanda"></a><br><b>Hotel Ruanda</b><br><sub>1994<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Als das Morden begann</b><br><sub>1994 und zehn Jahre später<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/quo-vadis-aida/p/01FRF97NC0WK3W56D15RB8NMD2"><img src="https://posters.movieposterdb.com/22_01/2020/8633462/s_8633462_b4fcf4f0.jpg?v=2" width="140" alt="Plakat zu Quo vadis, Aida?"></a><br><b>Quo vadis, Aida?</b> ★<br><sub>Juli 1995<br>Film · 2020</sub></td>
<td align="center" valign="top" width="20%"><b>Invictus – Unbezwungen</b><br><sub>1994–1995<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Ilo Ilo</b><br><sub>1997<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Osama</b><br><sub>unter den Taliban · vor 2001<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>Blood Diamond</b><br><sub>1999<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Und dann der Regen</b><br><sub>April 2000 · Film im Film ab 1492<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/united-93"><img src="https://posters.movieposterdb.com/06_04/2006/0475276/s_109613_0475276_d95357f2.jpg?v=2" width="140" alt="Plakat zu Flug 93"></a><br><b>Flug 93</b><br><sub>11. September 2001<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Der Junge, der den Wind einfing</b><br><sub>2001–2002<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-social-network"><img src="https://posters.movieposterdb.com/10_07/2010/1285016/s_1285016_e7b7dbae.jpg?v=2" width="140" alt="Plakat zu The Social Network"></a><br><b>The Social Network</b><br><sub>ab 2003<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><b>Der älteste Schüler der Welt</b><br><sub>2003–2004 mit Rückblenden<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/the-big-short"><img src="https://posters.movieposterdb.com/15_12/2015/1596363/s_1596363_1853e3fd.jpg?v=2" width="140" alt="Plakat zu The Big Short"></a><br><b>The Big Short</b> ★<br><sub>2005–2008<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>Eine Perle Ewigkeit</b><br><sub>2000er-Jahre<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Timbuktu</b><br><sub>um 2012<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Samia</b><br><sub>2000er-Jahre bis 2012<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/snowden/p/01HAYD36T0BPZ3YZYV1SRKV3FA"><img src="https://posters.movieposterdb.com/23_09/2016/3774114/s_snowden-movie-poster_a40b4f84.jpg?v=2" width="140" alt="Plakat zu Snowden"></a><br><b>Snowden</b><br><sub>Schwerpunkt 2013<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>Die Schwimmerinnen</b> ★<br><sub>2015–2016<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/thirteen-lives/p/01GAP4BCH813XYM2FNK16NHSR1"><img src="https://posters.movieposterdb.com/22_08/2022/12262116/s_12262116_43feb770.jpg?v=2" width="140" alt="Plakat zu Dreizehn Leben"></a><br><b>Dreizehn Leben</b><br><sub>Juni und Juli 2018<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/help-2021/p/01G4AVNMHGMCGH8J2Z0CS7FBA2"><img src="https://posters.movieposterdb.com/22_05/2021/13649036/s_13649036_d0a50040.jpg?v=2" width="140" alt="Plakat zu Help"></a><br><b>Help</b><br><sub>Frühjahr 2020<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/kabul/p/01M5X5FGBWW6922Q4AZQ0PH3M1"><img src="https://posters.movieposterdb.com/26_10/2025/32056314/s_kabul-movie-poster_93110ee5.jpg?v=2" width="140" alt="Plakat zu Kabul – Flucht aus der Hölle"></a><br><b>Kabul – Flucht aus der Hölle</b><br><sub>August 2021<br>Serie · 2025</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/bucha/p/01M3BXHSAG5ECJMRF3VWS01GBJ"><img src="https://posters.movieposterdb.com/26_09/2024/24373036/s_bucha-movie-poster_becaf841.jpg?v=2" width="140" alt="Plakat zu Butscha Unbroken"></a><br><b>Butscha Unbroken</b><br><sub>Frühjahr 2022<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Ich Capitano</b><br><sub>Gegenwart · um 2020<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Fancy Dance</b><br><sub>Gegenwart · 2020er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Adolescence</b> ★<br><sub>Gegenwart · 2020er-Jahre<br>Serie · 2025</sub></td>
</tr>
</table>
<!-- KATALOG:ENDE -->
