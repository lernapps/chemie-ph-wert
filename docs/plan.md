# Stand

Explainer zu lernapps/apps#424, Branch `work` (nie auf `main` pushen). Kapitel `loesungen` ist gebaut (de, en): `das-brauchst-du`, `indikatoren`, `ph-wert`, `ionen`, `verduennen`, Selbsteinschätzung, Glossar aus den `definition`-Blöcken. Funde der Lernendenprüfung: `.vibe/reviews/musterseite.md`, Abschnitt „Umsetzung“.

Beide Schlussprüfungen sind umgesetzt (`.vibe/reviews/schluss-*.md`), PR `work` → `main`. Im Plan steht der Haltepunkt „pattern page“ offen; er sperrt `lernapps plan done` für die Aufgaben danach (laut Auflage e gibt es dort keinen Halt, aber auch keine Antwort zum Zitieren).

## Für weitere Änderungen

- Lesetext höchstens 350 Wörter je Seite; Figur oder Aufgabe zwischen längere Textreihen.
- Texte mit Komma oder `: ` in `{ … }` in Anführungszeichen.
- `matching`: rechte Einträge müssen verschieden sein.
- Generatoren: naive Löser in `src/components/Aufgaben.ts`, Test `Aufgaben.test.ts` (67 Seeds). Neue Werte in `src/data/loesungen.yaml` ändern die Verteilung, der Test zeigt es.
- Teilchen-Lupe: `anordnung: fluessig` mit abwechselnd Wasser und Ionen. `geloest` legt Wasser über H₃O⁺ und OH⁻.

## Befehle

Im Repo ausführen. Node 22 reicht lokal (CI nutzt 26).

| Zweck | Befehl |
|---|---|
| Installieren | `npm install` |
| Formatieren, Lint, Typen | `npx --no -- vp check --fix` |
| Bauen (nach `dist/`) | `npx --no -- vp build` |
| Unit-Tests | `npx --no -- vp test` |
| Alles | `npx --no -- lernapps check` |
| Screenshots (360 px, mit `--desktop` auch 1280) | `npx --no -- lernapps screenshots --desktop`, Ergebnis in `screenshots/` |
| Vorschau | `npx --no -- vp preview --port 4177` |
| Plan | `npx --no -- lernapps plan next` (`.vibe/plans/`) |

Werkzeug: `@lernapps/tooling` (npm; das Paket `lernapps` ist nur ein Platzhalter). Skills liegen in `.agents/skills/`.
Dunkelmodus: Playwright mit `colorScheme: "dark"` (Chromium unter `/opt/pw-browsers/`).

## C-05 `PhSkalaAnzeige`

Dateien: `src/components/PhSkalaAnzeige.{vue,ts,test.ts}`, `src/data/indikatoren.yaml`,
`src/data/haushaltsstoffe.yaml`, Belege in `docs/quellen.md`. Zeigt nur. Regler 0 bis 14 in ganzen Schritten.

| Prop | Bedeutung |
|---|---|
| `indikatoren` | `{ data: indikatoren }`: `name`, `satz` (mit `{farbe}`), `farben[{ ph, farbe: 0xrrggbb, wort }]` |
| `stoffe` (optional) | `{ data: haushaltsstoffe }`: `name`, `von`, `bis`, `quelle`, `url` |
| `ionen` (optional) | zweiter Satz zum Ionenverhältnis |
| `wert` (optional) | Startwert, sonst 7 |
| `texte` | `regler, sauer, neutral, alkalisch, satz ({ph} {bereich}), ionenNeutral, ionenSauer, ionenAlkalisch ({faktor} {nullen}), stoffe, punkt ({von}), spanne ({von} {bis}), quelle, dezimal` |

Abweichung vom Konzept: `id` entfällt, `farbe` ist eine Zahl, dazu `satz`, `quelle`, `url` und `texte`.

