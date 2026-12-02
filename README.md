# Persönliche Website – Johannes Loos

Statische Seite ohne Build-Tool, Cookies, Tracker oder externe Server:
`index.html` (Deutsch), `en.html` (Englisch), `style.css`, `site.js` (zeichnet die Gaußschen Primzahlen und die Zeitleiste), `foto.jpg`, `fonts/`.

- **Schriften:** Libertinus Serif und Inter, lokal eingebunden und auf Lateinisch beschnitten (je ca. 25–40 KB). Beide stehen unter der SIL Open Font License und dürfen mitgeliefert werden.
- **Hell/Dunkel** automatisch, mobil getestet (390 px), Druckansicht ohne Navigation und Grafik.
- **Lokal ansehen:** `index.html` im Browser öffnen.

## Vor dem Veröffentlichen entscheiden
- [ ] **E-Mail:** Auf der Seite steht `loos-johannes@gmx.de`. Später lieber die Uni-Adresse, sobald du sie hast (öffentliche Adressen bekommen Spam).
- [ ] **Foto:** online ja oder nein. Wenn nein: `<img class="portrait" …>` in beiden HTML-Dateien löschen.
- [ ] **Seminararbeit:** Die Seite sagt „auf Anfrage als PDF“. Wenn du sie verlinken willst, vorher klären, ob die BWM-Aufgabentexte veröffentlicht werden dürfen.
- [ ] Links zu LinkedIn, Codeberg, Fediverse und ORCID: in `index.html` im Kontaktblock auskommentiert vorbereitet.
- [ ] Analysis II ergänzen, falls bestanden.

## Hosting: la-fourier.github.io ersetzen
Du hast schon `la-fourier.github.io` (ein Flutter-Projekt, das nur „Latest project [[here]]“ zeigt). Am einfachsten ersetzt die neue Seite den Inhalt:

```sh
git clone git@github.com:la-fourier/la-fourier.github.io.git
cd la-fourier.github.io
git checkout -b flutter-archiv && git push -u origin flutter-archiv   # alten Stand sichern
git checkout master
git rm -r -q . && cp -r "/mnt/sdcard/mathe-zettelkasten/00-else/Außenpräsentation/website/." .
rm README.md   # optional
git add . && git commit -m "Neue persönliche Website" && git push
```
Unter *Settings → Pages* muss „Deploy from branch: master / (root)“ eingestellt sein. Prüfe danach, ob ein alter GitHub-Actions-Workflow für Flutter noch läuft, und deaktiviere ihn gegebenenfalls (`.github/workflows`).

**Codeberg Pages** als europäischer Spiegel: Repo `pages` anlegen, denselben Ordner pushen → `https://<nutzer>.codeberg.page`.
**Eigene Domain** (z. B. johannesloos.de, Verfügbarkeit prüfen) lohnt sich, wenn die Adresse unabhängig vom Hoster bleiben soll.

## Impressum
Eine rein private Seite ohne geschäftlichen Bezug ist nach § 5 DDG in der Regel nicht impressumspflichtig. Sobald sie geschäftsmäßig wirkt (z. B. Nachhilfe-Angebot), braucht sie ein Impressum mit ladungsfähiger Anschrift. Im Zweifel kurz prüfen.

## Nicht auf die Seite
Adresse, Telefonnummer, Geburtsdatum, Konfession, Informationen über die Eltern.
