/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import { parse } from "yaml";
import { generate } from "../../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import { Localized } from "../../node_modules/@lernapps/app-templates/runtime/explainer/expression.ts";
import { Fraction } from "../../node_modules/@lernapps/app-templates/runtime/explainer/fraction.ts";
import { naivNaeher, naivZehnfach } from "./Aufgaben.ts";

const SEEDS = 67;
const dateien = import.meta.glob<string>("../{data,loesungen}/*.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});
const lies = (pfad: string) => parse(dateien[`../${pfad}`]!);

function aufgabe(seite: string, id: string) {
  const bloecke = lies(`loesungen/${seite}.yaml`).blocks.flatMap((b: { blocks?: unknown[] }) => b.blocks ?? [b]);
  return bloecke.find((b: { id?: string }) => b.id === id);
}

/** Anteil falscher naiver Antworten und Anteil der häufigsten richtigen Antwort. */
function quoten(richtig: string[], naiv: string[]) {
  const falsch = naiv.filter((n, i) => n !== richtig[i]).length / richtig.length;
  const haeufigste = Math.max(...richtig.map((r) => richtig.filter((x) => x === r).length)) / richtig.length;
  return { falsch, haeufigste };
}

describe("welche-naeher", () => {
  const spec = aufgabe("ph-wert", "welche-naeher");
  const data = { loesungen: lies("data/loesungen.yaml") };
  const tasks = Array.from({ length: SEEDS }, (_, seed) => generate(spec, seed, data));
  const l = tasks.map((t) => ["a", "b", "c", "d"].map((n) => einfach(t.values[n]) as { name: string; ph: number }));
  const richtig = tasks.map((t) => JSON.stringify(einfach(t.answer)));

  for (const [art, loeser] of Object.entries(naivNaeher)) {
    it(`naiv (${art}) liegt meist falsch`, () => {
      const q = quoten(
        richtig,
        l.map((liste) => JSON.stringify(loeser(liste))),
      );
      expect(q.falsch).toBeGreaterThanOrEqual(0.7);
      expect(q.haeufigste).toBeLessThanOrEqual(0.3);
    });
  }
});

describe("zehnfach", () => {
  const spec = aufgabe("verduennen", "zehnfach");
  const data = { verduennungen: lies("data/verduennungen.yaml") };
  const tasks = Array.from({ length: SEEDS }, (_, seed) => generate(spec, seed, data));
  const gezogen = tasks.map((t) => ({
    ph: (einfach(t.values["s"]) as { ph: number }).ph,
    k: einfach(t.values["k"]) as number,
  }));
  const richtig = tasks.map((t) => String(einfach(t.answer)));

  for (const [art, loeser] of Object.entries(naivZehnfach)) {
    it(`naiv (${art}) liegt meist falsch`, () => {
      const q = quoten(
        richtig,
        gezogen.map((g) => String(loeser(g.ph, g.k))),
      );
      expect(q.falsch).toBeGreaterThanOrEqual(0.7);
      expect(q.haeufigste).toBeLessThanOrEqual(0.3);
    });
  }
});

/** Werte der Laufzeit als einfache Werte: Brüche als Zahl, Sprachtexte deutsch. */
function einfach(v: unknown): unknown {
  if (v instanceof Fraction) return v.toNumber();
  if (v instanceof Localized) return v.in("de");
  if (Array.isArray(v)) return v.map(einfach);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, w]) => [k, einfach(w)]));
  return v;
}
