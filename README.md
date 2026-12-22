# Filmzeitreise

![Ein Reisender blickt über ein Tal mit Pyramiden, römischen Bögen und einer modernen Skyline.](panorama.png)

Eine chronologische Reise von der Eiszeit bis in die Gegenwart. Der Katalog enthält **124 Spielfilme und 26 Serien oder Mehrteiler**. Die beiden Klassiker *Der mit dem Wolf tanzt* (1990) und *1492 – Die Eroberung des Paradieses* (1992) ergänzen 148 Produktionen ab 2000. Dokumentarfilme sind ausgenommen. Als zeitlicher Anker dient jeweils der Schwerpunkt der Handlung.

## Start

Öffne `index.html` in einem aktuellen Browser. Die Anwendung funktioniert als statische Seite direkt aus dem Projektordner. Die Bilder der Filme und Serien benötigen eine Internetverbindung. Bei einem Ladefehler bleibt eine gestaltete Titelkarte mit Titel und Jahr sichtbar.

- **Weltreise** zeigt die 50 neu aufgenommenen Filme und Serien. Mit **Alle Routen** kehrst du zu allen 150 Titeln zurück.
- Im **Regionenfilter** kannst du zum Beispiel Südostasien wählen oder ganz Asien erkunden. Er erfasst Handlungsorte und erzählte Perspektiven. Mehrere Zuordnungen sind möglich. Die Zuordnung sagt nichts über das Produktionsland aus.
- Unter **16 Doppelabende entdecken** findest du thematische Paare. Über **Perspektivwechsel** in der Detailansicht gelangst du direkt zum zweiten Film.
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

## Entwicklung

Für Tests und den Bau der Einzeldatei genügt Node.js ab Version 20. Es gibt keine zusätzlichen Paketabhängigkeiten.

```sh
node katalog.test.js
node build.js
```

Die erzeugte Datei liegt unter `dist/Filmzeitreise.html`. Das Titelpanorama ist eingebettet. Die Plakate bleiben externe Verweise.

## Bildrechte und Datenschutz

[Alle 150 Bildnachweise](BILDNACHWEISE.md) sind auch in der Anwendung verlinkt. © Filmplakate und Seriencover bei den jeweiligen Rechteinhabern. Quellenhinweise ersetzen keine Veröffentlichungserlaubnis. Für 74 Titel kommt die [Vorschau-Einbettung von MoviePosterDB](https://movieposterdb.com/it/embed/docs) zum Einsatz. Bei den übrigen 76 Motiven ist eine öffentliche Nutzung nicht geklärt.

Beim Abruf der Bilder erhält der jeweilige Anbieter die üblichen Verbindungsdaten. Das Projekt enthält keine Analyse- oder Tracking-Skripte. Die Bildauswahl lässt sich unter **Fortschritt & Einstellungen** einschränken. Für eine Fassung ganz ohne externe Bildanfragen setze in `app.js` vor dem Erstellen der Karten die Variable `images` auf `'none'` und deaktiviere die Übernahme der Bildauswahl aus dem lokalen Speicher. Vor öffentlicher Bereitstellung sind die Nutzungsbedingungen und Rechte für den konkreten Einsatz zu prüfen.
