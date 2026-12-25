// Die Logik von WortartenRegal.vue (eigene Komponente von E01 Wortarten, lernapps/deutsch-wortarten).
// Ein Satz aus dem Satzbaukasten (K-15) liegt als Reihe von Wortkarten vor dem Regal. Modus `wortart`: markierte
// Karten in die offenen Fächer legen. Modus `merkmal`: für markierte Wörter ein Merkmal bestimmen. Modus `bilden`:
// die Form wählen, die in eine Lücke passt. check vergleicht mit den Lösungsangaben des Satzes.
import {
  falsch,
  gruppeInFall,
  haupt,
  type Kasus,
  nomenForm,
  praesens,
  type Satz,
  varianten,
  type Wort,
  WORTARTEN,
  zufall,
} from "./Satzbaukasten.ts";
import {
  artikelVon,
  type Daten,
  fallEindeutig,
  finitVon,
  fragbar,
  gruppenIndizes,
  gruppeVon,
  ichDu,
  lexikon,
  mische,
  satzFuer,
  subjektVon,
  text,
  unsinnSteigerung,
} from "./Wortarten.ts";

export interface Props extends Daten {
  /** wortart, merkmal oder bilden. */
  modus: string;
  /** Die offenen Fächer (Wortarten). */
  faecher: string[];
  /** Welche Wortarten markiert werden dürfen; ohne: alle. */
  markieren?: string[] | undefined;
  /** Merkmal oder Form (Modus merkmal und bilden). */
  frage?: string | undefined;
  /** Höchstens so viele markierte Wörter (im Modus wortart: alle Wörter der offenen Fächer und so viele andere). */
  anzahl?: number | undefined;
  /** Den Satz klein schreiben, damit die Großschreibung das Nomen nicht verrät. */
  klein?: boolean | undefined;
  /** Modus bilden: Das Kind tippt die Form, statt sie zu wählen. */
  tippen?: boolean | undefined;
}
export type Option = { id: string; text: string };
export type Fach = { id: string; text: string; offen: boolean; hinweis: string; seite: "links" | "rechts" | "rest" };
export interface Task {
  modus: string;
  /** Modus bilden: Die Form wird getippt. */
  tippen: boolean;
  /** Der Satz wird klein geschrieben gezeigt. */
  klein: boolean;
  frage: string;
  satz: Satz;
  markiert: number[];
  /** Modus bilden: die Wörter, an deren Stelle die Lücke steht. */
  luecke: number[];
  auftrag: string;
  faecher: Fach[];
  optionen: Option[];
  /** Je markiertem Wort das Fach oder der Wert; im Modus bilden die erlaubten Formen. */
  loesung: string[];
  /** Modus merkmal: je markiertem Wort die Probe als Text. Modus bilden: je Option, warum sie nicht passt. */
  proben: string[];
  gruende: Record<string, string>;
  /** Je markiertem Wort die ausgeführte Probe mit ihrem Ergebnis, für „Lösung zeigen“. */
  loesungen: string[];
}
/** wortart und merkmal: je markiertem Wort ein Fach oder Wert ("" = noch keins); bilden: die gewählte Form. */
export type Answer = string[] | string;

const LINKS = ["nomen", "artikel", "verb", "adjektiv", "pronomen"];
const WERTE: Record<string, string[]> = {
  genus: ["m", "f", "n"],
  numerus: ["sg", "pl"],
  kasus: ["nom", "gen", "dat", "akk"],
  artikelart: ["bestimmt", "unbestimmt"],
  person: ["1.sg", "2.sg", "3.sg", "1.pl", "2.pl", "3.pl"],
  finit: ["finit", "infinit"],
  stufe: ["positiv", "komparativ", "superlativ"],
  regiert: ["akk", "dat", "gen"],
  lage: ["wo", "wohin"],
  pronomenart: ["personal", "possessiv", "demonstrativ", "relativ"],
  konjart: ["nebenordnend", "unterordnend"],
  das: ["artikel", "demonstrativ", "relativ"],
};
const FRAGE: Record<string, string> = { nom: "Wer oder was", dat: "Wem", akk: "Wen oder was", gen: "Wessen" };

