# Quellen

## Die pH-Skala (C-05)

Alle abgerufen am 2026-12-23. Die Farbwörter folgen den Quellen. Die Farbtöne (`0xrrggbb` in
`src/data/indikatoren.yaml`) sind von uns für den Bildschirm angenähert und nicht gemessen. Je nach Hersteller und
Zubereitung weichen Farben ab.

### Universalindikator

- <https://en.wikipedia.org/wiki/Universal_indicator> (Wikitext abgerufen), Tabelle: „≤ 3 Red; 4–6 Orange or Yellow;
  7 Green; 8–10 Blue; ≥ 11 Indigo or Violet“.
- <https://de.wikipedia.org/wiki/Universalindikator> (Wikitext abgerufen), Tabelle „für einen typischen
  Universalindikator“: „< 3 Rot; 3–6 Orange/Gelb; 7 Grün; 8–11 Türkis; > 11 Dunkelblau“.

Unsere Wahl, wo die Quellen Spannen nennen oder abweichen:

| pH | Farbwort | Grund |
|---|---|---|
| 0–3 | rot | bei pH 3 nennt de „Orange/Gelb“, en „Red“; wir folgen en |
| 4, 5, 6 | orange, gelborange, gelb | beide nennen nur „Orange/Gelb“; die Stufen sind unsere Aufteilung |
| 7 | grün | beide |
| 8–10 | blau | en; de nennt „Türkis“ |
| 11 | blauviolett | Übergang zwischen „Indigo or Violet“ und „Dunkelblau“ |
| 12–14 | violett | en |

### Rotkohlsaft

- <https://www.compoundchem.com/2017/05/18/red-cabbage/>, Grafik „Making an Indicator from Red Cabbage“ (Andy
  Brunning, CC BY-NC-ND). Sie zeigt je pH-Wert von 0 bis 14 einen Farbkreis. Wir übernehmen weder Bild noch Datei, nur
  die Beobachtung, welche Farbe bei welchem pH-Wert steht. Die Farbwörter sind unsere Benennung der Kreise. Die
  Bildunterschrift der Grafik ist gröber: „Red (pH <3), Violet (pH 4–7), Blue (pH 7–8), Yellow green (pH >8)“.
- Gegenprobe: <https://nanoscience.unibas.ch/fileadmin/user_upload/nanoscience/07_Outreach/Experimente_und_Basteleien/Anleitungen_PDF/anleitung_rotkohl_pro.pdf>
  (Universität Basel): „Bei einem pH-Wert von 6 bis 7 ist Cyanidin violett. Bei niedrigeren pH-Werten ist Cyanidin
  rot, bei höheren pH-Werten blau und schliesslich grün.“
- Gegenprobe: <https://de.wikipedia.org/wiki/Universalindikator>: im Sauren rot, im schwach Basischen blau und grün, im
  stark Basischen gelb.

Die Universität Bayreuth (Methodenbaustein 32) erhält mit Haushaltsstoffen nur Rot-, Violett- und Blautöne: Grün und
Gelb brauchen stark alkalische Lösungen. Seiten sollten sie nicht für Haushaltsversuche versprechen.

### Haushaltsstoffe

| Stoff | Wert | Quelle |
|---|---|---|
| Zitronensaft | 2,4 | <https://de.wikipedia.org/wiki/PH-Wert>, Beispieltabelle |
| Seifenlauge | 9 bis 10 | ebenda, Eintrag „Seife“ |
| Magensäure (nüchterner Magen) | 1,0 bis 1,5 | <https://de.wikipedia.org/wiki/PH-Wert>, Beispieltabelle |
| Essig | 2,5 | ebenda |
| Milch | 6,5 | ebenda |
| Apfelsaft 3,5, Kaffee 5, Tee 5,5, Regen 5,6, saure Milch 4,5, Mineralwasser 6, Blut 7,4, Pankreassaft 8,3, Haushaltsammoniak 11,5, Bleichmittel 12,5 | wie links | <https://de.wikipedia.org/wiki/PH-Wert>, Beispieltabelle (`src/data/loesungen.yaml`) |
| Leitungswasser | 6,5 bis 9,5 | <https://www.gesetze-im-internet.de/trinkwv_2023/anlage_3.html>: „≥ 6,5 und ≤ 9,5“ (Grenzwerte, keine Messung) |

