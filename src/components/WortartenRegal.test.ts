// Test des Wortarten-Regals: alle Modi mit vielen Seeds. Die Lösung besteht, falsche Antworten nicht, jede Meldung
// ist ein fertiger Text aus den Daten.
import { expect, test } from "vite-plus/test";
import { parse } from "yaml";
import meldungen from "../data/meldungen.yaml?raw";
import { lexikon, plaene } from "./Satzbaukasten.test.ts";
import { check, describe, generate, reason, solution, wrong, type Props } from "./WortartenRegal.ts";

const texte: { id: string; text: string }[] = parse(meldungen);
const basis = { ...lexikon, bauplaene: plaene, texte };
const fertig = (s: string | undefined) => {
  expect(s).toBeTruthy();
  expect(s).not.toMatch(/[{}]/);
  expect(s).not.toMatch(/^[a-z-]+\.[a-z0-9.-]+$/);
};
const alle = ["nomen", "artikel", "verb", "adjektiv", "pronomen", "adverb", "praeposition", "konjunktion"];
const faelle: Props[] = [
  { ...basis, modus: "wortart", faecher: ["nomen"], plaene: ["nominal"] },
  { ...basis, modus: "wortart", faecher: ["nomen", "artikel"], plaene: ["nominal", "adjektiv-attribut"] },
  { ...basis, modus: "wortart", faecher: alle, plaene: ["relativ", "verbunden-unter", "praep", "adverb"], anzahl: 6 },
  ...[
    "genus",
    "numerus",
    "kasus",
    "artikelart",
    "person",
    "finit",
    "stufe",
    "regiert",
    "lage",
    "pronomenart",
    "konjart",
    "das",
  ].map((frage): Props => ({
    ...basis,
    modus: "merkmal",
    frage,
    faecher: alle,
    plaene:
      frage === "lage"
        ? ["wechsel-wo", "wechsel-wohin"]
        : frage === "konjart"
          ? ["verbunden-neben", "verbunden-unter"]
          : frage === "pronomenart" || frage === "das"
            ? ["relativ", "demonstrativ", "begleiter", "personalpronomen"]
            : frage === "stufe"
              ? ["adjektiv-sein", "adjektiv-attribut"]
              : frage === "regiert"
                ? ["praep", "wechsel-wo"]
                : ["faelle", "konjugation"],
  })),
  ...["plural", "fall", "praepfall", "ersatz", "personalform", "steigerung", "konjunktion", "artikel"].map(
    (frage): Props => ({
      ...basis,
      modus: "bilden",
      frage,
      faecher: alle,
      plaene:
        frage === "steigerung"
          ? ["adjektiv-sein"]
          : frage === "konjunktion"
            ? ["verbunden-neben", "verbunden-unter"]
            : frage === "personalform"
              ? ["konjugation", "konjugation-besonders"]
              : frage === "praepfall"
                ? ["praep", "wechsel-wo", "wechsel-wohin"]
                : ["nominal", "faelle"],
    }),
  ),
];

test("jeder Modus: Lösung richtig, falsche Antwort falsch, Meldungen fertig", () => {
  for (const props of faelle) {
    for (let seed = 1; seed <= 150; seed++) {
      const task = generate(seed, props);
      const ort = `${props.modus} ${props.frage ?? ""} #${seed}`;
      expect(generate(seed, props), ort).toEqual(task);
      expect(check(task, solution(task)), ort).toBe(true);
      expect(check(task, wrong(task)), ort).toBe(false);
      fertig(reason(task, wrong(task), props));
      fertig(task.auftrag);
      for (const o of task.optionen) fertig(o.text);
      for (const f of task.faecher) fertig(f.text);
      const d = describe(task, props, "de");
      fertig(d.task);
      fertig(d.solution);
      if (props.modus === "bilden") {
        expect(task.optionen.length, ort).toBeGreaterThanOrEqual(2);
        for (const o of task.optionen) if (!task.loesung.includes(o.id)) fertig(reason(task, o.id, props));
      } else expect(task.markiert.length, ort).toBe(task.loesung.length);
      if (props.modus === "merkmal") for (const p of task.proben) fertig(p);
      // „Lösung zeigen“ nennt je Wort die ausgeführte Probe (Fable-Prüfung A11)
      if (props.modus !== "bilden") for (const l of task.loesungen) fertig(l);
    }
  }
}, 120_000);