/** Der Wert eines Merkmals an einem Wort, oder undefined, wenn das Merkmal an ihm nichts entscheidet. */
function wert(frage: string, w: Wort, satz: Satz, d: Props): string | undefined {
  const m = w.merkmale;
  if (!fragbar(w)) return undefined;
  const lex = lexikon(d);
  switch (frage) {
    case "genus":
      return w.wortart === "nomen" ? lex.nomen.find((n) => n.id === w.lex)?.genus : undefined;
    case "numerus": {
      // nur wenn Singular und Plural in diesem Fall verschieden aussehen (nicht: der Lehrer – die Lehrer)
      const n = lex.nomen.find((x) => x.id === w.lex);
      const k = m.kasus ?? "nom";
      if (w.wortart !== "nomen" || !n?.plural) return undefined;
      return nomenForm(n, k, "sg") !== nomenForm(n, k, "pl") ? m.numerus : undefined;
    }
    case "kasus":
      return w.wortart === "nomen" && fallEindeutig(satz, w, lex) ? m.kasus : undefined;
    case "artikelart":
      return w.wortart === "artikel" ? m.artikelart : undefined;
    case "person":
      return w.wortart === "verb" && m.finit ? `${m.person}.${m.numerus}` : undefined;
    case "finit":
      return w.wortart === "verb" ? (m.finit ? "finit" : "infinit") : undefined;
    case "stufe":
      return w.wortart === "adjektiv" ? m.stufe : undefined;
    case "regiert":
      return w.wortart === "praeposition" ? m.regiert : undefined;
    case "lage":
      return w.wortart === "praeposition" ? m.lage : undefined;
    case "pronomenart":
      return w.wortart === "pronomen" ? m.pronomenart : undefined;
    case "konjart": {
      if (w.wortart !== "konjunktion") return undefined;
      // nur wenn der Teilsatz danach drei Glieder hat: Sonst steht das Verb an zweiter Stelle und am Ende zugleich
      const teil = satz.teilsaetze[satz.karten[w.karte]?.teilsatz ?? -1];
      if (!teil || teil.karten.filter((i) => satz.karten[i]?.rolle !== "konjunktion").length < 3) return undefined;
      return m.konjart;
    }
    case "das": {
      if (!["das", "die", "der"].includes(w.text.toLowerCase())) return undefined;
      if (w.wortart === "artikel") return "artikel";
      // „den Babys, die Tanten suchen“: Folgt ein Nomen ohne Artikel, sähe das Pronomen wie ein Artikel aus
      if (satz.woerter[w.i + 1]?.wortart === "nomen") return undefined;
      return w.wortart === "pronomen" && m.pronomenart !== "personal" ? m.pronomenart : undefined;
    }
  }
  return undefined;
}

/** Die Probe für ein Wort und ein Merkmal, als Text. */
function probe(frage: string, w: Wort, satz: Satz, d: Props): string {
  const lex = lexikon(d);
  const werte: Record<string, string> = { wort: w.text, grund: w.grund };
  if (frage === "genus") werte["artikel"] = artikelVon(lex, w);
  if (frage === "numerus") {
    const n = lex.nomen.find((x) => x.id === w.lex);
    werte["artikel"] = w.merkmale.numerus === "pl" ? artikelVon(lex, w) : "die";
    werte["form"] = (w.merkmale.numerus === "pl" ? n?.grund : n?.plural) ?? w.text;
  }
  if (frage === "kasus") {
    const k = satz.karten[w.karte];
    werte["gruppe"] = gruppeVon(satz, w);
    const praep = k?.woerter.map((i) => satz.woerter[i]).find((x) => x?.wortart === "praeposition");
    if (
      praep &&
      !praep.extra?.["ohneFach"] &&
      k?.woerter[0] === praep.i &&
      w === satz.woerter[k.woerter.find((i) => satz.woerter[i]?.wortart === "nomen") ?? -1]
    ) {
      werte["praep"] = praep.text;
      return text(d, "probe.kasus-praep", werte);
    }
    const erstesNomen = k?.woerter.map((i) => satz.woerter[i]).find((x) => x?.wortart === "nomen");
    if (erstesNomen && erstesNomen !== w) return text(d, "probe.kasus-gen", werte);
    werte["frage"] = FRAGE[w.merkmale.kasus ?? "nom"] ?? "";
    werte["verb"] = finitVon(satz, w)?.text.toLowerCase() ?? "";
    return text(d, "probe.kasus", werte);
  }
  if (frage === "person") {
    werte["gruppe"] = subjektVon(satz, w);
    const subjekt = satz.woerter.find(
      (x) =>
        satz.karten[x.karte]?.rolle === "subjekt" && satz.karten[x.karte]?.teilsatz === satz.karten[w.karte]?.teilsatz,
    );
    if (subjekt?.wortart === "pronomen" && subjekt.merkmale.pronomenart === "personal")
      return text(d, "probe.person-pronomen", werte);
  }
  if (frage === "stufe") {
    const a = lex.adjektive.find((x) => x.id === w.lex);
    werte["komp"] = haupt(a?.komp ?? "");
    werte["sup"] = haupt(a?.sup ?? "");
  }
  if (frage === "regiert") {
    const nomen = satz.woerter.find((x) => x.karte === w.karte && x.wortart === "nomen");
    werte["gruppe"] = nomen ? gruppeVon(satz, nomen) : "";
  }
  if (frage === "konjart") {
    const k = satz.karten[w.karte];
    const t = satz.teilsaetze[k?.teilsatz ?? 0];
    werte["verb"] = t ? (satz.woerter[t.finit]?.text ?? "") : "";
  }
  if (frage === "das") {
    const w0 = w.text.toLowerCase();
    const endung = { der: "er", die: "e", das: "es", den: "en", dem: "em" }[w0] ?? "es";
    werte["dieser"] = `dies${endung}`;
    werte["welcher"] = `welch${endung}`;
  }
  return text(d, `probe.${frage}`, werte);
}

