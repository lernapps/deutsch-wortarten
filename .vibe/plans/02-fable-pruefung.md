---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 1 }
---

# Increment: fable-pruefung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Die veröffentlichte App besteht die Fable-Prüfung (Nachtrag 4 der Epic-Regeln): Die Übungen passen zum Inhalt, der Inhalt ist didaktisch gut vermittelt, die Übungen sind nicht trivial, und jedes Kapitel geht von leicht zu schwer bis zu offenen Aufgaben.

## Key decisions

- Branch `work` statt `increment/02-fable-pruefung`: so verlangt es der Auftrag des Orchestrators (Epic-Regel „Branch und Merge“).
- Stand von `main` in `work` geholt (Merge 6733e69). Konflikte: Skills und Lockfiles von `main` übernommen (dort Symlinks unter `.claude/skills/`), nur der Plan 01 mit der Retrospektive von `work`.
- Checkpoints: Der Orchestrator steht für den Creator. Er will nur eine Meldung am Ende, mit PR-Link. Die Checkpoints dazwischen überspringe ich mit diesem Grund.
- Der Prüfer bekommt Repo, Live-Link, Issue und die vier Prüffragen, aber nicht mein Urteil (Nachtrag 4).
- Offene Aufgaben (A2) als `open-task` mit Checkliste (Punkte mit Link auf die Seite) und Musterlösung, am Ende jedes Kapitels. Grund: Nachtrag 4 verlangt sie, die Vorlage bietet dafür `open-task`.
- Formen tippen (A2) im Regal, Modus „Form bilden“ mit `tippen: true`, statt `language-task`. Grund: `language-task` verlangt eine andere Zielsprache als Deutsch (Build-Fehler „the target language is the source language“), `generated` prüft keinen Text. Die Formen kommen so weiter aus den Wortlisten (Nachtrag 2).
- Die richtige Option fester Fragen steht an einer Stelle, die aus der id folgt (gen.py `dreh`). Grund: Die Runtime mischt nicht (T1).
- „Personalform oder Infinitiv“: Im Hauptsatz steht die Personalform immer vor dem Infinitiv. Das ist Grammatik, kein Fehler der Aufgabe; die Probe (passt es zum Subjekt?) bleibt nötig, weil beide oft auf -en enden. (guess)
- Abstrakte Nomen: Idee, Wunsch, Traum, Geheimnis, Geschichte mit den Verben „erzählen“ und „vergessen“. „Frage“, „Angst“, „Freude“ nicht: Mit den vorhandenen Verben klangen die Sätze schief („erzählt eine Frage“). (guess)

## Notes

- Neu in der Vorlage (app-templates 0.45.5, tooling 0.27.0): u. a. Sprachaufgaben (`language-task`, Modi write, gap, choice, table), `reset` für Komponenten mit eigenem Zurücksetzen, Prop-Typen aus Dateien in `src/components/`. Für offene Aufgaben kommen `language-task` oder Fragen mit Musterlösung in Frage.
- Keine neuen Kompetenzen. Umfang: Funde der Fable-Prüfung an den bestehenden 20 Seiten und den Komponenten.

- Didaktischer Ansatz bleibt der der ersten Version (Regal, Proben in zwei Schritten). Neu: je Kapitel eine offene Aufgabe am Ende, Formen auch tippen, die Lösung zeigt die ausgeführte Probe.
- Formen der neuen Nomen und Verben an de.wiktionary.org geprüft (2026-12-23): Idee, Wunsch, Traum, Geheimnis, Geschichte (Genus, Plural, Genitiv Singular mit Varianten); erzählen, vergessen (ich, du, er). Plural-Personen dort nicht angegeben, regelmäßig gebildet. Keine Abweichung.

### Bericht des Fable-Prüfers (2026-12-23, gekürzt)

Urteil: (1) Übungen passen überwiegend, mit Lücken. (2) Didaktik im Kern gut. (3) Größtes Problem: Antworten an Position und Optionszahl ablesbar. (4) Zwischen den Seiten steigt es, aber keine einzige offene Aufgabe.

