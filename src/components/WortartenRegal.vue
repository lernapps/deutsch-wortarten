<script setup lang="ts">
// Das Wortarten-Regal (E01 Wortarten, lernapps/deutsch-wortarten). Oben der Satz als Wortkarten, darunter das
// Regal: links die Wortarten, die ihre Form ändern, rechts die, die gleich bleiben. Modus wortart: Karte wählen,
// dann Fach wählen. Modus merkmal: je markierter Karte einen Wert wählen. Modus bilden: die Form für die Lücke
// wählen. Die Logik ist in WortartenRegal.ts; „Prüfen“ und Rückmeldung zeichnet die Runtime.
import { computed, ref, useId, watch } from "vue";
import { generate, type Answer } from "./WortartenRegal.ts";

const props = defineProps<{
  /** wortart, merkmal oder bilden. @verbatim */
  modus: string;
  /** Die offenen Fächer. @verbatim */
  faecher: string[];
  /** Welche Wortarten markiert werden dürfen. @verbatim */
  markieren?: string[];
  /** Merkmal oder Form (Modus merkmal und bilden). @verbatim */
  frage?: string;
  /** Höchstens so viele markierte Wörter. */
  anzahl?: number;
  /** Den Satz klein schreiben, damit die Großschreibung das Nomen nicht verrät. */
  klein?: boolean;
  /** Modus bilden: Das Kind tippt die Form, statt sie zu wählen. */
  tippen?: boolean;
  /** Die ids der Baupläne, aus denen die Sätze kommen. @verbatim */
  plaene: string[];
  /** Wortlisten und Baupläne des Satzbaukastens (src/data/). */
  nomen: {
    id: string;
    grund: string;
    genus: string;
    plural?: string;
    genSg: string;
    obl?: string;
    oblAuch?: string;
    gruppe: string;
  }[];
  verben: {
    id: string;
    inf: string;
    du?: string;
    er?: string;
    praesens?: string[];
    valenz: string[];
    subjekt: string[];
    akk?: string[];
    dat?: string[];
    lage?: string;
    satz?: string;
    nachGehen?: boolean;
  }[];
  adjektive: {
    id: string;
    grund: string;
    komp: string;
    sup: string;
    attr?: string;
    attributiv?: boolean;
    gruppen: string[];
  }[];
  adverbien: { id: string; wort: string; art: string; komp?: string; sup?: string; verwandt?: boolean }[];
  praepositionen: {
    id: string;
    wort: string;
    fall: string;
    gruppen: string[];
    verschmilzt?: string[];
    plural?: boolean;
  }[];
  konjunktionen: { id: string; wort: string; art: string; bedeutung: string; meiden?: boolean; braucht?: string }[];
  bauplaene: {
    id: string;
    satzart: string;
    verbstellung: string;
    zeitform: string;
    verb?: { ids?: string[]; lage?: string; satz?: string };
    verbunden?: { art: string; bedeutung?: string[]; teile: string[] };
    relativ?: { an: string; teil: string };
    absurd?: number;
    glieder: {
      rolle: string;
      form: string[];
      fall?: string;
      praep?: string[];
      genitiv?: number;
      begleiter?: string[];
      adjektiv?: number;
      numerus?: string[];
      person?: number[];
      gruppe?: string[];
      adverbart?: string[];
      vielleicht?: number;
      stufe?: string[];
      vergleich?: number;
      pronomen?: string;
      bezug?: string;
      infinitiv?: number;
    }[];
  }[];
  /** Die Texte der App für Kinder (src/data/meldungen.yaml). */
  texte: { id: string; text: string }[];
  /** Die Aufgabennummer, die der Explainer gibt. */
  seed: number;
  /** Ob der Explainer die Antwort geprüft hat. */
  checked: boolean;
}>();
const emit = defineEmits<{ answer: [Answer | undefined] }>();

const task = computed(() => generate(props.seed, props));
const id = useId();
const t = (key: string, werte: Record<string, string> = {}) =>
  (props.texte.find((x) => x.id === key)?.text ?? key).replace(/\{(\w+)\}/g, (_, k: string) => werte[k] ?? "");
const nach = computed(() => new Map(task.value.satz.luecken.map((l) => [l.nach, l.muss])));

// je markierter Karte das Fach oder der Wert; im Modus bilden die gewählte Form
const platz = ref<string[]>(task.value.markiert.map(() => ""));
const form = ref("");
const gewaehlt = ref(-1);
// eine neue Aufgabe (neuer Seed) leert die Eingabe; nie beim „Prüfen“
watch(
  () => props.seed,
  () => {
    platz.value = task.value.markiert.map(() => "");
    form.value = "";
    gewaehlt.value = -1;
  },
);
const fachName = (f: string) => task.value.faecher.find((x) => x.id === f)?.text ?? t("regal.kein-fach");

