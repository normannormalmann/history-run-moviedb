# Filmzeitreise

![Ein Reisender blickt über ein Tal mit Pyramiden, römischen Bögen und einer modernen Skyline.](panorama.png)

Eine chronologische Reise von der Eiszeit bis in die Gegenwart. Der Katalog enthält **210 Spielfilme und 27 Serien oder Mehrteiler**. Die meisten Produktionen stammen aus der Zeit ab 2000. Dazu kommen ältere Klassiker, vor allem aus Afrika, Asien und Südamerika. Dokumentarfilme sind ausgenommen. Als zeitlicher Anker dient jeweils der Schwerpunkt der Handlung.

## Start

Öffne `index.html` in einem aktuellen Browser. Die Anwendung funktioniert als statische Seite direkt aus dem Projektordner. Die Bilder der Filme und Serien benötigen eine Internetverbindung. Bei einem Ladefehler bleibt eine gestaltete Titelkarte mit Titel und Jahr sichtbar.

- Der **Zeitstrahl** bleibt beim Scrollen oben stehen und zeigt, in welcher Zeit du gerade bist. Ein Tippen oder Ziehen springt in eine andere Zeit. Mit den Pfeiltasten geht es Reihe für Reihe weiter.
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
| `app.js` | Filter, Epochen, Ansichten, Merkliste, Fortschritt und Datensicherung |
| `index.html`, `stil.css` | Seitenstruktur und Layout für Desktop und Smartphone |
| `panorama.png`, `blende.svg` | Eigenes Titelmotiv und Markenzeichen |
| `katalog.test.js` | Daten- und Funktionstests |
| `build.js` | Erzeugt eine einzelne HTML-Datei mit den lokalen Ressourcen |
| `readme.js` | Schreibt den Katalog in dieser README und die Tabelle der Bildnachweise neu |

## Entwicklung

Für Tests und den Bau der Einzeldatei genügt Node.js ab Version 20. Es gibt keine zusätzlichen Paketabhängigkeiten.

```sh
node katalog.test.js
node build.js
```

Die erzeugte Datei liegt unter `dist/Filmzeitreise.html`. Das Titelpanorama ist eingebettet. Die Plakate bleiben externe Verweise.

## Bildrechte und Datenschutz

