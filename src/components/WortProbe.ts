// K-03 Proben: die Logik von WortProbe.vue. Zuerst gebaut in lernapps/deutsch-wortarten
// (src/components/WortProbe.ts), nach docs/konzepte/K-03-proben.md im Branch konzepte/deutsch von
// lernapps/app-templates. Kopien nennen diese Herkunft. Neue Proben kommen als neuer Zweig in `probeBauen` dazu;
// Props `probe`, `plaene`, `woerter`, die Antwort { ergebnis, schluss } und die Kernproben bleiben.
//
// Ein Wort in seinem Satz (aus dem Satzbaukasten, K-15) und eine Probe. Das Kind führt die Probe aus (ergebnis)
// und zieht den Schluss (schluss). check vergleicht mit dem Satz, reason zeigt die richtig ausgeführte Probe.
import { adjektivForm, haupt, praesens, type Satz, type Wort, zufall } from "./Satzbaukasten.ts";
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
  text,
  unsinnSteigerung,
} from "./Wortarten.ts";

export interface Props extends Daten {
  /** Die Probe: artikel, konjugation, steigerung, beugen, fall. */
  probe: string;
  /** Welche Wortarten befragt werden dürfen; ohne: je nach Probe. */
  woerter?: string[] | undefined;
  /** Die Schlüsse zur Wahl (Wortarten); ohne: je nach Probe. */
  schluesse?: string[] | undefined;
  /** Den Satz klein schreiben, damit die Großschreibung das Nomen nicht verrät. */
  klein?: boolean | undefined;
}
export type Option = { id: string; text: string };
export interface Task {
  probe: string;
  satz: Satz;
  /** Index des befragten Wortes und die hervorgehobenen Wörter (bei fall die ganze Nominalgruppe). */
  wort: number;
  markiert: number[];
  auftrag: string;
  frage: string;
  ergebnisse: Option[];
  schluesse: Option[];
  ergebnis: string;
  schluss: string;
  /** Die richtig ausgeführte Probe mit dem Schluss, als Text. */
  erklaerung: string;
  /** Die Frage an das Wort, ohne Ergebnis und Schluss: die Meldung, wenn die Probe nicht stimmt. */
  hinweis: string;
  /** Der Satz wird klein geschrieben gezeigt. */
  klein?: boolean;
  /** Sonderfall: Die Steigerungsprobe gelingt, das Wort ist trotzdem ein Adverb. */
  adverbSteigerbar?: boolean;
}
export interface Answer {
  ergebnis: string;
  schluss: string;
}

const STANDARD: Record<string, { woerter: string[]; schluesse: string[] }> = {
  artikel: { woerter: ["nomen", "verb", "adjektiv", "adverb"], schluesse: ["nomen", "verb", "adjektiv", "adverb"] },
  konjugation: { woerter: ["verb", "nomen", "adjektiv"], schluesse: ["nomen", "verb", "adjektiv"] },
  steigerung: { woerter: ["adjektiv", "nomen", "verb", "adverb"], schluesse: ["nomen", "verb", "adjektiv", "adverb"] },
  beugen: { woerter: ["adjektiv", "adverb"], schluesse: ["adjektiv", "adverb"] },
  fall: { woerter: ["nomen"], schluesse: ["nom", "gen", "dat", "akk"] },
};
const FALL_FRAGE: Record<string, string> = { nom: "frage.nom", gen: "frage.gen", dat: "frage.dat", akk: "frage.akk" };

/** Versuche „ich …“ an einem Wort, das kein Verb ist: das Wort, mit -e, mit -t. */
export function unsinnKonjugation(wort: string): string[] {
  const stamm = wort.replace(/e$/, "");
  return [wort, `${stamm}t`, `${stamm}st`];
}

