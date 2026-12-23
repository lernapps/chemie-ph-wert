---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Stand: Kapitel `loesungen` vollständig gebaut. Die Einzelheiten je Seite (Versuche, Übungs-IDs, Ablenker, Verdünnungsreihe, Glossar) stehen im Plan `.vibe/plans/01-chemie-ph-wert.md`, „Content method“. Nach der Lernprüfung (`.vibe/lernpruefung.md`) geändert: `stoffe-ordnen` ordnet unbekannte Proben K bis N nach Rotkohlfarben (nie Stoffe, die auf der Skala der Seite stehen); `sehr-oft` und `wie-viel-weniger` sind ersetzt durch `blau-bleibt` und `beide-verduennen` am Kapitelende.

## Curriculum

Lernlandkarte Chemie, Strang `chemie/stoffe-und-teilchen` (lernapps/apps#424). Kein Land-Lehrplan. Keine Klassenstufe in Titeln, Texten, Katalog oder README. Vorgaben: Branch `vorgaben`, `konzepte/epic/regeln.md` gilt vor allem.

## Competencies

Kapitel `loesungen`, Seiten in `src/loesungen/`:

- Ich kann mit Indikatoren und dem pH-Wert eine Lösung als sauer, neutral oder alkalisch einordnen. (`ph-wert-deuten`): Seiten `indikatoren`, `ph-wert`.
- Ich kann erklären, dass saure Lösungen Oxonium-Ionen und alkalische Lösungen Hydroxid-Ionen enthalten. (`ionen-in-sauren-und-alkalischen-loesungen`): Seiten `ionen`, `verduennen`.
- Wiederholung `das-brauchst-du`: `stoffeigenschaften-beschreiben`, `atome-ionen-und-molekuele-unterscheiden`, beide beim Namen genannt, `self-test`, keine Übung.

## Content structure

Lernseite: Abschnitte `versuch` („Das siehst du“, nur Sichtbares), `erklaerung` („So erklärst du es“), `uebung`. Erst Versuch, dann Deutung. Jedes Bild trägt die Marke Stoff, Teilchen oder Formel. Ziel der Seite am Anfang, nächster Schritt am Ende. Mindestens vier Übungen, höchstens 350 Wörter Lesetext. Musterseite: `indikatoren` (Aufbau abschauen: Geschichte, C-02, Begriffe als `definition`, Figur zwischen die Textblöcke, Hinweisbox für zu Hause, Schlusssatz mit nächstem Schritt).

## Einstiege

Regel: `vorgaben:konzepte/epic/einstieg.md` (Nachtrag 4). Der erste Absatz jeder Lernseite (de und en) holt jemanden ab, der die Seite als erste öffnet: Welt (Chemielabor), Rolle (nur auf der ersten Lernseite „Stell dir vor, du …“), neues Ding, Frage; neue Wörter erst einführen. Erste Lernseite `indikatoren`: alle Schritte in drei bis fünf kurzen Sätzen. Folgeseiten: Ort und Rolle in ein bis zwei Sätzen, kein „Du weißt jetzt“ oder „Du kennst“ als Voraussetzung. Kein Vermutungsergebnis verraten. Bei Salzsäure und Natronlauge schaut man zu oder prüft, ohne Anleitung; Gefahrenhinweise bleiben beim Versuch. `recap`-Seiten ohne Welt und Rolle.

Satzbau: ein Gedanke je Satz, höchstens etwa 15 Wörter. Ein neues Wort bekommt einen eigenen Satz, keinen Einschub zwischen Kommas oder in Klammern. Höchstens zwei neue Wörter je Einstieg. „Stell dir vor“ nur auf `indikatoren`; Folgeseiten nennen den Ort einfach („Im Labor …“). Eine im Einstieg gestrichene Erklärung kommt weiter unten dorthin, wo das Wort gebraucht wird.

## Terminology

„du“/„you“, Deutsch und Englisch vollständig. „alkalisch“ (Lösung), „Base“ (Teilchen), nie „basische Lösung“. „Oxonium-Ion H₃O⁺“, „Hydroxid-Ion OH⁻“, nie Hydronium oder H⁺ als Teilchen in Wasser. „Wasser“ Stoff, „Wasser-Molekül“ Teilchen. „Kochsalz (Natriumchlorid)“ beim ersten Mal. Fachwörter je Seite kurz erklären, einmal als `definition` ins Glossar. pH ohne Einheit, Komma im Deutschen. Werte gelten bei 25 °C.

## Exercise patterns

- Beobachtung von Deutung trennen: `multiple-choice`.
- Zustand einordnen: `matching`, `ordering` ohne Zahlen in den Optionen.
- Fehlvorstellung prüfen: `true-false`, `single-choice`; die Ablenker sind echte Fehlvorstellungen (`docs/quellen.md`).
- pH vergleichen: `generated` aus `src/data/loesungen.yaml`; Verdünnen: `generated` mit `number`. Jeder Generator hat einen Test `naiv(task)` über 67 Seeds (naiv falsch in mindestens 70 %, keine feste Antwort über 30 %), in `src/components/Aufgaben.test.ts`.
- Jedes Kapitel endet mit 1 bis 2 schwierigen Aufgaben: neue Lage oder neuer Stoff, mehrere Schritte, Begründung wählen.
- Rückmeldungen nennen Fehler und Weg, nie das Ergebnis. Keine Aufgabe ohne die Seite lösbar.

## Figures

- C-05 `PhSkalaAnzeige` (`docs/plan.md`): immer mit dem Satz, dass die Farben Näherungen sind; Rotkohl-Farbnamen selbst gewählt, Universalindikator bei pH 8 bis 11 je nach Quelle blau oder türkis. `ionen` erst ab Seite `ionen`.
- C-02 `VersuchAnzeige`: Kopie aus `vorgaben:konzepte/komponenten/C-02/`, Herkunft im Dateikopf. Satz nennt nur Sichtbares. Sicherheit immer oben.
- C-01 `TeilchenAnzeige` Modell `ion`: Kopie aus `vorgaben`, Kern nicht umbauen; `anordnung: fluessig` mit abwechselnd Wasser und Ionen.
- Bilder selbst gezeichnet (SVG) oder frei lizenziert mit Nachweis; `alt` je Sprache.
- Tabellen höchstens drei Spalten mit kurzen Wörtern (360 px).
- Versuche für zu Hause nur harmlos (Rotkohlsaft mit Zitronensaft, Kernseife, Leitungswasser; nie Reiniger mischen); Salzsäure und Natronlauge nur zeigen, ohne Mengen und Anleitung.

## Sources

`docs/quellen.md`: je Aussage eine geöffnete Quelle, Annahmen mit (guess). Gefahren nur mit Sicherheitsdatenblatt, ECHA oder RiSU (regeln.md, Nachtrag 2); Einstufungen der gezeigten Lösungen sind ungeprüft. Nichts aus dem Gedächtnis als belegt.

## Adding a chapter or round

Ein Kapitel ist vorgesehen. Für ein weiteres: Baustein aus der Karte, Quellen in `docs/quellen.md`, Ordner mit `chapter.yaml` und Seiten, Eintrag in `src/app.yaml`, Muster oben, 1 bis 3 Übungen je Seite in `selfAssessment` (Skill `lernapps-explainer-self-assessment`), `npx --no -- lernapps check`, Commit.

## Rules learned from mistakes

- Haltepunkte nur mit echter Freigabe abhaken: Zwei wurden mit Zitaten aus den Vorgaben abgehakt, und die Prüfung `plan-file` lässt den Haken nicht zurücknehmen.
