// Naive Löser für die generierten Aufgaben (regeln.md, §4): wie jemand antwortet, der die Seite nicht kennt.
// Aufgaben.test.ts prüft über 67 Seeds, dass sie meist falsch liegen.

/** welche-naeher: die Lösung mit der größten Zahl, oder die zuerst genannte. */
export const naivNaeher = {
  groesste: (l: { name: string; ph: number }[]) => l.reduce((a, b) => (b.ph > a.ph ? b : a)).name,
  erste: (l: { name: string }[]) => l[0]!.name,
};

/** zehnfach: die größte Zahl der Aufgabe, oder die zuerst genannte (beides der Ausgangswert oder die Schritte). */
export const naivZehnfach = {
  groesste: (ph: number, k: number) => Math.max(ph, k),
  erste: (ph: number) => ph,
};
