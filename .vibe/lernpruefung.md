# Lernprüfung: Sauer, neutral, alkalisch (lernapps/apps#424)

Stand: Branch `work`, Commit `0cd511e`, 2026-12-23. Prüfer: neuer Agent, nicht am Bau beteiligt. Der Prüfer hat nichts geändert.

Vorgehen: App gebaut (`vp build`), Vorschau auf Port 4177, mit Playwright bei 360 px Seite für Seite durchgegangen: jeder
Versuchsschritt, jeder Reglerwert 0 bis 14, jede Ansicht der Teilchen-Lupe, jede Übung richtig und mehrfach falsch (bei
Auswahlaufgaben jede falsche Option einzeln, bei Zahlen die typischen Fehler). Danach die Quelldateien gelesen.

## Urteil

Die App hat ein Kapitel (`loesungen`), deshalb steht das Urteil je Seite.

| Seite | Urteil |
|---|---|
| `das-brauchst-du` | In Ordnung. Nennt beide Bausteine beim Namen, zwei kurze Selbsttests mit Begründung. |
| `indikatoren` | Gut. Versuch vor Deutung, Tabelle und Skala tragen die Übungen, Rückmeldungen nennen den Denkfehler. Die erste Übung geht ohne den Versuch (Fund 3). Die Seite führt den pH-Wert schon ein (Fund 11). |
| `ph-wert` | Mittel. Die Reihenfolge-Übung lässt sich von der Skala ablesen (Fund 1). Die Seite wird zum Ende leichter statt schwerer (Fund 10). |
| `ionen` | Gut im Kern: Versuch, Lupe, vier Übungen mit echten Fehlvorstellungen. Aber sehr viele neue Wörter, Text und Lupe passen nicht zusammen (Fund 7), die Regel „welches Ion überwiegt“ steht nur in Rückmeldungen (Fund 5). |
| `verduennen` | Schwächste Seite. Der Versuch (10 000-fach) und die Regel (Zehnfach) werden nicht verbunden (Fund 6), „starke Säuren“ ist unerklärt (Fund 4), und das Kapitel endet ohne schwierige Aufgabe (Fund 2). |

Gesamt: Lernbar und fachlich stimmig aufgebaut (Stoff → Zahl → Teilchen → Verdünnen). Vor dem Merge sind sieben Stellen zu
beheben; alle sind klein (ein Satz, eine Option, eine oder zwei neue Aufgaben).

## Tabelle 1: Lernziel | wo erklärt | wo geübt

| Lernziel (iCan und seine Teile) | wo erklärt | wo geübt |
|---|---|---|
| **`ph-wert-deuten`**: Ich kann mit Indikatoren und dem pH-Wert eine Lösung als sauer, neutral oder alkalisch einordnen. | `indikatoren`, `ph-wert` | siehe Zeilen darunter |
| Beobachtung von Deutung trennen | `indikatoren`, Versuch und erster Satz der Erklärung | `beobachtung` |
| Indikatorfarbe → sauer, neutral, alkalisch | `indikatoren`, Tabelle, Definitionen, Skala | `flaschen`, `farbe-zuordnen`, `zwei-indikatoren` |
| Zwei Indikatoren haben eigene Farben; Violett bei Rotkohl ist nicht eindeutig | `indikatoren`, Tabelle und Satz unter der Skala | `farbe-zuordnen`, `zwei-indikatoren` |
| pH-Zahl → Bereich (unter 7, 7, über 7) | `indikatoren` (ein Absatz), `ph-wert` (Definition) | nur mittelbar: Ablenker in `unbekannte-flasche`, `nur-saeuren` |
| Mit dem pH-Wert vergleichen, wie stark | `ph-wert`, Erklärung und Regler | Vermutung am Anfang, `welche-naeher`, `stoffe-ordnen`, `hoher-ph`, `unbekannte-flasche` (schon auf `indikatoren`) |
| Auch Laugen sind gefährlich | `ph-wert`, Kasten Sicherheit | `nur-saeuren` |
| **`ionen-in-sauren-und-alkalischen-loesungen`**: Ich kann erklären, dass saure Lösungen Oxonium-Ionen und alkalische Lösungen Hydroxid-Ionen enthalten. | `ionen`, `verduennen` | siehe Zeilen darunter |
| Lösungen mit Ionen leiten Strom | `ionen`, Versuch und erster Satz | Vermutung am Anfang, `lampe-salzwasser` |
| Sauer: Oxonium-Ionen überwiegen; alkalisch: Hydroxid-Ionen; neutral: gleich viele | `ionen`, Lupe und Definitionen (die Regel „überwiegt“ fehlt im Text, Fund 5) | `teilchen-zuordnen`, `lampe-salzwasser` |
| Auch reines Wasser enthält beide Ionen | `ionen`, Lupe „Reines Wasser“ | `reines-wasser` |
| Was in Salzsäure ist (keine ganzen HCl-Moleküle, keine Luft) | `ionen`, Lupe und Formel | `salzsaeure-inhalt` |
| Verdünnen: weniger Ionen in gleich viel Lösung, pH läuft auf 7 zu, nie darüber | `verduennen`, Versuch, Lupe, Text | `wohin`, `zehnfach`, `sehr-oft` |
| Ein pH-Schritt ist der Faktor 10 | `verduennen`, Text | `zehnfach`, `wie-viel-weniger` |

