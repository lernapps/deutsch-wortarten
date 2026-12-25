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
Voraussetzungen selbst. Der erste Absatz jedes Kapitels knüpft an Früheres an; `verb-wandert` und
`personalpronomen` beginnen mit „Erinnerung“.

## Content structure

- Das Modell ist das **Wortarten-Regal**: links die Wortarten, die ihre Form ändern (Nomen, Artikel, Verb,
  Adjektiv, Pronomen), rechts die, die gleich bleiben (Adverb, Präposition, Konjunktion). Jedes Kapitel öffnet ein
  oder zwei Fächer. Bis alle acht offen sind, gibt es das Fach „Noch kein Fach“.
- **Aufbau jeder Seite** (Überarbeitung nach Nachtrag 7 der Epic-Regeln, 2026-12-25):
  1. Text vor der ersten Sektion: knüpft an die vorige Seite an und sagt an einer Lage aus dem Leben, wozu (nie
     „Hier lernst du“).
  2. `einstieg`: ein kurzes, ausgedachtes Material (Nachricht, Zettel, zwei Sätze) und eine Frage, an der das Kind
     selbst etwas bemerkt. Titel und Text nennen weder Regel noch Lösung. Beispiele alltäglich, nie absurd.
  3. `probe`: eine zusammenhängende Erklärung genau dieses Funds. Definitionskarten nur für neue Fachwörter
     (Glossar), höchstens eine Tabelle, am Ende ein fetter Satz „Merke: …“. Keine `note`-Box, nichts doppelt.
  4. `uebung`: Komponenten und feste Fragen (die id `probe` bleibt, die offenen Aufgaben verlinken darauf), danach
     ein Satz, der zur nächsten Seite führt.
- Die letzte Seite jedes Kapitels endet mit einer **offenen Aufgabe** (`open-task`): Lage mit Adressat, abgedrucktes
  `material`, sie verlangt Übertragen und Begründen. 4 Punkte zum Selbstprüfen nennen den **Inhalt an diesem
  Material** (nicht die Form), je mit `source` auf `#probe`; die Musterlösung erfüllt genau diese Punkte.
- Erklärte Gegensätze werden auch geübt: Zu jeder Probe des Merksatzes gibt es eine feste Aufgabe an alltäglichen
  Sätzen (z. B. `rad-vergleich`, `jacke-wahl`, `mit-bruder`), nicht nur Komponenten.
- „Verb“ wird auf `frageprobe` kurz eingeführt, sein Fach öffnet sich in Kapitel 3. Adverbien „werden nicht
  dekliniert, einige lassen sich aber steigern“.
- Steigerung bilden: Der Auftrag nennt die Stufe nie; der Satz zeigt sie („am ___“, „___ als“). „dem/den Nachbar“
  gilt neben „Nachbarn“ (Feld `oblAuch` in `nomen.yaml`).
- Verkleinerungen auf -chen und -lein (Neutrum) stehen auf `genus`.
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
  sagt in einem Satz (in der Erklärung), dass manche Bücher sie Possessiv- und Demonstrativartikel nennen; im
  Glossar stehen nur Possessivpronomen und Demonstrativpronomen.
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
- **Form tippen** (`modus: bilden`, `tippen: true`): dieselbe Aufgabe mit Textfeld. Richtig sind alle erlaubten
  Formen; eine bekannte Fehlform bekommt ihren Grund (`grund.*`), eine unbekannte die Probe (`tipp.<frage>`),
  ein klein geschriebenes Nomen `falsch.gross`. Je Seite nach der Auswahl-Fassung. Beispiel: `nomen/numerus`,
  `plural-tippen`. (`language-task` geht nicht: Er verlangt eine Fremdsprache als Zielsprache.)
- **Probe ausführen** (`WortProbe`, `probe`, `plaene`, `woerter`, `schluesse`; Schluss `rest` = „eine andere
  Wortart“): artikel, konjugation, steigerung, beugen, fall. Beispiel: `nomen/nomen-finden`, `probe-artikel`.
- **Pflichtfrage** je Seite: feste Frage zur Probe oder zum typischen Fehler, jede Option mit `info`; die Art wechselt
  (single-choice, multiple-choice, true-false, matching, ordering). Die Runtime mischt die Optionen; Ablenker sind etwa gleich lang und echte Fehler der Altersstufe.
- **Rückmeldung**: nennt Wort und Probe, aber nie das Ergebnis oder die Lösung (Regel `quiz-feedback-explains`, K-03
  geändert am 2026-12-13). „Lösung zeigen“ zeigt die ausgeführte Probe mit Ergebnis: in WortProbe die `erklaerung`,
  im Regal je Wort `loesung.*`. Alle Texte stehen in `src/data/meldungen.yaml`.
- **Angebote verraten nichts**: Konjugations- und Steigerungsprobe zeigen immer drei Versuche und „geht nicht“
  (Test in `WortProbe.test.ts`). Bei Übungen mit Verteilung (Beugeprobe, Konjunktionsart) die Baupläne so mischen,
  dass keine Lösung über etwa zwei Drittel kommt; ein Bauplan darf dazu mehrfach in `plaene` stehen.

## Figures

- Das Regal selbst ist die Komponente. Die App hat keine statischen Figuren; die Stellung des Verbs zeigen Tabellen
  mit fett gesetztem Verb. Braucht eine Seite eine Figur: eigenes SVG in `src/images/`, mit `alt`, ohne eigene Farben
  außer den Variablen der Runtime.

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
- Fable-Prüfung (2026-12-23): Konjunktionsart nur an Teilsätzen mit drei Gliedern; „das“-Übung nie mit einem Nomen
  ohne Artikel direkt hinter dem Pronomen; allein stehendes „Die …“ (Demonstrativ) erst auf der Seite
  `relativpronomen`, wo es erklärt ist; Präpositionalgruppen nach Wechselpräpositionen im Singular; Infinitiv nach
  „gehen“ nur bei Verben mit `nachGehen: true`.