/** Ob die Probe an diesem Wort etwas entscheidet. */
function befragbar(probe: string, satz: Satz, w: Wort, d: Props): boolean {
  if (!fragbar(w)) return false;
  const lex = lexikon(d);
  if (probe === "fall") {
    const k = satz.karten[w.karte];
    if (w.wortart !== "nomen" || !k || k.form !== "nominalgruppe") return false;
    // nicht an einem Genitivattribut: dessen Frage („Wessen Kiste?“) geht vom Nomen aus, nicht vom Verb
    const erstes = k.woerter.find((i) => satz.woerter[i]?.wortart === "nomen");
    return (k.rolle === "subjekt" || k.rolle === "objekt") && erstes === w.i && fallEindeutig(satz, w, lex);
  }
  if (probe === "beugen") {
    if (w.wortart === "adverb") return !lex.adverbien.find((a) => a.id === w.lex)?.verwandt;
    // nur Adjektive, die nicht schon zwischen Artikel und Nomen stehen: sonst zeigt der Satz die Probe schon
    return w.wortart === "adjektiv" && w.merkmale.stufe === "positiv" && satz.karten[w.karte]?.rolle === "praedikativ";
  }
  if (probe === "steigerung" && w.wortart === "adjektiv") return w.merkmale.stufe === "positiv";
  // kein Versuch „ich …“ darf eine echte Verbform sein („Spiel“ → „ich spiele“, „Wünsche“ → „ich wünsche“):
  // keine Wörter mit Endungen, die auch Verben haben
  if (probe === "konjugation" && w.wortart !== "verb" && /(e|en|n|t|st|le|re)$/.test(w.text.toLowerCase()))
    return false;
  if (probe === "konjugation" && w.wortart !== "verb") {
    const echt = new Set(
      lex.verben.flatMap((v) => [v.inf, ...[1, 2, 3].map((p) => haupt(praesens(v, p as 1 | 2 | 3, "sg")))]),
    );
    if (unsinnKonjugation(w.text.toLowerCase()).some((f) => echt.has(f))) return false;
  }
  // „sein“ befragt die Steigerungsprobe nicht („seiner, am seinsten“ verwirrt)
  if (probe === "steigerung" && w.wortart === "verb" && w.lex === "sein") return false;
  if (probe === "artikel") {
    // Nomen: nur in der Grundform oder im Plural (Nominativ, Akkusativ), damit der Artikel eindeutig ist
    // Plural, der wie der Singular aussieht („Lehrer“): „der“ und „die“ passen beide, die Probe entscheidet nicht
    const n = w.wortart === "nomen" ? lex.nomen.find((x) => x.id === w.lex) : undefined;
    if (n && w.merkmale.numerus === "pl" && w.text === n.grund) return false;
    if (w.wortart === "nomen")
      return w.merkmale.numerus === "pl"
        ? w.merkmale.kasus === "nom" || w.merkmale.kasus === "akk"
        : w.text === w.grund;
    // Verben nicht in der Form des Infinitivs: „das Putzen“ ist eine echte Nominalisierung
    if (w.wortart === "verb" && w.text.toLowerCase() === lex.verben.find((v) => v.id === w.lex)?.inf) return false;
    // andere Wörter: nie direkt hinter einem Begleiter („die kalten Suppen“) und nie großgeschrieben am Satzanfang
    const vorher = satz.woerter[w.i - 1];
    if (vorher && (vorher.wortart === "artikel" || vorher.merkmale.begleiter)) return false;
    return w.i !== 0;
  }
  return true;
}