**Erklärt, aber nicht geübt**

- Base (Definition auf `ionen`): keine Übung, kein weiterer Gebrauch.
- Was in Natronlauge ist und `NaOH → Na⁺ + OH⁻`: Die alkalische Seite kommt nur in einer Zeile von `teilchen-zuordnen` und in der Richtung von `zehnfach` vor.
- „Die Hydroxid-Ionen ändern sich umgekehrt“, „Verhältnis ändert sich um das Hundertfache“ und der Ionensatz am Regler (10¹⁰-mal) auf `verduennen`: keine Übung nutzt sie.
- „Die Ionen verschwinden nicht“ (`verduennen`): nur Text, die Fehlvorstellung ist kein Ablenker.
- Erst Wasser, dann Säure (`verduennen`, Sicherheit); „Der pH-Wert allein sagt nicht, wie gefährlich“ (`ph-wert`).
- Die Brücke über die drei Ebenen (Farbe → pH → Ion) steht nur im Rückblick; keine Aufgabe verlangt sie.

**Verlangt, aber nie erklärt**

- „überwiegen“ als Regel für sauer und alkalisch (`teilchen-zuordnen`, `lampe-salzwasser`): Fund 5.
- „starke Säuren“, „Säure“, „konzentriert“ (`verduennen`, `ph-wert`): Fund 4.
- 10 000-fach = viermal Zehnfach (Versuch auf `verduennen`): Fund 6.
- Vergleich „saurer als“ über pH-Zahlen auf `indikatoren` (`unbekannte-flasche`): nur ein Absatz vorab, eigentlich Stoff von `ph-wert` (Fund 11).

## Tabelle 2: Schwierigkeit in der Reihenfolge der App