Die Seiten zu pH-Wert und Trinkwasserverordnung wurden über ein Abrufwerkzeug gelesen, das Auszüge zurückgibt. Magensäure, Essig und Milch: Wikitext der Seite pH-Wert direkt abgerufen (2026-12-23).

### Sicherheit und Heimversuch (Seite `indikatoren`)

Abgerufen 2026-12-23.

- Reiniger nie mischen (Chlorreiniger mit sauren Reinigern: Chlorgas): <https://gesund.bund.de/chemikalien-im-haushalt>.
- Kernseife ergibt ein leicht basisches Milieu; Waschlotionen sind oft auf pH um 5 eingestellt: <https://de.wikipedia.org/wiki/PH-Wert>. pH-neutrale Flüssigseifen: <https://de.wikipedia.org/wiki/Seife>.
- Rotkohlfarben im Heimversuch: aus der Farbzuordnung oben abgeleitet, nicht selbst ausprobiert.

### Abweichungen vom Mockup

- Universalindikator: pH 2 und 3 rot (Mockup orange), pH 6 gelb (gelbgrün), pH 8 und 9 blau (blaugrün), pH 11
  blauviolett (blau).
- Rotkohlsaft: pH 2 hellrot (rot), pH 3 rosa (rot), pH 4 rosaviolett (rosa), pH 5 violett (rosaviolett), pH 7 violett
  (violett, Farbton bläulicher), pH 12 gelb (gelbgrün).

## Recherche zum Kapitel

Alle geöffnet am 2026-12-23. Wir übernehmen Fakten, keine Sätze. Wikipedia: CC BY-SA 4.0.