/** Die Aufgabe zum Seed: ein Satz, ein Wort, das die Probe sinnvoll befragt, Angebote und Lösung. */
export function generate(seed: number, d: Props): Task {
  const std = STANDARD[d.probe] ?? STANDARD["artikel"];
  const woerter = d.woerter ?? std?.woerter ?? [];
  const schluesse = d.probe === "fall" ? (std?.schluesse ?? []) : (d.schluesse ?? std?.schluesse ?? []);
  for (let versuch = 0; versuch < 50; versuch++) {
    const satz = satzFuer(seed + versuch * 1009, d);
    const kandidaten = satz.woerter.filter(
      (w) =>
        woerter.includes(w.wortart) &&
        (d.probe === "fall" || schluesse.includes(w.wortart) || schluesse.includes("rest")) &&
        befragbar(d.probe, satz, w, d),
    );
    if (kandidaten.length === 0) continue;
    // erst eine Wortart wählen, dann ein Wort: so kommen alle Wortarten dran
    const z = zufall(seed * 13 + versuch);
    const arten = [...new Set(kandidaten.map((w) => w.wortart))];
    const art = z.wahl(arten);
    const wort = z.wahl(kandidaten.filter((w) => w.wortart === art));
    return probeBauen(d, satz, wort, schluesse, seed);
  }
  throw new Error(`WortProbe: kein Wort für die Probe ${d.probe}`);
}