/** Ein Wort, wie der Satz es zeigt (klein, wenn die Aufgabe klein schreibt). */
const zeige = (w: Wort, t: Task) => (t.klein ? w.text.toLowerCase() : w.text);

/** Die Probe für die Wortart eines Wortes, ausgeführt, mit ihrem Ergebnis. */
function ausgefuehrt(w: Wort, satz: Satz, d: Props, wort: string): string {
  const lex = lexikon(d);
  const werte: Record<string, string> = { wort, grund: w.grund };
  // Artikelprobe wie auf der Seite „Nomen finden“: das Wort, wie es im Satz steht; im Plural „die“
  if (w.wortart === "nomen") {
    const pl = w.merkmale.numerus === "pl";
    werte["artikel"] = pl ? "die" : artikelVon(lex, w);
    const nomen = lex.nomen.find((x) => x.id === w.lex);
    werte["grund"] = pl ? haupt(nomen?.plural ?? w.text) : w.grund;
  }
  if (w.wortart === "verb") Object.assign(werte, ichDu(lex, w));
  if (w.wortart === "adjektiv") {
    const a = lex.adjektive.find((x) => x.id === w.lex);
    Object.assign(werte, { komp: haupt(a?.komp ?? ""), sup: haupt(a?.sup ?? "") });
  }
  if (w.wortart === "artikel" || w.wortart === "praeposition") {
    const nomen = satz.woerter.find((x) => x.i > w.i && x.karte === w.karte && x.wortart === "nomen");
    werte["gruppe"] = nomen ? zeigeText(satz, w.i, nomen.i) : "";
    werte["nomen"] = nomen ? zeige1(nomen.text, satz) : "";
  }
  if (w.wortart === "pronomen") werte["art"] = text(d, `wert.${w.merkmale.pronomenart ?? "personal"}`);
  return text(d, `loesung.${w.wortart}`, werte);
}
const zeige1 = (t: string, _satz: Satz) => t;
const zeigeText = (satz: Satz, von: number, bis: number) =>
  satz.woerter
    .slice(von + 1, bis + 1)
    .map((x) => x.text)
    .join(" ");

function faecherFuer(d: Props): Fach[] {
  const alleOffen = WORTARTEN.every((w) => d.faecher.includes(w));
  const r: Fach[] = WORTARTEN.map((w) => ({
    id: w,
    text: text(d, `wortart.${w}`),
    offen: d.faecher.includes(w),
    hinweis: d.faecher.includes(w) ? "" : text(d, `kapitel.${w}`),
    seite: LINKS.includes(w) ? "links" : "rechts",
  }));
  if (!alleOffen) r.push({ id: "rest", text: text(d, "wortart.rest"), offen: true, hinweis: "", seite: "rest" });
  return r;
}

/** Wählt bis zu `anzahl` Wörter, möglichst verschiedener Arten (nach `art`). */
function auswaehlen(ws: Wort[], anzahl: number, seed: number, art: (w: Wort) => string): Wort[] {
  const gemischt = mische(ws, seed);
  const r: Wort[] = [];
  const arten = new Set<string>();
  for (const w of gemischt)
    if (r.length < anzahl && !arten.has(art(w))) {
      r.push(w);
      arten.add(art(w));
    }
  for (const w of gemischt) if (r.length < anzahl && !r.includes(w)) r.push(w);
  return r.sort((a, b) => a.i - b.i);
}

export function generate(seed: number, d: Props): Task {
  for (let versuch = 0; versuch < 60; versuch++) {
    const satz = satzFuer(seed + versuch * 1013, d);
    const task =
      d.modus === "wortart"
        ? wortartAufgabe(satz, seed, d)
        : d.modus === "merkmal"
          ? merkmalAufgabe(satz, seed, d)
          : bildenAufgabe(satz, seed, d);
    if (task) return task;
  }
  throw new Error(`WortartenRegal: keine Aufgabe für ${d.modus} ${d.frage ?? ""}`);
}

function basis(satz: Satz, d: Props, auftrag: string): Task {
  return {
    modus: d.modus,
    tippen: d.tippen === true,
    klein: d.klein === true,
    frage: d.frage ?? "",
    satz,
    markiert: [],
    luecke: [],
    auftrag,
    faecher: faecherFuer(d),
    optionen: [],
    loesung: [],
    proben: [],
    gruende: {},
    loesungen: [],
  };
}