const zeige = (s: string) => (task.value.klein ? s.toLowerCase() : s);
// eine Antwort erst, wenn jede markierte Karte ein Fach oder einen Wert hat
function melde(): void {
  if (task.value.modus === "bilden") emit("answer", form.value || undefined);
  else emit("answer", platz.value.every(Boolean) ? [...platz.value] : undefined);
}
function waehle(j: number): void {
  gewaehlt.value = gewaehlt.value === j ? -1 : j;
}
// die Knöpfe der markierten Karten, für den Fokus nach dem Einsortieren
const karten: (HTMLElement | null)[] = [];
const merke = (j: number, el: unknown) => {
  karten[j] = el instanceof HTMLElement ? el : null;
};
function lege(fach: string): void {
  if (gewaehlt.value < 0) return;
  platz.value[gewaehlt.value] = fach;
  gewaehlt.value = -1;
  melde();
  // weiter mit der nächsten Karte ohne Fach
  const naechste = platz.value.findIndex((p) => !p);
  if (naechste >= 0) karten[naechste]?.focus();
}
function zurueck(j: number): void {
  platz.value[j] = "";
  melde();
}
const seite = (s: string) => task.value.faecher.filter((f) => f.seite === s);
const markiertIndex = (i: number) => task.value.markiert.indexOf(i);
</script>

<template>
  <div class="regal">
    <p class="regal-auftrag">{{ task.auftrag }}</p>
    <!-- erst das Modell (das Regal), dann die Wortkarten (README der Konzepte) -->
    <template v-if="task.modus === 'wortart'">
      <div class="regal-gestell" role="group" :aria-label="t('regal.name')">
        <div
          v-for="s in ['links', 'rechts', 'rest'].filter((x) => seite(x).length > 0)"
          :key="s"
          class="regal-seite"
          :class="`regal-${s}`"
        >
          <p v-if="s !== 'rest'" class="regal-seitenname">{{ t(`regal.${s}`) }}</p>
          <div class="regal-faecher">
            <div v-for="f in seite(s)" :key="f.id" class="regal-fach" :class="{ 'regal-zu': !f.offen }">
              <button v-if="f.offen" type="button" class="regal-fachknopf" @click="lege(f.id)">{{ f.text }}</button>
              <p v-else class="regal-fachname">
                {{ f.text }} <span class="regal-zuhinweis">({{ f.hinweis }})</span>
              </p>
              <ul
                v-if="platz.some((p) => p === f.id)"
                class="regal-inhalt"
                :aria-label="t('regal.im-fach', { fach: f.text })"
              >
                <template v-for="(p, j) in platz" :key="j">
                  <li v-if="p === f.id">
                    <button
                      type="button"
                      class="regal-karte"
                      :aria-label="
                        t('regal.zurueck', { wort: zeige(task.satz.woerter[task.markiert[j] ?? -1]?.text ?? '') })
                      "
                      @click="zurueck(j)"
                    >
                      {{ zeige(task.satz.woerter[task.markiert[j] ?? -1]?.text ?? "") }}
                    </button>
                  </li>
                </template>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </template>
    <ul class="regal-satz" :aria-label="t('regal.karten')">
      <template v-for="w in task.satz.woerter" :key="w.i">
        <li v-if="task.luecke.includes(w.i)" v-show="w.i === task.luecke[0]" class="regal-luecke">
          <span class="regal-sr">{{ t("bilden.luecke") }}</span
          >___{{ nach.get(task.luecke[task.luecke.length - 1] ?? -1) ?? "" }}
        </li>
        <li v-else-if="markiertIndex(w.i) >= 0 && task.modus === 'wortart'">
          <button
            :ref="(el) => merke(markiertIndex(w.i), el)"
            type="button"
            class="regal-karte regal-markiert"
            :aria-pressed="gewaehlt === markiertIndex(w.i)"
            @click="waehle(markiertIndex(w.i))"
          >
            {{ zeige(w.text) }}
            <span class="regal-sr">{{
              t("regal.zu-sortieren", { fach: fachName(platz[markiertIndex(w.i)] ?? "") })
            }}</span>
            <span v-if="platz[markiertIndex(w.i)]" class="regal-ort" aria-hidden="true">{{
              t("regal.liegt", { fach: fachName(platz[markiertIndex(w.i)] ?? "") })
            }}</span></button
          >{{ nach.get(w.i) ?? "" }}
        </li>
        <li v-else-if="markiertIndex(w.i) >= 0" class="regal-merkmal">
          <span class="regal-karte regal-markiert">{{ zeige(w.text) }}</span
          >{{ nach.get(w.i) ?? "" }}
        </li>
        <li v-else class="regal-wort">{{ zeige(w.text) }}{{ nach.get(w.i) ?? "" }}</li>
      </template>
    </ul>
    <!-- Modus merkmal: erst der ganze Satz, darunter je markiertem Wort die Wahl (auch am Handy lesbar) -->
    <div v-if="task.modus === 'merkmal'" class="regal-wahlen">
      <fieldset v-for="(i, j) in task.markiert" :key="i" class="regal-schublade">
        <legend class="regal-wahlwort">{{ zeige(task.satz.woerter[i]?.text ?? "") }}</legend>
        <label v-for="o in task.optionen" :key="o.id" class="regal-option">
          <input v-model="platz[j]" type="radio" :name="`${id}-${i}`" :value="o.id" @change="melde" />
          <span>{{ o.text }}</span>
        </label>
      </fieldset>
    </div>
    <template v-if="task.modus === 'wortart'">
      <p class="regal-hinweis" aria-live="polite">
        {{
          gewaehlt >= 0
            ? t("regal.gewaehlt", { wort: zeige(task.satz.woerter[task.markiert[gewaehlt] ?? -1]?.text ?? "") })
            : t("regal.waehlen")
        }}
      </p>
    </template>

    <p v-if="task.modus === 'bilden' && task.tippen" class="regal-tippen">
      <label :for="`${id}-tippen`">{{ t("bilden.feld") }}</label>
      <input
        :id="`${id}-tippen`"
        v-model="form"
        type="text"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        @input="melde"
      />
    </p>
    <fieldset v-else-if="task.modus === 'bilden'" class="regal-schublade">
      <legend>{{ t("bilden.feld") }}</legend>
      <label v-for="o in task.optionen" :key="o.id" class="regal-option">
        <input v-model="form" type="radio" :name="`${id}-form`" :value="o.id" @change="melde" />
        <span>{{ o.text }}</span>
      </label>
    </fieldset>
  </div>