function probeBauen(d: Props, satz: Satz, w: Wort, schluesse: string[], seed: number): Task {
  const lex = lexikon(d);
  const t = (id: string, werte: Record<string, string> = {}) => text(d, id, werte);
  const wort = w.text;
  const anzeige = (s: string) => (d.klein ? s.toLowerCase() : s);
  const klein = w.wortart === "nomen" ? anzeige(wort) : wort.toLowerCase();
  const nein: Option = { id: "nein", text: t("geht-nicht") };
  let markiert = [w.i];
  let ergebnisse: Option[] = [];
  let ergebnis = "nein";
  let erklaerung = "";
  let frage = t(`frage.probe.${d.probe}`, { wort: klein });
  let adverbSteigerbar = false;
  const hinweisWerte: Record<string, string> = { wort: klein };
  const schluss = d.probe === "fall" ? (w.merkmale.kasus ?? "nom") : schluesse.includes(w.wortart) ? w.wortart : "rest";

  if (d.probe === "artikel") {
    ergebnisse = ["der", "die", "das"].map((a) => ({ id: a, text: a }));
    ergebnisse.push({ id: "nein", text: t("keiner") });
    if (w.wortart === "nomen") {
      ergebnis = w.merkmale.numerus === "pl" ? "die" : artikelVon(lex, w);
      erklaerung = t("ergebnis.artikel.ja", { wort: anzeige(w.text), artikel: ergebnis });
    } else erklaerung = t("ergebnis.artikel.nein", { wort: klein });
  } else if (d.probe === "konjugation") {
    // immer drei Versuche und „geht nicht“: Die Zahl der Angebote verrät nichts
    const versuche: string[] = [];
    if (w.wortart === "verb") {
      const { ich, du } = ichDu(lex, w);
      const v = lex.verben.find((x) => x.id === w.lex);
      versuche.push(ich, v?.inf ?? "", haupt(v?.er ?? ""), du);
      ergebnis = "ja";
      erklaerung = t("ergebnis.konjugation.ja", { wort: klein, ich, du });
    } else {
      versuche.push(...unsinnKonjugation(w.text.toLowerCase()));
      erklaerung = t("ergebnis.konjugation.nein", { wort: klein });
    }
    const formen = [...new Set(versuche.filter((x) => x))].slice(0, 3);
    ergebnisse = formen.map((f, i) => ({ id: i === 0 && w.wortart === "verb" ? "ja" : `x${i}`, text: `ich ${f}` }));
    ergebnisse.push(nein);
  } else if (d.probe === "steigerung") {
    const adj = w.wortart === "adjektiv" ? lex.adjektive.find((a) => a.id === w.lex) : undefined;
    const adv = w.wortart === "adverb" ? lex.adverbien.find((a) => a.id === w.lex) : undefined;
    const formen = adj
      ? { grund: adj.grund, komp: adj.komp, sup: adj.sup }
      : adv?.komp && adv.sup
        ? { grund: adv.wort, komp: adv.komp, sup: adv.sup }
        : undefined;
    // immer drei Versuche und „geht nicht“; die falschen Versuche sind typische Fehler
    const basis = formen ? formen.grund : w.text.toLowerCase();
    const versuche = unsinnSteigerung(basis, !!formen);
    if (formen) {
      const komp = haupt(formen.komp);
      const sup = haupt(formen.sup);
      const richtig = `${komp}, ${sup}`;
      const andere = [...new Set(versuche)].filter((x) => x !== richtig);
      ergebnisse = [{ id: "ja", text: richtig }, ...andere.slice(0, 2).map((x, i) => ({ id: `x${i}`, text: x }))];
      ergebnis = "ja";
      erklaerung = t("ergebnis.steigerung.ja", { grund: formen.grund, komp, sup });
      if (adv) {
        adverbSteigerbar = true;
        erklaerung = `${erklaerung} ${t("ergebnis.steigerung.adverb", { wort: klein })}`;
      }
    } else {
      ergebnisse = [...new Set(versuche)].slice(0, 3).map((x, i) => ({ id: `x${i}`, text: x }));
      erklaerung = t("ergebnis.steigerung.nein", { wort: klein });
    }
    ergebnisse.push(nein);
  } else if (d.probe === "beugen") {
    const nomen =
      satz.woerter.find((x) => x.wortart === "nomen" && x.merkmale.numerus === "sg") ??
      satz.woerter.find((x) => x.wortart === "nomen");
    const n = lex.nomen.find((x) => x.id === nomen?.lex);
    const genus = (n?.genus ?? "f") as "m" | "f" | "n";
    const artikel = { m: "der", f: "die", n: "das" }[genus];
    const nomenText = n?.grund ?? "Katze";
    frage = t("frage.probe.beugen", { wort: klein, artikel, nomen: nomenText });
    Object.assign(hinweisWerte, { artikel, nomen: nomenText });
    const adj = w.wortart === "adjektiv" ? lex.adjektive.find((a) => a.id === w.lex) : undefined;
    if (adj) {
      const gebeugt = `${artikel} ${adjektivForm(adj, "schwach", "nom", genus, "sg")} ${nomenText}`;
      ergebnisse = [{ id: "ja", text: gebeugt }, nein];
      ergebnis = "ja";
      erklaerung = t("ergebnis.beugen.ja", { wort: klein, gebeugt });
    } else {
      ergebnisse = [{ id: "x", text: `${artikel} ${klein}e ${nomenText}` }, nein];
      erklaerung = t("ergebnis.beugen.nein", { wort: klein, artikel, nomen: nomenText });
    }
  } else if (d.probe === "fall") {
    const gruppe = gruppeVon(satz, w);
    markiert = gruppenIndizes(satz, w);
    frage = t("frage.probe.fall", { gruppe });
    ergebnisse = ["nom", "gen", "dat", "akk"].map((f) => ({ id: f, text: t(FALL_FRAGE[f] ?? f) }));
    ergebnis = schluss;
    const verb = finitVon(satz, w)?.text.toLowerCase() ?? "";
    Object.assign(hinweisWerte, { verb, gruppe });
    erklaerung = t("ergebnis.fall", {
      frage: t(FALL_FRAGE[schluss] ?? "").replace("?", ""),
      verb,
      gruppe,
      fall: t(`wert.${schluss}`),
    });
  }
  const schlussOptionen = schluesse.map((s) => ({
    id: s,
    text: t(d.probe === "fall" ? `wert.${s}` : s === "rest" ? "schluss.rest" : `wortart.${s}`),
  }));
  return {
    probe: d.probe,
    satz,
    wort: w.i,
    markiert,
    auftrag: t(`auftrag.probe.${d.probe}`),
    frage,
    ergebnisse: d.probe === "fall" || d.probe === "artikel" ? ergebnisse : mische(ergebnisse, seed),
    schluesse: schlussOptionen,
    ergebnis,
    schluss,
    erklaerung,
    hinweis: t(`hinweis.probe.${d.probe}`, hinweisWerte),
    ...(adverbSteigerbar ? { adverbSteigerbar } : {}),
    ...(d.klein ? { klein: true } : {}),
  };
}

