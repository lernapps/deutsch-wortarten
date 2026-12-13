// Vorschlag für die Kerntypen von K-15 Satzbaukasten (E01 Wortarten, lernapps/deutsch-wortarten).
// Skizze für den Checkpoint „Plan“, noch kein Code der App. Ziel: Spätere Nutzer (E02, E03, E04, E06, E17, E18)
// ergänzen Wörter, Baupläne und Felder, ohne den Kern umzubauen.
//
// Grundsätze
// 1. Alle Felder, die ein späterer Nutzer laut Beschreibung braucht, stehen schon jetzt als optionale Felder im Typ
//    (benannt, nicht im freien Topf). E01 füllt sie nicht; der Kern reicht sie unverändert durch.
// 2. Daneben hat jeder Typ `extra?: Record<string, unknown>` für das, was niemand vorhergesehen hat. Was zwei
//    Explainer brauchen, wandert über die Beschreibung in ein benanntes Feld.
// 3. `formen` liefert eine flache Tabelle `Record<string, string>` mit festen Schlüsseln. Neue Zeilen
//    (Konjunktiv I/II, Imperativ) sind neue Schlüssel, keine neue Signatur.
// 4. Ein Wort ist einmal im Satz gespeichert (flache Liste `woerter`); Karten und Teilsätze zeigen per Index darauf.

// ---------- Grundwerte ----------
export type Wortart = "nomen" | "artikel" | "verb" | "adjektiv" | "pronomen" | "adverb" | "praeposition" | "konjunktion";
export type Genus = "m" | "f" | "n";
export type Numerus = "sg" | "pl";
export type Kasus = "nom" | "gen" | "dat" | "akk";
export type Person = 1 | 2 | 3;
export type Zeitform = "praesens" | "praeteritum" | "perfekt" | "plusquamperfekt" | "futur1" | "futur2";
export type Modus = "indikativ" | "konjunktiv1" | "konjunktiv2" | "imperativ"; // E01 nur indikativ
export type Stufe = "positiv" | "komparativ" | "superlativ";
export type Beugung = "stark" | "schwach" | "gemischt";
export type Sachgruppe = "person" | "tier" | "ding" | "essen" | "ort" | "zeit" | "pflanze";
export type Rolle = "subjekt" | "praedikat" | "objekt" | "adverbiale" | "praedikativ" | "attribut" | "konjunktion" | "nebensatz";
export type Form = "nominalgruppe" | "pronomen" | "praepositionalgruppe" | "adverb" | "adjektiv" | "verb" | "konjunktion" | "nebensatz";

// ---------- Wortlisten (Lexikon) ----------
// Formen werden nach Regeln berechnet; der Eintrag speichert nur, was die Regel nicht weiß.
type Basis = { id: string; extra?: Record<string, unknown> };
export type NomenEintrag = Basis & {
  art: "nomen"; grund: string; genus: Genus; plural: string | null; // null: kein Plural, wird gemieden
  gen?: "es" | "s" | "en" | "n"; // Genitiv-Singular-Endung, sonst Regel
  nDekl?: boolean;                // schwache Deklination (der Löwe, des Löwen)
  gruppe: Sachgruppe; erstglied?: string; // Form als Erstglied (E06)
};
export type Valenz = { fall: Kasus | "praep"; pflicht: boolean; praep?: string }[];
export type VerbEintrag = Basis & {
  art: "verb"; inf: string;
  du?: string; er?: string;                 // Präsens mit Vokalwechsel: „liest“, „fährt“
  praet?: string; partizip2?: string;       // E03; E01 braucht sie nicht, Feld gibt es
  hilfsverb?: "haben" | "sein" | "schwankt"; klasse?: "stark" | "schwach" | "unregelmaessig";
  trennbar?: string;                        // „auf“ bei „aufräumen“; E01 meidet trennbare Verben
  valenz: Valenz[];                         // Varianten; jede Variante eine Liste von Ergänzungen
  subjekt: Sachgruppe[];                    // wer es alltagsnah tun kann; anderes = absurd
  lage?: "wo" | "wohin";                    // Verb der Lage (liegen) oder Richtung (legen)
  konj1?: string; konj2?: string;           // E17: Stämme, wenn die Regel sie nicht kennt
};
export type AdjektivEintrag = Basis & {
  art: "adjektiv"; grund: string; komp?: string; sup?: string; // unregelmäßig: besser, besten
  steigerbar: boolean; umlaut?: boolean;
};
export type AdverbEintrag = Basis & { art: "adverb"; wort: string; adverbart: "zeit" | "ort" | "art" | "grund"; komp?: string; sup?: string; verwandtesAdjektiv?: boolean };
export type PraepEintrag = Basis & { art: "praeposition"; wort: string; fall: Kasus | "wechsel" };
export type KonjEintrag = Basis & { art: "konjunktion"; wort: string; konjart: "nebenordnend" | "unterordnend"; bedeutung: "reihe" | "grund" | "gegensatz" | "bedingung" | "zeit" | "inhalt" | "alternative" };
export type Eintrag = NomenEintrag | VerbEintrag | AdjektivEintrag | AdverbEintrag | PraepEintrag | KonjEintrag;
// Artikel und Pronomen: Tabellen im Kern (keine Einträge), Schlüssel wie bei `formen`.

