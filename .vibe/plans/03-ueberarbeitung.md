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
failedChecks: {}
---

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal


Jede Seite sagt, wozu sie da ist, führt vom Fund zur Erklärung, und jede offene Aufgabe lässt sich an ihrem Inhalt selbst prüfen (Nachtrag 7).

## Key decisions


- Branch `ueberarbeitung` statt `increment/…`: Auftrag des Orchestrators.
- Alle 20 Seiten werden umgebaut: keine hatte Anschluss und Wozu. Übungskomponenten, Daten und ids bleiben.
- `regal-einstieg` (Nomen finden) entfällt: Der neue Fund ersetzt die Sortieraufgabe ohne Regel.
- Ein neuer Fund je Seite als feste Frage, Komponenten wandern in die Übung.
- Offene Aufgaben nur am Kapitelende (wie bisher), jetzt mit Lage, Adressat, `material`. (guess)
- Konjunktionen: „obwohl“ und „aber“ stehen als ein Gegensatz, getrennt nach Stellung des Verbs (vorher „Einräumung“ neben „Gegensatz“).

## Notes


- Keine neuen Kompetenzen. Bestand: Wozu fehlte auf allen Seiten; Definitionskarte, Tabelle und „Merke“ wiederholten sich; die 6 offenen Aufgaben hatten weder Adressat noch Material.
- Keine neuen Sachfakten mit Quellenbedarf: Die Grammatik steht schon in der App; neue Texte sind ausgedacht.

### Bericht des Fable-Prüfers (2026-12-25, gekürzt)

Urteil: Der rote Faden trägt meist; er riss bei vergleichen, sätze-verbinden, artikel, numerus, weil die Übungen den Fund nicht übten. Offene Aufgaben zimmer, adjektiv-adverb, verbinden mit Mängeln. Dazu: Fachwörter vor ihrer Einführung, Hinweise mit Lösung, „Das ist der Genitiv“ bei formgleichem Dativ, „die Krokodilen“ in „Lösung zeigen“, „mehr Rosen“ als zweiter richtiger Steigerungsversuch.

Behoben: alle hohen und mittleren Funde bis auf die unten genannten, dazu die meisten geringen.

Offen:
- Kasus mit nur durch Stellung erkennbaren Gruppen: nicht geändert, solche Nomen fragt `fallEindeutig` nicht ab.
- „artikelart“ bleibt ein Etikett-Abfragen (in der Selbsteinschätzung); dazu neu `fuchs-luecken`.
- Die Steigerungsaufgaben der Komponente nennen weiter die gesuchte Stufe.
- „dem Nachbar“ wird abgelehnt (laut Prüfer seltene Nebenform, nicht nachgeschlagen). „in einer Wiese“ kann der Generator noch bauen.
- „Wörter auf -chen sind Neutrum“ nicht ergänzt (neuer Fakt, keine Quelle geprüft).
- `praepfall` übt weiter keine Genitiv-Präpositionen.

### Folge-PR (2026-12-25, Wunsch des Orchestrators)

- „dem/den Nachbar“ gilt neben „Nachbarn“: an de.wiktionary.org/wiki/Nachbar nachgesehen (Dativ und Akkusativ). Die Duden-Seite ließ sich nicht auslesen.
- „-chen und -lein sind immer Neutrum“ auf der Seite Genus: nachgesehen an de.wikipedia.org/wiki/Diminutiv („stets sächlich“). Die Duden-Grammatik, die der Orchestrator nennt, habe ich nicht geöffnet.
- Steigerung bilden: Der Auftrag nennt die Stufe nicht mehr; Aufgaben nur mit „am ___“ oder „___ als“.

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
- [x] (skipped: Kein Interview: Auftrag (Nachtrag 7) vom Orchestrator) Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] (skipped: Keine neuen Kompetenzen und keine neuen Sachfakten) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] (skipped: Keine neue Art von Inhalt: Muster der App und des Vorbilds) The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator (für den Creator), Auftrag 2026-12-25: „Die Checkpoints beantworte ich an Stelle des Creators. Der Creator hat ein stehendes Ja gegeben: Die Überarbeitung darf live gehen, wenn sie für mich schlüssig ist. Den Merge mache ich.“

### Answers

<!-- The creator's answers, in their words, one bullet each. -->

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] (skipped: Keine Scheiben: Umbau einer veröffentlichten App) Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Zwischenstand laut Auftrag nur als Bestand gemeldet) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator (für den Creator), Auftrag 2026-12-25: „Die Checkpoints beantworte ich an Stelle des Creators. Der Creator hat ein stehendes Ja gegeben: Die Überarbeitung darf live gehen, wenn sie für mich schlüssig ist. Den Merge mache ich.“

### Content method

- Seitenaufbau wie im Inhaltsleitfaden (neu): Wozu, Fund mit fester Frage, eine Erklärung (`text`, `definition`, eine `table`), Übung mit den bisherigen Komponenten.
- Offene Aufgaben: `open-task` mit `material`.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Branch ueberarbeitung statt increment/: Auftrag des Orchestrators) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] (skipped: scope unverändert: keine neuen Seiten) Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Umbau der 20 Seiten und Korrekturen nach der Fable-Prüfung (ohne Parallelarbeit)
<!-- tasks: slices (1 added): one per competency, as written in Plan -->
- [x] (skipped: Lernenden-Sicht prüfte der Fable-Prüfer (Auftrag Schritt 6)) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Lernenden-Prüfung übernahm der Fable-Prüfer (Auftrag Schritt 6)) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: Fachprüfung übernahm der Fable-Prüfer (Auftrag Schritt 6)) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Von der Orchestrator-Session weitergegeben, 2026-12-25, Worte des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Selbsteinschätzung unverändert: alle verwiesenen Übungen bestehen weiter) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Von der Orchestrator-Session weitergegeben, 2026-12-25, Worte des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: Eintrag im Katalog unverändert) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Nie auf main pushen (Auftrag): Der Plan kommt mit dem Folge-PR nach main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [x] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
      Creator: Von der Orchestrator-Session weitergegeben, 2026-12-25, Worte des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] (skipped: Plan kommt mit dem Folge-PR nach main) If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached


commit; veröffentlicht (PR #9, von der Orchestrator-Session gemergt, Pages grün, Seite live). Danach ein kleiner Folge-PR.

### Creator turns after the plan


0 vom Creator; 1 Hinweis des Orchestrators (Satz zu den Adverbien), eingearbeitet.

### Where I had to guess


Offene Aufgaben nur am Kapitelende. „Verb“ in Kapitel 2 kurz eingeführt, statt die Kapitel umzustellen. Lernenden- und Fachprüfung der Vorlage ersetzt durch den Fable-Prüfer (Auftrag).