export function check(task: Task, answer: Answer | undefined): boolean {
  return !!answer && answer.ergebnis === task.ergebnis && answer.schluss === task.schluss;
}

export function solution(task: Task): Answer {
  return { ergebnis: task.ergebnis, schluss: task.schluss };
}

/** Eine falsche Antwort: richtige Probe, falscher Schluss. */
export function wrong(task: Task): Answer {
  const anderer = task.schluesse.find((s) => s.id !== task.schluss)?.id ?? "";
  return { ergebnis: task.ergebnis, schluss: anderer };
}

/**
 * Die Meldung zu einer falschen Antwort: die Frage an das Wort (nicht ihr Ergebnis), oder „Die Probe stimmt …“.
 * Die ausgeführte Probe mit dem Schluss zeigt erst „Lösung zeigen“ (Orchestrator, 2026-12-13).
 */
export function reason(task: Task, answer: Answer | undefined, props: Props, _lang?: string): string | undefined {
  if (!answer?.ergebnis) return text(props, "probe.fehlt");
  if (!answer.schluss) return text(props, "schluss.fehlt");
  if (answer.ergebnis !== task.ergebnis) return task.hinweis;
  if (answer.schluss !== task.schluss) {
    if (task.adverbSteigerbar && answer.schluss === "adjektiv") return text(props, "hinweis.steigerung.adverb");
    return text(props, "schluss.falsch");
  }
  return undefined;
}

/** Die Meldung, wenn das Kind ohne Antwort prüft. */
export function unanswered(props: Props, _lang?: string): string {
  return text(props, "probe.fehlt");
}

/** Der Satz als Text mit den Satzzeichen, das befragte Wort fett. */
export function satzMitMarke(task: Task): string {
  const nach = new Map(task.satz.luecken.map((l) => [l.nach, l.muss]));
  return task.satz.woerter
    .map((w) => {
      const t = task.klein ? w.text.toLowerCase() : w.text;
      return (task.markiert.includes(w.i) ? `**${t}**` : t) + (nach.get(w.i) ?? "");
    })
    .join(" ");
}

export function describe(task: Task, _props: Props, _lang: string): { task: string; solution: string } {
  const angebote = task.ergebnisse.map((o) => o.text).join(" · ");
  const schluesse = task.schluesse.map((o) => o.text).join(" · ");
  const richtig = task.ergebnisse.find((o) => o.id === task.ergebnis)?.text ?? "";
  const schluss = task.schluesse.find((o) => o.id === task.schluss)?.text ?? "";
  return {
    task: `${task.auftrag}\n\n${satzMitMarke(task)}\n\n${task.frage} (${angebote})\n\nSchluss: ${schluesse}`,
    solution: `Probe: ${richtig}${/[?!.]$/.test(richtig) ? "" : "."} Schluss: ${schluss}. ${task.erklaerung}`,
  };
}

export const about = {
  task: "Ein Satz mit einem markierten Wort. Das Kind macht eine Probe (Artikel davor, „ich“ davor, steigern, zwischen Artikel und Nomen beugen oder nach dem Fall fragen), wählt das Ergebnis der Probe und zieht dann den Schluss: die Wortart oder den Fall. Danach drückt es „Prüfen“.",
  answer: "Zwei Wahlen: das Ergebnis der Probe und den Schluss daraus.",
  correct: "Richtig, wenn das Ergebnis der Probe und der Schluss zum Wort im Satz passen.",
  mistakes: [
    "Die Probe falsch ausgeführt, zum Beispiel einen Artikel vor ein Verb gesetzt.",
    "Die Probe richtig, aber den falschen Schluss gezogen, oft nach dem Sinn des Wortes statt nach der Probe.",
  ],
};