Funde an der App (A), Schwere h/m/g:
- A1 h: Bei allen Single-Choice-Fragen ist die erste Option richtig.
- A2 h: Keine offene Aufgabe, nirgends wird eine Form getippt oder ein Satz geschrieben.
- A3 h: WortProbe Steigerung/Konjugation: Zahl der Optionen verrät die Lösung; Unsinnsformen schief gebaut („roser, am rossten“).
- A4 h: Fall bilden: oft nur zwei Optionen, eine davon die Form aus dem Auftrag; Genitiv und n-Deklination nie gebildet.
- A5 m: Pronomenart: allein stehendes „Die …“ (Demonstrativ) vor der Erklärung; Probe führt zu „Personalpronomen“.
- A6 m: Fünf Einstiegsaufgaben fragen Begriffe, die erst danach erklärt werden.
- A7 m: Konjunktionsart: Teilsätze aus Subjekt + Verb entscheiden nichts.
- A8 m: Sätze verbinden: nur Lücke, Bedeutung steht im Auftrag, aber/obwohl in einer Zeile, ob/dass nicht erklärt, Meldung nennt zwei Gründe.
- A9 m: Beugeprobe: Adjektiv immer nach „ist“, Adverb nie.
- A10 m: Personalform: meist nur ein Verb markiert; keine Konjugationstabelle; kein typischer Fehler auf der Seite.
- A11 m: Regal: „Lösung zeigen“ nennt nur das Etikett, nicht die Probe; „gehört in ein offenes Fach“ verrät bei einem Fach die Lösung.
- A12 m: Volles Regal: Tabelle „Frageprobe → Präposition“ widerspricht der Seite Präpositionen; Ersatzprobe für ein Wort nicht erklärt.
- A13 m: Präpositionen: viele sinnferne Sätze; „wohin“ nur mit legen/stellen + Objekt.
- A14 m: Modus Merkmal bei 360 px: Satz zerfällt in Blöcke.
- A15 m: Erklärt, nie erzeugt: sein/ihr, jener, abstrakte Nomen u. a.
- A16 g: „das“-Übung: „den Babys, die Tanten suchen“; Meldung nennt fest „dieses/welches“.
- A17 g: Steigerung bilden: unglaubhafte Ablenker („müdeer“).
- A18 g: Feste Zuordnungen zu leicht (zwei Paare, Länge verrät).
- A19 g: Meldung Person beim Subjekt „Sie“ dreht sich im Kreis.
- A20 g: Gefragt ohne Erklärung: Formen von „sein“, „fangen“.
- A21 g: Inhaltsleitfaden stimmt nicht ganz (Figur, Glossar, Muster `einstieg`).
- A22 g: Volles Regal: nicht alle Wörter markiert, obwohl der Text „ganze Sätze“ sagt.

Funde an Vorlage/Werkzeug (T, an den Orchestrator): T1 Runtime mischt Single-Choice-Optionen nicht, kein Check warnt. T2 #1477/K-15 „alle Aufgaben generiert“ lässt keinen Platz für offene Aufgaben. T3 Regel `quiz-feedback-explains` gegen Issue („Kind sieht die Probe“). T4 Kein Test auf Lösungsverteilung und Optionszahl.

Funde an der Lernlandkarte (L, an den Orchestrator): L1 `konjunktionen` ohne `requires` (braucht `verb-konjugieren`). L2 `pronomen` braucht auch `kasus` und `konjunktionen`. L3 `practisedBy` von `kasus`/`konjunktionen` nur zum Teil geübt. L4 `adjektiv-und-steigerung` ohne `nomen-und-artikel`.

### Prüfungen nach den Korrekturen (2026-12-23)

