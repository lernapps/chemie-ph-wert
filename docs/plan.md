# Stand

Explainer zu lernapps/apps#424, Branch `work` (nie auf `main` pushen). Gerüst steht, C-05 ist gebaut. Die Seiten fehlen:
`src/thema/einstieg.yaml` ist ein Platzhalter, der den Einbau zeigt und ersetzt wird.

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

Einbau mit allen Texten in beiden Sprachen: Block `vue-component` in `src/thema/einstieg.yaml` (vollständig kopieren,
samt `nojs`). Kurzform:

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

## Offen

- Recherche und Plan (`.vibe/plans/01-chemie-ph-wert.md`, Notes und Content method) warten auf die Freigabe des Orchestrators; beide Haltepunkte sind offen, auch wenn sie im Plan abgehakt stehen (ohne Zustimmung). Erst danach Seiten bauen.
- C-02 liegt als Vorlage in `vorgaben:konzepte/komponenten/C-02/`, noch nicht kopiert. C-01 `ion` kommt von #420.
- GESTIS-Datenblätter abgleichen (`docs/quellen.md`, Gefahren).
- Seiten, Glossar, Lernenden- und Fachprüfung.
- Die C-05-Aufgabe und die Seiten-Aufgabe stehen doppelt im Plan; `lernapps plan` kann Aufgaben weder löschen noch einen Haken zurücknehmen, und die Prüfung `plan-file` lehnt es von Hand ab.

## Funde an Vorlage, Werkzeug, Karte

- Konzept C-05: „Die Farben sind Näherungen“; das Mockup weicht an mehreren pH-Werten von den Quellen ab
  (`docs/quellen.md`).
- Explainer-Plattform: Jeder `string` in Komponenten-Props gilt als Lernertext und braucht `{ de, en }`. Farbcodes und
  IDs gehen deshalb nicht als String.
- `lernapps update` vor `lernapps create` legt `.agents/skills/app-content` an; `create` verweigert dann („not empty“).
- `lernapps create` schreibt „Copyright (c) 2026 Claude“ in `LICENSE` (hier korrigiert).
- `lernapps init` braucht einen Kurznamen, `lernapps plan` kennt keinen Weg für „Auftrag ist schon abgenommen“.
