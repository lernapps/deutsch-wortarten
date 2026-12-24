---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 2 }
---

# Plan: deutsch-wortarten, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

Kinder bestimmen die Wortart eines Wortes, indem sie es mit einer Probe befragen (Artikel? konjugieren? steigern?
beugen? bleibt gleich?), und sortieren die Wörter generierter Sätze in ein Wortarten-Regal. Dazu bestimmen sie
Merkmale (Genus, Numerus, Kasus, Person, Steigerungsstufe) und bilden verlangte Formen.

## Key decisions

- Archetyp `explainer`, Format 2, `strand: deutsch/sprache`: so verlangt es der Auftrag (Issue lernapps/apps#1477, Epic #488).
- Kapitel wie im Issue (6 Kapitel, 9 Bausteine). Mehrere Seiten je Baustein sind erlaubt (`one-competency-per-page`).
- Die „Wiederholung (recap)“ des Issues innerhalb der App (Kap. 1 in Kap. 2 und 5, Kap. 3 in Kap. 6) wird keine
  Recap-Seite, weil die App diese Bausteine selbst übt (structure.md: „A competency the app practises on a page of its
  own gets no recap page“). Stattdessen ein kurzer Erinnerungsabsatz am Anfang des Kapitels.
- Kein `scope`: Die App hat keine offene Aufgabe (`open-task`) und folgt keinem Material des Creators; alle Aufgaben
  prüft die App selbst.
- Daten statt Code (Nachtrag 3): Wortlisten, Baupläne und alle Texte für Kinder stehen in `src/data/` und gehen als
  Props in die Komponenten. Data-Props heißen `nomen`, `verben`, `adjektive`, `adverbien`, `praepositionen`,
  `konjunktionen`, `bauplaene`, `texte`; `plaene` sind die ids der Baupläne eines Blocks.
- WortProbe-Rückmeldung zeigt die richtig ausgeführte Probe (K-03). Das Tooling (quiz-feedback-explains, Hinweis) will
  in `reason` nie die Lösung; beim Orchestrator gemeldet.

## Notes

### Strang und Bausteine (aus https://lernapps.net/apps/map/deutsch.json, geöffnet am 2026-12-13)

Strang `deutsch/sprache`, `explainerFocus: competency`. Alle 9 Bausteine Richtstufe 5-6, keiner wird bisher geübt.

| Kap. | id | Schritt | requires |
|---|---|---|---|
| 1 | `nomen-und-artikel` | 1 | – |
| 1 | `genus-und-numerus` | 2 | nomen-und-artikel |
| 2 | `kasus` | 3 | genus-und-numerus |
| 2 | `praepositionen` | 4 | kasus |
| 3 | `verb-konjugieren` | 1 | – |
| 4 | `adjektiv-und-steigerung` | 1 | – |
| 4 | `adverb` | 2 | adjektiv-und-steigerung |
| 5 | `pronomen` | 2 | nomen-und-artikel |
| 6 | `konjunktionen` | 1 | – |

Reihenfolge erfüllt `prerequisites-in-order`. Kein Baustein braucht etwas außerhalb der App.

### Seiten und Kapitel (Kapitel 5 und 6 getauscht, Orchestrator 2026-12-13)

Keine Voraussetzung außerhalb der App. Jede Seite: `competencies` mit genau einer id.

| Kapitel | Seite (Datei) | id | neues Fach / Probe |
|---|---|---|---|
| 1 Nomen und ihre Begleiter | `nomen/nomen-finden` | nomen-und-artikel | Regal mit Fach Nomen; Artikelprobe |
| | `nomen/artikel` | nomen-und-artikel | Fach Artikel: bestimmt, unbestimmt |
| | `nomen/genus` | genus-und-numerus | Merkmal Genus; „das Mädchen“ |
| | `nomen/numerus` | genus-und-numerus | Merkmal Numerus, Plural bilden; Plural ohne „ein“ |
| 2 Die vier Fälle | `faelle/frageprobe` | kasus | Frageprobe nach dem Fall |
| | `faelle/deklinieren` | kasus | Nominalgruppe in den verlangten Fall setzen |
| | `faelle/praepositionen` | praepositionen | Fach Präposition; ihr Fall |
| | `faelle/wo-oder-wohin` | praepositionen | Wechselpräpositionen |
| 3 Verben konjugieren | `verben/konjugationsprobe` | verb-konjugieren | Fach Verb; Infinitiv und Personalform |
| | `verben/person-und-numerus` | verb-konjugieren | Person, Numerus, Konjugationstabelle |
| | `verben/besonderheiten` | verb-konjugieren | du liest, er fährt; wandern, lächeln |
| 4 Adjektive und Adverbien | `adjektive/steigern` | adjektiv-und-steigerung | Fach Adjektiv; Steigerungsprobe |
| | `adjektive/vergleichen` | adjektiv-und-steigerung | unregelmäßige Formen; „als“, „wie“ |
| | `adjektive/adverbien` | adverb | Fach Adverb; Beugeprobe |
| 5 Konjunktionen | `konjunktionen/verb-wandert` | konjunktionen | Fach Konjunktion; Stellung des Verbs |
| | `konjunktionen/saetze-verbinden` | konjunktionen | Bedeutung: Grund, Gegensatz, Bedingung, Zeit |
| 6 Pronomen | `pronomen/personalpronomen` | pronomen | Fach Pronomen; Ersatzprobe |
| | `pronomen/begleiter` | pronomen | Possessiv-, Demonstrativpronomen |
| | `pronomen/relativpronomen` | pronomen | Relativpronomen; „das“ dreimal |
| | `pronomen/volles-regal` | pronomen | alle acht Fächer, ganze Sätze |

Am Anfang von Kapitel 2 und 6 ein Absatz „Erinnerung“ an Kapitel 1, am Anfang von Kapitel 5 an Kapitel 3 (statt recap).

### Wie die Kinder hinkommen, und welcher Fehler abgefangen wird

- `nomen-und-artikel`: Sie probieren einen Artikel vor dem Wort aus und schließen daraus. Fehler: Nomen nach dem Sinn
  („Dinge, die man anfassen kann“); die Probe trifft auch „Freude“, „Montag“.
- `genus-und-numerus`: Sie setzen das Nomen in den Nominativ Singular und lesen den Artikel ab. Fehler: natürliches
  Geschlecht („die Mädchen“ als Femininum), „die“ im Plural als Femininum gelesen.
- `kasus`: Sie stellen die vier Fragen mit dem Verb des Satzes. Fehler: „Wen?“ und „Wem?“ verwechselt; Fall nach der
  Stellung im Satz statt nach der Frage.
- `praepositionen`: Sie finden die Präposition vor der Nominalgruppe und lesen den Fall an Artikel oder Endung ab.
  Fehler: „wegen dem“ (Genitiv); bei Wechselpräpositionen Wo und Wohin verwechselt.
- `verb-konjugieren`: Sie setzen „ich, du, er“ davor. Fehler: Infinitiv für Personalform gehalten; Person vom Inhalt
  statt vom Subjekt; „du lest“, „er fahrt“.
- `adjektiv-und-steigerung`: Sie stellen das Wort zwischen Artikel und Nomen und steigern es. Fehler: „guter, am
  gutesten“; Komparativ mit „wie“.
- `adverb`: Beugeprobe. Fehler: nur nach der Steigerung urteilen („oft, öfter“).
- `konjunktionen`: Sie schauen, wo das gebeugte Verb nach der Konjunktion steht. Fehler: „weil“ und „denn“ gleich
  behandelt; Konjunktion nach der Bedeutung statt nach der Verbstellung sortiert.
- `pronomen`: Ersatzprobe, Pfeil zum Nomen. Fehler: Pronomen als Nomen sortiert; „das“ immer als Artikel.

### Umfang

- Drin: die 9 Bausteine wie im Issue, nur Präsens, nur Aussagesätze, Nebensätze nur mit Konjunktion (Kap. 5) und als
  Relativsatz direkt nach dem Nomen (Kap. 6).
- Nicht drin: Satzglieder und Satzproben (E02), Zeitformen außer Präsens (E03), Großschreibung und das/dass (E06),
  Modalverben, Passiv, Konjunktiv (E17); Interjektion und Numerale (keine Fächer im Regal; der Generator meidet sie).
- Daten: kuratierte Wortlisten, Ziel etwa 80 Nomen, 40 Verben, 30 Adjektive, 15 Adverbien, alle Präpositionen und
  Konjunktionen aus dem Issue. Jede Form am Wörterbuch geprüft. Gemieden: schwankendes Genus oder schwankender Plural,
  „kein“, „jeder“, Adverbien mit verwandtem Adjektiv („heute“/„heutig“) in der Beugeprobe, Adjektive beim Verb in
  Aufgaben zu Adjektiv und Adverb.
- Sprache: nur Deutsch.

### Prüfung der Musterseite (2026-12-13)

Lernender (Klasse 5) und Fachprüfung (Deutsch). Behoben:
- Artikelprobe falsch bewertet bei Nomen im Plural („Kakteen“: „die“ ist richtig) und bei Adjektiven direkt hinter
  einem Artikel („die kalten Suppen“). Jetzt: Nomen nur in Grundform oder im Plural (Nom., Akk.), Plural mit „die“;
  andere Wörter nie direkt hinter einem Begleiter und nie am Satzanfang.
- Großschreibung verriet die Nomen. Jetzt: Übungen mit `klein: true` zeigen den Satz klein; die Seite sagt, warum.
- Im Regal waren nicht alle Nomen markiert. Jetzt: Im Modus wortart sind alle Wörter der offenen Fächer markiert.
- Rückmeldung nannte nur die erste falsche Karte. Jetzt: jede falsche Karte. Unfertige Antwort: keine Antwort, bis
  jede Karte liegt.
- Artikelprobe genauer erklärt (Wortgruppe; der Artikel gehört zum Nomen), Merke zu „die kalten Suppen“, feste
  Fragen mit neuen Fällen in Kleinschreibung und einer Aufgabe „Fehler finden“; „Vor sie passt“ korrigiert.
- Regal: Auswahl-Zeichen „➜“ statt „✓“, Fach-Hinweis „kommt auf der nächsten Seite“, Fokus springt zur nächsten
  Karte, Zurücklegen wählt die Karte nicht gleich wieder aus.
- Generator: kein Dativ Plural ohne Artikel mehr („schenkt Mädchen die Banane“).
Offen gelassen: Bei 360 px bricht der Satz in Karten um; „Richtig!“ ohne Begründung zeichnet die Runtime.
Wortliste: 34 Nomen an Wiktionary geprüft (Fachprüfer), kein Fehler; fehlende Varianten (Kaktusse ugs., Klavieres)
harmlos.

### Fachprüfung der ganzen App (2026-12-13)

58 generierte Blöcke mit je 40 bis 400 Seeds geprüft. Behoben:
- Personalform bilden nach „Sie“ (Singular oder Plural): solche Aufgaben kommen nicht mehr.
- Ersatzprobe: kein Akkusativpronomen hinter einem Dativobjekt aus Nomen, keine Karte mit Genitivattribut.
- Wo oder wohin: „wohin“ nur noch mit Verben, die etwas an einen neuen Ort bringen (legen, stellen); Text und feste
  Aufgabe ohne „Springen ist eine Bewegung“.
- Genitivattribut nur mit „des“ (Maskulinum, Neutrum), nie mit „der“, das sich als Dativ lesen ließe.
- Fall bestimmen nur, wo er eindeutig ist (Form oder Numerus unterscheidet Nominativ und Akkusativ).
- Numerus nur an Nomen, deren Singular und Plural im Satz verschieden aussehen.
- Konjunktionsart: Hinweis „Erweitere den Teilsatz“; Konjunktion bilden nur Grund oder Gegensatz, „wenn“ nie
  Ablenker bei „Zeit“; Fall nach Präposition bilden ohne Genitivpräpositionen.
- Artikelprobe nicht an Verben in Infinitivform („das Putzen“); Konjugationsprobe in Kap. 3 ohne Schluss Adjektiv.
- Ablenker: Plural mit echten Fehlern (ohne Umlaut, -s, -e/-en), Steigerung ohne „gelbiger“.
- Fall bilden nur, wo sich die Form ändert (Dativ, Akkusativ Maskulinum); Artikel bilden nicht, wenn er schon davor
  steht; doppelte Blöcke ersetzt.
- Texte: kein Perfekt auf der Seite Artikel; „im Nominativ Plural immer die“; Dativ-Plural-Ausnahme (den Omas);
  Infinitiv auf -en oder -n; Adverb-Definition mit „leider“; „obwohl“ als Einräumung; Meldungen nicht.pronomen,
  nicht.konjunktion, nicht.adverb genauer; „wissen, ob“ entfernt; „sitzen“ nur mit Ortsangabe.
Offen gelassen: Steigerungsstufe nach „sein“ ist an „am“ und „als“ erkennbar (attributive Steigerung baut der
Generator nicht); Zuordnungen Präposition → Fall bleiben Nachschlagen.

### Prüfung der ganzen App als Lernender (2026-12-13)

Alle 20 Seiten bei 360 px, 155 richtige Antworten angenommen. Behoben:
- „Gesucht: ein Gegensatz“: aber und obwohl waren bei kurzen Teilsätzen beide richtig. Jetzt nur Teilsätze mit drei
  Gliedern, in denen die Stellung des Verbs entscheidet; Meldung grammatisch richtig.
- Superlativ gesucht, Komparativ gewählt: Meldung sagt jetzt „Das ist der Komparativ. Gesucht ist der Superlativ.“
- „ein Tante“ → richtiger unbestimmter Artikel; Frageprobe nicht an Genitivattributen; „Wessen?.“ ohne doppeltes
  Zeichen.
- Steigerungsprobe: Schluss nur noch Adjektiv oder „eine andere Wortart“; nie an „sein“. Seite Adverbien ohne
  Aufgabe, die nur mit der Steigerung entscheidet; Beugeprobe nur an Adjektiven nach „sein“.
- „Noch kein Fach“ falsch gewählt: Meldung ohne „Proben“ (die kommen erst danach).
- Begriffe vor ihrer Seite: Genus ohne „Nominativ“ (Grundform wie im Wörterbuch); Nominalgruppe, Subjekt,
  Hauptsatz, Nebensatz definiert und im Glossar; Seite Person und Numerus ohne Vokalwechsel (Bauplan
  `konjugation-regel`); keine Possessiv- und Demonstrativpronomen vor Kapitel 6; Steigern ohne die Tabelle, die
  Vergleichen bringt.
- „beugen“ auf der Seite Adverbien erklärt; Rückblick-Tabelle mit Steigerungsprobe; Kapiteltext 4; Erinnerungen
  nennen ihr Kapitel; kein leerer Kasten im vollen Regal; Genitivattribut nur an Nomen im Singular.
Offen gelassen: Im Modus Merkmal bricht der Satz bei 360 px in Karten um.

### Prüfung der Wortlisten (2026-12-13)

Alle Formen in `src/data/nomen.yaml`, `verben.yaml`, `adjektive.yaml` automatisch gegen die Flexionstabellen von
de.wiktionary.org verglichen (Genus, Plural, Genitiv Singular, n-Deklination; Präsens du und er, auch die nach Regel
berechneten; Komparativ, Superlativ): 453 Formen stimmen, keine Abweichung. 17 Einträge, deren Seite beim ersten
Abruf nicht kam, einzeln nachgeschlagen: alle richtig. „leihen“ nach HTTP 429 später geprüft: leihst, leiht, richtig. Adverbien, Präpositionen (Fall) und Konjunktionen sind geschlossene Wortarten und nicht einzeln an einem
Wörterbuch geprüft; der Fall der Präpositionen folgt der Liste im Issue.

### Quellen (geöffnet)

- Auftrag: Issue lernapps/apps#1477, Epic #488 mit Kommentar „Gemeinsame Regeln“; Konzepte K-15 und K-03 mit Mockups
  (lernapps/app-templates, Branch `konzepte/deutsch`, `docs/konzepte/`).
- Recherche des Fachs: `.vibe/research-deutsch.md` in lernapps/apps (Zeilen 152–165: KMK, HE, BY, NW stimmen für 5-6).
- KMK-Bildungsstandards Deutsch ESA/MSA, i. d. F. 23.06.2022, S. 42 (Fachausdrücke I), verweist für die Sek I auf
  das Verzeichnis grundlegender grammatischer Fachausdrücke (VGGF, https://grammis.ids-mannheim.de/vggf).
- VGGF-Einträge Artikel (2191), Pronomen (2194), Adverb (2205), geöffnet.
- Wörterbücher für die Wortlisten, erreichbar: duden.de, de.wiktionary.org, dwds.de. Amtliches Regelwerk:
  rechtschreibrat.com. Noch nicht geprüft: die einzelnen Wörter (kommt mit den Wortlisten).

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Beide Entscheidungen einverstanden (keine Recap-Seiten innerhalb der App; WortProbe ohne verlaengern). Funde übernommen: PascalCase-Dateinamen, WortProbe baut E01 zuerst, Pflichtübung je Seite eine feste Frage, Formen nach Regeln und früh messen. Begleiter bleiben Pronomen wie im Issue, ein Satz nennt den Namen Artikel, kein und jeder meidet der Generator. Kapitel 5 und 6 tauschen: erst Konjunktionen, dann Pronomen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Die Antworten stehen im Auftrag (Issue #1477), den der Orchestrator für den Creator vertritt.

- Goal: what learners do in the app, what they learn. → Issue: „Ich finde heraus, zu welcher Wortart ein Wort gehört,
  indem ich es befrage.“
- Learners: subject, school year, prior knowledge. → Deutsch, Richtstufe 5-6, Wortarten aus der Grundschule bekannt.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel). → Issue: Modell „Wortarten-Regal“; generierte Übungen mit vielen Aufgaben zählen am meisten.
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments. → Issue: Wortart nach
  Sinn statt nach Bau; grammatisches statt natürliches Geschlecht („das Mädchen“); Plural ohne unbestimmten Artikel;
  Steigerung allein trennt Adjektiv und Adverb nicht; „das“ als Artikel, Demonstrativ- oder Relativpronomen.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests). → ich, nach Issue und Quellen; kein eigenes Material.
- Amount: how much content in the first version; what comes later. → alle 6 Kapitel, 9 Bausteine.
- Languages: German only, or German and English. Never English only. → nur Deutsch (Regeln #488, Abschnitt 2).
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode. → fixed by the archetype.
- Terms: the creator's words for the main things in the app, used everywhere. → Fachausdrücke der KMK mit deutschem
  Merkwort (Regeln #488): Nomen, Artikel, Verb, Adjektiv, Pronomen, Präposition, Konjunktion, Adverb; Nominativ (Wer oder
  was?) usw.; „Wortarten-Regal“, „Fach“, „Wortkarte“, „Probe“. Keine Klassenstufe in Texten (Nachtrag 1).
- Finding the app: what teachers and parents would search for. → offen bis zum Katalogeintrag (macht der Orchestrator).

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Ja. Plan mit 6 Kapiteln und 20 Seiten, Kap. 5 und 6 getauscht; Kerntypen wie in kerntypen.ts bestätigt und in K-15 eingetragen; WortProbe-Props probe, plaene, woerter; Wortlisten als Daten über Props, Lexikon als Argument; Musterseite nomen/nomen-finden, mit Vorschau-Link und gemessener Größe melden.

### Content method

**Bausteine der App**
- `Satzbaukasten.ts` (K-15, zuerst hier gebaut): Wortlisten in `SatzbaukastenWoerter.ts`, Baupläne in
  `SatzbaukastenPlaeneWortarten.ts`, Kerntypen nach `.vibe/sketches/kerntypen.ts` (vom Orchestrator bestätigt, bevor
  gebaut wird). Test `Satzbaukasten.test.ts` mit 1000 Seeds je Bauplan.
- `WortProbe` (K-03, zuerst hier gebaut): Proben `artikel`, `konjugation`, `steigerung`, `beugen`, `fall`. Prüft
  Ergebnis der Probe und Schluss aus dem `Satz`. Kann nicht: freie Sätze des Kindes prüfen.
- `WortartenRegal` (eigene Komponente): Modi `wortart`, `merkmal`, `bilden`. Prüft gegen Wortart und Merkmale des
  `Satz`. Kann nicht: Wörter außerhalb der Wortlisten, Sätze des Kindes.
- Warum Komponenten (`prefer-built-in-block`): Ein `generated`-Block kann keine Sätze bauen und keine Kongruenz
  sichern; Fragen-Typen kennen kein Einsortieren in Fächer. Die Sätze müssen aus dem Satzbaukasten kommen.
- Pflichtübung je Seite: eine feste Frage (single-choice, multiple-choice, true-false, matching oder ordering) zur
  Probe oder zum typischen Fehler, mit `info` je Option (Nachtrag 2 der Regeln). Keine Wortlisten im YAML.
- Baupläne: `nominal` (1–3 Nominalgruppen, Kap. 1), `faelle` (Subjekt, Dativ-, Akkusativobjekt, Genitiv bei
  Präposition), `praep` (Präpositionalgruppe mit Akk/Dat/Gen), `wechsel` (Verb der Lage oder Richtung),
  `konjugation` (Subjekt mit Person 1–3, Sg/Pl, manchmal zweites Verb im Infinitiv), `adjektiv` (Attribut, nach
  „sein“, Vergleich mit „als“), `adverb` (Adverb der Zeit, des Ortes, der Art), `verbunden-neben`, `verbunden-unter`
  (zwei Sätze mit Konjunktion, Verb am Ende), `pronomen` (Personal-, Possessiv-, Demonstrativpronomen mit Bezug),
  `relativ` (Hauptsatz mit Relativsatz nach dem Nomen), `alles` (Mischung für das volle Regal).

**Muster (exercise-patterns)**
- Erkennen (zuordnen): Regal `wortart`, WortProbe mit Schluss Wortart.
- Bestimmen (Merkmal benennen): Regal `merkmal` (Genus, Numerus, Kasus, Artikelart, Person, Stufe, Fall nach
  Präposition, Wo/Wohin, Pronomenart, Konjunktionsart).
- Bilden (Form wählen oder tippen): Regal `bilden`, Ablenker aus `falsch`.
- Entscheiden mit Grund: feste Frage, jede Option mit `info`.
- Falsche Antwort: `reason` nennt Wort, Probe und ihr Ergebnis für dieses Wort (Issue, Abschnitt „Falsche Antwort“
  je Kapitel).

**Je Seite (Engagement):** Einstieg = erste Aufgabe vor der Erklärung, Wechsel = sehen/tun/lesen, Lohn = ein Fach
mehr im Regal, Geschichte = keine (Anker: die Sprache ist der Gegenstand).
- nomen-finden: Einstieg Regal mit nur „Nomen“ und „Noch kein Fach“; Artikelprobe; WortProbe artikel; Frage: Ist
  „Freude“ ein Nomen?; Lohn: erstes Fach.
- artikel: Einstieg zwei Sätze („der Hund“, „ein Hund“); Regal merkmal Artikelart; Regal wortart Nomen+Artikel;
  matching bestimmt/unbestimmt.
- genus: Einstieg „das Mädchen“; Regal merkmal Genus; bilden Artikel im Nom. Sg.; true-false zum natürlichen Geschlecht.
- numerus: Einstieg „Giraffen putzen Klaviere“; merkmal Numerus; bilden Plural; single-choice „Wo ist der unbestimmte
  Artikel im Plural?“.
- frageprobe: Einstieg Frage an einen Satz; WortProbe fall; merkmal Kasus; ordering der vier Fragen zu den Fällen.
- deklinieren: Einstieg Lücke; bilden Fall setzen; merkmal Kasus; multiple-choice „Welche Formen sind Dativ?“.
- praepositionen: Einstieg „wegen des Regens“; Regal wortart mit Präposition; merkmal regierter Fall; matching
  Präposition → Fall.
- wo-oder-wohin: Einstieg „auf dem Tisch“ / „auf den Tisch“; merkmal Wo/Wohin; bilden Fall nach Wechselpräposition;
  single-choice.
- konjugationsprobe: WortProbe konjugation; Regal wortart mit Verb; merkmal finit/Infinitiv; true-false.
- person-und-numerus: Tabelle; merkmal Person; bilden Personalform zum Subjekt; ordering einer Tabelle.
- besonderheiten: bilden „du liest“, „er fährt“, „wir lächeln“; merkmal; single-choice mit „du lest“.
- steigern: WortProbe steigerung; Regal wortart mit Adjektiv; bilden Komparativ/Superlativ; matching unregelmäßig.
- vergleichen: bilden mit „als“; merkmal Stufe; multiple-choice.
- adverbien: WortProbe beugen; Regal wortart Adjektiv/Adverb; Merke „Steigerung allein entscheidet nicht“; true-false.
- verb-wandert: Regal wortart mit Konjunktion; merkmal neben-/unterordnend; Figur: Verb wandert ans Ende; single-choice.
- saetze-verbinden: bilden passende Konjunktion (Bedeutung); merkmal; matching Bedeutung.
- personalpronomen: Regal wortart mit Pronomen; bilden Ersatz (dem Pinguin → ihm); true-false.
- begleiter: merkmal Pronomenart; Satz „manche Bücher sagen Possessivartikel“; matching Besitzer.
- relativpronomen: merkmal „das“: Artikel, Demonstrativ- oder Relativpronomen; WortProbe; single-choice.
- volles-regal: Regal wortart mit allen acht Fächern, ganze Sätze; Lohn: das volle Regal; Rückblick auf alle Proben.

**Später ergänzen:** ein neuer Bauplan kommt in `SatzbaukastenPlaeneWortarten.ts` und in die Liste des Tests; ein
neues Wort mit allen Merkmalen in `SatzbaukastenWoerter.ts`, am Wörterbuch geprüft.

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Satzbaukasten: Kern (Satzbaukasten.ts nach den bestätigten Kerntypen), erste Wortlisten (Nomen, Verben) und Bauplan 'nominal', Test mit 1000 Seeds; Größe gzip messen und melden
- [x] WortartenRegal (Modus wortart) und WortProbe (Probe artikel) mit Logikmodul und Tests
- [x] Musterseite nomen/nomen-finden: Text, Artikelprobe, Regal mit Fach Nomen, WortProbe, feste Frage; als Lernender prüfen
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator, 2026-12-13: fachlich und didaktisch gut; klein: true bestätigt; reason nennt die Probe, nicht Ergebnis und Schluss (Tooling gewinnt, K-03 geändert); übrige 19 Seiten nach dem Muster bauen; Aussehen und Ton prüft der Mensch, sobald die Vorschau geht.
- [x] Kapitel 1 fertig: artikel, genus, numerus mit Regal merkmal und bilden
- [x] Kapitel 2: Baupläne faelle, praep, wechsel; WortProbe fall; Seiten frageprobe, deklinieren, praepositionen, wo-oder-wohin
- [x] Kapitel 3: Bauplan konjugation, WortProbe konjugation; Seiten konjugationsprobe, person-und-numerus, besonderheiten
- [x] Kapitel 4: Baupläne adjektiv, adverb; WortProbe steigerung und beugen; Seiten steigern, vergleichen, adverbien
- [x] Kapitel 5: Baupläne verbunden-neben, verbunden-unter; Seiten verb-wandert, saetze-verbinden
- [x] Kapitel 6: Baupläne pronomen, relativ, alles; Seiten personalpronomen, begleiter, relativpronomen, volles-regal
- [x] Wortlisten an Wiktionary, Duden und DWDS prüfen und die Zahl der geprüften Formen unter Notes festhalten
- [x] Zwei Prüfer starten (Kind der Klasse 5-6, fachlich Deutsch mit Regelwerk), Funde beheben und unter Notes festhalten
<!-- tasks: pages (8 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Mensch über den Orchestrator, 2026-12-14: Deine App darf online gehen. PR #1 per Squash nach main mergen, Deploy abwarten, App prüfen, melden.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] (skipped: Den Katalogeintrag hat der Orchestrator angelegt (Auftrag #1477); die Listing-Prüfung hat bestanden.) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Orchestrator: Der Plan muss nicht auf main; die Listing-Prüfung hat den Eintrag ohne ihn bestanden.) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Orchestrator, 2026-12-14: Wortarten ist live geprüft. Die Listing-Prüfung hat den Eintrag bestanden (Listing-PR vom Orchestrator).
- [x] (skipped: Der Plan bleibt auf work (Orchestrator).) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

### Phases reached

commit; Recherche, Plan, Musterseite und Veröffentlichen bestätigt; veröffentlicht (main 678a8e5, live unter
https://lernapps.net/deutsch-wortarten/ geprüft). Den Squash-Merge und den Katalogeintrag hat der Orchestrator
gemacht: Der Merge war in dieser Session nicht erlaubt (Rechteprüfung), der Eintrag ist laut Auftrag seine Aufgabe.

### Creator turns after the plan

Der Orchestrator antwortete für den Creator. Nach der Bestätigung des Plans 8 Nachrichten:
1. Nachtrag 3 (Daten und Texte über Props), 2. Antwort Musterseite (`klein` bestätigt, `reason` ohne Ergebnis),
3. Fund „leider“ (Kommentaradverb), 4. zwei Kern-Funde aus E02 (kein Nomen doppelt, Singular nach
Genitivpräpositionen), 5. Regel „Eingabe nur bei neuem Seed leeren“, 6. Rückmeldung des Menschen „erst das Modell,
dann die Karten“, 7. Freigabe zum Veröffentlichen, 8. Abschluss (Plan nicht auf main, Retrospektive füllen).

### Where I had to guess

- Seitenschnitt (20 Seiten, 2 bis 4 je Kapitel) und die Art der festen Pflichtfrage je Seite: selbst gewählt, beim
  Plan bestätigt.
- Satzbau-Regeln, die im Konzept fehlten (Valenz `ort`, Verschmelzung „im/zum“ meiden, kein Dativ Plural ohne
  Artikel, Genitivattribut nur mit „des“, Mehrdeutigkeit meiden): aus den Funden der Prüfer, dem Orchestrator
  gemeldet.
- Adverbien, Präpositionen und Konjunktionen nicht einzeln am Wörterbuch geprüft (geschlossene Wortarten; der Fall der
  Präpositionen folgt dem Issue).
- Die Steigerungsstufe nach „sein“ bleibt an „am“ und „als“ erkennbar (der Generator baut keine gesteigerten
  attributiven Adjektive).
- Plan-Aufgaben Katalogeintrag und „Plan auf main“: übersprungen, weil der Orchestrator sie übernimmt bzw. nicht
  braucht.
