# Filmzeitreise

[Deutsch](README.md) · English

![A traveller looks across a valley with pyramids, Roman arches and a modern skyline.](panorama.webp)

*Filmzeitreise* means “a journey through time in film”. It runs in chronological order from the Ice Age to the present day. The catalogue contains **210 feature films and 27 series**. Most were made since 2000, with older classics added mainly from Africa, Asia and South America. Documentaries are not included. Each title is placed by the historical focus of its story.

**[Open Filmzeitreise in your browser](https://normannormalmann.github.io/history-run-moviedb/?lang=en)**

## Getting started

Open `index.html` in a current browser. The app is a static page and runs straight from the project folder. Images need an internet connection. The website shows 74 previews from MoviePosterDB and designed title cards for everything else. The provider sees your IP address. You can switch the posters off under **Progress & settings**.

- **EN** and **DE** at the top right switch the language. On your first visit the browser language decides.
- The **timeline** stays at the top as you scroll and shows which period you are in. Tap or drag to jump to another time. The arrow keys move row by row.
- The **world map** (globe next to the view selector) shows each title at one important location. Dragging the timeline moves the journey across the map. A region filter zooms in on that area.
- **What shall we watch?** opens a random unwatched title that matches your filters.
- In the detail view, **Where to watch?** opens a search on JustWatch. Every title has its own address that you can share.
- **World tour** shows the 137 films and series added later. **All routes** takes you back to all 237 titles.
- The **region filter** covers settings and the perspectives being told, not the country of production.
- **Discover 24 double bills** lists pairs of titles that show a subject from two sides.
- The **short route** marks 30 personal recommendations with a star.
- The detail view explains each title’s historical liberties and lists sources. Many of the sources are in German.

## Your lists

Your progress and watchlist are stored in your browser. Under **Progress & settings** you can export both lists as JSON and load them again later. Loading merges the lists.

## Project structure

| File | Purpose |
| --- | --- |
| `katalog.js` | Titles, historical notes, sources, image addresses and fixed IDs (German) |
| `englisch.js` | English titles, texts and labels |
| `app.js` | Filters, eras, views, watchlist, progress and backup |
| `index.html`, `stil.css` | Page structure and layout for desktop and phone |
| `impressum.html`, `datenschutz.html` | Legal notice and privacy policy (German with English summary) |
| `karte.js` | World map outlines ([Natural Earth](https://www.naturalearthdata.com/), public domain) and one location per title |
| `panorama.webp`, `blende.svg` | Title image and logo made for this project, `panorama.png` is the original |
| `vorschau.jpg` | Preview image for shared links |
| `katalog.test.js` | Data and function tests |
| `build.js` | Creates a single HTML file with all local resources |
| `.githooks/pre-push` | Stops a push if tests fail. Switch on once: `git config core.hooksPath .githooks` |
| `.github/workflows/seite.yml` | Tests and publishes with GitHub Actions, manual start only |
| `readme.js` | Rewrites the catalogue in both README files and the image credits table |

## Development

Node.js 20 or later is enough for the tests and the single-file build. There are no package dependencies.

```sh
node katalog.test.js
node build.js
node readme.js
```

## Image rights

Posters and covers belong to their respective rights holders. The sources are listed in [BILDNACHWEISE.md](BILDNACHWEISE.md) (German).

<!-- KATALOG:START -->
## Catalogue

Only the previews from MoviePosterDB are shown. Click a poster to open the image source. ★ marks the short route.

### Prehistory & antiquity

Around 20,000 years ago – 415 · 13 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/alpha-2018/p/01DXF5RN7R10ZVEDCA2GEWJ447"><img src="https://posters.movieposterdb.com/20_01/2018/4244998/s_4244998_9fd34664.jpg?v=2" width="140" alt="Poster for Alpha"></a><br><b>Alpha</b> ★<br><sub>around 20,000 years ago<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Iceman</b><br><sub>c. 3300 BC<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/tut"><img src="https://posters.movieposterdb.com/15_04/2015/3214310/s_3214310_3a0889ed.jpg?v=2" width="140" alt="Poster for Tut"></a><br><b>Tut</b> ★<br><sub>14th c. BC<br>Series · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/troja"><img src="https://posters.movieposterdb.com/04_12/2004/0332452/s_308_0332452_8a38e6b8.jpg?v=2" width="140" alt="Poster for Troy"></a><br><b>Troy</b> ★<br><sub>c. 1200 BC · age of legend<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/300"><img src="https://posters.movieposterdb.com/07_12/2006/416449/s_416449_5fbcef24.jpg?v=2" width="140" alt="Poster for 300"></a><br><b>300</b><br><sub>480 BC<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/alexander"><img src="https://posters.movieposterdb.com/12_03/2004/346491/s_346491_39984823.jpg?v=2" width="140" alt="Poster for Alexander"></a><br><b>Alexander</b><br><sub>336–323 BC<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Asoka</b><br><sub>3rd c. BC<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/hero"><img src="https://posters.movieposterdb.com/05_01/2002/0299977/s_5226_0299977_936125c2.jpg?v=2" width="140" alt="Poster for Hero"></a><br><b>Hero</b><br><sub>3rd c. BC<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/rome"><img src="https://posters.movieposterdb.com/08_08/2005/384766/s_384766_2a72266d.jpg?v=2" width="140" alt="Poster for Rome"></a><br><b>Rome</b> ★<br><sub>52–29 BC<br>Series · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/barbarians-2020"><img src="https://posters.movieposterdb.com/21_11/2020/9184986/s_9184986_cad0c2a2.jpg?v=2" width="140" alt="Poster for Barbarians"></a><br><b>Barbarians</b><br><sub>AD 9<br>Series · 2020</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/gladiator"><img src="https://posters.movieposterdb.com/11_05/2000/172495/s_172495_d5884014.jpg?v=2" width="140" alt="Poster for Gladiator"></a><br><b>Gladiator</b> ★<br><sub>from AD 180<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/chi-bi/p/013YB0375GE7AW51M5D8MX4A2Z"><img src="https://posters.movieposterdb.com/09_02/2008/425637/s_425637_9d10b864.jpg?v=2" width="140" alt="Poster for Red Cliff"></a><br><b>Red Cliff</b><br><sub>AD 208<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/agora-die-saulen-des-himmels"><img src="https://posters.movieposterdb.com/10_02/2009/1186830/s_1186830_1e7b5e96.jpg?v=2" width="140" alt="Poster for Agora"></a><br><b>Agora</b><br><sub>c. 391–415<br>Film · 2009</sub></td>
</tr>
</table>

### Middle Ages

645 – c. 1500 · 18 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/the-great-battle"><img src="https://posters.movieposterdb.com/20_01/2018/6931414/s_6931414_64cd9b7a.jpg?v=2" width="140" alt="Poster for The Great Battle"></a><br><b>The Great Battle</b><br><sub>645<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/vikings"><img src="https://posters.movieposterdb.com/14_05/2013/2306299/s_2306299_fb7d96ff.jpg?v=2" width="140" alt="Poster for Vikings"></a><br><b>Vikings</b><br><sub>from 793<br>Series · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/the-last-kingdom/p/019TVEJBN04QD3GXB8GKNMF8T4"><img src="https://posters.movieposterdb.com/15_07/2015/4179452/s_4179452_80ee4fd1.jpg?v=2" width="140" alt="Poster for The Last Kingdom"></a><br><b>The Last Kingdom</b> ★<br><sub>9th c., to 878<br>Series · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-northman/p/01GX1PDYKRT6XQJC2EAXS8HETK"><img src="https://posters.movieposterdb.com/23_04/2022/11138512/s_the-northman-movie-poster_8a2c67a2.jpg?v=2" width="140" alt="Poster for The Northman"></a><br><b>The Northman</b><br><sub>c. 900<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><b>Atanarjuat: The Fast Runner</b><br><sub>Inuit legend · undated<br>Film · 2001</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-physician/p/017ZC4K4X0E2HXPS15Y8Q9BPEH"><img src="https://posters.movieposterdb.com/13_07/2013/2101473/s_2101473_00c4b14c.jpg?v=2" width="140" alt="Poster for The Physician"></a><br><b>The Physician</b><br><sub>11th c.<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/i-pilastri-della-terra"><img src="https://posters.movieposterdb.com/10_11/2010/1453159/s_1453159_72987be8.jpg?v=2" width="140" alt="Poster for The Pillars of the Earth"></a><br><b>The Pillars of the Earth</b><br><sub>12th c.<br>Series · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/kingdom-of-heaven/p/013XJJ1WM060E2RQ2VJDGDYV0D"><img src="https://posters.movieposterdb.com/09_02/2005/320661/s_320661_7819a0c2.jpg?v=2" width="140" alt="Poster for Kingdom of Heaven"></a><br><b>Kingdom of Heaven</b> ★<br><sub>1184–1187<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/mongol"><img src="https://posters.movieposterdb.com/08_08/2007/416044/s_416044_16732104.jpg?v=2" width="140" alt="Poster for Mongol"></a><br><b>Mongol</b><br><sub>late 12th c. to 1206<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Keïta: The Heritage of the Griot</b><br><sub>13th c. · framed in the 1990s<br>Film · 1995</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Yeelen</b><br><sub>probably 13th c. · not precisely dated<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/outlaw-king/p/01DXF5R9GRDYVEDT3SEF7B1YVS"><img src="https://posters.movieposterdb.com/20_01/2018/6679794/s_6679794_c2f7de07.jpg?v=2" width="140" alt="Poster for Outlaw King"></a><br><b>Outlaw King</b><br><sub>1304–1307<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>The Name of the Rose</b><br><sub>1327<br>Series · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-duel"><img src="https://posters.movieposterdb.com/21_11/2021/4244994/s_4244994_5e36f0ea.jpg?v=2" width="140" alt="Poster for The Last Duel"></a><br><b>The Last Duel</b> ★<br><sub>1386<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><b>The King</b><br><sub>1415<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Medici: Masters of Florence</b><br><sub>from 1429<br>Series · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>1492: Conquest of Paradise</b><br><sub>from 1492<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/apocalypto"><img src="https://posters.movieposterdb.com/06_09/2006/0472043/s_135275_0472043_3a1b3635.jpg?v=2" width="140" alt="Poster for Apocalypto"></a><br><b>Apocalypto</b><br><sub>c. 1500 · very loosely<br>Film · 2006</sub></td>
</tr>
</table>

### Early modern period

1502 – 1803 · 33 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><b>The Last Queen</b><br><sub>1516<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lutero/p/011BTHKWFRQNX0FA842B4Z5F0B"><img src="https://posters.movieposterdb.com/06_05/2003/0309820/s_110360_0309820_a4ab6f95.jpg?v=2" width="140" alt="Poster for Luther"></a><br><b>Luther</b><br><sub>mainly 1517–1521<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>Hernán</b><br><sub>1519–1521<br>Series · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>Urumi</b><br><sub>1502–1524 · mainly 1524<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><b>Wolf Hall</b> ★<br><sub>c. 1529–1536<br>Series · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Legend of Suriyothai</b><br><sub>mainly 1548<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>How Tasty Was My Little Frenchman</b><br><sub>mid-16th c.<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><b>Aguirre, the Wrath of God</b><br><sub>1560–1561<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/jodhaa-akbar"><img src="https://posters.movieposterdb.com/08_11/2007/449994/s_449994_cf2b012e.jpg?v=2" width="140" alt="Poster for Jodhaa Akbar"></a><br><b>Jodhaa Akbar</b><br><sub>16th c., from the 1560s<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><b>Seven Samurai</b><br><sub>late 16th c.<br>Film · 1954</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Admiral: Roaring Currents</b><br><sub>1597<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/shogun/p/01HHA5Y3M8AE9YPDPEVD785BB3"><img src="https://posters.movieposterdb.com/23_12/2023/2788316/s_shogun-movie-poster_0c0e7812.jpg?v=2" width="140" alt="Poster for Shōgun"></a><br><b>Shōgun</b> ★<br><sub>c. 1600<br>Series · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Mughal-e-Azam</b><br><sub>c. 1600<br>Film · 1960</sub></td>
<td align="center" valign="top" width="20%"><b>The New World</b><br><sub>from 1607<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>The Three Musketeers: D’Artagnan</b><br><sub>1620s<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Sultan Agung</b><br><sub>1613–1629 · mainly 1628<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/namhansanseong"><img src="https://posters.movieposterdb.com/19_12/2017/7160176/s_7160176_6c21a702.jpg?v=2" width="140" alt="Poster for The Fortress"></a><br><b>The Fortress</b><br><sub>Winter 1636/37<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Silence</b><br><sub>c. 1640<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-madchen-mit-einem-perlenohrring"><img src="https://posters.movieposterdb.com/08_01/2003/335119/s_335119_68541c5a.jpg?v=2" width="140" alt="Poster for Girl with a Pearl Earring"></a><br><b>Girl with a Pearl Earring</b><br><sub>1665<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/versailles-2015/p/01A5P5GK98W0HQMRAAVZD7PZWE"><img src="https://posters.movieposterdb.com/15_12/2015/3830558/s_3830558_42aa01c6.jpg?v=2" width="140" alt="Poster for Versailles"></a><br><b>Versailles</b><br><sub>from 1667<br>Series · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Quilombo</b><br><sub>17th c. · to 1695<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Adanggaman</b><br><sub>late 17th c.<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Ceddo</b><br><sub>17th and 18th c. · condensed<br>Film · 1977</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-favourite/p/01GA3YHJ10S20X196D6GSSK0BV"><img src="https://posters.movieposterdb.com/22_08/2018/5083738/s_5083738_2926cefe.png?v=2" width="140" alt="Poster for The Favourite"></a><br><b>The Favourite</b><br><sub>early 18th c.<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>The Dead Lands</b><br><sub>Before colonisation · undated<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Mission</b><br><sub>1750s<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><b>Bang Rajan</b><br><sub>1765–1767<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/royal-affair"><img src="https://posters.movieposterdb.com/12_02/2012/1276419/s_1276419_690851b6.jpg?v=2" width="140" alt="Poster for A Royal Affair"></a><br><b>A Royal Affair</b><br><sub>1768–1772<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>John Adams</b><br><sub>1770–1776<br>Series · 2008</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/adios-a-la-reina"><img src="https://posters.movieposterdb.com/12_04/2012/1753813/s_1753813_e42f61e6.jpg?v=2" width="140" alt="Poster for Farewell, My Queen"></a><br><b>Farewell, My Queen</b><br><sub>July 1789<br>Film · 2012</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>One Nation, One King</b> ★<br><sub>1789–1793<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Zama</b><br><sub>1790s<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Toussaint Louverture</b><br><sub>1791–1803<br>Series · 2012</sub></td>
</tr>
</table>

### 19th century

1795 – c. 1900 · 39 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/napoleon-2002"><img src="https://posters.movieposterdb.com/05_10/2002/0253839/s_61261_0253839_4ac48582.jpg?v=2" width="140" alt="Poster for Napoléon"></a><br><b>Napoléon</b> ★<br><sub>1795–1815, with epilogue<br>Series · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Adieu Bonaparte</b><br><sub>1798–1799<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/master-and-commander-bis-ans-ende-der-welt"><img src="https://posters.movieposterdb.com/06_05/2003/0311113/s_114869_0311113_bdd9cdb3.jpg?v=2" width="140" alt="Poster for Master and Commander: The Far Side of the World"></a><br><b>Master and Commander: The Far Side of the World</b><br><sub>1805<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/war-peace"><img src="https://posters.movieposterdb.com/16_01/2016/3910804/s_3910804_2a3cb7f7.jpg?v=2" width="140" alt="Poster for War &amp; Peace"></a><br><b>War &amp; Peace</b><br><sub>1805–1812 and beyond<br>Series · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>The Liberator</b><br><sub>from 1810<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/taboo-tt3647998"><img src="https://posters.movieposterdb.com/26_06/2017/3647998/s_taboo-movie-poster_5007b871.jpg?v=2" width="140" alt="Poster for Taboo"></a><br><b>Taboo</b><br><sub>1814<br>Series · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Peterloo</b> ★<br><sub>1815–1819<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>The Count of Monte Cristo</b> ★<br><sub>from 1815<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Shaka Zulu</b><br><sub>1816–1828 with flashbacks<br>Series · 1986</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-woman-king"><img src="https://posters.movieposterdb.com/23_04/2022/8093700/s_the-woman-king-movie-poster_1ea5d2bc.jpg?v=2" width="140" alt="Poster for The Woman King"></a><br><b>The Woman King</b><br><sub>1823<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Revenant</b><br><sub>1823<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/les-miserables-2012"><img src="https://posters.movieposterdb.com/12_11/2012/1707386/s_1707386_a47139df.jpg?v=2" width="140" alt="Poster for Les Misérables"></a><br><b>Les Misérables</b> ★<br><sub>mainly 1832<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>The Convert</b><br><sub>1830s<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/12-years-a-slave"><img src="https://posters.movieposterdb.com/13_12/2013/2024544/s_2024544_44bb40fe.jpg?v=2" width="140" alt="Poster for 12 Years a Slave"></a><br><b>12 Years a Slave</b> ★<br><sub>1841–1853<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Home from Home: Chronicle of a Vision</b><br><sub>from 1842<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Young Karl Marx</b><br><sub>1843–1848<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Camila</b><br><sub>1847–1848<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Harriet</b><br><sub>from 1849<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>The Empress</b><br><sub>from 1853<br>Series · 2022</sub></td>
<td align="center" valign="top" width="20%"><b>The Chess Players</b><br><sub>1856<br>Film · 1977</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Leopard</b><br><sub>from 1860<br>Series · 2025</sub></td>
<td align="center" valign="top" width="20%"><b>Dances with Wolves</b><br><sub>from 1863<br>Film · 1990</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/lincoln"><img src="https://posters.movieposterdb.com/13_01/2012/443272/s_443272_1026aa8c.jpg?v=2" width="140" alt="Poster for Lincoln"></a><br><b>Lincoln</b><br><sub>early 1865<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>GomBurZa</b><br><sub>1872<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-last-samurai"><img src="https://posters.movieposterdb.com/04_12/2003/0325710/s_506_0325710_41283dce.jpg?v=2" width="140" alt="Poster for The Last Samurai"></a><br><b>The Last Samurai</b> ★<br><sub>1876–1877<br>Film · 2003</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Bury My Heart at Wounded Knee</b><br><sub>1876–1890<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>The Night of Counting the Years</b><br><sub>1881<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><b>Charité</b><br><sub>from 1888<br>Series · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Lagaan: Once Upon a Time in India</b><br><sub>1893<br>Film · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>Measures of Men</b><br><sub>1896 to the early 20th c.<br>Film · 2023</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>José Rizal</b><br><sub>1861–1896 · mainly 1896<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><b>The Battle of Canudos</b><br><sub>1896–1897<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/there-will-be-blood"><img src="https://posters.movieposterdb.com/07_11/2007/469494/s_469494_95a68147.jpg?v=2" width="140" alt="Poster for There Will Be Blood"></a><br><b>There Will Be Blood</b><br><sub>from 1898<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Heneral Luna</b><br><sub>1899<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>Tjoet Nja’ Dhien</b><br><sub>1899 to the early 20th c.<br>Film · 1988</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Sarraounia</b><br><sub>1899<br>Film · 1986</sub></td>
<td align="center" valign="top" width="20%"><b>Goyo: The Boy General</b><br><sub>June to December 1899<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Kartini</b><br><sub>c. 1900<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Fitzcarraldo</b><br><sub>c. 1900<br>Film · 1982</sub></td>
</tr>
</table>

### Age of the World Wars

1901 – 1945 · 45 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><b>The Settlers</b><br><sub>1901<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Morenga</b><br><sub>1904–1907<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><b>The Last Emperor</b><br><sub>1908–1967<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><b>Embrace of the Serpent</b><br><sub>1909 and 1940<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/les-suffragettes"><img src="https://posters.movieposterdb.com/15_09/2015/3077214/s_3077214_bb8316f8.jpg?v=2" width="140" alt="Poster for Suffragette"></a><br><b>Suffragette</b><br><sub>1912–1913<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wei%C3%9Fe-band-eine-deutsche-kindergeschichte"><img src="https://posters.movieposterdb.com/09_10/2009/1149362/s_1149362_189d1bf5.jpg?v=2" width="140" alt="Poster for The White Ribbon"></a><br><b>The White Ribbon</b><br><sub>1913–1914<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Gandhi</b><br><sub>1893–1948<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>Theeb</b><br><sub>1916<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/1917/p/01EWR2ET38A2ZAJQ0G3FP87GM1"><img src="https://posters.movieposterdb.com/21_01/2019/8579674/s_8579674_0d3547f1.jpg?v=2" width="140" alt="Poster for 1917"></a><br><b>1917</b> ★<br><sub>April 1917<br>Film · 2019</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/a-louest-rien-de-nouveau-tt1016150"><img src="https://posters.movieposterdb.com/25_11/2022/1016150/s_im-westen-nichts-neues-movie-poster_21be6cd4.jpg?v=2" width="140" alt="Poster for All Quiet on the Western Front"></a><br><b>All Quiet on the Western Front</b><br><sub>1917–1918<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/peaky-blinders-gangs-of-birmingham"><img src="https://posters.movieposterdb.com/14_08/2013/2442560/s_2442560_57ca968f.jpg?v=2" width="140" alt="Poster for Peaky Blinders"></a><br><b>Peaky Blinders</b><br><sub>1919<br>Series · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Killers of the Flower Moon</b><br><sub>early 1920s<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Rebellion in Patagonia</b><br><sub>1920–1922<br>Film · 1974</sub></td>
<td align="center" valign="top" width="20%"><b>The Rebel</b><br><sub>1922<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><b>Farewell My Concubine</b><br><sub>1924–1977<br>Film · 1993</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/babylon-berlin"><img src="https://posters.movieposterdb.com/24_03/2018/4378376/s_babylon-berlin-movie-poster_a44b6d01.jpg?v=2" width="140" alt="Poster for Babylon Berlin"></a><br><b>Babylon Berlin</b> ★<br><sub>Spring 1929<br>Series · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Lion of the Desert</b><br><sub>1929–1931<br>Film · 1981</sub></td>
<td align="center" valign="top" width="20%"><b>Indochine</b><br><sub>1930–1954<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><b>Rabbit-Proof Fence</b><br><sub>1931<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Paraguayan Hammock</b><br><sub>14 June 1935<br>Film · 2006</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Olga</b><br><sub>1934–1942<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>City of Life and Death</b><br><sub>December 1937<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Kundun</b><br><sub>1937–1959<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><b>Munich: The Edge of War</b><br><sub>September 1938<br>Film · 2021</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/le-discours-dun-roi"><img src="https://posters.movieposterdb.com/10_12/2010/1504320/s_1504320_65b7a052.jpg?v=2" width="140" alt="Poster for The King’s Speech"></a><br><b>The King’s Speech</b><br><sub>mainly 1939<br>Film · 2010</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-pianist"><img src="https://posters.movieposterdb.com/05_12/2002/0253474/s_74021_0253474_0789ca82.jpg?v=2" width="140" alt="Poster for The Pianist"></a><br><b>The Pianist</b> ★<br><sub>1939–1945<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Chronicle of the Years of Fire</b><br><sub>1939–1954<br>Film · 1975</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/it/dunkirk/p/01GR6G53T80FYJ7TQP9Y38NP87"><img src="https://posters.movieposterdb.com/23_02/2017/5013056/s_dunkirk-movie-poster_4e89cfce.jpg?v=2" width="140" alt="Poster for Dunkirk"></a><br><b>Dunkirk</b><br><sub>May and June 1940<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>Oro, Plata, Mata</b><br><sub>1941–1945<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>The Conference</b><br><sub>20 January 1942<br>Film · 2022</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Leftenan Adnan</b><br><sub>1941–1942<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Emitaï</b><br><sub>c. 1942<br>Film · 1971</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/sophie-scholl-die-letzten-tage"><img src="https://posters.movieposterdb.com/09_02/2005/426578/s_426578_f1fe5ca2.jpg?v=2" width="140" alt="Poster for Sophie Scholl: The Final Days"></a><br><b>Sophie Scholl: The Final Days</b><br><sub>February 1943<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>Days of Glory</b><br><sub>1943–1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Distant Thunder</b><br><sub>1943<br>Film · 1973</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/hermanos-de-sangre"><img src="https://posters.movieposterdb.com/05_08/2001/0185906/s_47934_0185906_e530b563.jpg?v=2" width="140" alt="Poster for Band of Brothers"></a><br><b>Band of Brothers</b><br><sub>1944–1945<br>Series · 2001</sub></td>
<td align="center" valign="top" width="20%"><b>Camp de Thiaroye</b><br><sub>November and December 1944<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Flags of Our Fathers</b><br><sub>February 1945 and after<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Letters from Iwo Jima</b><br><sub>February and March 1945<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/der-untergang/p/0104ASFM6G89M5YJN2547A6GBB"><img src="https://posters.movieposterdb.com/04_12/2004/0363163/s_2147_0363163_8e4dc6a1.jpg?v=2" width="140" alt="Poster for Downfall"></a><br><b>Downfall</b> ★<br><sub>April and May 1945<br>Film · 2004</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/oppenheimer"><img src="https://posters.movieposterdb.com/23_06/2023/15398776/s_oppenheimer-movie-poster_22ad489e.jpg?v=2" width="140" alt="Poster for Oppenheimer"></a><br><b>Oppenheimer</b> ★<br><sub>mainly July 1945<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>In This Corner of the World</b><br><sub>1944–1945 · mainly August 1945<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>Grave of the Fireflies</b><br><sub>June to September 1945<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Soekarno</b><br><sub>to 17 August 1945<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>The Burmese Harp</b><br><sub>from July 1945<br>Film · 1956</sub></td>
</tr>
</table>

### Post-war era

1946 – 1990 · 64 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><b>Manto</b><br><sub>1946–1950<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>To Live</b><br><sub>1940s to 1970s<br>Film · 1994</sub></td>
<td align="center" valign="top" width="20%"><b>Earth</b><br><sub>1947<br>Film · 1998</sub></td>
<td align="center" valign="top" width="20%"><b>A City of Sadness</b><br><sub>1945–1949<br>Film · 1989</sub></td>
<td align="center" valign="top" width="20%"><b>Farha</b><br><sub>1948<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Scent of Green Papaya</b><br><sub>1951 and ten years later<br>Film · 1993</sub></td>
<td align="center" valign="top" width="20%"><b>The Motorcycle Diaries</b><br><sub>1952<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>The Quiet American</b><br><sub>1952<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/das-wunder-von-bern"><img src="https://posters.movieposterdb.com/05_10/2003/0326429/s_55847_0326429_4509eb86.jpg?v=2" width="140" alt="Poster for The Miracle of Bern"></a><br><b>The Miracle of Bern</b><br><sub>1954<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>The Battle of Algiers</b><br><sub>1954–1957, with a look ahead to 1962<br>Film · 1966</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-revolution-silencieuse"><img src="https://posters.movieposterdb.com/20_01/2018/6576556/s_6576556_665fc4d3.jpg?v=2" width="140" alt="Poster for The Silent Revolution"></a><br><b>The Silent Revolution</b><br><sub>1956<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>The People vs. Fritz Bauer</b><br><sub>from 1957<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>Lumumba</b><br><sub>1960–1961<br>Film · 2000</sub></td>
<td align="center" valign="top" width="20%"><b>Sambizanga</b><br><sub>1961<br>Film · 1972</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/bridge-of-spies"><img src="https://posters.movieposterdb.com/15_09/2015/3682448/s_3682448_e6943df5.jpg?v=2" width="140" alt="Poster for Bridge of Spies"></a><br><b>Bridge of Spies</b><br><sub>mainly 1962<br>Film · 2015</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Hidden Figures</b><br><sub>1961–1962<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>Mandela: Long Walk to Freedom</b><br><sub>1940s to 1994<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Selma</b><br><sub>1965<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><b>Black Girl</b><br><sub>mid-1960s<br>Film · 1966</sub></td>
<td align="center" valign="top" width="20%"><b>The Year of Living Dangerously</b><br><sub>1965<br>Film · 1982</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Gie</b><br><sub>late 1950s to 1969<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><b>Half of a Yellow Sun</b><br><sub>1967–1970<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Tunnels: Sun in the Dark</b><br><sub>1967<br>Film · 2025</sub></td>
<td align="center" valign="top" width="20%"><b>Blood of the Condor</b><br><sub>1960s<br>Film · 1969</sub></td>
<td align="center" valign="top" width="20%"><b>Birds of Passage</b><br><sub>1968–1980<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/first-man"><img src="https://posters.movieposterdb.com/26_09/2018/1213641/s_first-man-movie-poster_dc370c23.webp?v=2" width="140" alt="Poster for First Man"></a><br><b>First Man</b> ★<br><sub>1961–1969<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Four Days in September</b><br><sub>September 1969<br>Film · 1997</sub></td>
<td align="center" valign="top" width="20%"><b>City of God</b><br><sub>late 1960s to early 1980s<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>The Clay Bird</b><br><sub>late 1960s to 1971<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Roma</b><br><sub>1970–1971<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/el-ultimo-rey-de-escocia"><img src="https://posters.movieposterdb.com/07_01/2006/0455590/s_151015_0455590_dff8d0d0.jpg?v=2" width="140" alt="Poster for The Last King of Scotland"></a><br><b>The Last King of Scotland</b><br><sub>from 1971<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>I’m Still Here</b><br><sub>from 1971<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>September 5</b><br><sub>5 September 1972<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Society of the Snow</b><br><sub>October to December 1972<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>The Little Girl of Hanoi</b><br><sub>December 1972<br>Film · 1974</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Dekada ’70</b><br><sub>1970s · martial law from 1972<br>Film · 2002</sub></td>
<td align="center" valign="top" width="20%"><b>Machuca</b><br><sub>1973<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Mortu Nega</b><br><sub>1973–1977<br>Film · 1988</sub></td>
<td align="center" valign="top" width="20%"><b>Missing</b><br><sub>September and October 1973<br>Film · 1982</sub></td>
<td align="center" valign="top" width="20%"><b>A Twelve-Year Night</b><br><sub>1973–1985<br>Film · 2018</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Teza</b><br><sub>1970s to around 1990<br>Film · 2008</sub></td>
<td align="center" valign="top" width="20%"><b>First They Killed My Father</b><br><sub>1975–1979<br>Film · 2017</sub></td>
<td align="center" valign="top" width="20%"><b>The Killing Fields</b><br><sub>1973–1979<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>Funan</b><br><sub>1975–1979<br>Film · 2018</sub></td>
<td align="center" valign="top" width="20%"><b>Balibo</b><br><sub>October to December 1975<br>Film · 2009</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Beatriz’s War</b><br><sub>1975 to after 1999<br>Film · 2013</sub></td>
<td align="center" valign="top" width="20%"><b>Flame</b><br><sub>1970s and after<br>Film · 1996</sub></td>
<td align="center" valign="top" width="20%"><b>Sarafina!</b><br><sub>1976<br>Film · 1992</sub></td>
<td align="center" valign="top" width="20%"><b>Chile ’76</b><br><sub>Winter 1976<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/der-baader-meinhof-komplex/p/0139YD6ACR20KM5M4H4WAN3GZK"><img src="https://posters.movieposterdb.com/08_06/2008/765432/s_765432_1cb6bff7.jpg?v=2" width="140" alt="Poster for The Baader Meinhof Complex"></a><br><b>The Baader Meinhof Complex</b><br><sub>1967–1977 · mainly 1977<br>Film · 2008</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Cry Freedom</b><br><sub>1975–1977<br>Film · 1987</sub></td>
<td align="center" valign="top" width="20%"><b>Persepolis</b><br><sub>from 1978 · revolution 1979<br>Film · 2007</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/es/argo"><img src="https://posters.movieposterdb.com/12_10/2012/1024648/s_1024648_79be3161.jpg?v=2" width="140" alt="Poster for Argo"></a><br><b>Argo</b><br><sub>1979–1980<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>When the Tenth Month Comes</b><br><sub>c. 1980<br>Film · 1984</sub></td>
<td align="center" valign="top" width="20%"><b>A Taxi Driver</b><br><sub>May 1980<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>The Official Story</b><br><sub>1983<br>Film · 1985</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/la-vie-des-autres/p/012PFGJ4Q83TD3M3F9VS0EH0BB"><img src="https://posters.movieposterdb.com/07_10/2006/405094/s_405094_65e8fb4d.jpg?v=2" width="140" alt="Poster for The Lives of Others"></a><br><b>The Lives of Others</b> ★<br><sub>from 1984<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Argentina, 1985</b><br><sub>1985<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/chernobyl-2019/p/01G8YQ42D0DDFR5NZ7HKTGE9BA"><img src="https://posters.movieposterdb.com/22_07/2019/7366338/s_7366338_0ad49661.jpg?v=2" width="140" alt="Poster for Chernobyl"></a><br><b>Chernobyl</b> ★<br><sub>1986–1987<br>Series · 2019</sub></td>
<td align="center" valign="top" width="20%"><b>1987: When the Day Comes</b><br><sub>January to June 1987<br>Film · 2017</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>No</b><br><sub>1988<br>Film · 2012</sub></td>
<td align="center" valign="top" width="20%"><b>The Lady</b><br><sub>from 1988<br>Film · 2011</sub></td>
<td align="center" valign="top" width="20%"><b>Open the Wall</b><br><sub>9 November 1989<br>Film · 2014</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/good-bye-lenin"><img src="https://posters.movieposterdb.com/05_07/2003/0301357/s_29118_0301357_7d470b1d.jpg?v=2" width="140" alt="Poster for Good Bye, Lenin!"></a><br><b>Good Bye, Lenin!</b> ★<br><sub>1989–1990<br>Film · 2003</sub></td>
</tr>
</table>

### Recent history

1994 – today · 25 titles

<table>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/hotel-rwanda/p/010BQ2183GAVRD1AC59YWJGWZB"><img src="https://posters.movieposterdb.com/05_03/2004/0395169/s_10617_0395169_4510c281.jpg?v=2" width="140" alt="Poster for Hotel Rwanda"></a><br><b>Hotel Rwanda</b><br><sub>1994<br>Film · 2004</sub></td>
<td align="center" valign="top" width="20%"><b>Sometimes in April</b><br><sub>1994 and ten years later<br>Film · 2005</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/quo-vadis-aida/p/01FRF97NC0WK3W56D15RB8NMD2"><img src="https://posters.movieposterdb.com/22_01/2020/8633462/s_8633462_b4fcf4f0.jpg?v=2" width="140" alt="Poster for Quo Vadis, Aida?"></a><br><b>Quo Vadis, Aida?</b> ★<br><sub>July 1995<br>Film · 2020</sub></td>
<td align="center" valign="top" width="20%"><b>Invictus</b><br><sub>1994–1995<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Ilo Ilo</b><br><sub>1997<br>Film · 2013</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Osama</b><br><sub>under the Taliban · before 2001<br>Film · 2003</sub></td>
<td align="center" valign="top" width="20%"><b>Blood Diamond</b><br><sub>1999<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>Even the Rain</b><br><sub>April 2000 · film within the film from 1492<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/united-93"><img src="https://posters.movieposterdb.com/06_04/2006/0475276/s_109613_0475276_d95357f2.jpg?v=2" width="140" alt="Poster for United 93"></a><br><b>United 93</b><br><sub>11 September 2001<br>Film · 2006</sub></td>
<td align="center" valign="top" width="20%"><b>The Boy Who Harnessed the Wind</b><br><sub>2001–2002<br>Film · 2019</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/the-social-network"><img src="https://posters.movieposterdb.com/10_07/2010/1285016/s_1285016_e7b7dbae.jpg?v=2" width="140" alt="Poster for The Social Network"></a><br><b>The Social Network</b><br><sub>from 2003<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><b>The First Grader</b><br><sub>2003–2004 with flashbacks<br>Film · 2010</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/the-big-short"><img src="https://posters.movieposterdb.com/15_12/2015/1596363/s_1596363_1853e3fd.jpg?v=2" width="140" alt="Poster for The Big Short"></a><br><b>The Big Short</b> ★<br><sub>2005–2008<br>Film · 2015</sub></td>
<td align="center" valign="top" width="20%"><b>The Milk of Sorrow</b><br><sub>2000s<br>Film · 2009</sub></td>
<td align="center" valign="top" width="20%"><b>Timbuktu</b><br><sub>c. 2012<br>Film · 2014</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><b>Samia</b><br><sub>2000s to 2012<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/snowden/p/01HAYD36T0BPZ3YZYV1SRKV3FA"><img src="https://posters.movieposterdb.com/23_09/2016/3774114/s_snowden-movie-poster_a40b4f84.jpg?v=2" width="140" alt="Poster for Snowden"></a><br><b>Snowden</b><br><sub>mainly 2013<br>Film · 2016</sub></td>
<td align="center" valign="top" width="20%"><b>The Swimmers</b> ★<br><sub>2015–2016<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/thirteen-lives/p/01GAP4BCH813XYM2FNK16NHSR1"><img src="https://posters.movieposterdb.com/22_08/2022/12262116/s_12262116_43feb770.jpg?v=2" width="140" alt="Poster for Thirteen Lives"></a><br><b>Thirteen Lives</b><br><sub>June and July 2018<br>Film · 2022</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/help-2021/p/01G4AVNMHGMCGH8J2Z0CS7FBA2"><img src="https://posters.movieposterdb.com/22_05/2021/13649036/s_13649036_d0a50040.jpg?v=2" width="140" alt="Poster for Help"></a><br><b>Help</b><br><sub>Spring 2020<br>Film · 2021</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/de/kabul/p/01M5X5FGBWW6922Q4AZQ0PH3M1"><img src="https://posters.movieposterdb.com/26_10/2025/32056314/s_kabul-movie-poster_93110ee5.jpg?v=2" width="140" alt="Poster for Kabul"></a><br><b>Kabul</b><br><sub>August 2021<br>Series · 2025</sub></td>
<td align="center" valign="top" width="20%"><a href="https://movieposterdb.com/fr/bucha/p/01M3BXHSAG5ECJMRF3VWS01GBJ"><img src="https://posters.movieposterdb.com/26_09/2024/24373036/s_bucha-movie-poster_becaf841.jpg?v=2" width="140" alt="Poster for Bucha"></a><br><b>Bucha</b><br><sub>Spring 2022<br>Film · 2024</sub></td>
<td align="center" valign="top" width="20%"><b>Io Capitano</b><br><sub>Present day · c. 2020<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Fancy Dance</b><br><sub>Present day · 2020s<br>Film · 2023</sub></td>
<td align="center" valign="top" width="20%"><b>Adolescence</b> ★<br><sub>Present day · 2020s<br>Series · 2025</sub></td>
</tr>
</table>
<!-- KATALOG:ENDE -->