| Nr. | Seite · Übung | Art | Stufe | Begründung |
|---|---|---|---|---|
| – | `das-brauchst-du` · zwei Selbsttests | Auswahl aus 2 | trivial | Zwei Optionen, eine offensichtlich; für eine Wiederholung angemessen. |
| 1 | `indikatoren` · `beobachtung` | Mehrfachwahl | trivial bis leicht | Wer nur die zwei Sätze mit Farben ankreuzt, liegt richtig, ohne den Versuch gesehen zu haben (Fund 3). |
| 2 | `indikatoren` · `flaschen` | Zuordnen 3 | leicht | Farbe aus dem Versuch, Zustand aus der Tabelle, dann Stoff: zwei Schritte, aber eindeutig. |
| 3 | `indikatoren` · `farbe-zuordnen` | Zuordnen 4 | leicht bis mittel | Nachschlagen in der Tabelle mit einer Falle (Grün bei Rotkohl). |
| 4 | `indikatoren` · `zwei-indikatoren` | Einfachwahl | mittel | Zwei Befunde kombinieren; alle Ablenker sind glaubhaft. |
| 5 | `indikatoren` · `unbekannte-flasche` | Einfachwahl | mittel | Farbe am Regler in pH umsetzen und mit 2,4 vergleichen; neue Probe. |
| 6 | `ph-wert` · Vermutung (Selbsttest) | Auswahl aus 3 | leicht | Vorhersage; nach `indikatoren` lösbar, sagt aber sofort „Richtig“ (Fund 8). |
| 7 | `ph-wert` · `welche-naeher` | generiert, Auswahl aus 4 | leicht bis mittel | Abstand zu 7 für vier Werte auf beiden Seiten; die größte Zahl ist nie richtig. |
| 8 | `ph-wert` · `stoffe-ordnen` | Reihenfolge 4 | gedacht mittel, tatsächlich trivial | Die Skala darüber listet genau diese vier Stoffe mit pH-Wert (Fund 1). |
| 9 | `ph-wert` · `hoher-ph` | Stimmt/Stimmt nicht | leicht | Derselbe Gedanke wie Nr. 7 mit zwei Werten; 50 % durch Raten. |
| 10 | `ph-wert` · `nur-saeuren` | Einfachwahl | leicht | Der Kasten Sicherheit direkt darüber sagt die Antwort; zwei Ablenker sind schwach („weil die Flüssigkeit klar ist“). |
| 11 | `ionen` · Vermutung (Selbsttest) | Auswahl aus 3 | leicht | Vorhersage vor dem Versuch. |
| 12 | `ionen` · `teilchen-zuordnen` | Zuordnen 3 | leicht | Zwei Zahlen je Probe vergleichen; 20/20 ist sofort klar, dann bleibt eine Wahl. |
| 13 | `ionen` · `reines-wasser` | Stimmt/Stimmt nicht | leicht | Prüft eine echte Fehlvorstellung, aber 50 % durch Raten. |
| 14 | `ionen` · `salzsaeure-inhalt` | Mehrfachwahl 6 | mittel bis schwer | Vier richtige aus sechs, darunter „sehr wenige Hydroxid-Ionen“; Formel und Lupe nötig. |
| 15 | `ionen` · `lampe-salzwasser` | Einfachwahl | mittel bis schwer | Neuer Stoff, Leiten von Sauer trennen, mit Begründung. |
| 16 | `verduennen` · `wohin` | Einfachwahl | leicht bis mittel | Vorhersage vor dem Versuch; Ablenker sind echte Fehlvorstellungen. |
| 17 | `verduennen` · `zehnfach` | generiert, Zahl | leicht bis mittel | Ein Rechenschritt (± 1 bis 3), Richtung je nach Säure oder Lauge. |
| 18 | `verduennen` · `wie-viel-weniger` | Zahl | mittel | Umkehrfrage, zwei Schritte multiplizieren. |
| 19 | `verduennen` · `sehr-oft` | Einfachwahl | mittel | Falle bei 7; die Antwort stand aber schon in Nr. 16 und im Text („Über 7 kommst du nie“). |

Befund zum Soll:

- **Anfang:** einfach, aber Nr. 1 ist ohne die Seite lösbar (Fund 3).
- **Sprünge:** kein Sprung nach oben. Zwei Dellen nach unten: Nr. 8 bis 10 (Ende von `ph-wert`) und Nr. 12/13 nach Nr. 5.
- **Schluss:** Das Kapitel endet auf „mittel“. Keine Aufgabe am Ende verlangt mehrere Schritte über die Seiten hinweg, eine neue Lage oder eine Begründung (Fund 2). Die schwierigsten Aufgaben der App sind Nr. 14 und 15 auf der vorletzten Seite.
- **Trivial:** Nr. 8 (durch die Skala), Nr. 1 (Grenzfall).
- **Über der Zielstufe:** keine Übung. Im Text von `verduennen` ist der Absatz zu Hydroxid-Ionen und Hundertfachem dicht, wird aber nicht abgefragt.

## Funde: muss vor dem Merge

**1. `stoffe-ordnen`: Die Lösung steht in der Figur darüber**
- Datei: `src/loesungen/ph-wert.yaml`, Zeilen 150–177 (Übung) und 73, 82–83 (Skala und `nojs`); Daten `src/data/alltagsstoffe.yaml`.
- Beleg: Die Skala auf derselben Seite zeigt „Magensäure: pH 1 bis 1,5 · Essig: pH etwa 2,5 · Milch: pH etwa 6,5 · Seifenlauge: pH 9 bis 10“, in der Reihenfolge der Lösung. Die Übung ordnet genau diese vier Stoffe. Die Rotkohlfarben in der Tabelle braucht niemand. Dazu kennt man die Reihenfolge aus dem Alltag.
- Vorschlag: In der Übung Proben nehmen, die nicht auf der Skala stehen, am besten ohne Alltagsnamen („Probe 1: rosa, Probe 2: blaugrün, Probe 3: gelb, Probe 4: violett“ mit Rotkohlsaft, eine davon erst im alkalischen Bereich gelb). Oder die Stoffe auf der Skala dieser Seite tauschen.

