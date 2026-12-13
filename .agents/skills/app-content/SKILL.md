---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Wortarten“ (Deutsch), Auftrag lernapps/apps#1477 (E01 im Epic #488). Format 2, `strand: deutsch/sprache`.
Leitidee: Ich finde heraus, zu welcher Wortart ein Wort gehört, indem ich es mit einer Probe befrage.

## Curriculum

- Richtstufe 5-6 (Lernlandkarte Deutsch). Texte nennen keine Klassenstufe (Regeln #488, Nachtrag 1).
- Ordnung nach der Lernlandkarte `https://lernapps.net/apps/map/deutsch.json`, kein Landeslehrplan. Die Recherche
  des Fachs (`.vibe/research-deutsch.md` in lernapps/apps) zeigt KMK, HE, BY und NW für alle 9 Bausteine in 5-6.
- Fachausdrücke nach den KMK-Bildungsstandards Deutsch (2022, S. 42) und dem VGGF (grammis.ids-mannheim.de/vggf).

## Competencies

| Kapitel (Ordner) | Seite (Datei) | Baustein (`competencies`) |
|---|---|---|
| 1 `nomen` Nomen und ihre Begleiter | `nomen-finden`, `artikel` | `nomen-und-artikel` |
| | `genus`, `numerus` | `genus-und-numerus` |
| 2 `faelle` Die vier Fälle | `frageprobe`, `deklinieren` | `kasus` |
| | `praepositionen`, `wo-oder-wohin` | `praepositionen` |
| 3 `verben` Verben konjugieren | `konjugationsprobe`, `person-und-numerus`, `besonderheiten` | `verb-konjugieren` |
| 4 `adjektive` Adjektive und Adverbien | `steigern`, `vergleichen` | `adjektiv-und-steigerung` |
| | `adverbien` | `adverb` |
| 5 `konjunktionen` Konjunktionen | `verb-wandert`, `saetze-verbinden` | `konjunktionen` |
| 6 `pronomen` Pronomen | `personalpronomen`, `begleiter`, `relativpronomen`, `volles-regal` | `pronomen` |

Die „Ich kann“-Sätze stehen wörtlich in der Karte; nie umformulieren. Keine Recap-Seiten: Die App übt alle
Voraussetzungen selbst. Am Anfang von Kapitel 2 und 6 steht ein Absatz „Erinnerung“ an Kapitel 1, am Anfang von
Kapitel 5 an Kapitel 3.

## Content structure

- Das Modell ist das **Wortarten-Regal**: links die Wortarten, die ihre Form ändern (Nomen, Artikel, Verb,
  Adjektiv, Pronomen), rechts die, die gleich bleiben (Adverb, Präposition, Konjunktion). Jedes Kapitel öffnet ein
  oder zwei Fächer. Bis alle acht offen sind, gibt es das Fach „Noch kein Fach“.
- Sektionen je Seite (ids gleich, Titel passend zur Seite): `einstieg` (erste Aufgabe vor der Erklärung),
  `probe` (die Probe, mit Beispiel), `merke` (wo nötig: typischer Fehler), `uebung` (Komponenten und feste Frage).
- Höchstens 350 Wörter Text je Seite, mindestens vier Übungen, nicht alle von einer Art.
- Anker: keiner. Die Sprache ist der Gegenstand. Keine Figuren, keine Geschichte.

## Terminology

- Wortarten: Nomen (nie „Substantiv“), Artikel (bestimmter, unbestimmter), Verb, Adjektiv, Pronomen, Präposition,
  Konjunktion, Adverb. Fälle: Nominativ (Wer oder was?), Genitiv (Wessen?), Dativ (Wem?), Akkusativ (Wen oder was?).
  Genus: Maskulinum, Femininum, Neutrum; Numerus: Singular, Plural; Steigerung: Positiv, Komparativ, Superlativ.
  Infinitiv (Grundform), Personalform. Beim ersten Auftreten mit deutschem Merkwort, ins Glossar (`definition`).
- Proben: Artikelprobe, Konjugationsprobe, Steigerungsprobe, Beugeprobe, Frageprobe (nach dem Fall), Ersatzprobe.
- App-Wörter: „Wortarten-Regal“, „Fach“, „Wortkarte“, „Probe“, „Schluss“.
- „mein“, „dieser“ vor einem Nomen sind **Pronomen als Begleiter** (Orchestrator 2026-12-13). Die Seite `begleiter`
  sagt in einem Satz, dass manche Bücher sie Possessiv- und Demonstrativartikel nennen; beide Namen im Glossar.
  „kein“ und „jeder“ kommen nicht vor.
- Anrede „du“, einfache Sprache, kurze Sätze.

## Exercise patterns

- **Regal einsortieren** (`WortartenRegal`, Modus `wortart`): Satz aus dem Satzbaukasten, markierte Wörter in die
  offenen Fächer. Props `faecher`, `auswahl` (Bauplan-ids), `markieren`.
- **Merkmal bestimmen** (`WortartenRegal`, Modus `merkmal`, Prop `frage`): genus, numerus, kasus, artikelart,
  person, finit, stufe, regiert, lage, pronomenart, konjart.
- **Form bilden** (`WortartenRegal`, Modus `bilden`, Prop `frage`): plural, fall, personalform, steigerung,
  ersatz, konjunktion. Ablenker aus `falsch`.
- **Probe ausführen** (`WortProbe`, Props `probe`, `plaene`, `woerter`): artikel, konjugation, steigerung, beugen,
  fall. Antwort `{ ergebnis, schluss }`.
- **Pflichtfrage** je Seite: eine feste Frage zur Probe oder zum typischen Fehler, jede Option mit `info`; die Art
  wechselt von Seite zu Seite (single-choice, multiple-choice, true-false, matching, ordering).
- Rückmeldung nennt Wort, Probe und Ergebnis der Probe, nie nur „falsch“. Texte aus `src/data/meldungen.yaml`.

## Figures

- Das Regal selbst ist die Komponente. Statische Figuren nur, wo eine Seite etwas zeigt, das keine Aufgabe ist
  (Verb wandert ans Ende), als eigenes SVG in `src/images/`, mit `alt`, ohne eigene Farben außer den Variablen der
  Runtime.

## Sources

- Lernlandkarte Deutsch; KMK-Bildungsstandards Deutsch 2022; VGGF (grammis, IDS Mannheim); Amtliches Regelwerk
  (rechtschreibrat.com). Jede Form der Wortlisten an de.wiktionary.org, duden.de oder dwds.de geprüft; die Zahl der
  geprüften Formen steht im Plan unter Notes.

## Adding a chapter or round

1. Baustein-id aus der Karte, Seite `src/<kapitel>/<seite>.yaml` mit `competencies: [<id>]`, in `chapter.yaml`.
2. Fehlende Wörter in `src/data/<liste>.yaml` mit allen Feldern ergänzen, am Wörterbuch prüfen.
3. Neuen Bauplan in `src/data/bauplaene.yaml`; der Test `Satzbaukasten.test.ts` läuft ihn mit 1000 Seeds.
4. Neue Meldungen in `src/data/meldungen.yaml`. Blöcke nach den Mustern oben, dazu eine feste Pflichtfrage.
5. `npx --no -- lernapps check`, dann Commit.

## Rules learned from mistakes

None yet.
