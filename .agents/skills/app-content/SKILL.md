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

Jeder Komponentenblock nennt die Daten als Props: `nomen: { data: nomen }`, `verben`, `adjektive`, `adverbien`,
`praepositionen`, `konjunktionen`, `bauplaene: { data: bauplaene }`, `texte: { data: meldungen }`. Dazu `plaene`
(ids der Baupläne aus `src/data/bauplaene.yaml`) und die Props des Musters. `klein: true` zeigt den Satz klein, wo die
Großschreibung ein Nomen verraten würde (Orchestrator, 2026-12-13). Beispiele (`examples`) für Seed 1: `accepted` =
`solution`, `rejected` = `wrong`.

- **Regal einsortieren** (`WortartenRegal`, `modus: wortart`): `faecher` (offene Fächer), `markieren` (Wortarten, die
  markiert werden dürfen), `anzahl`. Alle Wörter offener Fächer sind markiert (bei mehr als `anzahl` eine Auswahl),
  dazu andere bis `anzahl`. Beispiel: `nomen/nomen-finden`, `regal-einstieg`.
- **Merkmal bestimmen** (`modus: merkmal`, `frage`): genus, numerus, kasus, artikelart, person, finit, stufe,
  regiert, lage, pronomenart, konjart, das. Beispiel: `faelle/frageprobe`, `kasus`.
- **Form bilden** (`modus: bilden`, `frage`): plural, fall, praepfall, ersatz, personalform, steigerung,
  konjunktion, artikel. Beispiel: `faelle/deklinieren`, `fall-bilden`.
- **Probe ausführen** (`WortProbe`, `probe`, `plaene`, `woerter`, `schluesse`; Schluss `rest` = „eine andere
  Wortart“): artikel, konjugation, steigerung, beugen, fall. Beispiel: `nomen/nomen-finden`, `probe-artikel`.
- **Pflichtfrage** je Seite: feste Frage zur Probe oder zum typischen Fehler, jede Option mit `info`; die Art wechselt
  (single-choice, multiple-choice, true-false, matching).
- **Rückmeldung**: nennt Wort und Probe, aber nie das Ergebnis oder die Lösung (Regel `quiz-feedback-explains`, K-03
  geändert am 2026-12-13). Die ausgeführte Probe mit Schluss zeigt „Lösung zeigen“. Alle Texte stehen in
  `src/data/meldungen.yaml`.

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
3. Neuen Bauplan in `src/data/bauplaene.yaml`; der Test `Satzbaukasten.test.ts` baut jeden Bauplan (außer Teilen
   wie `*-teil`, `einfach`) mit 1000 Seeds.
4. 1 bis 3 ihrer Übungen in `selfAssessment` des Kapitels aufnehmen, wie Skill `lernapps-explainer-self-assessment`
   sagt (am besten Komponentenblöcke, je Schritt 2 bis 3 Übungen).
5. Neue Meldungen in `src/data/meldungen.yaml`. Blöcke nach den Mustern oben, dazu eine feste Pflichtfrage.
6. `npx --no -- lernapps check`, dann Commit.

## Rules learned from mistakes

- Artikelprobe nur an Nomen in Grundform oder im Plural (Nom., Akk.) und nie an einem Wort direkt hinter einem
  Begleiter: sonst bewertet die App „die Kakteen“ oder „die kalten Suppen“ falsch (Fachprüfung der Musterseite).
- Großschreibung verrät das Nomen: Übungen, die Nomen erkennen lassen, mit `klein: true`.
- Kein Dativ Plural ohne Artikel („schenkt Mädchen die Banane“): mehrdeutig für Kinder.
- `reason` nennt die Probe, nie ihr Ergebnis.