**2. Das Kapitel endet ohne schwierige Aufgabe**
- Datei: `src/loesungen/verduennen.yaml`, Zeilen 264–366.
- Beleg: Die letzten drei Übungen sind `zehnfach` (ein Schritt), `wie-viel-weniger` (zwei Schritte), `sehr-oft` (dieselbe Einsicht wie die Eröffnung `wohin`: „nahe 7“). Regeln, Nachtrag 3: Jedes Kapitel endet mit schwierigeren Übungen (mehrere Schritte, neue Stoffe oder Lagen, Begründen).
- Vorschlag: ein oder zwei Aufgaben ans Ende, die die Seiten verbinden. Zum Beispiel: (a) „Eine Probe färbt Universalindikator blau (pH 10). Du verdünnst sie zweimal auf das Zehnfache. Welches Ion überwiegt danach, und um welchen Faktor hat sich seine Zahl in gleich viel Lösung geändert?“ als Auswahl mit Begründungen. (b) Umkehrung als Zahl: „Wie oft musst du Salzsäure mit pH 1 auf das Zehnfache verdünnen, bis Universalindikator gelb zeigt?“ (Farbe → pH am Regler → Schritte). (c) Begründung wählen: „Warum wird Salzsäure mit pH 6 durch Verdünnen nicht alkalisch?“ `sehr-oft` kann dafür entfallen oder vor `zehnfach` rücken.

**3. `beobachtung` (erste Übung des Kapitels) geht ohne den Versuch**
- Datei: `src/loesungen/indikatoren.yaml`, Übung `beobachtung`.
- Beleg: Zwei Optionen nennen eine Farbe, zwei nennen Inhalt oder Zustand. Beide Farbsätze sind richtig. Wer „Farbe = Beobachtung“ ankreuzt, braucht den Versuch nicht. Regeln §4: „Kann man sie ohne die Seite lösen, wird sie umgebaut.“
- Vorschlag: eine falsche Beobachtung als Ablenker ergänzen, die nur der Versuch widerlegt („Die Flüssigkeit aus A war mit Universalindikator rot“, Rückmeldung: „Das ist eine Beobachtung, aber sieh in Schritt 1 nach, welche Farbe es war.“).

**4. „starke Säuren“, „Säure“ und „konzentriert“ sind unerklärt; „stark“ hat zwei Bedeutungen**
- Dateien: `src/loesungen/verduennen.yaml` 214 („Bei starken Säuren wie Salzsäure steigt der pH-Wert deshalb um 1“), 120 („konzentrierter Säuren oder Laugen“); `src/loesungen/ph-wert.yaml` 51, 98, 199, 208.
- Beleg: Auf `ph-wert` heißt „wie stark“: wie weit von 7 entfernt („stark alkalisch“). Auf `verduennen` ist „starke Säure“ ein Fachwort mit anderer Bedeutung und ohne Erklärung; ein Kind liest „sehr saure Lösung“ und fragt, warum die Regel dann für andere nicht gilt. „Säure“ wird ab `ph-wert` benutzt, aber nirgends erklärt und fehlt im Glossar, ebenso „Lauge“. Regeln §2: Fachwörter beim ersten Vorkommen erklären und einmal ins Glossar.
- Vorschlag: auf `verduennen` „Bei Salzsäure steigt der pH-Wert …“ schreiben und, falls nötig, einen Halbsatz: „Bei manchen anderen Säuren, zum Beispiel Essig, steigt er langsamer.“ „konzentriert“ durch „unverdünnt“ ersetzen oder erklären. „Säure“ und „Lauge“ je einmal kurz erklären (als `definition`, damit sie im Glossar stehen), passend zur Abgrenzung zu #426: „Säure: hier ein Stoff, dessen Lösung in Wasser sauer ist.“