// ---------- Ergebnis von baue ----------
export type Merkmale = {
  genus?: Genus; numerus?: Numerus; kasus?: Kasus; person?: Person;
  zeitform?: Zeitform; modus?: Modus; finit?: boolean; stufe?: Stufe; beugung?: Beugung;
  artikelart?: "bestimmt" | "unbestimmt";
  pronomenart?: "personal" | "possessiv" | "demonstrativ" | "relativ";
  begleiter?: boolean;                  // Pronomen vor einem Nomen („mein“, „dieser“)
  adverbart?: "zeit" | "ort" | "art" | "grund";
  regiert?: Kasus;                      // Präposition: der Fall, den sie hier verlangt
  lage?: "wo" | "wohin";                // Wechselpräposition: Frage, die den Fall entscheidet
  konjart?: "nebenordnend" | "unterordnend"; bedeutung?: KonjEintrag["bedeutung"];
};
export type Wort = {
  i: number;            // Index in satz.woerter
  text: string;         // wie im Satz, mit Großschreibung am Satzanfang
  grund: string;        // Grundform (Lemma), für formen und Rückmeldungen
  wortart: Wortart;
  merkmale: Merkmale;
  lex?: string;         // id des Eintrags; fehlt bei Artikel und Pronomen
  karte: number;        // Index der Karte
  bezug?: number;       // Pronomen: Index des Nomens, für das es steht oder das es begleitet
  schreibung?: { muss: string; darf: string[] }; // E06, E18
  extra?: Record<string, unknown>;
};
export type Karte = {
  rolle: Rolle; form: Form; pflicht: boolean;
  woerter: number[];    // Indizes in satz.woerter
  fall?: Kasus;         // Nominal- oder Pronominalgruppe
  teilsatz: number;     // Index in satz.teilsaetze
  feld?: "vorfeld" | "linkeKlammer" | "mittelfeld" | "rechteKlammer" | "nachfeld"; // E17
  stellungen?: number[][];  // E02: erlaubte Reihenfolgen der Karten dieses Teilsatzes
  einschubBezug?: number;   // E18: Index der Karte, die der Einschub erläutert
  zeit?: { platz: number }; // E03: Zeitangabe mit Platz auf dem Zeitstrahl (K-12)
  extra?: Record<string, unknown>;
};
export type Teilsatz = {
  art: "haupt" | "neben"; karten: number[];
  finit: number;        // Index des gebeugten Verbs (für die Probe „wohin wandert das Verb?“)
  einleitung?: number;  // Index von Konjunktion oder Relativpronomen
  bezug?: number;       // Relativsatz: Index des Nomens
};
export type Luecke = { nach: number; muss: string; darf: string[] }; // "" = kein Zeichen
export type Satz = {
  bauplan: string; seed: number; absurd: boolean;
  text: string;
  woerter: Wort[]; karten: Karte[]; teilsaetze: Teilsatz[]; luecken: Luecke[];
  fassungen?: string[];  // E04, E17: weitere richtige Fassungen
  extra?: Record<string, unknown>;
};

