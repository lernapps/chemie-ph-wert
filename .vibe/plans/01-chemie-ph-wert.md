---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 4, plan-file: 1 }
---

# Plan: chemie-ph-wert, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Lernende bestimmen mit Indikatoren und pH-Wert, ob eine Lösung sauer, neutral oder alkalisch ist, und erklären das mit Oxonium- und Hydroxid-Ionen.

## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp explainer: lernapps/apps#424 gibt ein Explainer im Format 2 vor.
- Keine Rückfragen an einen Menschen: Die Antworten unten stammen aus dem Issue und den Vorgaben. Recherche und Plan hat der Orchestrator genehmigt (Nachtrag 1, Commit 7d2be33).
- Ein Kapitel, Sammel-Wiederholung und vier Lernseiten: je eine neue Idee pro Seite; `ph-wert-deuten` und `ionen-in-sauren-und-alkalischen-loesungen` brauchen je zwei.
- Kein `scope` in `src/app.yaml`: keine `open-task`, kein Material eines Menschen.
- Die Verdünnungsreihe nutzt Salzsäure (starke Säure): Nur bei starken Säuren ändert ein Verdünnen auf das Zehnfache den pH-Wert um 1 (guess: Zitronensaft bleibt deshalb weg).
- Teilchenbild: bis `ion` aus #420 da ist, bleibt die Stelle offen; die Übungen kommen ohne Bild aus (Tabelle mit Teilchenzahlen). `kugel` wird nicht kopiert, keine Seite braucht es.
- Kein `scope` (Entscheidung beim Bau bestätigt).
- Beim Bau geändert gegenüber „Content method“: `gruen-neutral` ersetzt durch `zwei-indikatoren`, neu `flaschen` (Funde der Lernendenprüfung); Teilchen-Lupe (C-01 `ion`) eingebaut, Anordnung `fluessig`, weil die Wasserhülle von `geloest` H₃O⁺ und OH⁻ verdeckt; keine Gefahrzeichen (Nachtrag 2).

## Notes

**Freigabe der zwei Haltepunkte (Recherche, Plan):** Genehmigt: Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen (regeln.md, Nachtrag 1), Commit 7d2be33, 2026-12-23. Die Haken bleiben stehen; die Zeilen „Creator:“ zitieren nur die Vorgaben.

**Auflagen des Orchestrators zur Freigabe** (eingearbeitet in „Content method“):
- a) `stoffe-ordnen` ohne Bleichmittel (entfärbt Indikatoren); Magensäure, Essig, Milch mit abgerufener Quelle in `docs/quellen.md`.
- b) Ein Satz Sicherheit: Reiniger nie mischen, ohne Mengen und Rezept.
- c) Heimversuch: feste Seife (Kernseife); Flüssigseife ist oft hautneutral; Leitungswasser kann leicht alkalisch färben.
- d) Vor `wie-viel-weniger` erklären: ein pH-Schritt = zehnmal so viele bzw. wenige Oxonium-Ionen.
- e) Veröffentlichen, Listing und Push auf `main` entfallen (die Aufgaben unter „Commit“ dazu gelten nicht); Ende ist der PR `work` → `main`. Die Musterseite prüft ein frischer Agent als Lernender, ohne Halt.
- f) Vor dem PR zwei Schlussprüfungen durch je einen neuen Agenten: Kind der Zielstufe (de und en); Chemie, Sicherheit, Bildrechte.
- Unbelegtes steht im PR.

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

### Karte (abgerufen und gelesen 2026-12-23)

`https://lernapps.net/apps/map/chemie.json` (Status der Karte: `draft`, `explainerFocus: strand`) und die beiden Baustein-Seiten. Strang `chemie/stoffe-und-teilchen`. Quelle der Karte: KMK-Bildungsstandards Chemie (MSA, i. d. F. vom 13.06.2024); dort geöffnet: „pH-Wert von Lösungen“ steht unter „Aufbau und Eigenschaften von Stoffen und Teilchen“.

| Baustein | „Ich kann …“ (Wortlaut der Karte) | baut direkt auf | übt eine App? |
|---|---|---|---|
| `ph-wert-deuten` | Ich kann mit Indikatoren und dem pH-Wert eine Lösung als sauer, neutral oder alkalisch einordnen. | `stoffeigenschaften-beschreiben` | keine |
| `ionen-in-sauren-und-alkalischen-loesungen` | Ich kann erklären, dass saure Lösungen Oxonium-Ionen und alkalische Lösungen Hydroxid-Ionen enthalten. | `ph-wert-deuten`, `atome-ionen-und-molekuele-unterscheiden` | keine |