**5. `ionen`: Die Regel „welches Ion überwiegt“ steht nur in den Rückmeldungen**
- Datei: `src/loesungen/ionen.yaml`, Abschnitt `erklaerung` (Definitionen Oxonium-Ion, Hydroxid-Ion), Übungen `teilchen-zuordnen`, `lampe-salzwasser`.
- Beleg: Der Text sagt nur „Saure Lösungen enthalten mehr davon als reines Wasser“. `teilchen-zuordnen` verlangt aber den Vergleich der beiden Ionen miteinander („5 H₃O⁺ und 80 OH⁻“), und die richtige Option von `lampe-salzwasser` lautet „dafür müssten die Oxonium-Ionen überwiegen“. Das ist die Kernaussage des Bausteins; sie steht erst nach der Antwort in „Es zählt, welches Ion in der Probe überwiegt“. Skill `lernapps-exercise-patterns`: eine Falle nur, wo die Seite den Gedanken vorher gelehrt hat.
- Vorschlag: ein Merksatz nach der Lupe: „Sauer: mehr Oxonium-Ionen als Hydroxid-Ionen. Alkalisch: mehr Hydroxid-Ionen. Neutral: gleich viele.“ Dazu ein Satz, dass in Kochsalzlösung andere Ionen den Strom leiten, oder die Lupe um Kochsalzlösung ergänzen.

**6. `verduennen`: Versuch (10 000-fach) und Regel (Zehnfach) sind nicht verbunden**
- Datei: `src/loesungen/verduennen.yaml`, Versuchsschritte 79–95 und Text 205–222.
- Beleg: Der Versuch zeigt „auf das 10 000-Fache verdünnt, pH etwa 6“ (von 2), die Regel sagt „um 1, wenn du auf das Zehnfache verdünnst“. Dass 10 000 = 10 · 10 · 10 · 10 ist und deshalb vier Schritte ergibt, steht nirgends. Schritt 3 (noch einmal 10 000-fach, aber nur von 6 auf etwa 7) erklärt erst ein späterer Satz. Ein durchgerechnetes Beispiel fehlt auf der Seite, obwohl gleich danach gerechnet wird.
- Vorschlag: ein Beispielkasten nach der Regel: „Glas 2: 10 000 = 10 · 10 · 10 · 10, also vier Schritte: pH 2 → 3 → 4 → 5 → 6. Glas 3: Vier weitere Schritte ergäben 10. Das geht nicht, weil nahe 7 die Ionen des Wassers mitzählen: Die Lösung bleibt knapp unter 7.“

**7. `ionen`: Text und Lupe nennen verschiedene Flüssigkeiten**
- Datei: `src/loesungen/ionen.yaml`, Text 90–93, Lupe 137–177.
- Beleg: Geprüft werden Zuckerwasser, Salzsäure, Natronlauge. Der Text sagt: „Zuckerwasser fast keine. Schalte zwischen den drei Lösungen um und zähle.“ Die Lupe hat die Knöpfe „Salzsäure · Reines Wasser · Natronlauge“. Zuckerwasser fehlt, reines Wasser ist keine Lösung und wurde im Versuch nicht geprüft. „Zähle“ hat kein Ziel: Die Seite fragt die Zahl nie ab. Regel `explainer-text-figure-agree`.
- Vorschlag: Text anpassen („Schalte zwischen Salzsäure, reinem Wasser und Natronlauge um. Welche Ionen siehst du jeweils, und von welchem mehr?“) und einen Satz, dass Zuckerwasser im Teilchenbild wie reines Wasser mit Zucker-Molekülen aussähe. Oder reines Wasser als ersten Versuchsschritt aufnehmen.

## Funde: kann später

**8. Vermutungen als Selbsttest verraten das Ergebnis vor dem Versuch.** `ph-wert.yaml` und `ionen.yaml`, Block `self-test` am Anfang. Die Überschrift lautet „Kannst du das?“ statt „Vermute“, und ein Klick sagt sofort „Richtig. Prüfe deine Vermutung im Versuch.“ Danach ist der Versuch keine Prüfung mehr. `verduennen` löst es besser (Aufgabe `wohin` mit Rückmeldung als Frage). Vorschlag: dieselbe Form auf allen drei Seiten oder die Begründung so schreiben, dass sie nichts bewertet. Die Beschriftung ist ein Fund an der Plattform.