// ---------- Bauplan ----------
export type Begleiter = "bestimmt" | "unbestimmt" | "possessiv" | "demonstrativ" | "ohne";
export type Glied = {
  rolle: Rolle;
  form: Form | Form[];          // Auswahl; der Seed entscheidet
  fall?: Kasus;                 // Nominal- und Pronominalgruppe
  praep?: Kasus | "wechsel";    // Präpositionalgruppe: Art der Präposition
  begleiter?: Begleiter[];      // erlaubte Begleiter des Nomens, Standard: bestimmt, unbestimmt
  adjektiv?: number;            // Wahrscheinlichkeit für ein Adjektiv als Attribut (0..1)
  relativsatz?: number;         // Wahrscheinlichkeit für einen Relativsatz direkt nach dem Nomen
  numerus?: Numerus; person?: Person[];
  gruppe?: Sachgruppe[];
  adverbart?: AdverbEintrag["adverbart"][];
  pflicht?: boolean;            // sonst aus der Valenz
  vielleicht?: number;          // freies Glied: Wahrscheinlichkeit, dass es vorkommt
  extra?: Record<string, unknown>;
};
export type Bauplan = {
  id: string;
  satzart: "aussage" | "frage" | "aufforderung";
  verbstellung: "erst" | "zweit" | "end";
  zeitform: Zeitform;
  glieder: Glied[];             // in dieser Reihenfolge; das Prädikat steht laut verbstellung
  verb?: { valenz?: (Kasus | "praep")[]; lage?: "wo" | "wohin"; infinitiv?: boolean; ids?: string[] };
  verbunden?: { konjunktion: { konjart: KonjEintrag["konjart"]; bedeutung?: KonjEintrag["bedeutung"][] }; teile: [Bauplan, Bauplan] };
  absurd?: number;              // Anteil absurder Sätze, Standard 0.15
  extra?: Record<string, unknown>;
};

// ---------- Daten (Nachtrag 3) ----------
// Wortlisten, Baupläne und Meldungen stehen in src/data/<name>.yaml und kommen als Props in die Komponenten.
// Im Code bleibt nur Logik: Formregeln, Kongruenz, Tabellen von Artikel, Adjektivendung, Pronomen, Zufall.
export type Lexikon = {
  nomen: NomenEintrag[]; verben: VerbEintrag[]; adjektive: AdjektivEintrag[];
  adverbien: AdverbEintrag[]; praepositionen: PraepEintrag[]; konjunktionen: KonjEintrag[];
};
export type Meldung = { id: string; text: string }; // Vorlage mit {wort}, {artikel}, {form}, {fach}, {frage}

// ---------- Kern-API ----------
export declare function baue(bauplan: Bauplan, seed: number, lexikon: Lexikon): Satz;
// Flache Tabelle mit festen Schlüsseln, zum Beispiel
//   Nomen:     "nom.sg" "gen.sg" … "akk.pl", "artikel" (der/die/das), "plural"
//   Verb:      "inf", "praesens.1.sg" … "praesens.3.pl"; E03: "praeteritum.…", "partizip2", "hilfsverb";
//              E17: "konjunktiv1.…", "konjunktiv2.…"
//   Adjektiv:  "positiv", "komparativ", "superlativ" („am gelbsten“), "attr.<beugung>.<kasus>.<genus|pl>"
//   Artikel, Pronomen: "nom.m" … "akk.pl"
export declare function formen(wort: Wort | Eintrag, lexikon: Lexikon): Record<string, string>;
export type Falsch = { wort: number; text: string; merkmal: keyof Merkmale | "form"; wert: string };
// Plausible falsche Form für ein Merkmal (falscher Fall, falsche Person, „guter“, „am gutesten“, „du lest“).
export declare function falsch(satz: Satz, merkmal: keyof Merkmale | "form", seed: number, lexikon: Lexikon): Falsch[];
export declare function zufall(seed: number): { zahl(): number; ganz(n: number): number; wahl<T>(xs: T[]): T };