Auf dem zweiten baut `saeure-base-reaktion` (Strang Chemische Reaktion, #426) auf. Außerhalb der App und damit auf der Wiederholung: `stoffeigenschaften-beschreiben`, `atome-ionen-und-molekuele-unterscheiden`. `sicherheit-beim-experimentieren` ist keine direkte Voraussetzung; die Versuche nennen ihre Sicherheit selbst.

### Didaktik

Beobachten vor Erklären (regeln.md, Abschnitt 3): erst Versuch auf der Stoffebene, dann Zahl, dann Teilchen. Jedes Bild trägt die Marke Stoff, Teilchen oder Formel. Keine Geschichte mit Figuren; der Rahmen ist eine Reihe von Flaschen aus dem Haushalt und dem Labor, die man einordnet.

### Wie man dorthin kommt, und welche Fehlvorstellung die Rückmeldung fängt

- `ph-wert-deuten`: Farben vergleichen, den pH-Wert ablesen und auf neue Lösungen anwenden. Fängt: „grün heißt immer neutral“, „ein hoher pH-Wert heißt stark sauer“, „nur Säuren sind gefährlich“, „Aussehen oder Geschmack verraten es“.
- `ionen-in-sauren-und-alkalischen-loesungen`: aus dem Leitfähigkeitsversuch auf Ionen schließen, Teilchen zählen, die Verdünnungsreihe fortsetzen. Fängt: „neutrales Wasser hat keine Ionen“, „wer Strom leitet, ist sauer“, „Verdünnen senkt den pH-Wert einer Säure“, „genug Wasser macht eine Säure alkalisch“, „die Säure schwimmt als Ganzes im Wasser“.

Beleg der Fehlvorstellungen: siehe `docs/quellen.md`, Abschnitt Fehlvorstellungen; was dort nicht belegt ist, ist eine Annahme (guess).

### Umfang

Drin: Indikatoren (Universalindikator, Rotkohlsaft), pH-Skala 0 bis 14 bei 25 °C, sauer/neutral/alkalisch, Oxonium- und Hydroxid-Ionen, Verdünnen in Zehnerschritten. Draußen: Säure-Base-Reaktion, Neutralisation, Konzentration in mol/L und Rechnen mit Logarithmen (#426), pOH, Puffer, schwache und starke Säuren als Begriffe, Ionen allgemein (#420). Sprachen: Deutsch und Englisch, „du“ und „you“.

### Quellen und Ungeprüftes

Alle Quellen mit Stand in `docs/quellen.md`. Ungeprüft oder nicht erreichbar:

- **Gefahren:** nur mit RiSU belegt (`docs/quellen.md`); Gefahrzeichen der gezeigten Lösungen ungeprüft (Nachtrag 2).
- RSC Education (HTTP 405), Uni Jena (Host nicht freigegeben), EUR-Lex (leere Antwort): nicht gelesen, nichts daraus übernommen.
- `.vibe/research-chemie.md` in lernapps/apps: kein Zugriff aus dieser Session, nicht gelesen.
- serlo.org: kein passender Artikel gefunden; Zweitquellen sind Wikipedia-Artikel.

### Offene Stellen für gemeinsame Komponenten

- **C-02 (#418):** Vorlage liegt in vorgaben `konzepte/komponenten/C-02/` (Herkunft chemie-stoffe c1cda9f). Beim Bau kopieren, Herkunft in den Dateikopf; noch nicht eingebaut. Offen dort: GESTIS-Abgleich; keine Farbe Orange oder Rosa und kein pH-Meter (die Versuche hier kommen mit Rot, Gelb, Grün, Blau und dem Leitfähigkeitsprüfer aus).
- **C-01 `ion` (#420):** fehlt. Vorlage C-01 kann bisher nur `kugel`. Offen bleiben die Teilchenbilder auf den Seiten `ionen` und `verduennen`: Oxonium-, Hydroxid-, Chlorid- und Natrium-Ionen zwischen Wasser-Molekülen, drei Szenen (sauer, neutral, alkalisch).
- **C-05:** gebaut; Kopiervorlage in vorgaben. Jede Seite mit der Skala sagt, dass die Farben Näherungen sind: Die Farbnamen beim Rotkohlsaft sind selbst gewählt, und beim Universalindikator weichen die Quellen bei pH 8 bis 11 ab (blau oder türkis).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] (skipped: Auftrag liegt als lernapps/apps#424 vor) Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] (skipped: Kein Interview: Ziel und Lernende stehen in lernapps/apps#424) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] (skipped: Strang und Bausteine stehen in lernapps/apps#424) Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] (skipped: Seiten baut ein folgender Agent) Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] (skipped: Kein Interview: die Antworten stammen aus den Vorgaben) Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] (skipped: Didaktik und Bausteine stehen in lernapps/apps#424) Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] (skipped: Je Seite beim Bau, Fehlvorstellungen in regeln.md) Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] (skipped: Umfang steht in lernapps/apps#424) Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] (skipped: Seiten baut ein folgender Agent) Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Aus lernapps/apps#424 (kein Gespräch): „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“
      Genehmigt: Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen (regeln.md, Nachtrag 1), Commit 7d2be33, 2026-12-23.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Aus lernapps/apps#424 und den Vorgaben, kein Interview:

- Goal: Zustand einer Lösung mit Indikatoren und pH-Wert bestimmen und mit Ionen erklären.
- Learners: Chemie; Vorwissen laut Lernlandkarte.
- Model and focus: Virtuelles Labor, Farbband, Teilchen-Lupe.
- Hurdles: regeln.md, Abschnitt 3.
- Content: aus Quellen.
- Amount: ein Kapitel, zwei Bausteine.
- Languages: Deutsch und Englisch.
- Look and feel: ruhig, mit Dunkelmodus.
- Terms: Schreibweisen aus regeln.md.
- Finding the app: offen; der Katalogeintrag gehört nicht zu diesem Auftrag.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] (skipped: Seiten baut ein folgender Agent) Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] (skipped: Entfällt: Konzept und Mockup sind abgenommen) Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] (skipped: Entfällt: Konzept und Mockup sind abgenommen) Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Kein Gespräch; Beleg aus vorgaben, konzepte/README.md: „Stand: abgenommen (Mensch, 2026-12-23).“ und lernapps/apps#424: „kann ohne Rückfrage umgesetzt werden“
      Genehmigt: Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen (regeln.md, Nachtrag 1), Commit 7d2be33, 2026-12-23.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

Kapitel `loesungen` („Sauer, neutral oder alkalisch“), ersetzt den Platzhalter `thema`/`einstieg`. Seiten in `src/loesungen/`. Je Seite gleiche Abschnitts-IDs: `versuch` („Das siehst du“), `erklaerung` („So erklärst du es“), `uebung`.

| Seite (ID) | Baustein | Versuch oder Figur | Ebenen | Neue Idee |
|---|---|---|---|---|
| `das-brauchst-du` (recap) | `stoffeigenschaften-beschreiben`, `atome-ionen-und-molekuele-unterscheiden` | `self-test` | Stoff, Teilchen | nichts Neues: Stoffe an Eigenschaften beschreiben; Atom, Ion, Molekül |
| `indikatoren` (**Musterseite**) | `ph-wert-deuten` | C-02: Universalindikator in Zitronensaft (rot), Leitungswasser (grün), Seifenlauge (blau); C-05 ohne `ionen` mit den drei Flüssigkeiten; Tabelle mit Rotkohlsaft; Heimversuch | Stoff | Ein Indikator zeigt durch seine Farbe: sauer, neutral, alkalisch |
| `ph-wert` | `ph-wert-deuten` | C-05 ohne `ionen`, mit Haushaltsstoffen | Stoff | Der pH-Wert sagt als Zahl, wie sauer oder alkalisch |
| `ionen` | `ionen-…` | C-02 Leitfähigkeit: Zuckerwasser (aus), Salzsäure und Natronlauge (an); Tabelle Teilchen; Stelle für C-01 `ion` | Stoff, Teilchen, Formel | Saure Lösungen enthalten mehr H₃O⁺, alkalische mehr OH⁻ |
| `verduennen` | `ionen-…` | C-02 Verdünnungsreihe; C-05 mit `ionen`; Tabelle; Stelle für C-01 `ion` | Stoff, Teilchen | Weniger Oxonium-Ionen je Menge Lösung: der pH-Wert rückt zur 7 |

Voraussetzungen, die die App nicht übt: nur die zwei auf `das-brauchst-du`. Der Ionenbegriff wird dort wiederholt, weil ihn erst `ionen` braucht (ein Sammel-Recap je Kapitel).

### Je Seite: Eröffnung, Wechsel, Ertrag, Rahmen

- `indikatoren`: Versuch ansehen, dann Beobachtung von Deutung trennen · Versuch, Zuordnen, Urteilen · „Du kannst drei Flaschen einordnen“ · Flaschen ohne Etikett; weiter: Wie sauer?
- `ph-wert`: Vermutung „Welche Flasche ist am sauersten?“ an Farben · Regler, Ordnen, Auswählen · eigene Reihenfolge von Haushaltsstoffen · weiter: Was steckt in der Lösung?
- `ionen`: Vorhersage „Leuchtet die Lampe bei Zuckerwasser, Säure, Lauge?“ · Versuch, Tabelle lesen, Zuordnen · zwei Lösungen mit Teilchen beschreiben · weiter: Was passiert mit mehr Wasser?
- `verduennen`: Vorhersage „Wohin läuft der pH-Wert?“ · Versuch, Regler, Rechnen · Rückblick auf das Kapitel: Farbe → Zahl → Ionen.

### Darstellungen (Lernhandlung)

- C-02: Das Kind schaltet Schritt für Schritt weiter und nennt, was es sieht. Der Satz nennt nur Sichtbares; die Deutung folgt im Abschnitt `erklaerung`. Sicherheit: Schutzbrille immer; kein Gefahrzeichen, weil ohne Sicherheitsdatenblatt nicht belegt (Nachtrag 2).
- C-05: Das Kind schiebt den pH-Regler und vergleicht Farbe und Bereich beider Indikatoren; ab `ionen` liest es auch das Verhältnis der Ionen. Text daneben: Farben sind Näherungen.
- C-01 `ion` (später): Das Kind schaltet sauer, neutral, alkalisch um und zählt H₃O⁺ und OH⁻. Kein Maßstab; das steht dabei.
- Tabellen mit `rowHeaders` tragen Teilchenzahlen und Verdünnungsschritte, auch ohne Bild lösbar.

### Übungsmuster

IDs je Seite; Ablenker sind die Fehlvorstellungen. `ordering` ohne Zahlen in den Optionen, richtige Option an wechselnden Stellen, Rückmeldung nennt Fehler und Weg, nie das Ergebnis.

**`indikatoren`**
- `beobachtung` multiple-choice: Was davon hast du gesehen? Ablenker: „Die Säure greift den Farbstoff an“, „Im Wasser sind keine Teilchen mit Ladung“ (Deutungen).
- `farbe-zuordnen` matching: Indikator und Farbe → sauer, neutral, alkalisch; auch Rotkohlsaft grün → alkalisch.
- `gruen-neutral` true-false: „Rotkohlsaft wird grün, also ist die Lösung neutral.“ (falsch: jeder Indikator hat eigene Farben)
- `unbekannte-flasche` single-choice: Wie findest du es heraus? Ablenker: kosten (verboten), Aussehen, Geruch.

**`ph-wert`**
- `stoffe-ordnen` ordering: Magensäure, Essig, Milch, Seifenlauge von sauer nach alkalisch, mit ihren Indikatorfarben als Material (kein Bleichmittel: es entfärbt Indikatoren).
- `welche-naeher` generated: vier Lösungen mit pH-Wert aus `src/data/loesungen.yaml`; gefragt „am stärksten sauer“ oder „am nächsten an neutral“. Test `naiv(task)` über 67 Seeds (naiv: größte oder erste Zahl).
- `hoher-ph` true-false: „Je höher der pH-Wert, desto saurer.“ (falsch)
- `nur-saeuren` single-choice: Bei welcher Flasche brauchst du eine Schutzbrille: auch bei der Lauge. Ablenker: nur bei Säuren, nur unter pH 3.

**`ionen`**
- `teilchen-zuordnen` matching: mehr H₃O⁺, mehr OH⁻, gleich viele → sauer, alkalisch, neutral.
- `reines-wasser` true-false: „Reines Wasser enthält keine Ionen.“ (falsch)
- `salzsaeure-inhalt` multiple-choice: Was ist in Salzsäure? Richtig: Wasser-Moleküle, H₃O⁺, Cl⁻, sehr wenige OH⁻. Ablenker: ganze HCl-Moleküle in großer Zahl, Luft.
- `lampe-salzwasser` single-choice: Kochsalzlösung leitet auch. Ist sie sauer? Ablenker: ja, weil sie leitet; ja, weil Salz scharf ist.

**`verduennen`**
- `wohin` single-choice (Eröffnung): Ablenker: bleibt 2, sinkt, geht über 7 hinaus.
- `zehnfach` generated, `number`: Salzsäure (pH 1 bis 3) oder Natronlauge (pH 11 bis 13), k = 1 bis 3 Mal auf das Zehnfache verdünnt, Ergebnis höchstens 6 bzw. mindestens 8. Fehler: falsche Richtung (s − k bzw. s + k), Ausgangswert unverändert. Test `naiv(task)`.
- Vor `wie-viel-weniger` steht in `erklaerung`: Ein pH-Schritt nach oben heißt zehnmal so wenige Oxonium-Ionen, ein Schritt nach unten zehnmal so viele.
- `wie-viel-weniger` number: von pH 2 nach pH 5: wie viel mal weniger H₃O⁺? Fehler: 3, 30.
- `sehr-oft` single-choice: Salzsäure pH 5, noch 1000-fach verdünnt: nahe 7. Ablenker: 8, 5, 2.

### Verdünnungsreihe

Salzsäure pH 2 → auf das Zehnfache verdünnt pH 3 → 4 → 5 → 6 → nahe 7, nie darüber; Natronlauge genauso von 12 herab. Im C-02 drei Gläser mit Universalindikator: pH 2 (rot), 10 000-fach verdünnt pH 6 (gelb), noch einmal 10 000-fach nahe 7 (grün). Die Seite sagt: Nahe 7 zählen die Ionen des Wassers mit. Werte bei 25 °C. Nur Vorführung, keine Mengen und keine Anleitung.

### Sicherheit

Nachmachen zu Hause nur Rotkohlsaft mit Zitronensaft, fester Seife (Kernseife; Flüssigseife ist oft hautneutral) und Leitungswasser (kann leicht alkalisch färben), ausdrücklich so genannt, mit Hinweis: nichts trinken, Seifenlauge und Zitronensaft nicht in die Augen, Reiniger nie mischen. Salzsäure und Natronlauge zeigt die App nur. Gefahren mit Sicherheitsdatenblatt, ECHA oder RiSU belegen; was nicht belegt ist, steht im PR als ungeprüft.

### Glossar (je ein `definition`-Block, beim ersten Vorkommen)

`indikatoren`: Lösung, Indikator, sauer, neutral, alkalisch. `ph-wert`: pH-Wert. `ionen`: Ion, Oxonium-Ion (H₃O⁺), Hydroxid-Ion (OH⁻), Base. `verduennen`: verdünnen. Englisch: solution, indicator, acidic, neutral, alkaline, pH value, ion, oxonium ion, hydroxide ion, base, dilute.

### Daten und spätere Kapitel

`src/data/indikatoren.yaml`, `haushaltsstoffe.yaml` (C-05), neu `loesungen.yaml` (Name de/en, pH, Quelle; nur Werte aus `docs/quellen.md`). Neues Kapitel: nicht vorgesehen; Schritte stehen im Inhaltsleitfaden.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponente PhSkalaAnzeige (C-05) mit Test und belegten Farben
- [x] C-05 PhSkalaAnzeige mit Test und belegten Farben
- [x] Musterseite indikatoren (mit Kopie von C-02): Versuch mit Universalindikator, Übungen nach Content method
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] (skipped: Fachprüfung aller Seiten folgt als Schlussprüfung durch einen neuen Agenten) Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Seiten des Kapitels bauen (folgender Agent)
- [ ] Seiten des Kapitels (folgender Agent)
- [ ] Seite das-brauchst-du (Wiederholung mit self-test) und Kapitel loesungen statt Platzhalter
- [ ] Seite ph-wert: C-05 mit Näherungs-Satz, Generator welche-naeher mit naiv-Test
- [ ] Seite ionen: Leitfähigkeitsversuch, Teilchentabelle, Stelle für C-01 ion offen
- [ ] Seite verduennen: Verdünnungsreihe, Generator zehnfach mit naiv-Test, Rückblick
- [ ] Schlussprüfung als Kind der Zielstufe (neuer Agent, de und en), Funde beheben oder in den PR
- [ ] Schlussprüfung Chemie, Sicherheit, Bildrechte (neuer Agent), Funde beheben oder in den PR; dann PR work nach main, ohne Veröffentlichen und Listing
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