test("Fächer: geschlossene sagen, wann sie aufgehen; „Noch kein Fach“ nur, solange nicht alle offen sind", () => {
  const eins = generate(1, faelle[0] as Props);
  expect(eins.faecher.find((f) => f.id === "rest")).toBeDefined();
  expect(eins.faecher.find((f) => f.id === "verb")?.hinweis).toContain("Kapitel 3");
  const voll = generate(1, faelle[2] as Props);
  expect(voll.faecher.find((f) => f.id === "rest")).toBeUndefined();
});

test("Meldung im Modus wortart: nennt, was am gewählten Fach nicht passt", () => {
  const props = faelle[0] as Props;
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    const antwort = task.loesung.map((l) => (l === "nomen" ? "rest" : "nomen"));
    const r = reason(task, antwort, props) ?? "";
    expect(r).toMatch(/kein Nomen|offenes Fach/);
  }
});

test("Form tippen: Lösung richtig, falsche Formen mit Meldung, Großschreibung eigens gemeldet", () => {
  for (const frage of ["plural", "fall", "ersatz", "personalform", "steigerung"]) {
    const props = { ...(faelle.find((p) => p.modus === "bilden" && p.frage === frage) as Props), tippen: true };
    for (let seed = 1; seed <= 80; seed++) {
      const task = generate(seed, props);
      expect(task.tippen).toBe(true);
      expect(check(task, ` ${solution(task) as string} `)).toBe(true);
      fertig(reason(task, "xyz", props));
      fertig(reason(task, "", props));
      const l = solution(task) as string;
      if (l !== l.toLowerCase()) expect(reason(task, l.toLowerCase(), props)).toMatch(/Großschreibung/);
    }
  }
});

test("Nachbar: Dativ und Akkusativ mit und ohne -n sind richtig", () => {
  const props = { ...(faelle.find((p) => p.modus === "bilden" && p.frage === "fall") as Props), tippen: true };
  let gefunden = 0;
  for (let seed = 1; seed <= 2000 && gefunden < 3; seed++) {
    const task = generate(seed, props);
    const l = solution(task) as string;
    if (!l.endsWith(" Nachbarn") || task.loesung.length < 2) continue;
    gefunden++;
    expect(check(task, l.replace(/n$/, ""))).toBe(true);
  }
  expect(gefunden).toBeGreaterThan(0);
});

test("Steigerung: Der Auftrag nennt die Stufe nicht, der Satz zeigt sie", () => {
  const props = faelle.find((p) => p.modus === "bilden" && p.frage === "steigerung") as Props;
  for (let seed = 1; seed <= 150; seed++) {
    const task = generate(seed, props);
    expect(task.auftrag).not.toMatch(/Komparativ|Superlativ/);
    const i = task.luecke[0] ?? -1;
    const zeigt = task.satz.woerter[i - 1]?.text === "am" || task.satz.woerter[i + 1]?.text === "als";
    expect(zeigt, task.auftrag).toBe(true);
    expect(task.loesung.join()).not.toMatch(/^am /);
  }
});

test("Konjunktionsart: nur Teilsätze mit mindestens drei Gliedern (sonst entscheidet die Probe nichts)", () => {
  const props = faelle.find((p) => p.frage === "konjart") as Props;
  for (let seed = 1; seed <= 150; seed++) {
    const task = generate(seed, props);
    const k = task.satz.woerter[task.markiert[0] ?? -1];
    const teil = task.satz.teilsaetze[task.satz.karten[k?.karte ?? -1]?.teilsatz ?? -1];
    expect(teil?.karten.filter((i) => task.satz.karten[i]?.rolle !== "konjunktion").length ?? 0).toBeGreaterThanOrEqual(
      3,
    );
  }
});