function wortartAufgabe(satz: Satz, seed: number, d: Props): Task | undefined {
  const markieren = d.markieren ?? WORTARTEN;
  const ws = satz.woerter.filter((w) => fragbar(w) && markieren.includes(w.wortart));
  if (!ws.some((w) => d.faecher.includes(w.wortart))) return undefined;
  // alle Wörter der offenen Fächer (bei vielen eine bunte Auswahl), dazu andere, bis `anzahl` erreicht ist
  const anzahl = d.anzahl ?? 4;
  const alleOffen = ws.filter((w) => d.faecher.includes(w.wortart));
  const offen = alleOffen.length > anzahl ? auswaehlen(alleOffen, anzahl, seed, (w) => w.wortart) : alleOffen;
  const andere = auswaehlen(
    ws.filter((w) => !d.faecher.includes(w.wortart)),
    Math.max(alleOffen.length > anzahl ? 0 : 1, anzahl - offen.length),
    seed,
    (w) => w.wortart,
  );
  const gewaehlt = [...offen, ...andere].sort((a, b) => a.i - b.i);
  if (offen.length === 0) return undefined;
  const t = basis(satz, d, text(d, "auftrag.wortart"));
  t.markiert = gewaehlt.map((w) => w.i);
  t.loesung = gewaehlt.map((w) => (d.faecher.includes(w.wortart) ? w.wortart : "rest"));
  t.proben = gewaehlt.map((w) => text(d, `pruefe.${w.wortart}`, { wort: zeige(w, t) }));
  t.loesungen = gewaehlt.map((w) =>
    d.faecher.includes(w.wortart)
      ? ausgefuehrt(w, satz, d, zeige(w, t))
      : text(d, "loesung.rest", { wort: zeige(w, t), fach: text(d, `wortart.${w.wortart}`) }),
  );
  return t;
}

function merkmalAufgabe(satz: Satz, seed: number, d: Props): Task | undefined {
  const frage = d.frage ?? "genus";
  const ws = satz.woerter.filter((w) => wert(frage, w, satz, d) !== undefined);
  if (ws.length === 0) return undefined;
  const gewaehlt = auswaehlen(ws, d.anzahl ?? 3, seed, (w) => wert(frage, w, satz, d) ?? "");
  const t = basis(satz, d, text(d, `auftrag.${frage}`));
  t.markiert = gewaehlt.map((w) => w.i);
  t.loesung = gewaehlt.map((w) => wert(frage, w, satz, d) ?? "");
  const nie = (v: string) =>
    frage === "pronomenart" &&
    ((v === "relativ" && !d.plaene.some((p) => p.startsWith("relativ"))) ||
      (v === "personal" && !d.plaene.includes("personalpronomen")));
  t.optionen = (WERTE[frage] ?? []).filter((v) => !nie(v)).map((v) => ({ id: v, text: text(d, `wert.${v}`) }));
  t.proben = gewaehlt.map((w) => probe(frage, w, satz, d));
  t.loesungen = gewaehlt.map((w, i) => {
    const wert = text(d, `wert.${t.loesung[i] ?? ""}`);
    const lex = lexikon(d);
    if (frage === "genus")
      return text(d, "loesung.genus", { wort: w.text, artikel: artikelVon(lex, w), grund: w.grund, wert });
    if (frage === "kasus" && !(t.proben[i] ?? "").includes("Präposition") && !(t.proben[i] ?? "").includes("hängt an"))
      return text(d, "loesung.kasus", {
        frage: FRAGE[w.merkmale.kasus ?? "nom"] ?? "",
        verb: finitVon(satz, w)?.text.toLowerCase() ?? "",
        gruppe: gruppeVon(satz, w),
        wert,
      });
    if (frage === "stufe") {
      const a = lex.adjektive.find((x) => x.id === w.lex);
      return text(d, "loesung.stufe", {
        wort: w.text,
        grund: w.grund,
        komp: haupt(a?.komp ?? ""),
        sup: haupt(a?.sup ?? ""),
        wert,
      });
    }
    return text(d, "loesung.merkmal", { probe: t.proben[i] ?? "", wert });
  });
  return t;
}