**9. Zuordnen-Aufgaben haben nur eine Rückmeldung für alle Fehler.** `indikatoren.yaml`, `farbe-zuordnen`: Bei 3 von 4 richtig und falschem Eintrag „Rotkohlsaft wird violett → neutral“ kommt der Hinweis zu Grün, der nicht zum Fehler passt. Vorschlag: Hinweis allgemeiner fassen („Lies jede Farbe in der Spalte ihres Indikators. Steht eine Farbe in zwei Zeilen?“). Ebenso unvollständige Mehrfachwahl (`salzsaeure-inhalt` ohne „sehr wenige Hydroxid-Ionen“): nur der Plattformsatz „vielleicht fehlt eine“.

**10. `ph-wert` wird zum Ende leichter.** `hoher-ph` wiederholt `welche-naeher` mit zwei Werten, `nur-saeuren` steht fast wörtlich im Kasten darüber. Vorschlag: `hoher-ph` vor `welche-naeher` stellen; `nur-saeuren` mit glaubhafteren Ablenkern („Stimmt, pH 13 ist fast neutral, weil 14 das Ende ist“) oder als letzte Aufgabe eine neue Lage (zwei Proben auf verschiedenen Seiten der 7, Farbe und Zahl gemischt). Kleiner Widerspruch: Der Kasten sagt „Der pH-Wert allein sagt nicht, wie gefährlich“, die richtige Antwort schließt aus pH 13 allein auf die Gefahr.

**11. `indikatoren` führt den pH-Wert schon ein.** Absatz vor der Skala und Übung `unbekannte-flasche` (Ablenker „weil ihre pH-Zahl größer ist“). Das ist der neue Schritt von `ph-wert` (Regel `explainer-one-step`). Die Seite hat damit sechs neue Begriffe. Vertretbar, weil der Regler die Zahl zeigt; sauberer wäre, `unbekannte-flasche` nach `ph-wert` zu legen und hier bei den Bereichen zu bleiben.

**12. Erklärt, aber ungenutzt.** `ionen.yaml`: Definition „Base“ (keine Übung, kein weiterer Gebrauch; Regeln §4 „Nichts Ungenutztes“). `verduennen.yaml` 207–212: Hydroxid-Ionen „umgekehrt“, „um das Hundertfache“, Ionensatz am Regler. Entweder eine Aufgabe dazu (passt zu Fund 2) oder kürzen. Die alkalische Seite insgesamt hat kaum eigene Übungen (keine zu Natronlauge wie `salzsaeure-inhalt`).

**13. Sprache, Deutsch.**
- `verduennen.yaml`: „zehnmal so wenige Oxonium-Ionen“ → „nur noch ein Zehntel der Oxonium-Ionen“; „Wie viel Mal weniger“ → „Auf den wievielten Teil sinkt …“ oder „Durch welche Zahl wird … geteilt?“.
- `zehnfach`: „Du verdünnst sie auf das Zehnfache, dann wieder, und so weiter. Anzahl der Durchgänge: 1.“ liest sich bei 1 widersprüchlich. Besser: „Du verdünnst sie {{k}}-mal nacheinander auf das Zehnfache.“
- `sehr-oft`, Rückmeldung zu 8: „Wasser bringt keine zusätzlichen Hydroxid-Ionen als Überschuss mit.“ → „Wasser bringt gleich viele Oxonium- und Hydroxid-Ionen mit, also keinen Überschuss.“
- „Zustand“ (für sauer, neutral, alkalisch) ist nie erklärt und klingt nach fest, flüssig, gasförmig. Einmal sagen: „Sauer, neutral oder alkalisch: Das nennen wir hier den Zustand der Lösung.“
- `verduennen`: „frisch abgekochtem destilliertem Wasser“ ohne Grund. Streichen oder begründen.
- `ionen`: zehn neue Namen und Wörter in einem Absatz und drei Definitionen (Salzsäure, Chlorwasserstoff, Natronlauge, Natriumhydroxid, Lauge, Ion, Oxonium-Ion, Wasserstoff-Ion, Hydroxid-Ion, Base).