</template>

<style scoped>
.regal-satz {
  list-style: none;
  padding: 0;
  margin: 0 0 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: flex-start;
  font-size: 1.1rem;
}
.regal-wort,
.regal-luecke {
  padding: 0.5rem 0.1rem;
}
.regal-karte {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 44px;
  padding: 0.3rem 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}
.regal-markiert {
  font-weight: 700;
  border-color: var(--page-accent);
}
.regal-karte[aria-pressed="true"] {
  outline: 3px solid var(--page-accent);
  outline-offset: 2px;
}
.regal-karte[aria-pressed="true"]::before {
  content: "➜ ";
}
.regal-ort {
  font-size: 0.75rem;
  font-weight: 400;
  color: var(--page-muted);
}
.regal-tippen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}
.regal-tippen input {
  font: inherit;
  padding: 0.3rem 0.5rem;
  min-width: 12rem;
  max-width: 100%;
}
.regal-wahlen {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
}
.regal-wahlwort {
  font-weight: bold;
  padding: 0 0.3rem;
}
.regal-schublade {
  border: 1px solid var(--page-border);
  border-radius: 0.4rem;
  margin: 0;
  padding: 0.4rem 0.5rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  min-width: 0;
}
.regal-option {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 44px;
  padding: 0 0.6rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  cursor: pointer;
  font-size: 1rem;
}
.regal-option:has(input:checked) {
  border-color: var(--page-accent);
  font-weight: 700;
}
.regal-gestell {
  margin-bottom: 0.75rem;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}
.regal-seite {
  flex: 1 1 14rem;
  border: 2px solid var(--page-border);
  border-radius: 0.4rem;
  padding: 0.5rem;
}
.regal-rest {
  flex-basis: 100%;
  border-style: dotted;
}
.regal-seitenname {
  margin: 0 0 0.4rem;
  font-weight: 700;
}
.regal-faecher {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.regal-fach {
  flex: 1 1 8rem;
  border-bottom: 3px solid var(--page-border);
  padding-bottom: 0.3rem;
}
.regal-zu {
  border-bottom-style: dashed;
  color: var(--page-muted);
}
.regal-fachknopf {
  width: 100%;
  min-height: 44px;
  font: inherit;
  font-weight: 700;
}
.regal-fachname {
  margin: 0;
  min-height: 44px;
  font-size: 0.9rem;
}
.regal-inhalt {
  list-style: none;
  padding: 0;
  margin: 0.3rem 0 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}
.regal-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}
.regal-hinweis {
  margin: 0 0 0.5rem;
}
</style>