/** Eine Aufgabe „Form bilden“: Lücke, Angebote (richtig und Ablenker aus `falsch`), erlaubte Formen. */
function bildenAufgabe(satz: Satz, seed: number, d: Props): Task | undefined {
  const frage = d.frage ?? "plural";
  const lex = lexikon(d);
  const z = zufall(seed * 7 + 1);
  const t = basis(satz, d, "");
  const optionen: { text: string; grund: string }[] = [];
  let richtig: string[] = [];
  const falschGrund = (id: string, werte: Record<string, string>) => text(d, id, werte);

  // Ist eine Genitivform zugleich die Dativform („der Küche“), meint das Kind den Dativ
  const alsDativ = (f: { wort: number; text: string; wert: string }) => {
    const w = satz.woerter[f.wort];
    return f.wert === "gen" && w && f.text.toLowerCase() === gruppeInFall(satz, w.karte, "dat", lex).toLowerCase()
      ? "dat"
      : f.wert;
  };

  if (frage === "plural") {
    const ws = satz.woerter.filter(
      (w) =>
        w.wortart === "nomen" &&
        w.merkmale.numerus === "pl" &&
        w.merkmale.kasus !== "dat" &&
        w.merkmale.kasus !== "gen",
    );
    const n = ws.length > 0 ? z.wahl(ws) : undefined;
    const e = lex.nomen.find((x) => x.id === n?.lex);
    if (!n || !e?.plural || e.plural === e.grund) return undefined;
    t.luecke = [n.i];
    richtig = [n.text];
    const nomen = `${artikelVon(lex, n)} ${e.grund}`;
    const ein = e.genus === "f" ? "eine" : "ein";
    t.auftrag = text(d, "bilden.plural", { nomen });
    for (const f of falsch(satz, "plural", seed, lex).filter((f) => f.wort === n.i))
      optionen.push({ text: f.text, grund: falschGrund("grund.plural", { nomen, grund: `${ein} ${e.grund}` }) });
  } else if (frage === "fall" || frage === "ersatz") {
    const ws = satz.woerter.filter((w) => {
      const k = satz.karten[w.karte];
      if (
        !(
          w.wortart === "nomen" &&
          k?.rolle === "objekt" &&
          k.form === "nominalgruppe" &&
          gruppenIndizes(satz, w)[0] === k.woerter[0] &&
          // nur ein Nomen in der Karte: kein Genitivattribut, das nach dem Pronomen stehen bliebe
          k.woerter.filter((i) => satz.woerter[i]?.wortart === "nomen").length === 1
        )
      )
        return false;
      const e = lex.nomen.find((x) => x.id === w.lex);
      if (frage === "fall")
        // Dativ und Akkusativ, auch wo sich die Form nicht ändert: Dann ist die Grundform die richtige Antwort
        return (w.merkmale.kasus === "dat" || w.merkmale.kasus === "akk") && !!e;
      // Ersatzprobe: ein Akkusativpronomen stünde hinter einem Dativobjekt aus Nomen falsch („bringt der Lehrerin sie“)
      if (w.merkmale.kasus === "akk")
        return !satz.karten.some(
          (x) => x.teilsatz === k.teilsatz && x.rolle === "objekt" && x.fall === "dat" && x.form === "nominalgruppe",
        );
      return true;
    });
    const n = ws.length > 0 ? z.wahl(ws) : undefined;
    if (!n) return undefined;
    const kasus = n.merkmale.kasus as Kasus;
    t.luecke = gruppenIndizes(satz, n);
    const gruppe = gruppeVon(satz, n);
    const nom = gruppeInFall(satz, n.karte, "nom", lex);
    if (frage === "fall") {
      richtig = [gruppe];
      t.auftrag = text(d, "bilden.fall", { gruppe: nom });
      for (const f of falsch(satz, "kasus", seed, lex).filter((f) => f.wort === n.i))
        optionen.push({ text: f.text, grund: falschGrund("grund.fall", { wert: text(d, `wert.${alsDativ(f)}`) }) });
      // typischer Fehler: nur der Artikel wechselt, das Nomen bleibt in der Grundform („den Affe“, „den Kinder“)
      const e = lex.nomen.find((x) => x.id === n.lex);
      const kopf = gruppe.split(" ");
      const nomFormen = nom.split(" ");
      if (e && kopf.length === nomFormen.length && kopf[kopf.length - 1] !== nomFormen[nomFormen.length - 1]) {
        const halb = [...kopf.slice(0, -1), nomFormen[nomFormen.length - 1]].join(" ");
        optionen.unshift({ text: halb, grund: falschGrund("grund.fall-nomen", { nomen: e.grund }) });
      }
    } else {
      const g = (lex.nomen.find((x) => x.id === n.lex)?.genus ?? "m") as "m" | "f" | "n";
      const pl = n.merkmale.numerus === "pl";
      const formen: Record<string, Record<Kasus, string>> = {
        m: { nom: "er", gen: "seiner", dat: "ihm", akk: "ihn" },
        f: { nom: "sie", gen: "ihrer", dat: "ihr", akk: "sie" },
        n: { nom: "es", gen: "seiner", dat: "ihm", akk: "es" },
        pl: { nom: "sie", gen: "ihrer", dat: "ihnen", akk: "sie" },
      };
      const ziel = formen[pl ? "pl" : g]?.[kasus] ?? "";
      richtig = [ziel];
      t.auftrag = text(d, "bilden.ersatz", { gruppe });
      const andere = new Set<string>();
      for (const key of ["m", "f", "n", "pl"])
        for (const k of ["dat", "akk"] as Kasus[]) andere.add(formen[key]?.[k] ?? "");
      for (const a of andere)
        if (a && a !== ziel) optionen.push({ text: a, grund: falschGrund("grund.ersatz", { gruppe }) });
    }
  } else if (frage === "praepfall") {
    // die Nominalgruppe hinter einer Präposition in den Fall setzen, den die Präposition verlangt
    const ws = satz.woerter.filter((w) => {
      const k = satz.karten[w.karte];
      const p = k ? satz.woerter[k.woerter[0] ?? -1] : undefined;
      // ohne Genitivpräpositionen: Nach „trotz“ ist auch der Dativ erlaubt
      return (
        w.wortart === "nomen" &&
        k?.form === "praepositionalgruppe" &&
        gruppenIndizes(satz, w)[0] === (k.woerter[1] ?? -1) &&
        p?.merkmale.regiert !== "gen"
      );
    });
    const n = ws.length > 0 ? z.wahl(ws) : undefined;
    const k = n ? satz.karten[n.karte] : undefined;
    const praep = k ? satz.woerter[k.woerter[0] ?? -1] : undefined;
    if (!n || !praep) return undefined;
    t.luecke = gruppenIndizes(satz, n);
    richtig = [gruppeVon(satz, n)];
    t.auftrag = text(d, "bilden.praepfall", { praep: praep.text.toLowerCase() });
    for (const f of falsch(satz, "kasus", seed, lex).filter((f) => f.wort === n.i && f.wert !== "nom"))
      optionen.push({
        text: f.text,
        grund: falschGrund("grund.praepfall", {
          wert: text(d, `wert.${alsDativ(f)}`),
          praep: praep.text.toLowerCase(),
        }),
      });
  } else if (frage === "personalform") {
    // nicht nach „sie“: Es kann Singular oder Plural sein, und ohne das Verb entscheidet nichts
    const ws = satz.woerter.filter(
      (w) => w.wortart === "verb" && w.merkmale.finit && subjektVon(satz, w).toLowerCase() !== "sie",
    );
    const v = ws.length > 0 ? z.wahl(ws) : undefined;
    const e = lex.verben.find((x) => x.id === v?.lex);
    if (!v || !e) return undefined;
    t.luecke = [v.i];
    // alle erlaubten Formen der Person, die Form im Satz zuerst
    const erlaubt = varianten(praesens(e, v.merkmale.person ?? 3, v.merkmale.numerus ?? "sg"));
    richtig = [v.text, ...erlaubt.filter((x) => x !== v.text)];
    const alle = falsch(satz, "person", seed, lex).filter((f) => f.wort === v.i);
    const { du } = ichDu(lex, v);
    for (const f of falsch(satz, "vokalwechsel", seed, lex).filter((f) => f.wort === v.i))
      optionen.push({ text: f.text, grund: falschGrund("grund.vokalwechsel", { grund: e.inf, du }) });
    for (const f of alle)
      optionen.push({
        text: f.text,
        grund: falschGrund("grund.personalform", { wert: text(d, `wert.${f.wert}`), gruppe: subjektVon(satz, v) }),
      });
    t.auftrag = text(d, "bilden.personalform", { grund: e.inf });
  } else if (frage === "steigerung") {
    // Die Stufe nennt der Auftrag nicht: Der Satz zeigt sie, mit „am“ davor oder „als“ dahinter
    const ws = satz.woerter.filter(
      (w) =>
        w.wortart === "adjektiv" &&
        ((w.merkmale.stufe === "superlativ" && satz.woerter[w.i - 1]?.text.toLowerCase() === "am") ||
          (w.merkmale.stufe === "komparativ" && satz.woerter[w.i + 1]?.text === "als")),
    );
    const a = ws.length > 0 ? z.wahl(ws) : undefined;
    const e = lex.adjektive.find((x) => x.id === a?.lex);
    if (!a || !e) return undefined;
    t.luecke = [a.i];
    const ohneAm = (x: string) => x.replace(/^am /, "");
    richtig = varianten(a.merkmale.stufe === "superlativ" ? e.sup : e.komp).map(ohneAm);
    t.auftrag = text(d, "bilden.steigerung", { grund: e.grund });
    // Ablenker: typische Fehler beim Steigern (ohne Umlaut, falsches -sten, „mehr …“)
    const teil = a.merkmale.stufe === "superlativ" ? 1 : 0;
    for (const v of unsinnSteigerung(e.grund))
      optionen.push({
        text: ohneAm(v.split(", ")[teil] ?? ""),
        grund: falschGrund("grund.steigerung", { grund: e.grund }),
      });
    const andereStufe = a.merkmale.stufe === "superlativ" ? "komparativ" : "superlativ";
    const andere = ohneAm(a.merkmale.stufe === "superlativ" ? haupt(e.komp) : haupt(e.sup));
    optionen.push({
      text: andere,
      grund: falschGrund("grund.andere-stufe", { wert: text(d, `wert.${andereStufe}`) }),
    });
  } else if (frage === "konjunktion") {
    const k = satz.woerter.find((w) => w.wortart === "konjunktion" && fragbar(w));
    const e = lex.konjunktionen.find((x) => x.id === k?.lex);
    if (!k || !e) return undefined;
    // nur wenn der Teilsatz danach drei Glieder hat: Sonst steht das Verb an zweiter Stelle und am Ende zugleich
    const teil = satz.teilsaetze[satz.karten[k.karte]?.teilsatz ?? -1];
    if (!teil || teil.karten.filter((i) => satz.karten[i]?.rolle !== "konjunktion").length < 3) return undefined;
    t.luecke = [k.i];
    richtig = lex.konjunktionen
      .filter(
        (x) => x.art === e.art && x.bedeutung === e.bedeutung && (x.braucht ?? "") === (e.braucht ?? "") && !x.meiden,
      )
      .map((x) => x.wort);
    t.auftrag = text(d, "bilden.konjunktion", { wert: text(d, `bedeutung.${e.bedeutung}`) });
    for (const x of lex.konjunktionen)
      if (!x.meiden && !richtig.includes(x.wort) && !x.braucht && !(e.bedeutung === "zeit" && x.wort === "wenn"))
        optionen.push({
          text: x.wort,
          // zwei Gründe getrennt: Das Verb stünde anders, oder die Bedeutung passt nicht
          grund:
            x.art !== e.art
              ? falschGrund(`grund.konjunktion-${x.art}`, { wort: x.wort })
              : falschGrund("grund.konjunktion", { wert: text(d, `bedeutung.${e.bedeutung}`) }),
        });
  } else if (frage === "artikel") {
    // nicht, wenn der gesuchte Artikel schon vor dem Nomen steht
    const ws = satz.woerter.filter((w) => {
      if (w.wortart !== "nomen") return false;
      const vor = satz.woerter[gruppenIndizes(satz, w)[0] ?? -1];
      return !(vor?.wortart === "artikel" && vor.text.toLowerCase() === artikelVon(lex, w));
    });
    const n = ws.length > 0 ? z.wahl(ws) : undefined;
    if (!n) return undefined;
    t.markiert = [n.i];
    richtig = [artikelVon(lex, n)];
    t.auftrag = text(d, "bilden.artikel", { grund: n.grund });
    for (const a of ["der", "die", "das"])
      if (a !== richtig[0]) optionen.push({ text: a, grund: falschGrund("grund.artikel", {}) });
  } else return undefined;

  // zweite erlaubte Form („dem Nachbar“ neben „dem Nachbarn“)
  if ((frage === "fall" || frage === "praepfall") && richtig[0]) {
    const n = satz.woerter.find((w) => w.i === t.luecke[t.luecke.length - 1]);
    const e = lex.nomen.find((x) => x.id === n?.lex);
    const kasus = n?.merkmale.kasus;
    if (e?.oblAuch && n?.merkmale.numerus === "sg" && (kasus === "dat" || kasus === "akk"))
      richtig.push(richtig[0].replace(new RegExp(`${e.obl ?? e.grund}$`), e.oblAuch));
  }

  // Angebote: die Hauptform und bis zu drei Ablenker, gemischt; nie eine erlaubte Form als Ablenker
  const ablenker: { text: string; grund: string }[] = [];
  for (const o of mische(optionen, seed))
    if (!richtig.includes(o.text) && !ablenker.some((a) => a.text === o.text) && ablenker.length < 3) ablenker.push(o);
  if (ablenker.length === 0) return undefined;
  const haupttext = richtig[0] ?? "";
  t.optionen = mische([haupttext, ...ablenker.map((a) => a.text)], seed + 1).map((x) => ({ id: x, text: x }));
  if (frage === "artikel") t.optionen = ["der", "die", "das"].map((x) => ({ id: x, text: x }));
  t.loesung = richtig;
  for (const a of ablenker) t.gruende[a.text] = text(d, "falsch.form", { form: a.text, grund: a.grund });
  return t;
}