[Alle 237 Bildnachweise](BILDNACHWEISE.md) sind auch in der Anwendung verlinkt. © Filmplakate und Seriencover bei den jeweiligen Rechteinhabern. Quellenhinweise ersetzen keine Veröffentlichungserlaubnis. Für 74 Titel kommt die [Vorschau-Einbettung von MoviePosterDB](https://movieposterdb.com/it/embed/docs) zum Einsatz. Bei den übrigen 163 Motiven ist eine öffentliche Nutzung nicht geklärt.

Beim Abruf der Bilder erhält der jeweilige Anbieter die üblichen Verbindungsdaten. Das Projekt enthält keine Analyse- oder Tracking-Skripte. Die Bildauswahl lässt sich unter **Fortschritt & Einstellungen** einschränken. Für eine Fassung ganz ohne externe Bildanfragen setze in `app.js` vor dem Erstellen der Karten die Variable `images` auf `'none'` und deaktiviere die Übernahme der Bildauswahl aus dem lokalen Speicher. Vor öffentlicher Bereitstellung sind die Nutzungsbedingungen und Rechte für den konkreten Einsatz zu prüfen.

<!-- KATALOG:START -->
## Katalog

Ein Klick auf ein Plakat führt zur Bildquelle. ★ kennzeichnet die Kurzroute.

### Frühzeit & Antike

Vor rund 20.000 Jahren – 415 · 13 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/alpha-2018/p/01DXF5RN7R10ZVEDCA2GEWJ447"><img src="https://posters.movieposterdb.com/20_01/2018/4244998/s_4244998_9fd34664.jpg?v=2" width="140" alt="Plakat zu Alpha"></a><br><b>Alpha</b> ★<br><sub>vor rund 20.000 Jahren<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmladen.at/film/der-mann-aus-dem-eis/"><img src="https://www.filmladen.at/wp-content/uploads/mannausdemeis_plakat-427x600%402x.jpg" width="140" alt="Plakat zu Der Mann aus dem Eis"></a><br><b>Der Mann aus dem Eis</b><br><sub>um 3300 v. Chr.<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/tut"><img src="https://posters.movieposterdb.com/15_04/2015/3214310/s_3214310_3a0889ed.jpg?v=2" width="140" alt="Plakat zu Tut – Der größte Pharao aller Zeiten"></a><br><b>Tut – Der größte Pharao aller Zeiten</b> ★<br><sub>14. Jh. v. Chr.<br>Serie · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/troja"><img src="https://posters.movieposterdb.com/04_12/2004/0332452/s_308_0332452_8a38e6b8.jpg?v=2" width="140" alt="Plakat zu Troja"></a><br><b>Troja</b> ★<br><sub>um 1200 v. Chr. · Sagenzeit<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/300"><img src="https://posters.movieposterdb.com/07_12/2006/416449/s_416449_5fbcef24.jpg?v=2" width="140" alt="Plakat zu 300"></a><br><b>300</b><br><sub>480 v. Chr.<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/alexander"><img src="https://posters.movieposterdb.com/12_03/2004/346491/s_346491_39984823.jpg?v=2" width="140" alt="Plakat zu Alexander"></a><br><b>Alexander</b><br><sub>336–323 v. Chr.<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Asoka_(2001_film).jpg"><img src="https://upload.wikimedia.org/wikipedia/en/8/88/Asoka_%282001_film%29.jpg" width="140" alt="Plakat zu Asoka – Der Weg des Kriegers"></a><br><b>Asoka – Der Weg des Kriegers</b><br><sub>3. Jh. v. Chr.<br>Film · 2001</sub></td>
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
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt0285441/reviews/"><img src="https://m.media-amazon.com/images/M/MV5BNTcxOTI3OTEtYzk1MS00NzIyLThjZDAtZWE3ZDBhZGYzMDRiXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Atanarjuat – The Fast Runner"></a><br><b>Atanarjuat – The Fast Runner</b><br><sub>Inuit-Legende · undatiert<br>Film · 2001</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-physician/p/017ZC4K4X0E2HXPS15Y8Q9BPEH"><img src="https://posters.movieposterdb.com/13_07/2013/2101473/s_2101473_00c4b14c.jpg?v=2" width="140" alt="Plakat zu Der Medicus"></a><br><b>Der Medicus</b><br><sub>11. Jh.<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/i-pilastri-della-terra"><img src="https://posters.movieposterdb.com/10_11/2010/1453159/s_1453159_72987be8.jpg?v=2" width="140" alt="Plakat zu Die Säulen der Erde"></a><br><b>Die Säulen der Erde</b><br><sub>12. Jh.<br>Serie · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/kingdom-of-heaven/p/013XJJ1WM060E2RQ2VJDGDYV0D"><img src="https://posters.movieposterdb.com/09_02/2005/320661/s_320661_7819a0c2.jpg?v=2" width="140" alt="Plakat zu Königreich der Himmel"></a><br><b>Königreich der Himmel</b> ★<br><sub>1184–1187<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/mongol"><img src="https://posters.movieposterdb.com/08_08/2007/416044/s_416044_16732104.jpg?v=2" width="140" alt="Plakat zu Der Mongole"></a><br><b>Der Mongole</b><br><sub>spätes 12. Jh. bis 1206<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Keita!.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/c3/Keita%21.jpg" width="140" alt="Plakat zu Keïta! L’héritage du griot"></a><br><b>Keïta! L’héritage du griot</b><br><sub>13. Jh. · Rahmen in den 1990ern<br>Film · 1995</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Yeelen.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/e/e7/Yeelen.jpg" width="140" alt="Plakat zu Yeelen – Das Licht"></a><br><b>Yeelen – Das Licht</b><br><sub>etwa 13. Jh. · nicht genau datiert<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/outlaw-king/p/01DXF5R9GRDYVEDT3SEF7B1YVS"><img src="https://posters.movieposterdb.com/20_01/2018/6679794/s_6679794_c2f7de07.jpg?v=2" width="140" alt="Plakat zu Outlaw King"></a><br><b>Outlaw King</b><br><sub>1304–1307<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmstarts.de/serien/22858/bilder/detail/?cmediafile=21599838"><img src="https://de.web.img3.acsta.net/pictures/19/03/06/18/09/5361995.jpg" width="140" alt="Plakat zu Der Name der Rose"></a><br><b>Der Name der Rose</b><br><sub>1327<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-duel"><img src="https://posters.movieposterdb.com/21_11/2021/4244994/s_4244994_5e36f0ea.jpg?v=2" width="140" alt="Plakat zu The Last Duel"></a><br><b>The Last Duel</b> ★<br><sub>1386<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmweb.pl/film/Kr%C3%B3l-2019-817462/vod"><img src="https://fwcdn.pl/fpo/74/62/817462/7896483_1.3.jpg" width="140" alt="Plakat zu The King"></a><br><b>The King</b><br><sub>1415<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt5057130/mediaviewer/rm2057274625/"><img src="https://m.media-amazon.com/images/M/MV5BYTJiYWFjMTYtY2MwMy00NWY1LTlkNDktNzViMzE4MmViYmQ1XkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Die Medici – Herrscher von Florenz"></a><br><b>Die Medici – Herrscher von Florenz</b><br><sub>ab 1429<br>Serie · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/m/1492_conquest_of_paradise"><img src="https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p14302_p_v10_ag.jpg" width="140" alt="Plakat zu 1492 – Die Eroberung des Paradieses"></a><br><b>1492 – Die Eroberung des Paradieses</b><br><sub>ab 1492<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/apocalypto"><img src="https://posters.movieposterdb.com/06_09/2006/0472043/s_135275_0472043_3a1b3635.jpg?v=2" width="140" alt="Plakat zu Apocalypto"></a><br><b>Apocalypto</b><br><sub>um 1500 · sehr frei<br>Film · 2006</sub></td>
</tr>
</table>

### Frühe Neuzeit

1502 – 1803 · 33 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt18039808/"><img src="https://m.media-amazon.com/images/M/MV5BODZlMzhlZTMtNWJhMC00ODQ0LTk2NWYtOWZmM2FmYThjYzMzXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Die letzte Königin – La dernière reine"></a><br><b>Die letzte Königin – La dernière reine</b><br><sub>1516<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lutero/p/011BTHKWFRQNX0FA842B4Z5F0B"><img src="https://posters.movieposterdb.com/06_05/2003/0309820/s_110360_0309820_a4ab6f95.jpg?v=2" width="140" alt="Plakat zu Luther"></a><br><b>Luther</b><br><sub>Schwerpunkt 1517–1521<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.primevideo.com/detail/Hern%C3%A1n/0O738B0LJ4BGEI3LQD3EGSS262"><img src="https://m.media-amazon.com/images/S/pv-target-images/e068c2bb6e821305de8842293d45ba708734c0d0a951c9f22aaa983ac1b79aaa.jpg" width="140" alt="Plakat zu Hernán"></a><br><b>Hernán</b><br><sub>1519–1521<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt1745863/"><img src="https://m.media-amazon.com/images/M/MV5BZDc5ZTQ2YTUtNGI0Mi00NzE4LWFmYWUtZWE2NDIwMTg4MmY2XkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Urumi"></a><br><b>Urumi</b><br><sub>1502–1524 · Schwerpunkt 1524<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt3556920/"><img src="https://m.media-amazon.com/images/M/MV5BODE2NjIzNzctM2NlMC00OTM5LTk0N2YtMGZlYTAzYzRmMzEyXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Wölfe – Wolf Hall"></a><br><b>Wölfe – Wolf Hall</b> ★<br><sub>um 1529–1536<br>Serie · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt0290879/"><img src="https://m.media-amazon.com/images/M/MV5BMTIwNzU2NDU2NF5BMl5BanBnXkFtZTcwNzk0MTAwMQ%40%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu The Legend of Suriyothai"></a><br><b>The Legend of Suriyothai</b><br><sub>Schwerpunkt 1548<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Como_Era_Gostoso_o_Meu_Franc%C3%AAs.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/1d/Como_Era_Gostoso_o_Meu_Franc%C3%AAs.jpg" width="140" alt="Plakat zu Wie schmackhaft war mein kleiner Franzose"></a><br><b>Wie schmackhaft war mein kleiner Franzose</b><br><sub>Mitte des 16. Jh.<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><a href="https://commons.wikimedia.org/wiki/File:Aguirre%2C_The_Wrath_of_God_(New_Yorker_Films%2C_1977).jpg"><img src="https://upload.wikimedia.org/wikipedia/commons/6/68/Aguirre%2C_The_Wrath_of_God_%28New_Yorker_Films%2C_1977%29.jpg" width="140" alt="Plakat zu Aguirre, der Zorn Gottes"></a><br><b>Aguirre, der Zorn Gottes</b><br><sub>1560–1561<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/jodhaa-akbar"><img src="https://posters.movieposterdb.com/08_11/2007/449994/s_449994_cf2b012e.jpg?v=2" width="140" alt="Plakat zu Jodhaa Akbar"></a><br><b>Jodhaa Akbar</b><br><sub>16. Jh., ab den 1560ern<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Seven_Samurai_Poster.png"><img src="https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png" width="140" alt="Plakat zu Die sieben Samurai"></a><br><b>Die sieben Samurai</b><br><sub>Ende des 16. Jh.<br>Film · 1954</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt3541262/mediaviewer/rm533750528/"><img src="https://m.media-amazon.com/images/M/MV5BZmEyOTJiMzMtNzY4ZC00MGRkLWE0OWMtYzE5ZDcxM2UwMWM3XkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu The Admiral – Roaring Currents"></a><br><b>The Admiral – Roaring Currents</b><br><sub>1597<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/shogun/p/01HHA5Y3M8AE9YPDPEVD785BB3"><img src="https://posters.movieposterdb.com/23_12/2023/2788316/s_shogun-movie-poster_0c0e7812.jpg?v=2" width="140" alt="Plakat zu Shōgun"></a><br><b>Shōgun</b> ★<br><sub>um 1600<br>Serie · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Mughal-e-Azam.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/16/Mughal-e-Azam.jpg" width="140" alt="Plakat zu Mughal-e-Azam"></a><br><b>Mughal-e-Azam</b><br><sub>um 1600<br>Film · 1960</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.impawards.com/2005/new_world_ver9.html"><img src="https://www.impawards.com/2005/posters/new_world_ver9.jpg" width="140" alt="Plakat zu The New World"></a><br><b>The New World</b><br><sub>ab 1607<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmstarts.de/kritiken/288402.html"><img src="https://de.web.img2.acsta.net/c_620_826/pictures/23/02/08/11/04/0295087.jpg" width="140" alt="Plakat zu Die drei Musketiere – D’Artagnan"></a><br><b>Die drei Musketiere – D’Artagnan</b><br><sub>1620er-Jahre<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://watch.plex.tv/movie/sultan-agung-tahta-perjuangan-cinta"><img src="https://images.plex.tv/photo?size=large-1280&amp;url=https%3A%2F%2Fimage.tmdb.org%2Ft%2Fp%2Foriginal%2FkY5IMnZzxs1tr5Ic7ArEPoQz0ro.jpg" width="140" alt="Plakat zu Sultan Agung"></a><br><b>Sultan Agung</b><br><sub>1613–1629 · Schwerpunkt 1628<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/namhansanseong"><img src="https://posters.movieposterdb.com/19_12/2017/7160176/s_7160176_6c21a702.jpg?v=2" width="140" alt="Plakat zu The Fortress"></a><br><b>The Fortress</b><br><sub>Winter 1636/37<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Silence_(2016_film).png"><img src="https://upload.wikimedia.org/wikipedia/en/3/36/Silence_%282016_film%29.png" width="140" alt="Plakat zu Silence"></a><br><b>Silence</b><br><sub>um 1640<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-madchen-mit-einem-perlenohrring"><img src="https://posters.movieposterdb.com/08_01/2003/335119/s_335119_68541c5a.jpg?v=2" width="140" alt="Plakat zu Das Mädchen mit dem Perlenohrring"></a><br><b>Das Mädchen mit dem Perlenohrring</b><br><sub>1665<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/versailles-2015/p/01A5P5GK98W0HQMRAAVZD7PZWE"><img src="https://posters.movieposterdb.com/15_12/2015/3830558/s_3830558_42aa01c6.jpg?v=2" width="140" alt="Plakat zu Versailles"></a><br><b>Versailles</b><br><sub>ab 1667<br>Serie · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Quilombo_FilmPoster.jpeg"><img src="https://upload.wikimedia.org/wikipedia/en/5/5a/Quilombo_FilmPoster.jpeg" width="140" alt="Plakat zu Quilombo"></a><br><b>Quilombo</b><br><sub>17. Jh. · bis 1695<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><a href="https://watch.plex.tv/movie/adanggaman"><img src="https://metadata-static.plex.tv/a/gracenote/a0e2355cb2741b72609616aac1c005e7.jpg" width="140" alt="Plakat zu Adanggaman"></a><br><b>Adanggaman</b><br><sub>Ende des 17. Jh.<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Ceddo_1977.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/cd/Ceddo_1977.jpg" width="140" alt="Plakat zu Ceddo"></a><br><b>Ceddo</b><br><sub>17. und 18. Jh. · verdichtet<br>Film · 1977</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-favourite/p/01GA3YHJ10S20X196D6GSSK0BV"><img src="https://posters.movieposterdb.com/22_08/2018/5083738/s_5083738_2926cefe.png?v=2" width="140" alt="Plakat zu The Favourite – Intrigen und Irrsinn"></a><br><b>The Favourite – Intrigen und Irrsinn</b><br><sub>frühes 18. Jh.<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.magnetreleasingfilms.com/action"><img src="https://images.squarespace-cdn.com/content/v1/57d1def615d5dba01a341040/1474315508111-RR1S9UFXL5OM7HY5MYVT/Magnolia_TheDeadLands_10865MAG-WW.jpg" width="140" alt="Plakat zu The Dead Lands"></a><br><b>The Dead Lands</b><br><sub>Vor der Kolonisierung · undatiert<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Mission_(1986_film_poster).jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/c1/The_Mission_%281986_film_poster%29.jpg" width="140" alt="Plakat zu Mission"></a><br><b>Mission</b><br><sub>1750er-Jahre<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Bang_Rajan_film_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/f/f4/Bang_Rajan_film_poster.jpg" width="140" alt="Plakat zu Bang Rajan – Kampf der Verlorenen"></a><br><b>Bang Rajan – Kampf der Verlorenen</b><br><sub>1765–1767<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/royal-affair"><img src="https://posters.movieposterdb.com/12_02/2012/1276419/s_1276419_690851b6.jpg?v=2" width="140" alt="Plakat zu Die Königin und der Leibarzt"></a><br><b>Die Königin und der Leibarzt</b><br><sub>1768–1772<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.afi.com/award/afi-awards-2008/"><img src="https://prdaficalmjediwestussa.blob.core.windows.net/images/2019/06/johnadams.jpg" width="140" alt="Plakat zu John Adams"></a><br><b>John Adams</b><br><sub>1770–1776<br>Serie · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/adios-a-la-reina"><img src="https://posters.movieposterdb.com/12_04/2012/1753813/s_1753813_e42f61e6.jpg?v=2" width="140" alt="Plakat zu Leb wohl, meine Königin!"></a><br><b>Leb wohl, meine Königin!</b><br><sub>Juli 1789<br>Film · 2012</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.allocine.fr/film/fichefilm-256870/photos/detail/?cmediafile=21541679"><img src="https://fr.web.img4.acsta.net/pictures/18/09/05/14/22/0215512.jpg" width="140" alt="Plakat zu Ein Volk und sein König"></a><br><b>Ein Volk und sein König</b> ★<br><sub>1789–1793<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Zama_(2017_film).png"><img src="https://upload.wikimedia.org/wikipedia/en/f/f2/Zama_%282017_film%29.png" width="140" alt="Plakat zu Zama"></a><br><b>Zama</b><br><sub>1790er-Jahre<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt2062690/"><img src="https://m.media-amazon.com/images/M/MV5BNzUzODMxMzQtYTgyYi00MWQ1LTlhZmMtNzBhYWUzZGU0NGNjXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Toussaint Louverture"></a><br><b>Toussaint Louverture</b><br><sub>1791–1803<br>Serie · 2012</sub></td>
</tr>
</table>

### 19. Jahrhundert

1795 – um 1900 · 39 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/napoleon-2002"><img src="https://posters.movieposterdb.com/05_10/2002/0253839/s_61261_0253839_4ac48582.jpg?v=2" width="140" alt="Plakat zu Napoleon"></a><br><b>Napoleon</b> ★<br><sub>1795–1815, mit Epilog<br>Serie · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Adieu_Bonaparte.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/2/27/Adieu_Bonaparte.jpg" width="140" alt="Plakat zu Adieu Bonaparte"></a><br><b>Adieu Bonaparte</b><br><sub>1798–1799<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/master-and-commander-bis-ans-ende-der-welt"><img src="https://posters.movieposterdb.com/06_05/2003/0311113/s_114869_0311113_bdd9cdb3.jpg?v=2" width="140" alt="Plakat zu Master and Commander – Bis ans Ende der Welt"></a><br><b>Master and Commander – Bis ans Ende der Welt</b><br><sub>1805<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/war-peace"><img src="https://posters.movieposterdb.com/16_01/2016/3910804/s_3910804_2a3cb7f7.jpg?v=2" width="140" alt="Plakat zu Krieg und Frieden"></a><br><b>Krieg und Frieden</b><br><sub>1805–1812 mit Ausblick<br>Serie · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://cohenmedia.net/product/the-liberator"><img src="https://cohenmedia.net/userFiles/uploads/filmtrack/05CD47F9-C3C1-E311-A4A4-D4AE527C3B65/TheLiberatorPoster.jpg" width="140" alt="Plakat zu Libertador – The Liberator"></a><br><b>Libertador – The Liberator</b><br><sub>ab 1810<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/taboo-tt3647998"><img src="https://posters.movieposterdb.com/26_06/2017/3647998/s_taboo-movie-poster_5007b871.jpg?v=2" width="140" alt="Plakat zu Taboo"></a><br><b>Taboo</b><br><sub>1814<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt4614612/"><img src="https://m.media-amazon.com/images/M/MV5BN2ZjZGRiNmEtNWVmYy00MDBkLWFjNmEtOGQ5YjY5NGE1MDA3XkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Peterloo"></a><br><b>Peterloo</b> ★<br><sub>1815–1819<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt26446278/mediaviewer/rm638877441/"><img src="https://m.media-amazon.com/images/M/MV5BNTU0OTBmM2EtMGU3NS00MGUzLTlkNTAtMTUxMmVlMDZhZDRlXkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Der Graf von Monte Christo"></a><br><b>Der Graf von Monte Christo</b> ★<br><sub>ab 1815<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://watch.plex.tv/show/shaka-zulu"><img src="https://metadata-static.plex.tv/5/gracenote/53323c1a95fd1767f961e867e12a99cc.jpg" width="140" alt="Plakat zu Shaka Zulu"></a><br><b>Shaka Zulu</b><br><sub>1816–1828 mit Rückblenden<br>Serie · 1986</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-woman-king"><img src="https://posters.movieposterdb.com/23_04/2022/8093700/s_the-woman-king-movie-poster_1ea5d2bc.jpg?v=2" width="140" alt="Plakat zu The Woman King"></a><br><b>The Woman King</b><br><sub>1823<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.fandango.com/the-revenant-the-imax-experience-189773/movie-overview"><img src="https://images.fandango.com/ImageRenderer/0/0/redesign/static/img/default_poster--dark-mode.png/0/images/masterrepository/Fandango/189773/therevenantIMAX3D.jpg" width="140" alt="Plakat zu The Revenant – Der Rückkehrer"></a><br><b>The Revenant – Der Rückkehrer</b><br><sub>1823<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/les-miserables-2012"><img src="https://posters.movieposterdb.com/12_11/2012/1707386/s_1707386_a47139df.jpg?v=2" width="140" alt="Plakat zu Les Misérables"></a><br><b>Les Misérables</b> ★<br><sub>Schwerpunkt 1832<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.allocine.fr/film/fichefilm-304349/photos/detail/?cmediafile=9001981147"><img src="https://fr.web.img6.acsta.net/r_1280_720/img/47/fe/47fe2ee5d41dbe66c4cb853e8eb7ee09.jpg" width="140" alt="Plakat zu The Convert"></a><br><b>The Convert</b><br><sub>1830er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/12-years-a-slave"><img src="https://posters.movieposterdb.com/13_12/2013/2024544/s_2024544_44bb40fe.jpg?v=2" width="140" alt="Plakat zu 12 Years a Slave"></a><br><b>12 Years a Slave</b> ★<br><sub>1841–1853<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/de/title/tt1998204/"><img src="https://m.media-amazon.com/images/M/MV5BMjA1YTU0YzQtOTIxYi00MzIxLTk3YWUtZThkY2MxZWNkNDUwXkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Die andere Heimat – Chronik einer Sehnsucht"></a><br><b>Die andere Heimat – Chronik einer Sehnsucht</b><br><sub>ab 1842<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.neuevisionen.de/de/filme/der-junge-karl-marx-56"><img src="https://www.neuevisionen.de/media/8a/6d/8a6d11419fc80c73-1600-1600-f-80.jpg" width="140" alt="Plakat zu Der junge Karl Marx"></a><br><b>Der junge Karl Marx</b><br><sub>1843–1848<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Camila1984.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/0/0d/Camila1984.jpg" width="140" alt="Plakat zu Camila – Das Mädchen und der Priester"></a><br><b>Camila – Das Mädchen und der Priester</b><br><sub>1847–1848<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.focusfeatures.com/harriet"><img src="https://images.contentstack.io/v3/assets/blt223a4a92692ca457/bltaa93322feca393cb/69b09e14c1628e0008bc61a8/Harriet_One_Sheet.jpg?branch=production&amp;width=3840" width="140" alt="Plakat zu Harriet – Der Weg in die Freiheit"></a><br><b>Harriet – Der Weg in die Freiheit</b><br><sub>ab 1849<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.csfd.cz/en/film/1223540-the-empress/gallery/posters/"><img src="https://image.pmgstatic.com/cache/resized/w663/files/images/film/posters/169/542/169542483_afp0rs.jpg" width="140" alt="Plakat zu Die Kaiserin"></a><br><b>Die Kaiserin</b><br><sub>ab 1853<br>Serie · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Chess_Players_(1977_film).jpg"><img src="https://upload.wikimedia.org/wikipedia/en/0/0b/The_Chess_Players_%281977_film%29.jpg" width="140" alt="Plakat zu Die Schachspieler"></a><br><b>Die Schachspieler</b><br><sub>1856<br>Film · 1977</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/tv/the_leopard"><img src="https://resizing.flixster.com/eeg3Gf9jVO4IDwjjJOObFE5ZCVY%3D/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvYmE3MzEwNGMtNGJiZS00MzU5LTg1OTUtMDBmZWYxYTQ1YjQxLmpwZw%3D%3D" width="140" alt="Plakat zu Der Leopard"></a><br><b>Der Leopard</b><br><sub>ab 1860<br>Serie · 2025</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.videobuster.de/dvd-bluray-verleih/63131/der-mit-dem-wolf-tanzt"><img src="https://gfx.videobuster.de/archive/v/cszTnNLhCddP64BlewrFzcQcz0lMkawqiUyRqglMkZpbWGZJTJGanBlZyUyRmMzZWY3ZmQ5YfmoZLnd3-hkZGHUZLtmYi5qcGcmcj137zg/der-mit-dem-wolf-tanzt.jpg" width="140" alt="Plakat zu Der mit dem Wolf tanzt"></a><br><b>Der mit dem Wolf tanzt</b><br><sub>ab 1863<br>Film · 1990</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lincoln"><img src="https://posters.movieposterdb.com/13_01/2012/443272/s_443272_1026aa8c.jpg?v=2" width="140" alt="Plakat zu Lincoln"></a><br><b>Lincoln</b><br><sub>Anfang 1865<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Gomburza_2023_MMFF.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/6/62/Gomburza_2023_MMFF.jpg" width="140" alt="Plakat zu GomBurZa"></a><br><b>GomBurZa</b><br><sub>1872<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-samurai"><img src="https://posters.movieposterdb.com/04_12/2003/0325710/s_506_0325710_41283dce.jpg?v=2" width="140" alt="Plakat zu Last Samurai"></a><br><b>Last Samurai</b> ★<br><sub>1876–1877<br>Film · 2003</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.moviemeter.nl/film/42698"><img src="https://www.moviemeter.nl/images/cover/42000/42698.jpg?cb=1652936260" width="140" alt="Plakat zu Begrabt mein Herz am Wounded Knee"></a><br><b>Begrabt mein Herz am Wounded Knee</b><br><sub>1876–1890<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://commons.wikimedia.org/wiki/File:The_Night_of_Counting_the_Years_(1969).jpg"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b0/The_Night_of_Counting_the_Years_%281969%29.jpg" width="140" alt="Plakat zu Al-Mummia – The Night of Counting the Years"></a><br><b>Al-Mummia – The Night of Counting the Years</b><br><sub>1881<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.thalia.de/shop/home/artikeldetails/A1043949501"><img src="https://images.thalia.media/-/BF2000-2000/8f4dcb7673064f7e82a498d01256b8b3/charite-staffel-1-2-dvds-dvd-thomas-loibl.jpeg" width="140" alt="Plakat zu Charité"></a><br><b>Charité</b><br><sub>ab 1888<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt0169102/mediaviewer/rm865733120"><img src="https://m.media-amazon.com/images/M/MV5BYTRiMjdhZmItMDc3MC00MTdlLTgyZDktZGQwMTczYzJhNTdiXkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Lagaan – Es war einmal in Indien"></a><br><b>Lagaan – Es war einmal in Indien</b><br><sub>1893<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Measures_of_Men_film.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/e/e9/Measures_of_Men_film.jpg" width="140" alt="Plakat zu Der vermessene Mensch"></a><br><b>Der vermessene Mensch</b><br><sub>1896 bis Anfang des 20. Jh.<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Jose_Rizal_original_Philippine_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/1d/Jose_Rizal_original_Philippine_poster.jpg" width="140" alt="Plakat zu José Rizal"></a><br><b>José Rizal</b><br><sub>1861–1896 · Schwerpunkt 1896<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><a href="https://pt.wikipedia.org/wiki/Guerra_de_Canudos_(filme)"><img src="https://upload.wikimedia.org/wikipedia/pt/5/5f/Guerra_de_Canudos.jpg" width="140" alt="Plakat zu Guerra de Canudos"></a><br><b>Guerra de Canudos</b><br><sub>1896–1897<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/there-will-be-blood"><img src="https://posters.movieposterdb.com/07_11/2007/469494/s_469494_95a68147.jpg?v=2" width="140" alt="Plakat zu There Will Be Blood"></a><br><b>There Will Be Blood</b><br><sub>ab 1898<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.jerroldtarog.com/heneral-luna"><img src="https://static.wixstatic.com/media/8e5514_5754a851c7d248059f00bbec88f3b9db.jpg/v1/fill/w_484%2Ch_626%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Heneral%20Luna.jpg" width="140" alt="Plakat zu Heneral Luna"></a><br><b>Heneral Luna</b><br><sub>1899<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Tjoet_Nja'_Dhien_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/7/71/Tjoet_Nja%27_Dhien_poster.jpg" width="140" alt="Plakat zu Tjoet Nja’ Dhien"></a><br><b>Tjoet Nja’ Dhien</b><br><sub>1899 bis Anfang des 20. Jh.<br>Film · 1988</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:SarraouniaFilm.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/4/45/SarraouniaFilm.jpg" width="140" alt="Plakat zu Sarraounia"></a><br><b>Sarraounia</b><br><sub>1899<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Goyo_Ang_Batang_Heneral_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/4/49/Goyo_Ang_Batang_Heneral_poster.jpg" width="140" alt="Plakat zu Goyo: The Boy General"></a><br><b>Goyo: The Boy General</b><br><sub>Juni bis Dezember 1899<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.detik.com/pop/movie/d-7302864/5-judul-film-yang-bisa-kamu-tonton-di-hari-kartini"><img src="https://awsimages.detik.net.id/community/media/visual/2017/02/02/dc91cb79-9dce-4610-a1c0-0660f4e78e2a.jpg?w=1200" width="140" alt="Plakat zu Kartini"></a><br><b>Kartini</b><br><sub>um 1900<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Fitzcarraldo.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/ae/Fitzcarraldo.jpg" width="140" alt="Plakat zu Fitzcarraldo"></a><br><b>Fitzcarraldo</b><br><sub>um 1900<br>Film · 1982</sub></td>
</tr>
</table>

### Zeitalter der Weltkriege

1901 – 1945 · 45 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/m/the_settlers_2023"><img src="https://resizing.flixster.com/2Q8k6gOFEwL77ms_dyW09JkyDrI%3D/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzEyYWY4OTY3LTNkZTYtNGRjNS1hMzJmLWQ3NGU0MTFjYmUyZS5wbmc%3D" width="140" alt="Plakat zu Die Siedler – Los colonos"></a><br><b>Die Siedler – Los colonos</b><br><sub>1901<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Morenga_(film)_Poster.png"><img src="https://upload.wikimedia.org/wikipedia/en/d/d4/Morenga_%28film%29_Poster.png" width="140" alt="Plakat zu Morenga"></a><br><b>Morenga</b><br><sub>1904–1907<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Last_Emperor_filmposter.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/e/e5/The_Last_Emperor_filmposter.jpg" width="140" alt="Plakat zu Der letzte Kaiser"></a><br><b>Der letzte Kaiser</b><br><sub>1908–1967<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><a href="https://trigon-film.org/en/films/el-abrazo-de-la-serpiente/"><img src="https://trigon-film.s3.amazonaws.com/production/media/__processed__/9a9/4b1/flyer_large-e832f01dbdbb.jpeg" width="140" alt="Plakat zu Der Schamane und die Schlange"></a><br><b>Der Schamane und die Schlange</b><br><sub>1909 und 1940<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/les-suffragettes"><img src="https://posters.movieposterdb.com/15_09/2015/3077214/s_3077214_bb8316f8.jpg?v=2" width="140" alt="Plakat zu Suffragette – Taten statt Worte"></a><br><b>Suffragette – Taten statt Worte</b><br><sub>1912–1913<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wei%C3%9Fe-band-eine-deutsche-kindergeschichte"><img src="https://posters.movieposterdb.com/09_10/2009/1149362/s_1149362_189d1bf5.jpg?v=2" width="140" alt="Plakat zu Das weiße Band – Eine deutsche Kindergeschichte"></a><br><b>Das weiße Band – Eine deutsche Kindergeschichte</b><br><sub>1913–1914<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Gandhi-poster.png"><img src="https://upload.wikimedia.org/wikipedia/en/1/10/Gandhi-poster.png" width="140" alt="Plakat zu Gandhi"></a><br><b>Gandhi</b><br><sub>1893–1948<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.moviepilot.de/movies/theeb"><img src="https://cdn.moviepilot.de/files/b60ea2e0f65007df4bd0e7b55e4119fcfb224213fd2b40541f1d4486b858/copyright/theeb-poster.jpg" width="140" alt="Plakat zu Theeb"></a><br><b>Theeb</b><br><sub>1916<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/1917/p/01EWR2ET38A2ZAJQ0G3FP87GM1"><img src="https://posters.movieposterdb.com/21_01/2019/8579674/s_8579674_0d3547f1.jpg?v=2" width="140" alt="Plakat zu 1917"></a><br><b>1917</b> ★<br><sub>April 1917<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/a-louest-rien-de-nouveau-tt1016150"><img src="https://posters.movieposterdb.com/25_11/2022/1016150/s_im-westen-nichts-neues-movie-poster_21be6cd4.jpg?v=2" width="140" alt="Plakat zu Im Westen nichts Neues"></a><br><b>Im Westen nichts Neues</b><br><sub>1917–1918<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/peaky-blinders-gangs-of-birmingham"><img src="https://posters.movieposterdb.com/14_08/2013/2442560/s_2442560_57ca968f.jpg?v=2" width="140" alt="Plakat zu Peaky Blinders – Gangs of Birmingham"></a><br><b>Peaky Blinders – Gangs of Birmingham</b><br><sub>1919<br>Serie · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/m/killers_of_the_flower_moon"><img src="https://resizing.flixster.com/GGQKtXozu58SHWKH0Cz-5jQ9U38%3D/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzZhOWE1N2ZkLTY4MzgtNDA3Yi05MDEwLWQzN2QwMTFkZDdmNS5qcGc%3D" width="140" alt="Plakat zu Killers of the Flower Moon"></a><br><b>Killers of the Flower Moon</b><br><sub>frühe 1920er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:La_Patagonia_rebelde_(film_poster).jpg"><img src="https://upload.wikimedia.org/wikipedia/en/4/48/La_Patagonia_rebelde_%28film_poster%29.jpg" width="140" alt="Plakat zu Aufstand in Patagonien"></a><br><b>Aufstand in Patagonien</b><br><sub>1920–1922<br>Film · 1974</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.senscritique.com/film/the_rebel/467360"><img src="https://media.senscritique.com/media/000007149634/0/the_rebel.jpg" width="140" alt="Plakat zu The Rebel – Dòng máu anh hùng"></a><br><b>The Rebel – Dòng máu anh hùng</b><br><sub>1922<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Farewell_My_Concubine_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/c5/Farewell_My_Concubine_poster.jpg" width="140" alt="Plakat zu Lebewohl, meine Konkubine"></a><br><b>Lebewohl, meine Konkubine</b><br><sub>1924–1977<br>Film · 1993</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/babylon-berlin"><img src="https://posters.movieposterdb.com/24_03/2018/4378376/s_babylon-berlin-movie-poster_a44b6d01.jpg?v=2" width="140" alt="Plakat zu Babylon Berlin"></a><br><b>Babylon Berlin</b> ★<br><sub>Frühjahr 1929<br>Serie · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Lion_of_the_Desert_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/5/59/Lion_of_the_Desert_poster.jpg" width="140" alt="Plakat zu Omar Mukhtar – Löwe der Wüste"></a><br><b>Omar Mukhtar – Löwe der Wüste</b><br><sub>1929–1931<br>Film · 1981</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Indochine-movie-poster-1992-french.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/2/29/Indochine-movie-poster-1992-french.jpg" width="140" alt="Plakat zu Indochine"></a><br><b>Indochine</b><br><sub>1930–1954<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.nfsa.gov.au/collection/item/american-one-sheet-poster-rabbit-proof-fence"><img src="https://cdn.sanity.io/images/dhoneoxg/production/ab3db7f977d44d260dd0a2bf6cea38124eb8e68a-673x996.jpg" width="140" alt="Plakat zu Long Walk Home – Rabbit-Proof Fence"></a><br><b>Long Walk Home – Rabbit-Proof Fence</b><br><sub>1931<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Paraguayan_Hammock.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/f/f7/Paraguayan_Hammock.jpg" width="140" alt="Plakat zu Hamaca paraguaya"></a><br><b>Hamaca paraguaya</b><br><sub>14. Juni 1935<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Olga_Film_Poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/f/fe/Olga_Film_Poster.jpg" width="140" alt="Plakat zu Olga"></a><br><b>Olga</b><br><sub>1934–1942<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://kinolorber.com/product/city-of-life-and-death-itunes"><img src="https://kinolorber.com/media_cache/userFiles/uploads/films/city-of-life-and-death/full/film_poster_1190.jpg" width="140" alt="Plakat zu City of Life and Death – Nanking! Nanking!"></a><br><b>City of Life and Death – Nanking! Nanking!</b><br><sub>Dezember 1937<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Kundun_film_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/1c/Kundun_film_poster.jpg" width="140" alt="Plakat zu Kundun"></a><br><b>Kundun</b><br><sub>1937–1959<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.impawards.com/intl/uk/2022/munich_the_edge_of_war_xxlg.html"><img src="https://www.impawards.com/intl/uk/2022/posters/munich_the_edge_of_war_xxlg.jpg" width="140" alt="Plakat zu München – Im Angesicht des Krieges"></a><br><b>München – Im Angesicht des Krieges</b><br><sub>September 1938<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/le-discours-dun-roi"><img src="https://posters.movieposterdb.com/10_12/2010/1504320/s_1504320_65b7a052.jpg?v=2" width="140" alt="Plakat zu The King’s Speech – Die Rede des Königs"></a><br><b>The King’s Speech – Die Rede des Königs</b><br><sub>Schwerpunkt 1939<br>Film · 2010</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-pianist"><img src="https://posters.movieposterdb.com/05_12/2002/0253474/s_74021_0253474_0789ca82.jpg?v=2" width="140" alt="Plakat zu Der Pianist"></a><br><b>Der Pianist</b> ★<br><sub>1939–1945<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://commons.wikimedia.org/wiki/File:Chronique_des_annees_de_braise.jpg"><img src="https://upload.wikimedia.org/wikipedia/commons/d/d2/Chronique_des_annees_de_braise.jpg" width="140" alt="Plakat zu Chronik der Jahre der Glut"></a><br><b>Chronik der Jahre der Glut</b><br><sub>1939–1954<br>Film · 1975</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/dunkirk/p/01GR6G53T80FYJ7TQP9Y38NP87"><img src="https://posters.movieposterdb.com/23_02/2017/5013056/s_dunkirk-movie-poster_4e89cfce.jpg?v=2" width="140" alt="Plakat zu Dunkirk"></a><br><b>Dunkirk</b><br><sub>Mai und Juni 1940<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Oro_Plata_Mata_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/9/9a/Oro_Plata_Mata_poster.jpg" width="140" alt="Plakat zu Oro, Plata, Mata"></a><br><b>Oro, Plata, Mata</b><br><sub>1941–1945<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.film.at/die-wannseekonferenz"><img src="https://image.film.at/images/cfs_3_2_xxlarge/6746101/qyWRI3ZhxpgmMfhcN1H1AiJnTNh.jpg" width="140" alt="Plakat zu Die Wannseekonferenz"></a><br><b>Die Wannseekonferenz</b><br><sub>20. Januar 1942<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Leftenan_Adnan.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/8/87/Leftenan_Adnan.jpg" width="140" alt="Plakat zu Leftenan Adnan"></a><br><b>Leftenan Adnan</b><br><sub>1941–1942<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Emitai_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/1d/Emitai_poster.jpg" width="140" alt="Plakat zu Emitaï"></a><br><b>Emitaï</b><br><sub>um 1942<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/sophie-scholl-die-letzten-tage"><img src="https://posters.movieposterdb.com/09_02/2005/426578/s_426578_f1fe5ca2.jpg?v=2" width="140" alt="Plakat zu Sophie Scholl – Die letzten Tage"></a><br><b>Sophie Scholl – Die letzten Tage</b><br><sub>Februar 1943<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.cofinova.com/nos-films-et-series/indig%C3%A8nes/"><img src="https://www.cofinova.com/wp-content/uploads/26PrHCNxS14DG387yzyCMC67Z2Z.jpg" width="140" alt="Plakat zu Tage des Ruhms – Indigènes"></a><br><b>Tage des Ruhms – Indigènes</b><br><sub>1943–1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Dvd_ashani_sanket.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/f/f0/Dvd_ashani_sanket.jpg" width="140" alt="Plakat zu Ferner Donner"></a><br><b>Ferner Donner</b><br><sub>1943<br>Film · 1973</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/hermanos-de-sangre"><img src="https://posters.movieposterdb.com/05_08/2001/0185906/s_47934_0185906_e530b563.jpg?v=2" width="140" alt="Plakat zu Band of Brothers – Wir waren wie Brüder"></a><br><b>Band of Brothers – Wir waren wie Brüder</b><br><sub>1944–1945<br>Serie · 2001</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Camp_de_Thiaroye.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/a0/Camp_de_Thiaroye.jpg" width="140" alt="Plakat zu Camp de Thiaroye"></a><br><b>Camp de Thiaroye</b><br><sub>November und Dezember 1944<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt0418689/mediaviewer/rm1501581825/"><img src="https://m.media-amazon.com/images/M/MV5BOWU3N2ExNTQtYWY3Yy00M2IzLTkyNGUtYWRhNTlmMWE5MTVkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Flags of Our Fathers"></a><br><b>Flags of Our Fathers</b><br><sub>Februar 1945 und danach<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://amblin.com/movie/letters-from-iwo-jima/"><img src="https://amblin.com/wp-content/uploads/2019/08/lettersfromiwojima_2006_poster_7-683x1024.jpg" width="140" alt="Plakat zu Letters from Iwo Jima"></a><br><b>Letters from Iwo Jima</b><br><sub>Februar und März 1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/der-untergang/p/0104ASFM6G89M5YJN2547A6GBB"><img src="https://posters.movieposterdb.com/04_12/2004/0363163/s_2147_0363163_8e4dc6a1.jpg?v=2" width="140" alt="Plakat zu Der Untergang"></a><br><b>Der Untergang</b> ★<br><sub>April und Mai 1945<br>Film · 2004</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/oppenheimer"><img src="https://posters.movieposterdb.com/23_06/2023/15398776/s_oppenheimer-movie-poster_22ad489e.jpg?v=2" width="140" alt="Plakat zu Oppenheimer"></a><br><b>Oppenheimer</b> ★<br><sub>Schwerpunkt Juli 1945<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://eiga.com/movie/82278/gallery/"><img src="https://media.eiga.com/images/movie/82278/photo/873c2e9b6750b2af/640.jpg" width="140" alt="Plakat zu In This Corner of the World"></a><br><b>In This Corner of the World</b><br><sub>1944–1945 · Schwerpunkt August 1945<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Grave_of_the_Fireflies_Japanese_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/a5/Grave_of_the_Fireflies_Japanese_poster.jpg" width="140" alt="Plakat zu Die letzten Glühwürmchen"></a><br><b>Die letzten Glühwürmchen</b><br><sub>Juni bis September 1945<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Soekarno_film_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/f/ff/Soekarno_film_poster.jpg" width="140" alt="Plakat zu Soekarno"></a><br><b>Soekarno</b><br><sub>bis 17. August 1945<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Burmese_Harp_Nikkatsu_1956_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/d/db/The_Burmese_Harp_Nikkatsu_1956_poster.jpg" width="140" alt="Plakat zu Die Harfe von Burma"></a><br><b>Die Harfe von Burma</b><br><sub>ab Juli 1945<br>Film · 1956</sub></td>
</tr>
</table>

### Nachkriegszeit

1946 – 1990 · 64 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://asiasociety.org/india/events/manto-special-pre-release-screening"><img src="https://asiasociety.org/sites/default/files/styles/1200w/public/2018-09/24-x-34_Stroke_0.jpg" width="140" alt="Plakat zu Manto"></a><br><b>Manto</b><br><sub>1946–1950<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:To_Live_Poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/e/ef/To_Live_Poster.jpg" width="140" alt="Plakat zu Leben!"></a><br><b>Leben!</b><br><sub>1940er- bis 1970er-Jahre<br>Film · 1994</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:1947_Earth_film_poster_Aamir_Khan.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/7/7a/1947_Earth_film_poster_Aamir_Khan.jpg" width="140" alt="Plakat zu Earth"></a><br><b>Earth</b><br><sub>1947<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Beiqing-chengshi-taiwanese-movie-poster-md.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/4/44/Beiqing-chengshi-taiwanese-movie-poster-md.jpg" width="140" alt="Plakat zu Eine Stadt der Traurigkeit"></a><br><b>Eine Stadt der Traurigkeit</b><br><sub>1945–1949<br>Film · 1989</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt11555492/"><img src="https://m.media-amazon.com/images/M/MV5BNjk0YTAwNzMtMWI0NS00ZmI4LTkwNWEtMmFlZTY0YWNhMWFkXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Farha"></a><br><b>Farha</b><br><sub>1948<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:GreenPapaya93.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/4/4a/GreenPapaya93.jpg" width="140" alt="Plakat zu Der Duft der grünen Papaya"></a><br><b>Der Duft der grünen Papaya</b><br><sub>1951 und zehn Jahre später<br>Film · 1993</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.ecartelera.com/peliculas/diarios-de-motocicleta/cartel/2682/"><img src="https://www.ecartelera.com/carteles/000/27/001_gnnsgf.jpg" width="140" alt="Plakat zu Die Reise des jungen Che"></a><br><b>Die Reise des jungen Che</b><br><sub>1952<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Quiet_american.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/c7/Quiet_american.jpg" width="140" alt="Plakat zu Der stille Amerikaner"></a><br><b>Der stille Amerikaner</b><br><sub>1952<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wunder-von-bern"><img src="https://posters.movieposterdb.com/05_10/2003/0326429/s_55847_0326429_4509eb86.jpg?v=2" width="140" alt="Plakat zu Das Wunder von Bern"></a><br><b>Das Wunder von Bern</b><br><sub>1954<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Battle_of_Algiers_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/aa/The_Battle_of_Algiers_poster.jpg" width="140" alt="Plakat zu Schlacht um Algier"></a><br><b>Schlacht um Algier</b><br><sub>1954–1957 mit Ausblick bis 1962<br>Film · 1966</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-revolution-silencieuse"><img src="https://posters.movieposterdb.com/20_01/2018/6576556/s_6576556_665fc4d3.jpg?v=2" width="140" alt="Plakat zu Das schweigende Klassenzimmer"></a><br><b>Das schweigende Klassenzimmer</b><br><sub>1956<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.fbw-filmbewertung.com/film/der_staat_gegen_fritz_bauer"><img src="https://www.fbw-filmbewertung.com/uploads/fbwdb_film/poster/cb0c038ebaef35d384df4c6197a8ef8f18c823df.jpg" width="140" alt="Plakat zu Der Staat gegen Fritz Bauer"></a><br><b>Der Staat gegen Fritz Bauer</b><br><sub>ab 1957<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/m/lumumba"><img src="https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak%3D/v3/t/assets/p28097_p_v8_aa.jpg" width="140" alt="Plakat zu Lumumba"></a><br><b>Lumumba</b><br><sub>1960–1961<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://watch.plex.tv/movie/sambizanga"><img src="https://metadata-static.plex.tv/3/gracenote/385d7738ff28c4a51001dc0add945bd6.jpg" width="140" alt="Plakat zu Sambizanga"></a><br><b>Sambizanga</b><br><sub>1961<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/bridge-of-spies"><img src="https://posters.movieposterdb.com/15_09/2015/3682448/s_3682448_e6943df5.jpg?v=2" width="140" alt="Plakat zu Bridge of Spies – Der Unterhändler"></a><br><b>Bridge of Spies – Der Unterhändler</b><br><sub>Schwerpunkt 1962<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.impawards.com/2016/hidden_figures_ver10.html"><img src="https://www.impawards.com/2016/posters/hidden_figures_ver10.jpg" width="140" alt="Plakat zu Hidden Figures – Unerkannte Heldinnen"></a><br><b>Hidden Figures – Unerkannte Heldinnen</b><br><sub>1961–1962<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Mandela_-_Long_Walk_to_Freedom_ZA_poster.png"><img src="https://upload.wikimedia.org/wikipedia/en/c/cd/Mandela_-_Long_Walk_to_Freedom_ZA_poster.png" width="140" alt="Plakat zu Mandela – Der lange Weg zur Freiheit"></a><br><b>Mandela – Der lange Weg zur Freiheit</b><br><sub>1940er-Jahre bis 1994<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmstarts.de/kritiken/175581/bilder/?cmediafile=21149818"><img src="https://de.web.img3.acsta.net/pictures/14/11/07/12/17/488332.jpg" width="140" alt="Plakat zu Selma"></a><br><b>Selma</b><br><sub>1965<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:La_noire_de%E2%80%A6_(1966).png"><img src="https://upload.wikimedia.org/wikipedia/en/6/6b/La_noire_de%E2%80%A6_%281966%29.png" width="140" alt="Plakat zu Die Schwarze aus Dakar"></a><br><b>Die Schwarze aus Dakar</b><br><sub>Mitte der 1960er-Jahre<br>Film · 1966</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Year_of_living_dangerously.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/0/0b/Year_of_living_dangerously.jpg" width="140" alt="Plakat zu Ein Jahr in der Hölle"></a><br><b>Ein Jahr in der Hölle</b><br><sub>1965<br>Film · 1982</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Gie_film_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/13/Gie_film_poster.jpg" width="140" alt="Plakat zu Gie"></a><br><b>Gie</b><br><sub>Ende der 1950er bis 1969<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmaffinity.com/en/film297799.html"><img src="https://pics.filmaffinity.com/Half_of_a_Yellow_Sun-962147378-large.jpg" width="140" alt="Plakat zu Half of a Yellow Sun"></a><br><b>Half of a Yellow Sun</b><br><sub>1967–1970<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://vi.wikipedia.org/wiki/%C4%90%E1%BB%8Ba_%C4%91%E1%BA%A1o:_M%E1%BA%B7t_tr%E1%BB%9Di_trong_b%C3%B3ng_t%E1%BB%91i"><img src="https://upload.wikimedia.org/wikipedia/vi/d/df/Diadao2024.jpg" width="140" alt="Plakat zu Tunnels: Sun in the Dark"></a><br><b>Tunnels: Sun in the Dark</b><br><sub>1967<br>Film · 2025</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:BloodoftheCondor.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/e/e1/BloodoftheCondor.jpg" width="140" alt="Plakat zu Das Blut des Condors"></a><br><b>Das Blut des Condors</b><br><sub>1960er-Jahre<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Birds_of_Passage.png"><img src="https://upload.wikimedia.org/wikipedia/en/e/ea/Birds_of_Passage.png" width="140" alt="Plakat zu Birds of Passage – Das grüne Gold der Wayuu"></a><br><b>Birds of Passage – Das grüne Gold der Wayuu</b><br><sub>1968–1980<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/first-man"><img src="https://posters.movieposterdb.com/26_09/2018/1213641/s_first-man-movie-poster_dc370c23.webp?v=2" width="140" alt="Plakat zu Aufbruch zum Mond"></a><br><b>Aufbruch zum Mond</b> ★<br><sub>1961–1969<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:OQEIsso.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/c/c6/OQEIsso.jpg" width="140" alt="Plakat zu Vier Tage im September"></a><br><b>Vier Tage im September</b><br><sub>September 1969<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:CidadedeDeus.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/1/10/CidadedeDeus.jpg" width="140" alt="Plakat zu City of God"></a><br><b>City of God</b><br><sub>Ende der 1960er bis Anfang der 1980er<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Matir_Moina.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/6/69/Matir_Moina.jpg" width="140" alt="Plakat zu Matir Moina – The Clay Bird"></a><br><b>Matir Moina – The Clay Bird</b><br><sub>Ende der 1960er bis 1971<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt6155172/mediaviewer/rm2207478272"><img src="https://m.media-amazon.com/images/M/MV5BMjUxNjQ0NTY1N15BMl5BanBnXkFtZTgwNzcxNzk1NjM%40._V1_.jpg" width="140" alt="Plakat zu Roma"></a><br><b>Roma</b><br><sub>1970–1971<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/el-ultimo-rey-de-escocia"><img src="https://posters.movieposterdb.com/07_01/2006/0455590/s_151015_0455590_dff8d0d0.jpg?v=2" width="140" alt="Plakat zu Der letzte König von Schottland"></a><br><b>Der letzte König von Schottland</b><br><sub>ab 1971<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://playhousecinema.ca/movie/im-still-here"><img src="https://playhousecinema.ca/files/princesscinemas/movie-posters/media_publicwebassets_mm_imstillhere_onesheet_fernanda_311b8ce2-2fa1-ef11-ba59-0efdbb9167fd.jpg" width="140" alt="Plakat zu Für immer hier – Ainda Estou Aqui"></a><br><b>Für immer hier – Ainda Estou Aqui</b><br><sub>ab 1971<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.rottentomatoes.com/m/september_5"><img src="https://resizing.flixster.com/XFXXv2GVC0OJgrmYozLgDimwoIU%3D/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzL2E4NTdmOWE1LTFjYjAtNDkyYy1hOGE0LWVkNmViNzI0NjgzMy5qcGc%3D" width="140" alt="Plakat zu September 5 – The Day Terror Went Live"></a><br><b>September 5 – The Day Terror Went Live</b><br><sub>5. September 1972<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://kinocheck.de/film/k36/die-schneegesellschaft-2023"><img src="https://cdn.kinocheck.com/i/apvj7by1yc.jpg" width="140" alt="Plakat zu Die Schneegesellschaft"></a><br><b>Die Schneegesellschaft</b><br><sub>Oktober bis Dezember 1972<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Em_b%C3%A9_H%C3%A0_N%E1%BB%99i.PNG"><img src="https://upload.wikimedia.org/wikipedia/en/4/4b/Em_b%C3%A9_H%C3%A0_N%E1%BB%99i.PNG" width="140" alt="Plakat zu Em bé Hà Nội – Girl from Hanoi"></a><br><b>Em bé Hà Nội – Girl from Hanoi</b><br><sub>Dezember 1972<br>Film · 1974</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Dekada_'70%2C_poster%2C_2002.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/ae/Dekada_%2770%2C_poster%2C_2002.jpg" width="140" alt="Plakat zu Dekada ’70"></a><br><b>Dekada ’70</b><br><sub>1970er-Jahre · Kriegsrecht ab 1972<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt0378284/"><img src="https://m.media-amazon.com/images/M/MV5BZTY0OTNhODQtZGZjYi00ZWJkLTk4ZTUtMzY5ZGQyMmU5NzFjXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Machuca, mein Freund"></a><br><b>Machuca, mein Freund</b><br><sub>1973<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Mortu_Nega_(1988)_Film_Poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/7/79/Mortu_Nega_%281988%29_Film_Poster.jpg" width="140" alt="Plakat zu Mortu Nega – Vom Tod verschmäht"></a><br><b>Mortu Nega – Vom Tod verschmäht</b><br><sub>1973–1977<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Missing_1982_film.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/b/b4/Missing_1982_film.jpg" width="140" alt="Plakat zu Vermißt"></a><br><b>Vermißt</b><br><sub>September und Oktober 1973<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:A_Twelve-Year_Night.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/ad/A_Twelve-Year_Night.jpg" width="140" alt="Plakat zu La noche de 12 años"></a><br><b>La noche de 12 años</b><br><sub>1973–1985<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Teza_(film)_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/2/2e/Teza_%28film%29_poster.jpg" width="140" alt="Plakat zu Teza – Morgentau"></a><br><b>Teza – Morgentau</b><br><sub>1970er-Jahre bis um 1990<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.showbizjunkies.com/tv/first-they-killed-my-father-trailer/"><img src="https://www.showbizjunkies.com/wp-content/uploads/2017/08/first-they-killed-my-father-poster-405x600.jpg" width="140" alt="Plakat zu Der weite Weg der Hoffnung"></a><br><b>Der weite Weg der Hoffnung</b><br><sub>1975–1979<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Killing_Fields_film.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/3/32/The_Killing_Fields_film.jpg" width="140" alt="Plakat zu The Killing Fields – Schreiendes Land"></a><br><b>The Killing Fields – Schreiendes Land</b><br><sub>1973–1979<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Funan_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/9/9c/Funan_poster.jpg" width="140" alt="Plakat zu Funan"></a><br><b>Funan</b><br><sub>1975–1979<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Balibo_(2009_film).jpg"><img src="https://upload.wikimedia.org/wikipedia/en/a/a8/Balibo_%282009_film%29.jpg" width="140" alt="Plakat zu Balibo"></a><br><b>Balibo</b><br><sub>Oktober bis Dezember 1975<br>Film · 2009</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://watch.plex.tv/movie/beatrizs-war"><img src="https://metadata-static.plex.tv/9/gracenote/9db2b26cb07ee487be9b5d3f2a1fc9c6.jpg" width="140" alt="Plakat zu Beatriz’s War"></a><br><b>Beatriz’s War</b><br><sub>1975 bis nach 1999<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://trigon-film.org/de/filme/flame"><img src="https://trigon-film.s3.amazonaws.com/production/media/films/flame/flyer_large.jpeg" width="140" alt="Plakat zu Flame"></a><br><b>Flame</b><br><sub>1970er-Jahre und danach<br>Film · 1996</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Sarafina_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/d/d2/Sarafina_poster.jpg" width="140" alt="Plakat zu Sarafina!"></a><br><b>Sarafina!</b><br><sub>1976<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:1976_(film)_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/6/62/1976_%28film%29_poster.jpg" width="140" alt="Plakat zu 1976"></a><br><b>1976</b><br><sub>Winter 1976<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/der-baader-meinhof-komplex/p/0139YD6ACR20KM5M4H4WAN3GZK"><img src="https://posters.movieposterdb.com/08_06/2008/765432/s_765432_1cb6bff7.jpg?v=2" width="140" alt="Plakat zu Der Baader Meinhof Komplex"></a><br><b>Der Baader Meinhof Komplex</b><br><sub>1967–1977 · Schwerpunkt 1977<br>Film · 2008</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Cry_Freedom.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/8/8f/Cry_Freedom.jpg" width="140" alt="Plakat zu Schrei nach Freiheit"></a><br><b>Schrei nach Freiheit</b><br><sub>1975–1977<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/it/title/tt0808417/mediaviewer/rm3420537344/"><img src="https://m.media-amazon.com/images/M/MV5BZThjMmZlMjUtMWQ1Ny00Mjk2LWFhMzUtMDE2NzJiNWU0YTFhXkEyXkFqcGc%40._V1_.jpg" width="140" alt="Plakat zu Persepolis"></a><br><b>Persepolis</b><br><sub>ab 1978 · Revolution 1979<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/argo"><img src="https://posters.movieposterdb.com/12_10/2012/1024648/s_1024648_79be3161.jpg?v=2" width="140" alt="Plakat zu Argo"></a><br><b>Argo</b><br><sub>1979–1980<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><a href="https://vi.wikipedia.org/wiki/Bao_gi%E1%BB%9D_cho_%C4%91%E1%BA%BFn_th%C3%A1ng_M%C6%B0%E1%BB%9Di"><img src="https://upload.wikimedia.org/wikipedia/vi/c/c6/Bao_gi%E1%BB%9D_cho_%C4%91%E1%BA%BFn_th%C3%A1ng_M%C6%B0%E1%BB%9Di.jpg" width="140" alt="Plakat zu When the Tenth Month Comes"></a><br><b>When the Tenth Month Comes</b><br><sub>um 1980<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt6878038/mediaviewer/rm528623872"><img src="https://m.media-amazon.com/images/M/MV5BZGNlOTg1NzktYmJhNy00MjVkLWJkYmEtODA4MDc2ODdiNmVmXkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu A Taxi Driver"></a><br><b>A Taxi Driver</b><br><sub>Mai 1980<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:La_Historia_Oficial.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/b/b4/La_Historia_Oficial.jpg" width="140" alt="Plakat zu Die offizielle Geschichte"></a><br><b>Die offizielle Geschichte</b><br><sub>1983<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-vie-des-autres/p/012PFGJ4Q83TD3M3F9VS0EH0BB"><img src="https://posters.movieposterdb.com/07_10/2006/405094/s_405094_65e8fb4d.jpg?v=2" width="140" alt="Plakat zu Das Leben der Anderen"></a><br><b>Das Leben der Anderen</b> ★<br><sub>ab 1984<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://cartelera.elpais.com/pelicula/argentina-1985/"><img src="https://cartelera.elpais.com/assets/uploads/2022/09/30030144/C_24970.jpg" width="140" alt="Plakat zu Argentina, 1985"></a><br><b>Argentina, 1985</b><br><sub>1985<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/chernobyl-2019/p/01G8YQ42D0DDFR5NZ7HKTGE9BA"><img src="https://posters.movieposterdb.com/22_07/2019/7366338/s_7366338_0ad49661.jpg?v=2" width="140" alt="Plakat zu Chernobyl"></a><br><b>Chernobyl</b> ★<br><sub>1986–1987<br>Serie · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:1987_When_the_Day_Comes.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/8/87/1987_When_the_Day_Comes.jpg" width="140" alt="Plakat zu 1987: When the Day Comes"></a><br><b>1987: When the Day Comes</b><br><sub>Januar bis Juni 1987<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.cineplex.de/nuernberg/film/no-44DE0000012FWBXJYB"><img src="https://cpd-images.b-cdn.net/sm1p3uz6t4hg/3FkD48hOxZeFEEXGDRl1jw/8526fcab3a36094f58b3030b4f6a54ad/AutoImport_No_?aspect_ratio=480%3A720&amp;optimizer=image" width="140" alt="Plakat zu No!"></a><br><b>No!</b><br><sub>1988<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><a href="https://kinolorber.com/film/the-lady"><img src="https://kinolorber.com/media_cache/userFiles/uploads/films/the-lady/full/cohen-CMG14-Full-Image-en-US_copy.jpg" width="140" alt="Plakat zu The Lady – Ein geteiltes Herz"></a><br><b>The Lady – Ein geteiltes Herz</b><br><sub>ab 1988<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.videobuster.de/dvd-bluray-verleih/197735/bornholmer-strasse"><img src="https://gfx.videobuster.de/archive/v/cRUaab689BgMCw-kw_S9VFwcz0lMkawrSUyRqYlMkZpbWGZJTJGanBlZyUyRmPHqNdkqmbtZvvcZWawYdk1ZmMwNGYzLmpwZyZyPWimMDA/bornholmer-strasse-stream-cover.jpg" width="140" alt="Plakat zu Bornholmer Straße"></a><br><b>Bornholmer Straße</b><br><sub>9. November 1989<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/good-bye-lenin"><img src="https://posters.movieposterdb.com/05_07/2003/0301357/s_29118_0301357_7d470b1d.jpg?v=2" width="140" alt="Plakat zu Good Bye, Lenin!"></a><br><b>Good Bye, Lenin!</b> ★<br><sub>1989–1990<br>Film · 2003</sub></td>
</tr>
</table>

### Zeitgeschichte

1994 – heute · 25 Titel

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/hotel-rwanda/p/010BQ2183GAVRD1AC59YWJGWZB"><img src="https://posters.movieposterdb.com/05_03/2004/0395169/s_10617_0395169_4510c281.jpg?v=2" width="140" alt="Plakat zu Hotel Ruanda"></a><br><b>Hotel Ruanda</b><br><sub>1994<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.primevideo.com/detail/Sometimes-in-April/0SZMST4S07PEG5POQCL10W1WNP"><img src="https://m.media-amazon.com/images/S/pv-target-images/a2297fceea27018229b7978d4b7da79250a4d8d9c576974fd723707afce44218.jpg" width="140" alt="Plakat zu Sometimes in April – Jedes Jahr im April"></a><br><b>Sometimes in April – Jedes Jahr im April</b><br><sub>1994 und zehn Jahre später<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/quo-vadis-aida/p/01FRF97NC0WK3W56D15RB8NMD2"><img src="https://posters.movieposterdb.com/22_01/2020/8633462/s_8633462_b4fcf4f0.jpg?v=2" width="140" alt="Plakat zu Quo vadis, Aida?"></a><br><b>Quo vadis, Aida?</b> ★<br><sub>Juli 1995<br>Film · 2020</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Invictus-poster.png"><img src="https://upload.wikimedia.org/wikipedia/en/0/05/Invictus-poster.png" width="140" alt="Plakat zu Invictus – Unbezwungen"></a><br><b>Invictus – Unbezwungen</b><br><sub>1994–1995<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><a href="https://filmmovement.com/product/ilo-ilo"><img src="https://filmmovement.com/userFiles/uploads/films/ilo-ilo/ilo-ilo_cover.jpg" width="140" alt="Plakat zu Ilo Ilo"></a><br><b>Ilo Ilo</b><br><sub>1997<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Osama_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/d/da/Osama_poster.jpg" width="140" alt="Plakat zu Osama"></a><br><b>Osama</b><br><sub>unter den Taliban · vor 2001<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Blooddiamondposter.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/5/5a/Blooddiamondposter.jpg" width="140" alt="Plakat zu Blood Diamond"></a><br><b>Blood Diamond</b><br><sub>1999<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://pragda.com/film/even-the-rain/"><img src="https://pragda.com/wp-content/uploads/2014/12/EventheRain_Poster.jpg" width="140" alt="Plakat zu Und dann der Regen – También la lluvia"></a><br><b>Und dann der Regen – También la lluvia</b><br><sub>April 2000 · Film im Film ab 1492<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/united-93"><img src="https://posters.movieposterdb.com/06_04/2006/0475276/s_109613_0475276_d95357f2.jpg?v=2" width="140" alt="Plakat zu Flug 93"></a><br><b>Flug 93</b><br><sub>11. September 2001<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.imdb.com/title/tt7533152/"><img src="https://m.media-amazon.com/images/M/MV5BNjM2OTg5MTA0OV5BMl5BanBnXkFtZTgwNTMyNTY0NzM%40._V1_FMjpg_UX1000_.jpg" width="140" alt="Plakat zu Der Junge, der den Wind einfing"></a><br><b>Der Junge, der den Wind einfing</b><br><sub>2001–2002<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-social-network"><img src="https://posters.movieposterdb.com/10_07/2010/1285016/s_1285016_e7b7dbae.jpg?v=2" width="140" alt="Plakat zu The Social Network"></a><br><b>The Social Network</b><br><sub>ab 2003<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_First_Graderfilm.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/d/de/The_First_Graderfilm.jpg" width="140" alt="Plakat zu The First Grader"></a><br><b>The First Grader</b><br><sub>2003–2004 mit Rückblenden<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/the-big-short"><img src="https://posters.movieposterdb.com/15_12/2015/1596363/s_1596363_1853e3fd.jpg?v=2" width="140" alt="Plakat zu The Big Short"></a><br><b>The Big Short</b> ★<br><sub>2005–2008<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:The_Milk_Of_Sorrow.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/8/82/The_Milk_Of_Sorrow.jpg" width="140" alt="Plakat zu Eine Perle Ewigkeit"></a><br><b>Eine Perle Ewigkeit</b><br><sub>2000er-Jahre<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.trigon-film.org/en/shop/Posters_One_Sheet/Timbuktu"><img src="https://www.trigon-film.org/en/shop/Posters_One_Sheet/Timbuktu/cover_full.jpg" width="140" alt="Plakat zu Timbuktu"></a><br><b>Timbuktu</b><br><sub>um 2012<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://www.filmstarts.de/kritiken/278597.html"><img src="https://de.web.img2.acsta.net/img/85/70/8570fab27e1320195a8b20e63aa7a0f1.jpg" width="140" alt="Plakat zu Samia"></a><br><b>Samia</b><br><sub>2000er-Jahre bis 2012<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/snowden/p/01HAYD36T0BPZ3YZYV1SRKV3FA"><img src="https://posters.movieposterdb.com/23_09/2016/3774114/s_snowden-movie-poster_a40b4f84.jpg?v=2" width="140" alt="Plakat zu Snowden"></a><br><b>Snowden</b><br><sub>Schwerpunkt 2013<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.hoefekino.de/filme/die-schwimmerinnen-29470/"><img src="https://www.hoefekino.de/fileadmin/hackesche-hoefe/media/Archiv/2023_Plakate/S_/Schwimmerinnen_Plakat.jpg" width="140" alt="Plakat zu Die Schwimmerinnen"></a><br><b>Die Schwimmerinnen</b> ★<br><sub>2015–2016<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/thirteen-lives/p/01GAP4BCH813XYM2FNK16NHSR1"><img src="https://posters.movieposterdb.com/22_08/2022/12262116/s_12262116_43feb770.jpg?v=2" width="140" alt="Plakat zu Dreizehn Leben"></a><br><b>Dreizehn Leben</b><br><sub>Juni und Juli 2018<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/help-2021/p/01G4AVNMHGMCGH8J2Z0CS7FBA2"><img src="https://posters.movieposterdb.com/22_05/2021/13649036/s_13649036_d0a50040.jpg?v=2" width="140" alt="Plakat zu Help"></a><br><b>Help</b><br><sub>Frühjahr 2020<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/kabul/p/01M5X5FGBWW6922Q4AZQ0PH3M1"><img src="https://posters.movieposterdb.com/26_10/2025/32056314/s_kabul-movie-poster_93110ee5.jpg?v=2" width="140" alt="Plakat zu Kabul – Flucht aus der Hölle"></a><br><b>Kabul – Flucht aus der Hölle</b><br><sub>August 2021<br>Serie · 2025</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/bucha/p/01M3BXHSAG5ECJMRF3VWS01GBJ"><img src="https://posters.movieposterdb.com/26_09/2024/24373036/s_bucha-movie-poster_becaf841.jpg?v=2" width="140" alt="Plakat zu Butscha Unbroken (Bucha)"></a><br><b>Butscha Unbroken (Bucha)</b><br><sub>Frühjahr 2022<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://en.wikipedia.org/wiki/File:Io_capitano_2023_film_poster.jpg"><img src="https://upload.wikimedia.org/wikipedia/en/6/61/Io_capitano_2023_film_poster.jpg" width="140" alt="Plakat zu Ich Capitano"></a><br><b>Ich Capitano</b><br><sub>Gegenwart · um 2020<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.cowboysindians.com/2024/04/lily-gladstone-ready-to-fancy-dance/"><img src="https://www.cowboysindians.com/wp-content/uploads/2024/02/FancyDancePoster2.jpg" width="140" alt="Plakat zu Fancy Dance"></a><br><b>Fancy Dance</b><br><sub>Gegenwart · 2020er-Jahre<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://www.filmtv.it/articoli/1635/adolescence-serie-netflix-trama-cast-spiegazione-foto/"><img src="https://www.filmtv.it/imgbank/articoli/inline/67cef6a10d680-adolescence-poster.jpg" width="140" alt="Plakat zu Adolescence"></a><br><b>Adolescence</b> ★<br><sub>Gegenwart · 2020er-Jahre<br>Serie · 2025</sub></td>
</tr>
</table>
<!-- KATALOG:ENDE -->