**14. Sprache, Englisch** (Seiten vollständig übersetzt, keine deutschen Reste gefunden).
- „Diluting ten times“ (Definition, Tipp) ist zweideutig (zehnmal verdünnen). Überall „tenfold“ oder „to ten times the volume“.
- „Guess first“ → „Predict first“. „Base“ im Glossar großgeschrieben, die anderen Wörter nicht einheitlich. Generierte Listen: „Sour milk (pH 4.5), Milk …“ mit Großbuchstaben mitten im Satz (auch deutsch „Saure Milch“).
- `ionen`, Einleitung: Der Satz „Alkalische Lösungen wie Natronlauge heißen auch Laugen“ fehlt im Englischen; sachlich in Ordnung, aber nicht vollständig.

**15. Glossar.** Es fehlen Universalindikator, Säure, Lauge, Wasserstoff-Ion. „sauer“ und „alkalisch“ sind nur über Beispiel und Farbe erklärt; nach `ph-wert` und `ionen` wäre ein Halbsatz zu pH und Ion hilfreich.

**16. Seitenziel und Beispiel.** `ph-wert`, `ionen`, `verduennen` beginnen mit einer Überleitung, aber ohne Satz „Danach kannst du …“ (app-content: „Ziel der Seite am Anfang“). Keine Seite hat ein durchgerechnetes Beispiel; auf `ph-wert` wäre eines für den Abstand zu 7 sinnvoll, bevor `welche-naeher` ihn verlangt (für `verduennen` siehe Fund 6).

**17. Zahlenfelder und Auffangtext.** `wie-viel-weniger` lehnt „100 mal“ ab („Das lese ich nicht als Zahl“); Regeln §4 verlangen eine Einheit dahinter, hier fehlt `unit`. Bei `zehnfach` und `wie-viel-weniger` bekommen nicht hinterlegte Fehler (zum Beispiel 1000, 10, Zahl der Schritte bei `zehnfach`) nur „Lies dazu noch einmal auf dieser Seite nach“ oder den Tipp. Vorschlag: bei `zehnfach` den Fehler „Anzahl der Schritte als Antwort“ und „mal 10 gerechnet“ hinterlegen, bei `wie-viel-weniger` 10 und 1000.

## Was gut ist (nicht ändern)

- Jede Lernseite beginnt mit Versuch oder Vorhersage, dann Deutung, dann Übung; Marken Stoff und Teilchen stehen an den Bildern.
- Die Ablenker sind echte Fehlvorstellungen: größere Zahl = saurer, nur Säuren sind gefährlich, reines Wasser ohne Ionen, ganze HCl-Moleküle, Luft zwischen Teilchen, leitet = sauer, Verdünnen macht alkalisch.
- Keine Rückmeldung nennt das Ergebnis. Fast alle nennen den Denkfehler und den Ort zum Nachsehen.
- Schreibweisen der Regeln eingehalten (alkalisch, Oxonium-Ion, Hydroxid-Ion, Wasser-Molekül, Kochsalzlösung (Natriumchlorid)); keine Klassenstufe gefunden.
- Die Lupe sagt ehrlich, was sie weglässt („fehlen im Bild“, „Vierfache, nicht Zehnfache“).

## Nicht geprüft

- Fachliche Richtigkeit der Werte, Quellen, Gefahrzeichen und Bildrechte (Sache der Fachprüfung); `lernapps check` und die Unit-Tests habe ich nicht laufen lassen.
- Die Selbsteinschätzung nur bis zur ersten Seite im Browser (mein Skript kam nicht bis „Auswerten“); die Auswahl der acht Aufgaben habe ich in `chapter.yaml` gelesen: Sie passt zum Skill, `stoffe-ordnen` und `beobachtung` sind nicht darin.
- Englisch: alle Seitentexte, Aufgaben und das Glossar gelesen; die englischen Rückmeldungen nur in der Quelle überflogen, nicht im Browser ausgelöst.
- 1280 px, Dunkelmodus, Tastatur, Vorlesen, Seiten ohne JavaScript (`nojs` nur in der Quelle gesehen), Tutor-Seiten.
- Die generierten Aufgaben nur an je 14 bis 18 Ziehungen, nicht über alle Seeds.
- Kein Abgleich mit den früheren Berichten in `.vibe/reviews/`; ich habe sie absichtlich nicht gelesen.
- Die Lernlandkarte selbst (iCan-Sätze stammen aus `app-content` und der Wiederholungsseite, nicht von lernapps.net).