export function check(task: Task, answer: Answer | undefined): boolean {
  if (answer === undefined) return false;
  if (task.modus === "bilden")
    return typeof answer === "string" && task.loesung.includes(answer.trim().replace(/\s+/g, " "));
  return Array.isArray(answer) && task.loesung.every((l, i) => answer[i] === l);
}

export function solution(task: Task): Answer {
  return task.modus === "bilden" ? (task.loesung[0] ?? "") : [...task.loesung];
}

export function wrong(task: Task): Answer {
  if (task.modus === "bilden") return task.optionen.find((o) => !task.loesung.includes(o.id))?.id ?? "";
  const r = [...task.loesung];
  const andere =
    task.modus === "wortart" ? task.faecher.filter((f) => f.offen).map((f) => f.id) : task.optionen.map((o) => o.id);
  r[0] = andere.find((x) => x !== r[0]) ?? "";
  return r;
}

/** Die Meldung: was am gewählten Fach nicht passt, die Probe für das Wort, oder warum die Form nicht passt. */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (task.modus === "bilden") {
    if (typeof answer !== "string" || !answer.trim()) return text(props, task.tippen ? "fehlt.tippen" : "fehlt.bilden");
    const a = answer.trim().replace(/\s+/g, " ");
    if (task.loesung.includes(a)) return undefined;
    if (a.startsWith("am ") && task.loesung.includes(a.slice(3))) return text(props, "falsch.am");
    const bekannt = task.gruende[a];
    if (bekannt) return bekannt;
    // getippt: Großschreibung, sonst die Probe zur Frage
    if (task.loesung.some((l) => l.toLowerCase() === a.toLowerCase())) return text(props, "falsch.gross", { form: a });
    return text(props, "falsch.getippt", { form: a, probe: text(props, `tipp.${task.frage}`) });
  }
  if (!Array.isArray(answer) || task.loesung.some((_, i) => !answer[i]))
    return text(props, task.modus === "wortart" ? "fehlt.wortart" : "fehlt.merkmal");
  // jede falsche Karte mit ihrer Meldung
  const meldungen: string[] = [];
  task.loesung.forEach((l, i) => {
    if (answer[i] === l) return;
    const w = task.satz.woerter[task.markiert[i] ?? -1];
    if (!w) return;
    const klein = w.wortart === "nomen" && !task.klein ? w.text : w.text.toLowerCase();
    meldungen.push(
      task.modus === "wortart"
        ? answer[i] === "rest"
          ? text(props, "nicht.rest", { wort: klein, probe: task.proben[i] ?? "" })
          : text(props, `nicht.${answer[i]}`, { wort: klein })
        : (task.proben[i] ?? ""),
    );
  });
  return meldungen.length > 0 ? meldungen.join(" ") : undefined;
}