Einbau mit allen Texten: `src/loesungen/indikatoren.yaml` (ohne `ionen`); mit `ionen` und Ionensätzen: `git show 1a990ac:src/thema/einstieg.yaml`. Kurzform:

```yaml
- type: vue-component
  component: PhSkalaAnzeige
  props:
    indikatoren: { data: indikatoren }
    stoffe: { data: haushaltsstoffe }
    ionen: true
    wert: 3
    texte: { … }
  nojs: { de: …, en: … }
```

## C-02 `VersuchAnzeige`

Dateien: `src/components/VersuchAnzeige.{vue,ts,test.ts}`, `VersuchZeichen.ts`. Kopie aus `origin/vorgaben` (d63e769),
Herkunft im Dateikopf, Kern unverändert. Zeigt nur, in Schritten. Eingebaut auf `indikatoren`.

| Prop | Bedeutung |
|---|---|
| `gefaess` | `becherglas`, `reagenzglas`, `erlenmeyerkolben` |
| `geraete` | hier gebraucht: `[]` oder `[leitfaehigkeit]` |
| `sicherheit` | `schutzbrille`, `handschuhe`, `abzug`, `ghs02`, `ghs03`, `ghs05`, `ghs07` |
| `schritte` | `{ satz, inhalt: { fluessig 0–1, farbe }, stand: { lampe } }`; `farbe` u. a. `rot`, `gelb`, `gruen`, `blau`, `farblos` |
| `texte` | `bild, ebene, schritt ({n} {m}), zurueck, weiter, sicherheit` (je Zeichen), mit Lampe `lampeAn, lampeAus` |

Einbau (vollständiges Beispiel mit `texte` in de/en und `nojs`, in dieser App probeweise gebaut):
`git show origin/vorgaben:konzepte/komponenten/C-02/README.md`, Abschnitt „Einbinden“. Ein Gefäß je Komponente: Die drei
Gläser der Verdünnungsreihe werden Schritte nacheinander.

## C-01 `TeilchenAnzeige`

Kopie aus `origin/vorgaben` (7766c0c), Herkunft in den Dateiköpfen, Kern unverändert. Eingebaut mit Modell `ion` auf `ionen` und `verduennen`.

## Offen

- Gefahrzeichen der gezeigten Lösungen ungeprüft (`docs/quellen.md`, Gefahren).
- Die C-05-Aufgabe und die Seiten-Aufgabe stehen doppelt im Plan; `lernapps plan` kann Aufgaben nicht löschen.

## Funde an Vorlage, Werkzeug, Karte

- Konzept C-05: „Die Farben sind Näherungen“; das Mockup weicht an mehreren pH-Werten von den Quellen ab
  (`docs/quellen.md`).
- Explainer-Plattform: Jeder `string` in Komponenten-Props gilt als Lernertext und braucht `{ de, en }`. Farbcodes und
  IDs gehen deshalb nicht als String.
- `lernapps update` vor `lernapps create` legt `.agents/skills/app-content` an; `create` verweigert dann („not empty“).
- `lernapps create` schreibt „Copyright (c) 2026 Claude“ in `LICENSE` (hier korrigiert).
- `lernapps init` braucht einen Kurznamen, `lernapps plan` kennt keinen Weg für „Auftrag ist schon abgenommen“.
- C-01: Die Wasserhülle von `geloest` verdeckt mehratomige Ionen (H₃O⁺, OH⁻).
- `ordering` bricht lange Wörter bei 360 px mitten im Wort („Magensäur|e“, „Seifenlaug|e“).
- Der Knopf „Lösung“ (Antwort zeigen) kollidiert mit dem Fachwort „Lösung“.
- Zahlenfelder lesen „1.000“ (de) und „1,000“ (en) als 1: Tausendertrennzeichen gelten als falsch.
- Die Wiederholung zeigt Karten-Kennungen statt Titeln als Linktext.
- Generierte Aufgaben kennen kein `explanation`; der Rechenweg geht nur über `steps`.
