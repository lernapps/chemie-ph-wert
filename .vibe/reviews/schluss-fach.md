# Fachliche Schlussprüfung (2026-12-23, Stand 3c5737d)

Chemie de/en, Sicherheit, Quellen, Bildrechte. Kein Code geändert, nichts committet. Kein schwerer Chemiefehler gefunden.

## Hoch

1. **Falscher Beleg (docs/quellen.md, Gefahren):** „Hypochlorit (Chlorreiniger) setzt in saurem Milieu Chlor frei | II – 2“.
   RiSU II – 2.5 sagt das nicht: Dort steht, dass Hypochlorit- und **Bromid**-Lösung im sauren Milieu **Bromwasser** ergeben.
   Auch sonst nennt die RiSU Chlorreiniger nirgends (Volltextsuche). Vorschlag: Zeile streichen; der App-Satz „Reiniger nie
   mischen“ ist durch gesund.bund.de belegt (geprüft: Chlorreiniger + saure Reiniger → Chlorgas).
2. **Verdünnen, Sicherheit (verduennen.yaml, Definition und Glossar):** „Wasser zu einer Lösung geben“ lehrt für Säuren und
   Laugen die falsche Reihenfolge. RiSU II – 1.9 Nr. 4: konzentrierte Säuren oder Laugen **ins Wasser** gießen, nicht umgekehrt.
   Vorschlag: „Die Lösung mit mehr Wasser mischen“ / “to mix a solution with more water”, dazu ein Satz: „Beim Verdünnen von
   starken Säuren und Laugen gilt: erst das Wasser, dann die Säure oder Lauge hinein.“

## Mittel

3. **Schwacher Beleg:** „Auch Laugen mit Schutzbrille und Sorgfalt | II – 7.7“ steht im Abschnitt Bildende Kunst
   (Ätztechniken für Druckplatten). Vorschlag: I – 3.11.2 (Augenschutz bei reizenden oder ätzenden Gefahrstoffen) zitieren.
4. **Verdünnungsversuch idealisiert (verduennen, Glas 3 „grün“):** pH nahe 7 gibt es nur mit CO₂-freiem Wasser. Normales
   Wasser an der Luft liegt bei etwa 5,6 (Indikator gelb), Leitungswasser puffert (so auch die zitierte Fortbildung BW).
   Vorschlag: „mit frisch abgekochtem destilliertem Wasser“ oder „im Modell“ ergänzen.

## Niedrig

5. „Natriumhydroxid (NaOH) zerfällt in Wasser in seine Ionen“: NaOH besteht schon aus Ionen. Vorschlag: „Im Feststoff
   Natriumhydroxid stecken schon Ionen; im Wasser trennen sie sich.“ / “… already consists of ions; in water they separate.”
6. `welche-naeher` nennt Milch, saure Milch und Blut „Lösung“ (sie sind trüb, keine echten Lösungen). Vorschlag:
   „Welche Flüssigkeit …“ / “Which liquid …”.
7. `lampe-salzwasser`: „Salz scharf schmeckt“ → „salzig“ / “salty” statt “sharp”.
8. `teilchen-zuordnen`: ausgedachte Zahlen widersprechen dem Ionenprodukt (200·2, 300·300, 50·400 ungleich). Als
   „ausgedacht“ gekennzeichnet; Vorschlag nur, falls #426 daran anknüpft.
9. docs/quellen.md: „Zuckerwasser leitet nicht“ steht als Annahme (guess). Fachlich richtig (Saccharose bildet keine Ionen);
   im Artikel Elektrolyt nicht belegt. Beleg nachtragen oder im PR nennen.

## Geprüft und in Ordnung

- Geöffnet (HTTP 200) und Belege stichprobenartig im Text gefunden: Wikipedia pH-Wert (alle Werte der Beispieltabelle wie in
  src/data), Universalindikator de/en (Farbtabellen), Oxonium, Säuren, Basen, Natronlauge, Seife; gesund.bund.de; Uni Basel;
  compoundchem (CC BY-NC-ND, nur Fakten genutzt); KMK-MSA („pH-Wert von Lösungen“); Uni Duisburg-Essen (zwei
  Fehlvorstellungen, Autoren); Fortbildung BW; Karte (Wortlaut, Voraussetzungen); RiSU (I – 3, II – 1.9, I – 3.4.3).
- Rechnungen: pH-Schritte, 10ⁿ-Satz am Regler, Verdünnungsgeneratoren, Teilchenbilder ladungsneutral; de und en inhaltlich
  gleich. Schreibweisen nach regeln.md; keine Klassenstufe in src.
- Bildrechte: Bilder sind selbst gezeichnetes SVG; keine Bild-, Ton- oder Schriftdateien in src. ISO 7010 M004 (einziges
  gezeigtes Zeichen) auf Commons gemeinfrei bzw. CC0. LICENSE MIT, Copyright wie verlangt.

## Ungeprüft

- gesetze-im-internet.de (TrinkwV Anlage 3): Verbindung zurückgesetzt, WebFetch 503. 6,5 bis 9,5 nur über Wikipedia bestätigt.
- Commons-Lizenz von M009 und den GHS-Zeichen (HTTP 429); in der App nicht angezeigt.
- ECHA/Sicherheitsdatenblätter, Gefahrzeichen der Lösungen (wie in quellen.md offen); RSC, Uni Jena, EUR-Lex.
- Sources `en.wikipedia` PH und Hydronium sowie Elektrolyt nur geöffnet, nicht zeilenweise geprüft.
- Heimversuch und Laborfarben nicht real ausprobiert. Lizenzen der npm-Abhängigkeiten, Screenreader, Dunkelmodus,
  Darstellung außer den zwei Teilchenbildern (aus vorhandenem dist, 390 px) und zwei Screenshots.

## Umsetzung

Behoben: 1 (Zeile gestrichen), 2 (neue Definition „mit mehr Wasser mischen“, Sicherheitskasten nach RiSU II – 1.9 Nr. 4),
3 (Beleg I – 3.11.2), 4 (frisch abgekochtes destilliertes Wasser genannt), 5, 6, 7, 8 (gleiches Ionenprodukt), 9
(Beleg LibreTexts: Saccharose ist Nichtelektrolyt).