## Umsetzung (nach der Prüfung)

Die Befunde oben beschreiben den Stand vor den Änderungen. Die behobenen Stellen sind noch nicht nachgeprüft.

| Fund | Geändert |
|---|---|
| 1 | `ph-wert` · `stoffe-ordnen`: unbekannte Proben K bis N mit Rotkohlfarben statt der Stoffe auf der Skala; eine Probe ist gelb (bei Rotkohl alkalisch). |
| 2 | `verduennen`: neu `blau-bleibt` (unbekannter Reiniger, Farbe bleibt, Ionen begründen) und `beide-verduennen` (Säure und Lauge, Schritte und Abstand zu 7) am Ende; `sehr-oft` und `wie-viel-weniger` entfallen (Lesetext-Grenze, Inhalt steckt in den neuen Aufgaben und in `wohin`). Selbsteinschätzung: `beide-verduennen` statt `wie-viel-weniger`. |
| 3 | `indikatoren` · `beobachtung`: falsche Beobachtung (A war rot) als Ablenker. |
| 4 | `verduennen`: „Bei Salzsäure“, „Natronlauge läuft“, „unverdünnter“; `ph-wert`: Definitionen Säure und Lauge. |
| 5 | `ionen`: Merksatz sauer, alkalisch, neutral; Satz, dass die Lampe jede Art von Ionen zeigt. |
| 6 | `verduennen`: Beispielkasten zum Versuch (10 000 = vier Schritte, Glas 3 bleibt unter 7). |
| 7 | `ionen`: Text nennt Salzsäure, reines Wasser, Natronlauge wie die Lupe und erklärt, wie Zuckerwasser aussähe. |
| 8 | Nicht geändert: Überschrift und Bewertung des `self-test` sind Sache der Plattform. |
| 9 | `farbe-zuordnen`: allgemeinerer Tipp. `salzsaeure-inhalt`: der Satz „vielleicht fehlt eine“ kommt von der Plattform. |
| 10 | `ph-wert`: `hoher-ph` steht vor `welche-naeher`. `nur-saeuren` unverändert (größerer Umbau). |
| 11 | Nicht geändert: Umzug einer Übung zwischen Seiten samt Selbsteinschätzung ist kein kleiner Eingriff. |
| 12 | Hydroxid-Ionen auf `verduennen` werden in `blau-bleibt` geübt. „Base“ bleibt (Schreibweise der Fachregeln). |
| 13 | „ein Zehntel“, „k-mal nacheinander“, Rückmeldung zu 8, „Zustand“ erklärt. Der Grund für abgekochtes Wasser fehlt noch. |
| 14 | „tenfold“, „Predict first“, Satz zu „alkalis“ ergänzt. Groß- und Kleinschreibung in erzeugten Listen unverändert. |
| 15 | Universalindikator, Säure, Lauge im Glossar. Wasserstoff-Ion nicht: vier Textblöcke am Stück sind die Grenze. |
| 16 | Beispiel nur auf `verduennen` (Fund 6). Zielsätze nicht ergänzt. |
| 17 | `zehnfach`: Rückmeldung für „Zahl der Durchgänge“. `wie-viel-weniger` entfällt. |

Die Mängel der Vorlage (Kennungen in der Wiederholung, Wortumbruch beim Ordnen, Knopf „Lösung“) bleiben.

Nachprüfung 4cacece: Funde 1–7 erledigt. Die kleinen Punkte daraus sind behoben (`verduennen`: Rechenweg in `explanation`, Reihenfolge und Begründungen in `beide-verduennen`, `zehnfach` en, Versuch Schritt 3).

Fund 8 nachträglich behoben (de, en): Die Vermutungen auf `ph-wert` und `ionen` sind jetzt Auswahlaufgaben wie `wohin`, mit Rückmeldungen als Fragen, die das Ergebnis nicht nennen. Das „Richtig“ bzw. die Markierung der Plattform bei der Antwort bleibt wie bei `wohin`; nicht im Browser geprüft. Dazu `beide-verduennen` (en): „diluted to 1000 times the volume“.
