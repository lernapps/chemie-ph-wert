# Lernendenprüfung Musterseite `indikatoren` (Klasse 9/10, 2026-12-23)

Stand 638d4f2, gebaut, Vorschau, Chromium 360 und 1280 px, de und en. Versuch durchgeklickt, Regler auf mehrere Werte
(inkl. 0 und 14), Aufgaben richtig, falsch, naiv, unvollständig. Kein Code geändert. Nicht geprüft: Dunkelmodus, KI-Tutor,
Knopf „Lösung“, Tastatur/Screenreader. Keine eigene Fachprüfung (Zweitagent laut Skill steht aus).

## Hoch

1. **Leitungswasser: neutral oder alkalisch?** Versuch: grün. Skala: „pH 6,5 bis 9,5“, der Balken liegt von sauer bis weit
   ins Alkalische und deckt Seifenlauge mit ab. Ich frage: „Dann kann Leitungswasser auch blau werden? Warum war es grün?“
   Die Zahlen sind Grenzwerte der Verordnung, kein Messwert.
   Vorschlag: einen typischen Wert oder engen Bereich zeigen (belegt), oder sagen „darf zwischen … liegen, meist nahe 7
   bis 8“; Heimversuch-Satz („leicht alkalisch“) daran angleichen.
2. **Aufgaben verraten sich.** `farbe-zuordnen` löst „Rotkohlsaft wird grün → alkalisch“ auf; `gruen-neutral` fragt direkt
   danach dasselbe. Bei drei Einträgen und drei Zuständen bekommt man den Rotkohl außerdem per Ausschluss (rot = sauer,
   grün = neutral, Rest = alkalisch).
   Vorschlag: Zuordnung mit mehrfach vorkommenden Zuständen (vier Beobachtungen auf drei Zustände) und `gruen-neutral`
   durch einen neuen Fall ersetzen (z. B. eine Probe mit zwei Indikatoren deuten).
3. **Falsche Zuordnung ohne Erklärung.** Naiv „Rotkohl grün = neutral“: nur „Lies dazu noch einmal auf dieser Seite nach.
   Richtig zugeordnet: 2 von 3.“ Die Fehlvorstellung wird nicht benannt.
   Vorschlag: Rückmeldung/Hinweis „Grün heißt nur beim Universalindikator neutral. Schau in die Rotkohl-Spalte.“
4. **Am Desktop verweist die Übung ins Leere.** Schrittweise Ansicht (Standard bei 1280): in „3. Übung“ ist die Tabelle
   ausgeblendet, Hinweis und Erklärung sagen „in der Tabelle“, „Die Tabelle oben“.
   Vorschlag: Abschnitt nennen („Tabelle im Abschnitt ‚So erklärst du es‘“).

## Mittel

5. **pH-Wert bleibt leer.** „Die Zahl am Regler heißt pH-Wert“: Was misst sie? Dass er *wie* sauer angibt, kommt erst im
   allerletzten Satz unter den Übungen; „kleiner = saurer“ nie. Vorschlag: den Satz an den Regler ziehen, ein Halbsatz.
6. **Definitionen sauer/neutral/alkalisch** („So heißt eine Lösung wie Zitronensaft“) sind Beispiele, keine Erklärung, und
   stehen erst nach Regler und Verwendung. „reines Wasser“ taucht neu auf (vorher nur Leitungswasser).
   Vorschlag: vor den Regler, mit „Zum Beispiel …“ formulieren; Ionen-Erklärung als „kommt später“ ankündigen.
7. **Beobachtung vs. Deutung** wird erstmals in Aufgabe 1 verlangt, die Seite erklärt den Unterschied vorher nicht (erst in
   der Rückmeldung). Vorschlag: ein Satz beim Versuch („Erst beschreiben, was du siehst …“).
8. **Rätsel „Welche Flasche ist welche?“** wird nie gestellt: Jeder Schritt nennt den Inhalt vorab. Schluss „Jetzt kannst
   du die drei Flaschen einordnen“ bleibt unbelegt. Vorschlag: Flaschen A/B/C färben und in einer Aufgabe zuordnen lassen.
9. **Aufgaben ohne die Seite lösbar:** `unbekannte-flasche` (Kosten/Riechen scheidet aus Alltagswissen aus),
   `beobachtung` (nur die Optionen mit „weil“/„greift an“ streichen), Universal rot/grün. Keine Aufgabe nutzt den Regler
   oder pH-Zahlen. Vorschlag: eine Deutungsaufgabe mit pH-Wert und neuer Lösung.
10. **Heimversuch:** „Gib etwas Saft in drei Gläser:“ Danach „Zitronensaft: Der Saft wird rot“. Es fehlt „gib dazu“, und
    „Der Saft“ ist doppeldeutig. Anrede springt (Bitte/Gib → Übergießt/lasst).
    Vorschlag: „Gib in Glas 1 Zitronensaft … Der Rotkohlsaft wird …“, durchgehend du.
11. **„hautneutral“** ist unerklärt und widerspricht dem Seitenbegriff neutral (hautneutral heißt leicht sauer).
    Vorschlag: „oft fast neutral oder leicht sauer“.

## Niedrig

12. Regler und Farbfelder fluchten nicht: Griff bei 0 steht rund 60 px rechts vom Feld 0 (360 px). Breite angleichen.
13. Balken/Punkt unter der Skala ohne Legende (Punkt = ein Wert, Balken = Bereich?).
14. Zitronensaft ist ohne Indikator gelb; Gelb steht in der Tabelle als „sauer“. Ein Satz: die Eigenfarbe zählt nicht.
15. „Violett kann beim Rotkohlsaft auch schwach sauer heißen“ hängt ohne Anschluss hinter „welcher Indikator“; die Tabelle
    zeigt Violett bei sauer und neutral. Erklärend: „Violett allein unterscheidet neutral und schwach sauer nicht.“
16. „Säure“ (Aufgabe 1) und die Marke „Stoff“ am Versuch werden nirgends erklärt.
17. Knopf „Lösung“ (= Antwort zeigen) kollidiert mit dem Fachwort „Lösung“ (Laufzeit; Fund an die Vorlage).
18. EN: Quellenangaben „German Wikipedia, pH-Wert (entry Seife)“ mit deutschen Wörtern; Quellenlisten stören beim Lesen
    (ans Ende oder einklappen).

Fürs Fach zu klären: Ist Kernseifenlauge (oft trüb) als „Lösung“ passend („in denen man die Stoffe nicht sieht“)?

In Ordnung: kein waagrechtes Scrollen bei 360 px, Versuchsschritte und Reglersätze stimmen in de/en mit den Farben überein,
leere Eingaben werden sauber abgefangen.

## Umsetzung

Behoben: 1 (Balken als Grenzwerte benannt und erklärt), 2 (`gruen-neutral` ersetzt durch `zwei-indikatoren`, vierte
Beobachtung), 3 (Hinweis benennt die Fehlvorstellung), 4, 5, 6, 7, 8 (Flaschen A/B/C, Übung `flaschen`), 9
(`unbekannte-flasche` deutet Farbe, pH und Regler), 10, 11, 12, 13, 14, 15, 16, 18 (deutsche Wörter in EN).

Abgelehnt:

- 17: Der Knopf „Lösung“ gehört zur Vorlage; Fund in `docs/plan.md`.
- 18, Quellenlisten einklappen: Werte und Quelle bleiben beieinander sichtbar.
- Fachfrage Kernseifenlauge: bleibt „Lösung“ für die Fachprüfung offen.
