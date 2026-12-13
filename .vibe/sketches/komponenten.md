# Skizzen: WortartenRegal und WortProbe

Farben, Schrift und Knöpfe kommen von der Runtime (`--page-*`). „Prüfen“, Rückmeldung und „Lösung zeigen“ zeichnet
die Runtime. Bei 360 px steht alles untereinander.

## WortartenRegal, Modus `wortart` (Kapitel 1, Seite „Nomen finden“)

1. **Start.** Oben der Satz als Reihe von Wortkarten: `Eine` `Giraffe` `putzt` `das` `Klavier` `.`
   Die zu sortierenden Karten haben Rahmen und sind fett (nie nur Farbe). Darunter das Regal:

   ```
   ┌──────────── ändern ihre Form ────────────┐ ┌──── bleiben gleich ────┐
   │ [Nomen]  [Artikel]  ░Verb░  ░Adjektiv░  ░Pronomen░ │ ░Adverb░ ░Präposition░ ░Konjunktion░ │
   └──────────────────────────────────────────┘ └────────────────────────┘
                          [Noch kein Fach]
   ```

   Offene Fächer sind Knöpfe. Geschlossene sind grau gestrichelt mit „kommt in Kapitel 3“ (Text, kein Schloss-Bild
   allein). „Noch kein Fach“ ist offen, solange nicht alle acht Fächer offen sind.
2. **Karte wählen.** Klick oder Enter auf `Giraffe`: Die Karte ist gewählt (Häkchen und dicker Rahmen). Ein Satz
   unter dem Satz sagt: „Gewählt: Giraffe. Wähl jetzt ein Fach.“
3. **Fach wählen.** Klick auf [Nomen]: Die Karte steht jetzt im Fach Nomen, im Satz bleibt sie mit dem Fachnamen
   darunter klein beschriftet („Nomen“). Noch einmal klicken holt sie zurück.
4. **Alle markierten Karten liegen in Fächern.** Das Kind drückt „Prüfen“ der Runtime. Falsch: Die Runtime zeigt
   `reason`, z. B. „‚putzt‘: Vor ‚putzt‘ passt kein Artikel (der putzt?). Es ist kein Nomen.“
   Die Karte selbst zeigt nach „Prüfen“ nichts, was die Lösung verrät.

Tastatur: Tab zu jeder Karte und jedem Fach, Enter/Leertaste wählen. Screenreader: Satz als Liste „Wortkarten“, jede
markierte Karte „zu sortieren, liegt in: kein Fach“; Regal als Gruppe „Wortarten-Regal“ mit zwei Untergruppen.

## WortartenRegal, Modus `merkmal` (Kapitel 1, „Genus“; Kapitel 2, „Frageprobe“)

1. Satz wie oben. Die markierten Karten bekommen unter sich eine kleine Schublade mit Wahl (Radiogruppe):
   `Giraffe` → (Maskulinum) (Femininum) (Neutrum). Im Kapitel 2 → (Nominativ) (Genitiv) (Dativ) (Akkusativ).
2. Das Kind wählt je Karte. „Prüfen“. Falsch: „‚Klavier‘: Setz das Nomen in den Nominativ Singular: das Klavier.
   ‚das‘ zeigt: Neutrum.“

## WortartenRegal, Modus `bilden` (Plural, Fall setzen, Personalform, Steigerung)

1. Satz mit Lücke: „Eine Giraffe putzt ___ .“ Darüber der Auftrag: „Setz ‚das Klavier‘ in den Plural.“
2. Angebote (Radiogruppe, 3–4): „die Klaviere“, „die Klaviers“, „die Klavieren“; oder ein Tippfeld mit Label, wo die
   Seite es verlangt (`eingabe: tippen`).
3. „Prüfen“. Falsch: „‚Klavieren‘ ist der Dativ Plural. Der Nominativ Plural heißt ‚die Klaviere‘.“ (Grund, nicht nur
   die Lösung: welches Merkmal die gewählte Form hat.)

## WortProbe (K-03), wie im Mockup K-03

1. Oben der Satz, das befragte Wort mit Rahmen und fett.
2. Zwei Felder nebeneinander (360 px: untereinander): **1 · Probe** mit der Frage und Angeboten (oder Tippfeld),
   **2 · Schluss** mit 2–5 Knöpfen (Wortart, Fall).
3. Modi `artikel` (der / die / das / keiner passt), `konjugation` (ich ___), `steigerung` (zwei Formenpaare und
   „geht nicht“), `beugen` („die ___ Katze“: gebeugte Form oder „geht nicht“), `fall` (die vier Fragen).
4. „Prüfen“. Probe falsch: `reason` zeigt die richtig ausgeführte Probe. Probe richtig, Schluss falsch: „Die Probe
   stimmt. Was folgt daraus?“ Keine Antwort: „Mach zuerst die Probe.“

## Kapitel 6, Seite „Relativpronomen“: Pfeil zum Nomen

Nach „Prüfen“ (nur bei falscher Antwort) zeigt die Rückmeldung als Text, wofür das Pronomen steht: „‚die‘ → ‚Tante‘“.
Ein gezeichneter Pfeil im Satz erst nach „Prüfen“, damit er die Lösung nicht vorher zeigt.
