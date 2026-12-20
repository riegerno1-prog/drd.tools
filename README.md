# drd.tools – Website

Statische Website (HTML, CSS und etwas JavaScript, kein Baukasten), läuft kostenlos über **GitHub Pages**.

- Live: https://drd.tools
- Repo: https://github.com/riegerno1-prog/drd.tools
- Lokaler Ordner: `C:\Users\riege\OneDrive\Documents\16_Claude_Code\drd-site\`

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite |
| `farbwechsel/index.html` | Farbwechsel-Tool, kompakte Fassung. Nicht hier bearbeiten: Quelle ist `Farbwechsel.html` im privaten Repo `3d_druck-farbwechsel_asx2`, dort mit `npm run web` bauen |
| `impressum.html` | Impressum (aktuell Musterangaben – Testseite) |
| `style.css` | Design (immer schwarz mit weißer Schrift) |
| `script.js` | Menü und Kontaktformular (öffnet nur ein E-Mail-Programm) |
| `logo.svg` | Logo |
| `CNAME` | Domain für GitHub Pages – nicht löschen |

## Seite ändern

1. Datei im Ordner bearbeiten.
2. Im Ordner ausführen:

```bash
git add -A
git commit -m "Änderung"
git push
```

Nach ca. 1 Minute ist die Änderung online.

## Vor dem echten Start

- Gelben Balken „Testseite“ aus `index.html` und `impressum.html` entfernen.
- Impressum mit echten Angaben füllen (ladungsfähige Anschrift, z. B. über einen Anschrift-Service, kein Postfach).
- Platzhalter `muster@example.com` auf der Startseite, im Formular (`script.js`) und im Impressum durch die echte Adresse ersetzen.
- `<meta name="robots" content="noindex">` aus `index.html` und `impressum.html` entfernen, damit Google die Seite aufnimmt.

## Domain & DNS (IONOS)

Domain `drd.tools` ist bei IONOS registriert, nur die DNS-Einträge zeigen auf GitHub:

| Typ | Host | Wert |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | riegerno1-prog.github.io |

Die Mail-Einträge (MX, SPF, DKIM, DMARC) von IONOS bleiben unverändert.
HTTPS-Zertifikat stellt GitHub automatisch aus („Enforce HTTPS“ ist an).

## E-Mail (IONOS Mail Business)

Postfächer: `david.rieger@`, `info@`, `vertrieb@`, `support@` – je 50 GB, liegen auf IONOS-Servern.

- Webmail: https://mail.ionos.de
- IMAP: `imap.ionos.de`, Port 993, SSL
- SMTP: `smtp.ionos.de`, Port 465 (SSL) oder 587 (STARTTLS)
- Benutzername = volle E-Mail-Adresse

**Sicherung:** IONOS schützt nur gegen Serverausfall, nicht gegen eigenes Löschen.
Eigene Kopie: Postfächer per IMAP in Thunderbird einrichten und den Profilordner regelmäßig auf die NAS sichern.
Mit Gewerbe: Aufbewahrungspflicht (GoBD) beachten – ggf. IONOS E-Mail-Archivierung (2,50 €/Monat je Postfach) zubuchen.
