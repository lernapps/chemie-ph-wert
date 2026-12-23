# Stand

Explainer zu lernapps/apps#424, Branch `work` (nie auf `main` pushen). Recherche und Plan sind genehmigt (Orchestrator, Commit 7d2be33, Auflagen im Plan unter „Notes“). Kapitel `loesungen` mit der Musterseite `indikatoren` (de, en) ist gebaut; der Platzhalter ist weg.

## Für die nächsten Seiten

- Reihenfolge in `src/loesungen/chapter.yaml`: `das-brauchst-du`, `indikatoren`, `ph-wert`, `ionen`, `verduennen`.
- Muster: `src/loesungen/indikatoren.yaml`. Die Seite führt Lösung, Indikator, sauer, neutral, alkalisch ein und nennt den pH-Wert nur kurz („mehr“ gehört auf `ph-wert`, dort als `definition`).
- Offener Hinweis in `lernapps check`: `prerequisites-in-order` verschwindet mit `das-brauchst-du`.
- Lesetext höchstens 350 Wörter; Figur oder Aufgabe zwischen längere Textreihen. Tabellen höchstens drei Spalten mit kurzen Kopfwörtern.
- Texte mit Komma oder `: ` in `{ … }` in Anführungszeichen.
- Rotkohlsaft: Violett heißt neutral oder schwach sauer; Aufgaben nicht so bauen, dass man das verwechseln muss.
- Für `ph-wert`: Werte für Magensäure, Essig, Milch stehen in `docs/quellen.md`, noch nicht in `src/data/haushaltsstoffe.yaml` (die Datei nutzt auch `indikatoren`).
- Offen: Lernendenprüfung der Musterseite (frischer Agent), zwei Schlussprüfungen vor dem PR und Gefahrzeichen-Beleg.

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

Dateien: `src/components/VersuchAnzeige.{vue,ts,test.ts}`, `VersuchZeichen.ts`. Kopie aus `origin/vorgaben` (1932845),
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

C-01 `TeilchenAnzeige` (nur `kugel`) ist nicht kopiert: Keine geplante Seite braucht `kugel`.

## Offen

- C-01 `ion` kommt von #420; die Teilchenbilder auf `ionen` und `verduennen` bleiben bis dahin offen.
- Gefahrzeichen der gezeigten Lösungen ungeprüft (`docs/quellen.md`, Gefahren).
- Vier Seiten, Glossar-Rest, Lernenden- und Fachprüfung.
- Die C-05-Aufgabe und die Seiten-Aufgabe stehen doppelt im Plan; `lernapps plan` kann Aufgaben weder löschen noch einen Haken zurücknehmen, und die Prüfung `plan-file` lehnt es von Hand ab.

## Funde an Vorlage, Werkzeug, Karte

- Konzept C-05: „Die Farben sind Näherungen“; das Mockup weicht an mehreren pH-Werten von den Quellen ab
  (`docs/quellen.md`).
- Explainer-Plattform: Jeder `string` in Komponenten-Props gilt als Lernertext und braucht `{ de, en }`. Farbcodes und
  IDs gehen deshalb nicht als String.
- `lernapps update` vor `lernapps create` legt `.agents/skills/app-content` an; `create` verweigert dann („not empty“).
- `lernapps create` schreibt „Copyright (c) 2026 Claude“ in `LICENSE` (hier korrigiert).
- `lernapps init` braucht einen Kurznamen, `lernapps plan` kennt keinen Weg für „Auftrag ist schon abgenommen“.