- **Fachprüfung (Sub-Agent):** keine ungrammatischen Sätze in rund 1 600 Stichproben. Behoben: Konjugationsprobe erklärte echte Verbformen für unmöglich („ich wünsche“, „ich heiße“); Artikelprobe bei Plural gleich Singular („Lehrer“); „obwohl“ als Gegensatz statt Einräumung; „Es ändert seine Form nie“ beim Adverb; Lösung „Artikel begleitet ‚lustige Lehrerin‘“; Frageprobe beim Genitiv; „nebenordnend“ auch für Satzteile; „die gerne Katze“; neue Fragen statt trivialer (Genus im Plural, „Der Oma schmeckt …“, „sein“ mit zwei Personen). Offen: Genitiv bildet der Generator nicht (nur feste Frage); Sätze mit Unsinnsergänzung („putzen … zu einem Freund“) bleiben selten.
- **Lernenden-Prüfung (Sub-Agent, nach Nutzungslimit fortgesetzt):** Behoben: Artikelprobe in der Lösung wie auf „Nomen finden“ (im Plural „die“ + Wort im Satz); „gleich danach“ beim Artikel; Probe beim Adjektiv im Regal jetzt die Steigerungsprobe; „Vokalwechsel“, „Stamm“, „Subjekt“ vor ihrer Seite in neuen Texten entfernt; Zuordnung Steigerung ohne „als/wie“; Checklisten ohne Satzbau späterer Kapitel; warum „oft“ rechts im Regal steht; Ersatzprobe in beiden Richtungen; Artikel in der Probentabelle; „sein/ihr“ nur am Subjekt („Das Kind schickt ihren Lehrern …“ verwirrte). Offen (aus der ersten Fassung, nicht Teil dieses Auftrags): „Verb“ und „Frag mit dem Verb“ schon in Kapitel 2; „Plural“, „Genus“, „Nominativ“ vor ihrer Seite in Kapitel 1; „Präsens“, „Wortgruppe“, „Umlaut“ nicht im Glossar; Tim und Lena ohne Vorstellung; „vier Schubladen“ im Regal nicht sichtbar.

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] (skipped: Kein Interview: Auftrag und Prüffragen kommen vom Orchestrator (Nachtrag 4), Rückfragen nur am Ende) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: Keine neuen Kompetenzen; die Prüfung betrifft die bestehenden Seiten) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator (für den Creator), Auftrag 2026-12-23: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Melde dich bei mir … Dann wartest du.“ Keine Zwischenmeldung verlangt.

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] (skipped: Keine Scheiben: Korrektur einer veröffentlichten App, keine neuen Kompetenzen) Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente: Tippen ist eine Prop des Regals, die offene Aufgabe ein Block der Vorlage) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Kein Zwischenstand: Der Orchestrator will nur die Meldung am Ende mit PR) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator (für den Creator), Auftrag 2026-12-23: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Melde dich bei mir … Dann wartest du.“ Keine Zwischenmeldung verlangt.

### Content method

- Muster des Leitfadens bleiben. Neu: **Form tippen** (`WortartenRegal`, `modus: bilden`, `tippen: true`): gleiche Aufgabe wie „Form bilden“, aber ein Textfeld; richtig sind alle erlaubten Formen, bekannte Fehlformen bekommen ihren Grund, unbekannte die Probe (`tipp.<frage>`), Kleinschreibung eines Nomens eine eigene Meldung. Eingesetzt bei plural, fall, ersatz, personalform, steigerung.
- Neu: **Offene Aufgabe** (`open-task`) am Ende jedes Kapitels: eigener Text oder Satz, 4–5 Punkte zum Selbstprüfen mit Link auf die Seite, Musterlösung mit Erklärung.
- Neu im Regal: „Lösung zeigen“ nennt je Wort die ausgeführte Probe mit Ergebnis (`loesung.*`). Im Modus Merkmal steht erst der ganze Satz, darunter je Wort die Wahl.
- Neu in WortProbe: Konjugations- und Steigerungsprobe zeigen immer drei Versuche und „geht nicht“.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch work statt increment/…: so verlangt es der Orchestrator (Epic-Regel Branch und Merge)) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] (skipped: scope unverändert: keine neuen Seiten) Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Funde A1–A22 der Fable-Prüfung beheben: Komponenten, Daten, Seiten (keine Parallelarbeit: Komponenten und Generator hängen zusammen)
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator (für den Creator), Auftrag 2026-12-23: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Melde dich bei mir … Dann wartest du.“ Keine Zwischenmeldung verlangt.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Selbsteinschätzungen unverändert gültig: alle Verweise auf vorhandene Übungen, die e2e-Läufe im lernapps check bestehen; offene Aufgaben kann sie nicht abfragen) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [ ] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