| Aussage | Quelle |
|---|---|
| Bausteine, Wortlaut, Voraussetzungen | <https://lernapps.net/apps/map/chemie.json>, Seiten `c/ph-wert-deuten/` und `c/ionen-in-sauren-und-alkalischen-loesungen/` |
| „pH-Wert von Lösungen“ gehört zu Stoffen und Teilchen | [KMK-Bildungsstandards Chemie MSA](https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2024/2024_06_13-WeBiS_Chemie_MSA.pdf) |
| unter 7 sauer, 7 neutral, über 7 alkalisch (25 °C); pH-Werte von Lösungen aus Alltag und Labor; Ionenprodukt 10⁻¹⁴ | <https://de.wikipedia.org/wiki/PH-Wert>, <https://en.wikipedia.org/wiki/PH> |
| Neutral heißt gleich viele H⁺ (H₃O⁺) und OH⁻; reines Wasser enthält beide; 10⁻⁷ mol/L | <https://de.wikipedia.org/wiki/Oxonium>, <https://de.wikipedia.org/wiki/PH-Wert> |
| Name Oxonium (nicht Hydronium) | <https://en.wikipedia.org/wiki/Hydronium>, <https://de.wikipedia.org/wiki/Oxonium> |
| Säuren bilden in Wasser H₃O⁺; gelöste Säuren leiten Strom | <https://de.wikipedia.org/wiki/S%C3%A4uren> |
| Alkalische Lösungen enthalten OH⁻; Natriumhydroxid zerfällt in Wasser in Ionen | <https://de.wikipedia.org/wiki/Basen_(Chemie)>, <https://de.wikipedia.org/wiki/Natronlauge> |
| Gelöste Säuren, Basen und Salze leiten als Elektrolyte | <https://de.wikipedia.org/wiki/Elektrolyt> |
| Verdünnungsreihe mit Salzsäure in Zehnerschritten; nahe 7 ändert sich nichts mehr, über 7 kommt man nicht | [Fortbildung Baden-Württemberg, K. Wiese (ZSL), CC BY-SA](https://lehrerfortbildung-bw.de/u_matnatech/chemie/gym/bp2016/fb8/5_lf/3_sb/4_auto/) |
| Starke Säuren liegen verdünnt vollständig als Ionen vor | <https://de.wikipedia.org/wiki/PH-Wert>, Abschnitt „Sehr starke Säuren“ |
| Zuckerwasser leitet praktisch nicht, weil Zucker keine Ionen bildet (Lampe aus) | [LibreTexts, Brown u. a., 4.1 „General Properties of Aqueous Solutions“](https://chem.libretexts.org/Bookshelves/General_Chemistry/Map%3A_Chemistry_-_The_Central_Science_(Brown_et_al.)/04%3A_Reactions_in_Aqueous_Solution/4.01%3A_General_Properties_of_Aqueous_Solutions): Saccharose ist ein Nichtelektrolyt und leitet praktisch nicht |
| Chlorwasserstoff ist ein Gas, seine wässrige Lösung heißt Salzsäure; Natriumhydroxid ist ein weißer Feststoff, seine wässrige Lösung heißt Natronlauge | <https://de.wikipedia.org/wiki/Chlorwasserstoff>, <https://de.wikipedia.org/wiki/Natriumhydroxid> |

## Fehlvorstellungen

- Belegt, [Unterrichtsmaterial „Säure – Base“, Universität Duisburg-Essen (Walpuski, Sumfleth, Rumann)](https://www.uni-due.de/imperia/md/content/chemiedidaktik/ag-sumfleth/lehrerheft_2012_saeure_base.pdf): nur Säuren sind gefährlich; der pH-Wert misst die Gefährlichkeit von Säuren; Säuren haben einen hohen pH-Wert.
- Aus regeln.md: Stoff „verschwindet“ beim Lösen; Ebenen werden vermischt.
- Annahmen (guess), nicht an einer gelesenen Quelle belegt: grün heißt immer neutral; neutrales Wasser hat keine Ionen; wer Strom leitet, ist sauer; Verdünnen senkt den pH-Wert einer Säure oder führt über 7 hinaus; Säure schwimmt als ganzes Molekül in der Lösung; man darf kosten.

## Gefahren

Belegt wird nur mit Sicherheitsdatenblättern, ECHA oder der RiSU (regeln.md, Nachtrag 2). Gelesen am 2026-12-23:
[RiSU, KMK, Beschluss vom 09.09.1994 i. d. F. vom 21.09.2023](https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1994/1994_09_09-Sicherheit-im-Unterricht.pdf).

| Aussage in der App | Stelle in der RiSU |
|---|---|
| Unbekannte Stoffe nie kosten | I – 3 und II – 1.9: Geschmacksproben verboten |
| Schutzbrille bei reizenden oder ätzenden Stoffen | I – 3 und Hinweise zum Augenschutz |
| Auch Laugen mit Schutzbrille und Sorgfalt anwenden | I – 3.11.2 (Augenschutz bei reizenden oder ätzenden Gefahrstoffen) |
| Konzentrierte Salzsäure ist eine starke Säure mit hoher Gefahr | I – 3.4.3 |
| Konzentrierte Säuren oder Laugen beim Verdünnen ins Wasser gießen, nicht umgekehrt | II – 1.9 Nr. 4 und II – 2.1 |

Nicht belegt und deshalb nicht in der App: Piktogramme und H-Sätze für die gezeigten Lösungen. ECHA (HTTP 403) und ein
Hersteller-Sicherheitsdatenblatt (Carl Roth, HTTP 403) waren nicht offen. **Offen für den PR:** Einstufung verdünnter
Salzsäure und Natronlauge (Gefahrzeichen) ungeprüft; die Versuche zeigen nur die Schutzbrille.