/** Die Meldung, wenn das Kind ohne Antwort prüft. */
export function unanswered(props: Props, _lang?: string): string {
  return text(
    props,
    props.modus === "wortart" ? "fehlt.wortart" : props.modus === "merkmal" ? "fehlt.merkmal" : "fehlt.bilden",
  );
}

/** Der Satz als Text: markierte Wörter fett, die Lücke als ___. */
export function satzText(task: Task): string {
  const nach = new Map(task.satz.luecken.map((l) => [l.nach, l.muss]));
  const teile: string[] = [];
  for (const w of task.satz.woerter) {
    if (task.luecke.includes(w.i)) {
      if (w.i === task.luecke[0]) teile.push(`___${nach.get(task.luecke[task.luecke.length - 1] ?? -1) ?? ""}`);
      continue;
    }
    const t = task.klein ? w.text.toLowerCase() : w.text;
    teile.push((task.markiert.includes(w.i) ? `**${t}**` : t) + (nach.get(w.i) ?? ""));
  }
  return teile.join(" ");
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const satz = satzText(task);
  if (task.modus === "bilden")
    return {
      task: task.tippen
        ? `${task.auftrag}\n\n${satz}`
        : `${task.auftrag}\n\n${satz}\n\nAngebote: ${task.optionen.map((o) => o.text).join(" · ")}`,
      solution: `In die Lücke passt „${task.loesung[0] ?? ""}“.`,
    };
  const namen = (id: string) =>
    task.modus === "wortart"
      ? (task.faecher.find((f) => f.id === id)?.text ?? id)
      : (task.optionen.find((o) => o.id === id)?.text ?? id);
  const offen =
    task.modus === "wortart"
      ? task.faecher.filter((f) => f.offen).map((f) => f.text)
      : task.optionen.map((o) => o.text);
  return {
    task: `${task.auftrag}\n\n${satz}\n\nZur Wahl: ${offen.join(" · ")}`,
    solution: task.markiert
      .map(
        (i, j) =>
          `- „${task.satz.woerter[i]?.text ?? ""}“: ${namen(task.loesung[j] ?? "")}. ${task.loesungen[j] ?? ""}`,
      )
      .join("\n"),
  };
}

export const about = {
  task: "Ein Satz liegt als Reihe von Wortkarten vor dem Wortarten-Regal. Je nach Aufgabe legt das Kind die markierten Karten in die offenen Fächer (Nomen, Artikel, Verb, Adjektiv, Pronomen links; Adverb, Präposition, Konjunktion rechts; „Noch kein Fach“ für Wörter, deren Fach noch zu ist), bestimmt ein Merkmal (Genus, Numerus, Fall, Person, Steigerungsstufe …) oder wählt die Form, die in eine Lücke passt. Danach drückt es „Prüfen“.",
  answer: "Je markierter Karte ein Fach oder ein Merkmal, oder eine Form für die Lücke.",
  correct:
    "Richtig, wenn jede Karte im Fach ihrer Wortart liegt, jedes Merkmal stimmt oder die Form in die Lücke passt.",
  mistakes: [
    "Die Wortart nach dem Sinn bestimmt statt mit der Probe (zum Beispiel „Freude“ nicht als Nomen erkannt).",
    "Ein Merkmal verwechselt, zum Beispiel das grammatische mit dem natürlichen Geschlecht oder Dativ mit Akkusativ.",
  ],
};
