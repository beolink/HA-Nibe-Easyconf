/* Nibe Local Easyconf — the heat pump on one page: control it, see how it is
 * doing, and read every value with its explanation.
 *
 * Served by the integration at /nibe_local_easyconf/nibe-easyconf-card.js and
 * used two ways:
 *
 *   - as the "NIBE" sidebar panel the integration registers on its own, so a
 *     user gets the page without editing any dashboard;
 *   - as a card for their own dashboards (the resource is auto-registered on
 *     storage-mode Lovelace):
 *
 *       type: custom:nibe-easyconf-card
 *       device_id: <optional, when there is more than one pump>
 *       tabs: [overview, controls, performance, values]  # optional, the default
 *
 * The page has four tabs:
 *
 *   1. **Overview.** What the pump is doing right now: its mode, the alarm, the
 *      temperatures around the circuit, the compressor, and the coefficient of
 *      performance, in that order, with one graph of the last day.
 *   2. **Controls.** Everything writable, as the thing it is - a dropdown, a
 *      slider, a toggle - grouped by what it does to the house rather than by
 *      Home Assistant's entity domain: heating, hot water, operation, fans and
 *      pumps. Reading a setting off a list and then hunting for it in a dialog
 *      is what this page existed to avoid.
 *   3. **Performance.** Graphs the page draws itself, from the recorder's
 *      history and long-term statistics over the websocket: a day of
 *      readings as lines, a month of counters as bars, one axis per unit.
 *      Nothing in them needs a dashboard to have been loaded in the tab,
 *      which is where Home Assistant's own cards fell short (PR #2).
 *   4. **All values.** The full list with the filter, each row with its
 *      explanation, as before.
 *
 * Why the page exists at all: Home Assistant's device page cuts entity names at
 * roughly 25 characters, fixes its own column count from the window width, and
 * has no way to show an entity's explanation on hover.
 *
 * The explanation is shown on hover through the title attribute, and also on
 * tap, written out under the row: a title attribute alone is invisible on a
 * phone and to a screen reader, which is the lesson the EMS grid card learned
 * the hard way.
 *
 * Every string from Home Assistant goes into the page as text, never as HTML.
 *
 * The pure helpers at the top are loaded by tests/test_card.py in node, which
 * is why the custom elements are only defined in a browser.
 */

const DOMAIN = "nibe_local_easyconf";

const TEXT = {
  sv: {
    accessories: "Registrerade tillbehör",
    sensor: "Mätvärden",
    control: "Styrning",
    config: "Inställningar",
    diagnostic: "Diagnostik",
    filter: "Filtrera…",
    empty: "Inga entiteter från Nibe Local Easyconf ännu.",
    none: "Inget matchar filtret.",
    details: "Mer info",
    press: "Kör",
    unavailable: "ej tillgänglig",
    on: "på",
    off: "av",
    title: "NIBE värmepump",
    overview: "Översikt",
    controls: "Styrning",
    performance: "Prestanda",
    values: "Alla värden",
    quick: "Snabbstyrning",
    now: "Just nu",
    readings: "Nyckeltal",
    heating: "Värme",
    hotwater: "Varmvatten",
    operation: "Drift",
    air: "Fläkt och pumpar",
    other: "Övrigt",
    graphTemps: "Temperaturer, ett dygn",
    graphCompressor: "Kompressorn, ett dygn",
    graphEnergy: "Energi per dygn",
    graphCop: "Värmefaktor per dygn",
    noControls: "Inget styrbart värde är påslaget.",
    graphNoData: "Ingen historik att visa ännu.",
    graphError: "Graferna kunde inte hämtas.",
    explain: "Förklaring",
  },
  de: {
    accessories: "Registriertes Zubehör",
    sensor: "Messwerte",
    control: "Steuerung",
    config: "Einstellungen",
    diagnostic: "Diagnose",
    filter: "Filtern…",
    empty: "Noch keine Entitäten von Nibe Local Easyconf.",
    none: "Nichts entspricht dem Filter.",
    details: "Mehr Info",
    press: "Ausführen",
    unavailable: "nicht verfügbar",
    on: "an",
    off: "aus",
    title: "NIBE Wärmepumpe",
    overview: "Übersicht",
    controls: "Steuerung",
    performance: "Leistung",
    values: "Alle Werte",
    quick: "Schnellsteuerung",
    now: "Jetzt",
    readings: "Kennzahlen",
    heating: "Heizung",
    hotwater: "Warmwasser",
    operation: "Betrieb",
    air: "Lüfter und Pumpen",
    other: "Sonstiges",
    graphTemps: "Temperaturen, 24 Stunden",
    graphCompressor: "Der Verdichter, 24 Stunden",
    graphEnergy: "Energie pro Tag",
    graphCop: "Leistungszahl pro Tag",
    noControls: "Kein steuerbarer Wert ist eingeschaltet.",
    graphNoData: "Noch keine Historie.",
    graphError: "Die Diagramme konnten nicht geladen werden.",
    explain: "Erklärung",
  },
  fr: {
    accessories: "Accessoires enregistrés",
    sensor: "Mesures",
    control: "Commandes",
    config: "Réglages",
    diagnostic: "Diagnostic",
    filter: "Filtrer…",
    empty: "Aucune entité de Nibe Local Easyconf pour l'instant.",
    none: "Rien ne correspond au filtre.",
    details: "Plus d'infos",
    press: "Exécuter",
    unavailable: "indisponible",
    on: "activé",
    off: "désactivé",
    title: "Pompe à chaleur NIBE",
    overview: "Vue d'ensemble",
    controls: "Commandes",
    performance: "Performance",
    values: "Toutes les valeurs",
    quick: "Commandes rapides",
    now: "En ce moment",
    readings: "Chiffres clés",
    heating: "Chauffage",
    hotwater: "Eau chaude",
    operation: "Fonctionnement",
    air: "Ventilateurs et pompes",
    other: "Divers",
    graphTemps: "Températures, 24 heures",
    graphCompressor: "Le compresseur, 24 heures",
    graphEnergy: "Énergie par jour",
    graphCop: "Coefficient de performance par jour",
    noControls: "Aucune valeur réglable n'est activée.",
    graphNoData: "Pas encore d'historique.",
    graphError: "Impossible de charger les graphiques.",
    explain: "Explication",
  },
  en: {
    accessories: "Accessories registered",
    sensor: "Readings",
    control: "Controls",
    config: "Settings",
    diagnostic: "Diagnostics",
    filter: "Filter…",
    empty: "No entities from Nibe Local Easyconf yet.",
    none: "Nothing matches the filter.",
    details: "More info",
    press: "Run",
    unavailable: "unavailable",
    on: "on",
    off: "off",
    title: "NIBE heat pump",
    overview: "Overview",
    controls: "Controls",
    performance: "Performance",
    values: "All values",
    quick: "Quick controls",
    now: "Right now",
    readings: "Key readings",
    heating: "Heating",
    hotwater: "Hot water",
    operation: "Operation",
    air: "Fans and pumps",
    other: "Other",
    graphTemps: "Temperatures, 24 hours",
    graphCompressor: "The compressor, 24 hours",
    graphEnergy: "Energy per day",
    graphCop: "Coefficient of performance, daily",
    noControls: "No writable value is switched on.",
    graphNoData: "No history to show yet.",
    graphError: "The graphs could not be fetched.",
    explain: "Explanation",
  },
};

const GROUP_ORDER = ["accessories", "sensor", "control", "config", "diagnostic"];

/** What the pump answers about its own accessories: the flags a scan reads to
 *  know whether a pool, an exhaust air module or a room unit is fitted, and the
 *  settings of the gateway it talks through. They stand together at the top of
 *  the list, because "what is registered here" is a question of its own. */
const ACCESSORY_PATTERN =
  /\baccessory\b|\btillbehör\b|^rmu system|^opt$|modbus ?40|sms ?40|^ers [1-4]$|^hts [1-4]$/i;
const TAB_ORDER = ["overview", "controls", "performance", "values"];
const CONTROL_DOMAINS = ["select", "number", "switch", "button"];
//: Entities made of other entities on this page: the thermostat is the room
//: sensor, the setpoint and the heating mode, the water heater the hot water
//: mode and its temperatures. Shown through their parts, not twice.
const COMPOSITE_DOMAINS = ["climate", "water_heater"];
const CONTROL_GROUP_ORDER = ["heating", "hotwater", "operation", "air", "other"];

/** Which part of the house a writable value belongs to. The first rule that
 *  matches decides, and the order is what makes it right: an alarm action that
 *  lowers the hot water is about operation, a brine pump whose title is
 *  "operating mode brine medium pump" is a pump, and "allow additional heat"
 *  is about operation rather than heating even though it says heat. Matched
 *  against the entity's name and NIBE's own title, so both languages and both
 *  series land in the same places. */
const CONTROL_RULES = [
  ["operation", /larm|alarm/i],
  ["hotwater", /varmvatten|hot ?water|\bvv\b|\bhw\b|lyx|lux/i],
  ["air", /fläkt|\bfan\b|frånluft|exhaust|pump|brine|köldbärar|\bkb-|\bvb-|defrost|avfrost|filter/i],
  ["operation", /driftläge|operating mode|elpatron|immersion|add(?:itional)?\.? ?heat|tillskott|semester|holiday|smart ?(?:control|price)/i],
  ["heating", /värme|heat|kurv|curve|gradminut|degree ?minute|framledning|supply|\brum\b|room|kyla|cooling/i],
];

//: The overview, in the order the questions come: what is the pump doing, how
//: warm is everything, and how hard is the compressor working. Each line is
//: matched by several spellings, since the S- and F-series maps word their
//: registers differently.
const STATUS_PATTERNS = [
  // What the pump is doing, by the name it was given: NIBE titles two S-series
  // registers "Priority" and only one of them answers in words, so matching
  // the title would put the other on the chip. See names.REGISTER_NAMES.
  /^status$|driftprioritering/i,
  /värmeläge|heating mode/i,
  /driftläge|operating mode/i,
  /varmvattenläge|hot ?water mode/i,
];

const READING_PATTERNS = [
  // The temperature the house is about, on a pump that has a room sensor. The
  // S-series answers it as an average per climate system, so both spellings -
  // and anchored, because "alarm action, lower room temperature" is a switch.
  /\(BT50\)|^BT50\b|^room average temp|^rumstemperatur/i,
  /BT1 Outdoor|outdoor temperature|utetemperatur/i,
  /BT2 Supply|^supply line|^framledning/i,
  /BT3 Return|^return line|^returledning/i,
  /calc\.? supply|beräknad framledning|calculated supply/i,
  /BT7 HW|hot water top|varmvatten topp/i,
  /BT6 HW|hot water charging|varmvattenladdning/i,
  /BT10 Brine|brine in|köldbärare in/i,
  /BT11 Brine|brine out|köldbärare ut/i,
  /compressor frequency, actual|^compressor frequency$|^kompressorfrekvens$/i,
  /compr\.? in power|compressor power input$/i,
  /degree ?minutes|^gradminuter$/i,
];

//: The handful of controls the overview carries, in the order they matter to
//: someone standing in the house: how the heating runs, how the hot water runs,
//: whether anybody is home, and the exhaust air module's fans. Only what the
//: pump actually has shows up, so a ground source pump without a module simply
//: has no fans here.
const QUICK_CONTROLS = [
  { pattern: /värmeläge|heating mode/i, limit: 1 },
  { pattern: /varmvattenläge|hot ?water (comfort |demand )?mode/i, limit: 1 },
  { pattern: /varmvattenboost|hot ?water boost|tillfällig lyx|temporary lux/i, limit: 1 },
  { pattern: /semester|holiday|vacation/i, limit: 1 },
  // The exhaust air module belongs here through the control that runs it, its
  // fan selector, and not through its service settings.
  { pattern: /frånluftsmodul|exhaust air module|\bflm\b\s*\d*\s*(?:fan|fläkt)|fan ?mode(?!\s*\d)|fläktläge(?!\s*\d)/i, limit: 1 },
  // Normal airflow, the one figure an owner changes; speeds 1 to 4 belong to
  // the schedule and stay under Controls.
  { pattern: /(frånluftsfläkt|exhaust air fan|exhaust fan speed|fläkthastighet)(?!.*\b[1-4]\b)/i, limit: 1 },
];

/** The controls the overview puts at the top, in QUICK_CONTROLS' order. */
function pickQuickControls(rows) {
  const writable = controlRows(rows);
  const picked = [];
  for (const { pattern, limit } of QUICK_CONTROLS) {
    const matches = writable.filter(
      (row) =>
        !picked.includes(row) &&
        (pattern.test(row.nibeTitle || "") || pattern.test(row.name || ""))
    );
    picked.push(...matches.slice(0, limit));
  }
  return picked;
}

/** What the overview shows: the pump's own state, and the numbers that say how
 *  it is doing. The coefficient of performance has no card of its own; how the
 *  pump is running right now is the day's figure, and the year's is one key
 *  figure among the others. */
function pickOverview(rows) {
  const modes = pickByPatterns(rows, STATUS_PATTERNS, 4);
  const alarm = rows.filter((row) => row.isAlarm).slice(0, 1);
  const cop = rows.filter((row) => row.isCop);
  const day = cop.filter((row) => row.copSpan === "day");
  // A pump whose sensors carry no span keeps the old rule: the figure that has
  // a number stands on the chip, rather than an empty "unavailable".
  const chip = day.length
    ? day.slice(0, 1)
    : cop.slice().sort((a, b) => Number(hasNumber(b)) - Number(hasNumber(a))).slice(0, 1);
  const status = alarm.concat(modes, chip);
  const rest = cop.filter((row) => !status.includes(row));
  // Of the longer spans, the one that always has a figure: the whole lifetime,
  // which an S-series pump has counted since it was installed. The rolling
  // year waits for a year of samples, and stands on the performance tab and in
  // the list until it has them.
  const lifetime = rest.filter((row) => row.copSpan === "lifetime");
  const readings = (lifetime.length ? lifetime : rest).concat(
    pickByPatterns(
      rows.filter((row) => !status.includes(row) && !rest.includes(row)),
      READING_PATTERNS,
      9
    )
  );
  return { status, readings, cop };
}

/** The language the page speaks. Home Assistant has two: the system language,
 *  which is the one the integration named the entities in, and the language of
 *  the person looking. Following the viewer would leave English entity names
 *  under Swedish headings on an English installation, so the system language
 *  wins and the whole page reads as one. */
function languageOf(hass) {
  const config = (hass && hass.config && hass.config.language) || "";
  const viewer = (hass && hass.locale && hass.locale.language) || "";
  return config || viewer;
}

/** The chosen language's words, falling back to English for anything else. */
function textFor(language) {
  const code = String(language || "").slice(0, 2).toLowerCase();
  return TEXT[code] || TEXT.en;
}

/** Which section an entity belongs in, mirroring the device page's own. */
function groupOf(entry, domain, title) {
  // Before the entity category, since NIBE's flags are configuration and would
  // otherwise disappear among three hundred settings.
  if (ACCESSORY_PATTERN.test(title || "")) return "accessories";
  if (entry && entry.entity_category === "diagnostic") return "diagnostic";
  if (entry && entry.entity_category === "config") return "config";
  if (CONTROL_DOMAINS.includes(domain)) return "control";
  return "sensor";
}

/** Whether an accessory flag says the pump has that accessory. The flags are
 *  switches, selects and the odd sensor, so the state is read as a word: what
 *  is not a "no" is a "yes", which also colours a setting like the gateway's
 *  word swap. Anything without a value yet is neither. */
function accessoryAnswer(row, stateObj) {
  if (!row || row.group !== "accessories") return "";
  const state = String((stateObj && stateObj.state) || "").toLowerCase();
  if (!state || state === "unavailable" || state === "unknown") return "";
  return ["off", "av", "no", "nej", "0", "false", "aus", "non"].includes(state)
    ? "missing"
    : "found";
}

/** Which control group a writable row belongs to. */
function controlGroupOf(row) {
  const haystack = `${(row && row.name) || ""} ${(row && row.nibeTitle) || ""}`;
  for (const [group, pattern] of CONTROL_RULES) {
    if (pattern.test(haystack)) return group;
  }
  return "other";
}

/** The control a value deserves. A number gets a slider when its range has few
 *  enough steps to aim at; degree minutes, which run from -3000 to 3000 in
 *  tenths, would be a lottery, so those get a field to type in. */
function widgetFor(entityId, attributes) {
  const domain = String(entityId || "").split(".")[0];
  if (domain === "select") return "select";
  if (domain === "switch") return "toggle";
  if (domain === "button") return "button";
  if (domain !== "number") return "text";
  const attrs = attributes || {};
  const min = Number(attrs.min);
  const max = Number(attrs.max);
  const step = Number(attrs.step) || 1;
  if (!Number.isFinite(min) || !Number.isFinite(max) || max <= min) return "number";
  return (max - min) / step <= 120 ? "slider" : "number";
}

/** A state as a person reads it: the value with its unit, or a word. */
function formatState(stateObj, text) {
  if (!stateObj) return text.unavailable;
  const value = stateObj.state;
  if (value === "unavailable" || value === "unknown") return text.unavailable;
  if (value === "on") return text.on;
  if (value === "off") return text.off;
  const unit = stateObj.attributes && stateObj.attributes.unit_of_measurement;
  return unit ? `${value} ${unit}` : String(value);
}

/** True when every word of the filter appears in the name or explanation. */
function matchesFilter(filter, name, description) {
  const words = String(filter || "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = `${name || ""} ${description || ""}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}

/** Collect this integration's entities from hass, grouped and sorted.
 *
 * `hass.entities` is the entity registry as the frontend sees it; only
 * entities present in `hass.states` are enabled, so disabled ones - most of
 * the ~900 registers - never appear here.
 */
function collectRows(hass, deviceId) {
  const rows = [];
  const registry = (hass && hass.entities) || {};
  for (const entry of Object.values(registry)) {
    if (!entry || entry.platform !== DOMAIN) continue;
    if (deviceId && entry.device_id !== deviceId) continue;
    const stateObj = hass.states[entry.entity_id];
    if (!stateObj) continue;
    const domain = entry.entity_id.split(".")[0];
    if (COMPOSITE_DOMAINS.includes(domain)) continue;
    const attributes = stateObj.attributes || {};
    const device = entry.device_id && hass.devices ? hass.devices[entry.device_id] : null;
    const deviceName = device ? device.name_by_user || device.name : null;
    rows.push({
      entityId: entry.entity_id,
      group: groupOf(entry, domain, attributes.nibe_title || ""),
      // Home Assistant prefixes the device name to every entity name; on a
      // page that is already about the pump it only pushes the value off.
      name: stripDeviceName(attributes.friendly_name || entry.entity_id, deviceName),
      description: attributes.description || "",
      nibeTitle: attributes.nibe_title || "",
      register: attributes.modbus_register,
      deviceClass: attributes.device_class || "",
      stateClass: attributes.state_class || "",
      // The coefficient of performance sensors are the only ones carrying a
      // basis, and they are what the performance graph is really about.
      isCop: attributes.basis !== undefined,
      // "day" or "year" on the coefficient of performance sensors: the day's
      // figure belongs to right now, the year's among the key figures.
      copSpan: attributes.span || "",
      // The state as a string, for picking between two of the same kind: the
      // day's coefficient of performance has no value on a mild day, when too
      // little electricity has been used to divide by.
      state: stateObj.state,
      // The alarm sensor is the one that reads out an alarm code in words.
      isAlarm: attributes.alarm_code !== undefined,
    });
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  return rows;
}

/** The writable rows, in the order the control section shows them. */
function controlRows(rows) {
  const writable = rows.filter((row) =>
    CONTROL_DOMAINS.includes(row.entityId.split(".")[0])
  );
  return writable.sort((a, b) => {
    const left = CONTROL_GROUP_ORDER.indexOf(controlGroupOf(a));
    const right = CONTROL_GROUP_ORDER.indexOf(controlGroupOf(b));
    return left === right ? a.name.localeCompare(b.name) : left - right;
  });
}

/** The first row matching each pattern, at most `limit`, never twice.
 *  Patterns are matched against NIBE's title first, since that is the same
 *  wording on every installation, and then the user-visible name. */
/** How many component designations a title carries. A pump names the same
 *  reading twice - "Return line (BT3)" for the house's return and "Return line
 *  (EB100-BT3)" for the compressor module's - and the one with fewer
 *  designations is the one the house is about. */
function qualifiers(row) {
  return ((row && row.nibeTitle) || "").match(/\b[A-Z]{2}\d{1,3}\b/g)?.length || 0;
}

function pickByPatterns(rows, patterns, limit) {
  const picked = [];
  for (const pattern of patterns) {
    if (picked.length >= limit) break;
    const matches = rows.filter(
      (row) =>
        !picked.includes(row) &&
        (pattern.test(row.nibeTitle || "") || pattern.test(row.name || ""))
    );
    // Least qualified first, and among equals the order they came in.
    const hit = matches.length > 1
      ? matches.reduce((best, row) => (qualifiers(row) < qualifiers(best) ? row : best))
      : matches[0];
    if (hit) picked.push(hit);
  }
  return picked;
}

//: The series name their registers differently - "BT1 Outdoor Temperature" on
//: the F-series, "Current outdoor temperature (BT1)" on the S-series - so each
//: line is matched by several spellings, most wanted first.
const TEMPERATURE_PATTERNS = [
  /\(BT50\)|^BT50\b|^room average temp|^rumstemperatur/i,
  /BT1 Outdoor|outdoor temperature|utetemperatur/i,
  /BT2 Supply|^supply line|^framledning/i,
  /BT3 Return|^return line|^returledning/i,
  /BT7 HW|hot water top|varmvatten topp/i,
  /BT6 HW|hot water charging|varmvattenladdning/i,
  /BT10 Brine|brine in|köldbärare in/i,
  /BT11 Brine|brine out|köldbärare ut/i,
];

const COMPRESSOR_PATTERNS = [
  /compressor frequency, actual|^compressor frequency$|^kompressorfrekvens$/i,
  /compr\.? in power|compressor power input$|kompressor.*effekt/i,
  /degree ?minutes|^gradminuter$/i,
];

/** What the performance section draws, given what this pump reports.
 *
 * Each graph names the entities it needs; an empty one is left out, which is
 * how an F-series pump ends up without the coefficient of performance and a
 * pump without brine sensors without its brine lines.
 */
function pickGraphs(rows) {
  const graphs = [];
  const temps = pickByPatterns(
    rows.filter((row) => row.deviceClass === "temperature"),
    TEMPERATURE_PATTERNS,
    6
  );
  if (temps.length) graphs.push({ key: "temps", title: "graphTemps", entities: ids(temps) });

  const compressor = pickByPatterns(rows, COMPRESSOR_PATTERNS, 3);
  if (compressor.length) {
    graphs.push({ key: "compressor", title: "graphCompressor", entities: ids(compressor) });
  }

  // The day against the year: two spans that move. The lifetime figure is a
  // near-flat line and belongs among the key figures rather than in a graph.
  const cop = rows.filter((row) => row.isCop && row.copSpan !== "lifetime").slice(0, 2);
  if (cop.length) {
    graphs.push({ key: "cop", title: "graphCop", entities: ids(cop), statistic: "mean" });
  }

  const energy = rows
    .filter((row) => row.deviceClass === "energy" && row.stateClass === "total_increasing")
    .slice(0, 3);
  if (energy.length) {
    graphs.push({ key: "energy", title: "graphEnergy", entities: ids(energy), statistic: "change" });
  }
  return graphs;
}

function hasNumber(row) {
  return row && Number.isFinite(Number(row.state));
}

function ids(rows) {
  return rows.map((row) => row.entityId);
}

/** The same ids, marking which rows carry an explanation. A card built while
 *  its entities were unavailable - right after a restart, say - has none, and
 *  has to be built again once they arrive, or it keeps its missing ⓘ. */
function structureOf(rows) {
  return rows.map((row) => row.entityId + (row.description ? "!" : "")).join(",");
}

/** The windows the graphs cover: a day of readings from the recorder's
 *  history, and a month of its long-term statistics, which is the only place
 *  a month of counters survives. */
const HISTORY_HOURS = 24;
const STATISTICS_DAYS = 30;
//: How long a fetched window is kept before it is asked for again.
const HISTORY_REFRESH_MS = 5 * 60 * 1000;
const STATISTICS_REFRESH_MS = 30 * 60 * 1000;

//: Six colours that stay apart in light and dark themes and for most colour
//: vision; a seventh series starts over.
const SERIES_COLORS = ["#4269d0", "#efb118", "#ff725c", "#6cc5b0", "#3ca951", "#9c6bd6"];

/** What a graph asks the recorder for, as the frontend's own cards ask it.
 *  Counters come from the statistics, a value per day; the rest from the
 *  history, compressed to state and time. */
function graphRequest(graph, now) {
  const end = new Date(now);
  if (graph.statistic) {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (STATISTICS_DAYS - 1));
    return {
      type: "recorder/statistics_during_period",
      start_time: start.toISOString(),
      end_time: end.toISOString(),
      statistic_ids: graph.entities,
      period: "day",
      types: [graph.statistic],
    };
  }
  return {
    type: "history/history_during_period",
    start_time: new Date(now - HISTORY_HOURS * 3600 * 1000).toISOString(),
    end_time: end.toISOString(),
    entity_ids: graph.entities,
    minimal_response: true,
    no_attributes: true,
    significant_changes_only: false,
  };
}

/** The span a graph's axis covers, in ms, for the request made at `now`. */
function graphWindow(graph, now) {
  if (graph.statistic) {
    const start = new Date(now);
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() - (STATISTICS_DAYS - 1));
    const end = new Date(now);
    end.setHours(24, 0, 0, 0);
    return { start: start.getTime(), end: end.getTime() };
  }
  return { start: now - HISTORY_HOURS * 3600 * 1000, end: now };
}

function timestampMs(value) {
  if (typeof value === "number") return value > 1e12 ? value : value * 1000;
  return Date.parse(value || "");
}

/** A series from the history's answer: (time, value) pairs in ms, in order,
 *  numbers only. The compressed form carries `s` and `lc`, with `lu` only when
 *  it differs; the full form `state` and `last_updated` as text. */
function historySeries(answer, entityId) {
  const rows = (answer && answer[entityId]) || [];
  const points = [];
  for (const row of rows) {
    if (!row) continue;
    const value = Number(row.s !== undefined ? row.s : row.state);
    if (!Number.isFinite(value)) continue;
    const stamp = row.lu !== undefined ? row.lu : row.lc !== undefined ? row.lc : row.last_updated;
    const when = timestampMs(stamp);
    if (!Number.isFinite(when)) continue;
    points.push({ t: when, v: value });
  }
  return points.sort((a, b) => a.t - b.t);
}

/** A series from the statistics' answer: one point per period, at its start. */
function statisticsSeries(answer, statisticId, type) {
  const rows = (answer && answer[statisticId]) || [];
  const points = [];
  for (const row of rows) {
    if (!row || row[type] === null || row[type] === undefined) continue;
    const value = Number(row[type]);
    const when = timestampMs(row.start);
    if (!Number.isFinite(value) || !Number.isFinite(when)) continue;
    points.push({ t: when, v: value });
  }
  return points.sort((a, b) => a.t - b.t);
}

/** A value axis on round numbers: the range padded out to a step of 1, 2 or 5
 *  times a power of ten, with about `count` ticks. A flat series gets a band
 *  around its value rather than an axis of no height. */
function niceScale(low, high, count = 5) {
  if (!Number.isFinite(low) || !Number.isFinite(high)) return { min: 0, max: 1, ticks: [0, 1] };
  if (low === high) {
    low -= 1;
    high += 1;
  }
  const rough = (high - low) / Math.max(1, count - 1);
  const power = Math.pow(10, Math.floor(Math.log10(rough)));
  const step = [1, 2, 5, 10].map((m) => m * power).find((s) => s >= rough) || 10 * power;
  const min = Math.floor(low / step) * step;
  const max = Math.ceil(high / step) * step;
  const ticks = [];
  for (let v = min; v <= max + step / 2; v += step) ticks.push(Number(v.toFixed(10)));
  return { min, max, ticks };
}

function pad2(n) {
  return String(n).padStart(2, "0");
}

/** Marks along the time axis on round local times: whole hours over a day,
 *  midnights over a month, labelled HH:00 and D/M. */
function timeTicks(start, end) {
  const ticks = [];
  const span = end - start;
  if (span <= 2 * 24 * 3600 * 1000) {
    const every = span > 12 * 3600 * 1000 ? 4 : 2;
    const first = new Date(start);
    first.setMinutes(0, 0, 0);
    for (let d = first; d.getTime() <= end; d = new Date(d.getTime() + 3600 * 1000)) {
      if (d.getTime() >= start && d.getHours() % every === 0) {
        ticks.push({ t: d.getTime(), label: `${pad2(d.getHours())}:00` });
      }
    }
    return ticks;
  }
  const days = span / (24 * 3600 * 1000);
  const every = days > 20 ? 5 : days > 10 ? 2 : 1;
  const first = new Date(start);
  first.setHours(0, 0, 0, 0);
  let index = 0;
  for (let d = first; d.getTime() <= end; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) {
    if (d.getTime() >= start) {
      if (index % every === 0) ticks.push({ t: d.getTime(), label: `${d.getDate()}/${d.getMonth() + 1}` });
      index += 1;
    }
  }
  return ticks;
}

//: Decimals a reading is read to, by unit; anything else goes by its size.
const DECIMALS = { "°C": 1, "%": 0, "Hz": 1, "DM": 0, "kWh": 1, "kW": 2, "W": 0, "h": 0, "A": 1 };

/** A number the way a reading is shown: to the decimals its unit is read to,
 *  else whole above a hundred, one decimal above ten, two below. */
function formatNumber(value, unit) {
  if (!Number.isFinite(value)) return "";
  const size = Math.abs(value);
  const decimals = unit in DECIMALS ? DECIMALS[unit] : size >= 100 ? 0 : size >= 10 ? 1 : 2;
  const text = value.toFixed(decimals);
  return unit ? `${text} ${unit}` : text;
}

/** An axis label: as many decimals as the step between ticks needs. */
function formatTick(value, step, unit) {
  const stepText = String(Number(step.toFixed(10)));
  const decimals = stepText.includes(".") ? Math.min(3, stepText.split(".")[1].length) : 0;
  const text = value.toFixed(decimals);
  return unit ? `${text} ${unit}` : text;
}

function escapeXml(text) {
  return String(text).replace(/[<>&"']/g, (c) => (
    { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

/** The chart, as SVG text. One panel per unit, stacked, sharing the time axis
 *  at the bottom; lines for readings, bars side by side per day for counters;
 *  a legend over each panel with the series' colour, name and last value,
 *  wrapping to as many rows as it needs. Text and lines take the theme's
 *  colour through currentColor; the series keep their own. Everything that
 *  came from Home Assistant is escaped. */
function chartSvg(spec) {
  const width = Math.max(240, Math.round(spec.width || 600));
  const panels = spec.panels.filter((panel) => panel.series.some((s) => s.points.length));
  if (!panels.length) return "";
  const right = 10;
  const top = 4;
  const bottom = 18;
  const rowHeight = 16;
  const panelHeight = spec.panelHeight || (panels.length > 1 ? 110 : 170);
  const gap = 10;
  const charWidth = 6.2;

  // Lay every panel out first: its scale, its labels and its legend rows, so
  // the left margin fits the widest label and the height the legends.
  const layouts = panels.map((panel) => {
    const bars = panel.series.some((s) => s.bars);
    let low = Infinity;
    let high = -Infinity;
    for (const s of panel.series) {
      for (const point of s.points) {
        if (point.v < low) low = point.v;
        if (point.v > high) high = point.v;
      }
    }
    if (bars) {
      low = Math.min(0, low);
      high = Math.max(0, high);
    }
    const scale = niceScale(low, high, panelHeight >= 150 ? 6 : 4);
    const step = scale.ticks.length > 1 ? scale.ticks[1] - scale.ticks[0] : 1;
    const labels = scale.ticks.map((tick, index) =>
      formatTick(tick, step, index === scale.ticks.length - 1 ? panel.unit : "")
    );
    const legend = panel.series.map((s) => {
      const last = s.points.length ? s.points[s.points.length - 1].v : null;
      const text = last === null ? s.name : `${s.name} ${formatNumber(last, panel.unit)}`;
      return { text, color: s.color, width: 14 + text.length * charWidth + 12 };
    });
    return { panel, bars, scale, step, labels, legend };
  });
  const left = Math.max(
    40,
    8 + Math.max(...layouts.flatMap((l) => l.labels.map((label) => label.length))) * charWidth
  );
  const plotWidth = width - left - right;
  for (const layout of layouts) {
    let x = left;
    let row = 0;
    for (const item of layout.legend) {
      if (x > left && x + item.width > width - right) {
        row += 1;
        x = left;
      }
      item.x = x;
      item.row = row;
      x += item.width;
    }
    layout.legendRows = row + 1;
  }
  const height =
    top +
    layouts.reduce((sum, l) => sum + l.legendRows * rowHeight + 2 + panelHeight, 0) +
    (layouts.length - 1) * gap +
    bottom;
  const { start, end } = spec;
  const x = (t) => left + ((t - start) / Math.max(1, end - start)) * plotWidth;
  const parts = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" ` +
      `height="${height}" role="img" aria-label="${escapeXml(spec.title || "")}" ` +
      `style="color:var(--primary-text-color,#212121);font:11px sans-serif">`,
  ];
  let y0 = top;
  let firstPlotTop = null;
  for (const layout of layouts) {
    const { panel, bars, scale, labels, legend } = layout;
    const plotTop = y0 + layout.legendRows * rowHeight + 2;
    if (firstPlotTop === null) firstPlotTop = plotTop;
    const plotBottom = plotTop + panelHeight;
    const y = (v) =>
      plotBottom - ((v - scale.min) / Math.max(1e-9, scale.max - scale.min)) * panelHeight;
    for (const item of legend) {
      const ly = y0 + item.row * rowHeight + 12;
      parts.push(
        `<circle cx="${(item.x + 5).toFixed(1)}" cy="${ly - 4}" r="4" style="fill:${item.color}"/>` +
          `<text x="${(item.x + 14).toFixed(1)}" y="${ly}" fill="currentColor" class="legend">` +
          `${escapeXml(item.text)}</text>`
      );
    }
    scale.ticks.forEach((tick, index) => {
      const yy = y(tick).toFixed(1);
      parts.push(
        `<line x1="${left}" x2="${width - right}" y1="${yy}" y2="${yy}" stroke="currentColor" ` +
          `stroke-opacity=".12"/>` +
          `<text x="${left - 6}" y="${(y(tick) + 3.5).toFixed(1)}" text-anchor="end" ` +
          `fill="currentColor" fill-opacity=".7">${escapeXml(labels[index])}</text>`
      );
    });
    if (bars) {
      const slot = plotWidth / Math.max(1, Math.round((end - start) / (24 * 3600 * 1000)));
      const barWidth = (slot * 0.8) / panel.series.length;
      panel.series.forEach((s, index) => {
        for (const point of s.points) {
          const bx = x(point.t) + slot * 0.1 + index * barWidth;
          const barTop = Math.min(y(point.v), y(0));
          const h = Math.abs(y(point.v) - y(0));
          parts.push(
            `<rect class="bar" x="${bx.toFixed(1)}" y="${barTop.toFixed(1)}" ` +
              `width="${Math.max(1, barWidth - 1).toFixed(1)}" height="${h.toFixed(1)}" ` +
              `style="fill:${s.color}"/>`
          );
        }
      });
    } else {
      for (const s of panel.series) {
        if (!s.points.length) continue;
        const d = s.points
          .map((point, index) => `${index ? "L" : "M"}${x(point.t).toFixed(1)} ${y(point.v).toFixed(1)}`)
          .join(" ");
        parts.push(
          `<path class="line" d="${d}" fill="none" stroke-width="1.5" stroke-linejoin="round" ` +
            `style="stroke:${s.color}"/>`
        );
      }
    }
    y0 = plotBottom + gap;
  }
  // The time axis, once, under the last panel; the end labels stay inside.
  const axisY = height - bottom;
  for (const tick of timeTicks(start, end)) {
    const xx = x(tick.t);
    const anchor = xx - left < 16 ? "start" : width - right - xx < 16 ? "end" : "middle";
    parts.push(
      `<line x1="${xx.toFixed(1)}" x2="${xx.toFixed(1)}" y1="${firstPlotTop}" y2="${axisY}" ` +
        `stroke="currentColor" stroke-opacity=".08"/>` +
        `<text x="${xx.toFixed(1)}" y="${axisY + 13}" text-anchor="${anchor}" fill="currentColor" ` +
        `fill-opacity=".7">${escapeXml(tick.label)}</text>`
    );
  }
  parts.push("</svg>");
  return parts.join("");
}

/** What the list currently shows, as one string. Home Assistant hands the card
 *  a new `hass` on every state change anywhere in the house - often several a
 *  second - and redrawing ~100 rows each time makes the hover text flicker.
 *  Comparing this skips every update that changes nothing on screen. */
function signature(hass, rows) {
  return rows
    .map((row) => {
      const stateObj = hass.states[row.entityId];
      return `${row.entityId}=${stateObj ? stateObj.state : ""}`;
    })
    .join("|");
}

/** Drop the device name that Home Assistant prefixes to every entity name. */
function stripDeviceName(name, deviceName) {
  if (deviceName && name.startsWith(`${deviceName} `)) {
    return name.slice(deviceName.length + 1);
  }
  return name;
}

/** The service call a control makes. Returned rather than called, so the
 *  mapping from widget to service is testable without Home Assistant. */
function serviceFor(entityId, value) {
  const domain = String(entityId || "").split(".")[0];
  if (domain === "select") {
    return { domain: "select", service: "select_option", data: { entity_id: entityId, option: value } };
  }
  if (domain === "number") {
    return { domain: "number", service: "set_value", data: { entity_id: entityId, value: Number(value) } };
  }
  if (domain === "switch") {
    return { domain: "switch", service: value ? "turn_on" : "turn_off", data: { entity_id: entityId } };
  }
  if (domain === "button") {
    return { domain: "button", service: "press", data: { entity_id: entityId } };
  }
  return null;
}

if (typeof module !== "undefined") {
  module.exports = {
    textFor, groupOf, formatState, matchesFilter, collectRows, stripDeviceName,
    signature, controlGroupOf, controlRows, widgetFor, pickGraphs,
    graphRequest, graphWindow, historySeries, statisticsSeries, niceScale, timeTicks,
    chartSvg, formatNumber, formatTick, escapeXml, HISTORY_HOURS, STATISTICS_DAYS,
    languageOf,
    pickByPatterns, serviceFor, pickOverview, pickQuickControls, hasNumber, structureOf,
    ACCESSORY_PATTERN, accessoryAnswer,
    GROUP_ORDER, CONTROL_GROUP_ORDER, TAB_ORDER, DOMAIN,
  };
}

/* ------------------------------------------------------------------ DOM -- */

if (typeof customElements !== "undefined") {
  const STYLE = `
    :host { display: block; }
    .wrap { padding: 16px; max-width: 1600px; margin: 0 auto; }
    .head { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
    .head .mark { width: 28px; height: 28px; flex: none; }
    h1 { font-size: 1.4rem; font-weight: 500; margin: 4px 0; color: var(--primary-text-color); }
    h3 { font-size: .95rem; font-weight: 500; margin: 0 0 8px; color: var(--primary-text-color); }
    .tabs {
      display: flex; gap: 4px; margin: 12px 0 16px; overflow-x: auto;
      border-bottom: 1px solid var(--divider-color, #e0e0e0);
    }
    .tabs button {
      font: inherit; padding: 10px 16px; border: none; background: none; cursor: pointer;
      color: var(--secondary-text-color); border-bottom: 2px solid transparent; white-space: nowrap;
    }
    .tabs button[aria-selected="true"] {
      color: var(--primary-color, #03a9f4); border-bottom-color: var(--primary-color, #03a9f4);
    }
    .tabs button:focus-visible { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: -2px; }
    .cards { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); }
    .card {
      background: var(--ha-card-background, var(--card-background-color, #fff));
      border-radius: var(--ha-card-border-radius, 12px);
      box-shadow: var(--ha-card-box-shadow, 0 2px 4px rgba(0,0,0,.08));
      border: var(--ha-card-border-width, 0) solid var(--ha-card-border-color, transparent);
      padding: 14px 16px; margin-bottom: 16px;
    }
    .value.found { color: var(--success-color, #2e7d32); font-weight: 500; }
    .value.missing { color: var(--error-color, #db4437); }
    .chips { display: flex; flex-wrap: wrap; gap: 10px; }
    .chip {
      display: flex; gap: 8px; align-items: baseline; padding: 8px 14px; border-radius: 999px;
      background: var(--secondary-background-color, #f1f3f4);
    }
    .chip .label { color: var(--secondary-text-color); font-size: .8em; }
    .chip .value { color: var(--primary-text-color); font-weight: 500; }
    .chip.alarm-on { background: var(--error-color, #db4437); }
    .chip.alarm-on .label, .chip.alarm-on .value { color: #fff; }
    .tiles { display: grid; gap: 16px 24px; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); }
    .tile .label { color: var(--secondary-text-color); font-size: .8em; overflow-wrap: anywhere; }
    .tile .note, .chips-note { grid-column: auto; padding-top: 4px; }
    .chips-note { color: var(--secondary-text-color); font-size: .85em; line-height: 1.45; }
    .tile .big { font-size: 1.6rem; font-weight: 500; color: var(--primary-text-color); }
    .tile .sub { color: var(--secondary-text-color); font-size: .75em; }
    .control {
      display: grid; grid-template-columns: 1fr auto; align-items: center;
      gap: 6px 12px; padding: 8px 0; border-bottom: 1px solid var(--divider-color, #eee);
    }
    .control:last-of-type { border-bottom: none; }
    .control .name { color: var(--primary-text-color); overflow-wrap: break-word; min-width: 0; }
    .control .widget { display: flex; align-items: center; gap: 8px; justify-self: end; }
    .control .widget[data-pending="1"] { opacity: .5; }
    .control select, .control input[type="number"] {
      font: inherit; padding: 6px 8px; border-radius: 8px; max-width: 190px;
      border: 1px solid var(--divider-color, #ccc);
      background: var(--card-background-color, #fff); color: var(--primary-text-color);
    }
    .control input[type="range"] { width: 130px; accent-color: var(--primary-color, #03a9f4); }
    .control .reading { color: var(--primary-text-color); font-weight: 500; min-width: 64px; text-align: right; }
    .control .widget button {
      font: inherit; padding: 6px 14px; border-radius: 8px; cursor: pointer;
      border: 1px solid var(--primary-color, #03a9f4);
      background: transparent; color: var(--primary-color, #03a9f4);
    }
    .switch { position: relative; width: 44px; height: 24px; }
    .switch input { opacity: 0; width: 100%; height: 100%; margin: 0; cursor: pointer; }
    .switch .track {
      position: absolute; inset: 0; border-radius: 12px; pointer-events: none;
      background: var(--divider-color, #ccc); transition: background .15s;
    }
    .switch .knob {
      position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; border-radius: 50%;
      background: #fff; box-shadow: 0 1px 3px rgba(0,0,0,.3); transition: transform .15s; pointer-events: none;
    }
    .switch input:checked ~ .track { background: var(--primary-color, #03a9f4); }
    .switch input:checked ~ .knob { transform: translateX(20px); }
    .switch input:focus-visible ~ .track { outline: 2px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
    .why {
      background: none; border: none; cursor: pointer; padding: 0 2px;
      color: var(--primary-color, #03a9f4); font: inherit; line-height: 1;
    }
    .why:focus-visible { outline: 1px solid var(--primary-color, #03a9f4); outline-offset: 2px; }
    .note {
      grid-column: 1 / -1; color: var(--secondary-text-color); font-size: .85em;
      line-height: 1.45; padding-bottom: 4px;
    }
    .graphs { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(420px, 1fr)); }
    .chart { position: relative; min-height: 60px; }
    .chart svg { display: block; width: 100%; height: auto; }
    .chart .legend { font-weight: 500; }
    .chart .tip {
      position: absolute; top: 24px; pointer-events: none; padding: 6px 8px; border-radius: 6px;
      background: var(--ha-card-background, var(--card-background-color, #fff));
      box-shadow: 0 1px 4px rgba(0,0,0,.25); font-size: .8em; line-height: 1.4; white-space: nowrap;
    }
    .chart .cursor { position: absolute; top: 22px; bottom: 18px; width: 1px; pointer-events: none;
      background: var(--secondary-text-color, #888); opacity: .6; }
    /* The performance tab fills two columns itself, so each graph keeps its
       own height and the next one follows directly under it. */
    .graphs.flow { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
    .graphs.flow > .column { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
    @media (max-width: 900px) { .graphs.flow { grid-template-columns: 1fr; } }
    /* The overview reads left to right: what to change, and how it has run.
       Both boxes take the height of the taller one, so the row lines up. */
    .beside { display: grid; gap: 16px; align-items: stretch; margin-bottom: 16px;
              grid-template-columns: minmax(280px, 1fr) minmax(0, 2fr); }
    .beside > * { min-width: 0; margin-bottom: 0; }
    .beside > .graphs { grid-template-columns: minmax(0, 1fr); }
    .beside > .graphs > * { height: 100%; }
    @media (max-width: 900px) { .beside { grid-template-columns: 1fr; } }
    .toolbar { display: flex; gap: 12px; align-items: center; margin-bottom: 12px; }
    .toolbar input {
      flex: 1; max-width: 420px; padding: 8px 12px; font: inherit;
      border: 1px solid var(--divider-color, #ccc); border-radius: 8px;
      background: var(--card-background-color, #fff); color: var(--primary-text-color);
    }
    .count { color: var(--secondary-text-color); font-size: .9em; }
    h2 {
      font-size: 1rem; font-weight: 500; margin: 20px 0 8px;
      color: var(--secondary-text-color); text-transform: uppercase; letter-spacing: .04em;
    }
    .grid {
      display: grid; gap: 1px 24px;
      grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    }
    .row {
      display: grid; grid-template-columns: 1fr auto; gap: 4px 12px;
      padding: 10px 4px; border-bottom: 1px solid var(--divider-color, #eee);
      cursor: pointer; border-radius: 4px;
    }
    .row:hover, .row:focus-visible { background: var(--secondary-background-color, #f5f5f5); outline: none; }
    .name { color: var(--primary-text-color); overflow-wrap: anywhere; }
    .value { color: var(--primary-text-color); font-weight: 500; white-space: nowrap; text-align: right; }
    .info { color: var(--secondary-text-color); font-size: .75em; margin-left: 4px; }
    .detail {
      grid-column: 1 / -1; color: var(--secondary-text-color); font-size: .9em;
      line-height: 1.45; padding-top: 2px;
    }
    .detail .meta { display: block; margin-top: 6px; font-size: .85em; opacity: .8; }
    .detail a { color: var(--primary-color); cursor: pointer; text-decoration: underline; }
    .empty { color: var(--secondary-text-color); padding: 24px 4px; }
  `;

  //: Where the chosen tab is remembered, so a reload comes back to it.
  const TAB_STORAGE = "nibe-easyconf-tab";

  /** One graph: a card with a title and the chart drawn into it, fed by the
   *  recorder over the websocket and kept until its window is due again. The
   *  chart is SVG text from chartSvg, redrawn at the container's width. */
  class GraphBox {
    constructor(graph, labels, text) {
      this.graph = graph;
      this.labels = labels;
      this.answer = null;
      this.fetched = 0;
      this.error = null;
      this.loading = false;
      this.width = 0;
      this.el = document.createElement("div");
      this.el.className = "card";
      const heading = document.createElement("h3");
      heading.textContent = text[graph.title];
      this.chart = document.createElement("div");
      this.chart.className = "chart";
      this.el.append(heading, this.chart);
      this.chart.addEventListener("mousemove", (event) => this.hover(event));
      this.chart.addEventListener("mouseleave", () => this.hover(null));
      if (typeof ResizeObserver !== "undefined") {
        this.observer = new ResizeObserver(() => {
          if (this.chart.clientWidth && this.chart.clientWidth !== this.width) this.draw();
        });
        this.observer.observe(this.chart);
      }
    }

    dispose() {
      if (this.observer) this.observer.disconnect();
    }

    due(now) {
      const keep = this.graph.statistic ? STATISTICS_REFRESH_MS : HISTORY_REFRESH_MS;
      return !this.fetched || now - this.fetched > keep;
    }

    /** Ask the recorder when the window is due, and draw what came back. */
    async refresh(hass, text, force = false) {
      this.hass = hass;
      this.text = text;
      if (this.loading || (!force && !this.due(Date.now()))) return;
      if (!hass || typeof hass.callWS !== "function") {
        this.error = new Error("no websocket");
        this.draw();
        return;
      }
      this.loading = true;
      try {
        this.answer = await hass.callWS(graphRequest(this.graph, Date.now()));
        this.error = null;
      } catch (err) {
        this.error = err;
      } finally {
        this.loading = false;
        this.fetched = Date.now();
      }
      this.draw();
    }

    /** The series as chartSvg wants them: one panel per unit, in the order
     *  the entities were picked; a history series runs on to the value the
     *  entity shows right now. */
    panels(now) {
      const graph = this.graph;
      const groups = new Map();
      graph.entities.forEach((entityId, index) => {
        const label = this.labels[entityId] || { name: entityId, unit: "" };
        let points = graph.statistic
          ? statisticsSeries(this.answer, entityId, graph.statistic)
          : historySeries(this.answer, entityId);
        if (!graph.statistic && this.hass) {
          const stateObj = this.hass.states[entityId];
          const live = stateObj ? Number(stateObj.state) : NaN;
          if (Number.isFinite(live) && points.length) points = [...points, { t: now, v: live }];
        }
        const unit = graph.statistic === "mean" ? "" : label.unit;
        if (!groups.has(unit)) groups.set(unit, { unit, series: [] });
        groups.get(unit).series.push({
          name: label.name,
          color: SERIES_COLORS[index % SERIES_COLORS.length],
          points,
          bars: graph.statistic === "change",
        });
      });
      return [...groups.values()];
    }

    draw() {
      const text = this.text || {};
      const now = Date.now();
      this.width = this.chart.clientWidth || 600;
      if (this.error && !this.answer) {
        this.chart.textContent = text.graphError || "";
        this.chart.classList.add("empty");
        return;
      }
      const panels = this.panels(now);
      const window_ = graphWindow(this.graph, now);
      const svg = chartSvg({ ...window_, width: this.width, panels, title: this.el.firstChild.textContent });
      this.chart.classList.remove("empty");
      if (!svg) {
        this.chart.textContent = this.answer ? text.graphNoData || "" : "";
        return;
      }
      // chartSvg escapes every string that came from Home Assistant.
      this.chart.innerHTML = svg;
      this.panelsDrawn = panels;
      this.window = window_;
    }

    /** The values under the pointer, written out beside it. */
    hover(event) {
      const old = this.chart.querySelectorAll(".tip, .cursor");
      old.forEach((node) => node.remove());
      if (!event || !this.panelsDrawn || !this.window) return;
      const rect = this.chart.getBoundingClientRect();
      const svg = this.chart.querySelector("svg");
      if (!svg) return;
      const scale = svg.viewBox.baseVal.width / rect.width;
      const px = (event.clientX - rect.left) * scale;
      // The plot starts where the first gridline does.
      const grid = svg.querySelector("line");
      const left = grid ? Number(grid.getAttribute("x1")) : 48;
      const plotWidth = svg.viewBox.baseVal.width - left - 10;
      const share = Math.min(1, Math.max(0, (px - left) / plotWidth));
      const t = this.window.start + share * (this.window.end - this.window.start);
      const lines = [];
      for (const panel of this.panelsDrawn) {
        for (const s of panel.series) {
          let nearest = null;
          for (const point of s.points) {
            if (point.t <= t) nearest = point;
            else break;
          }
          if (nearest) lines.push(`${s.name}: ${formatNumber(nearest.v, panel.unit)}`);
        }
      }
      if (!lines.length) return;
      const when = new Date(t);
      const stamp = this.graph.statistic
        ? `${when.getDate()}/${when.getMonth() + 1}`
        : `${pad2(when.getHours())}:${pad2(when.getMinutes())}`;
      const tip = document.createElement("div");
      tip.className = "tip";
      tip.textContent = `${stamp}  ${lines.join("  ·  ")}`;
      const cursor = document.createElement("div");
      cursor.className = "cursor";
      const cursorLeft = (event.clientX - rect.left);
      cursor.style.left = `${cursorLeft}px`;
      tip.style.left = `${Math.min(cursorLeft + 8, Math.max(0, rect.width - 260))}px`;
      this.chart.append(cursor, tip);
    }
  }

  /** Shared rendering: one instance per card or panel. */
  class NibeEasyconfView {
    constructor(root) {
      this.root = root;
      this.filter = "";
      this.open = new Set();
      this.hass = null;
      this.deviceId = null;
      this.tabs = TAB_ORDER;
      this.tab = restoreTab();
      this.built = false;
      this.lastSignature = null;
      this.controlSignature = null;
      //: entity id -> explanation, kept over an entity's quiet spells.
      this.descriptions = new Map();
      this.graphSignature = null;
      //: graph key -> GraphBox, for the performance tab and the overview.
      this.graphBoxes = new Map();
      this.overviewBoxes = new Map();
      this.overviewSignature = null;
      this.quickSignature = null;
      this.overviewGraphSignature = null;
      this.widgets = new Map();
      this.quickWidgets = new Map();
      this.readingTiles = new Map();
      this.statusChips = new Map();
      this.explained = new Set();
    }

    build() {
      this.root.innerHTML = "";
      const style = document.createElement("style");
      style.textContent = STYLE;
      this.root.appendChild(style);

      this.wrap = document.createElement("div");
      this.wrap.className = "wrap";

      const head = document.createElement("div");
      head.className = "head";
      // NIBE's own mark, served by the integration from its brand folder - the
      // same file Home Assistant shows for the integration itself. A page about
      // someone's heat pump should look like what it is about; if the file is
      // ever missing, the heading stands on its own.
      const mark = document.createElement("img");
      mark.className = "mark";
      mark.src = `/${DOMAIN}/icon.png`;
      mark.alt = "";
      mark.addEventListener("error", () => { mark.hidden = true; });
      this.heading = document.createElement("h1");
      head.append(mark, this.heading);

      this.tabBar = document.createElement("div");
      this.tabBar.className = "tabs";
      this.tabBar.setAttribute("role", "tablist");
      this.tabButtons = new Map();
      for (const tab of this.tabs) {
        const button = document.createElement("button");
        button.type = "button";
        button.setAttribute("role", "tab");
        button.addEventListener("click", () => this.showTab(tab));
        this.tabBar.appendChild(button);
        this.tabButtons.set(tab, button);
      }

      // Overview
      this.overviewPanel = document.createElement("div");
      this.quickCard = document.createElement("div");
      this.quickCard.className = "card";
      this.quickHeading = document.createElement("h3");
      this.quickBody = document.createElement("div");
      this.quickCard.append(this.quickHeading, this.quickBody);
      this.statusCard = document.createElement("div");
      this.statusCard.className = "card";
      this.statusChipsRow = document.createElement("div");
      this.statusChipsRow.className = "chips";
      this.statusHeading = document.createElement("h3");
      this.statusNote = document.createElement("div");
      this.statusNote.className = "chips-note";
      this.statusNote.hidden = true;
      this.statusCard.append(this.statusHeading, this.statusChipsRow, this.statusNote);
      this.readingsCard = document.createElement("div");
      this.readingsCard.className = "card";
      this.readingsHeading = document.createElement("h3");
      this.readingsGrid = document.createElement("div");
      this.readingsGrid.className = "tiles";
      this.readingsCard.append(this.readingsHeading, this.readingsGrid);
      this.overviewGraphs = document.createElement("div");
      this.overviewGraphs.className = "graphs";
      // The graph and the controls share a row: the graph takes the width it
      // needs to be readable, the controls stand beside it rather than under.
      this.overviewRow = document.createElement("div");
      this.overviewRow.className = "beside";
      this.overviewRow.append(this.quickCard, this.overviewGraphs);
      this.overviewPanel.append(
        this.statusCard, this.overviewRow, this.readingsCard
      );

      // Controls
      this.controlsPanel = document.createElement("div");
      this.controlsBody = document.createElement("div");
      this.controlsBody.className = "cards";
      this.controlsPanel.appendChild(this.controlsBody);

      // Performance
      this.performancePanel = document.createElement("div");
      this.graphsBody = document.createElement("div");
      this.graphsBody.className = "graphs flow";
      this.performancePanel.appendChild(this.graphsBody);

      // All values
      this.valuesPanel = document.createElement("div");
      const toolbar = document.createElement("div");
      toolbar.className = "toolbar";
      this.input = document.createElement("input");
      this.input.type = "search";
      this.input.addEventListener("input", () => {
        this.filter = this.input.value;
        this.renderList(true);
      });
      this.count = document.createElement("span");
      this.count.className = "count";
      toolbar.append(this.input, this.count);
      this.body = document.createElement("div");
      this.valuesPanel.append(toolbar, this.body);

      this.panels = {
        overview: this.overviewPanel,
        controls: this.controlsPanel,
        performance: this.performancePanel,
        values: this.valuesPanel,
      };
      this.wrap.append(head, this.tabBar);
      for (const tab of this.tabs) this.wrap.appendChild(this.panels[tab]);
      this.root.appendChild(this.wrap);
      this.built = true;
      if (!this.tabs.includes(this.tab)) this.tab = this.tabs[0];
    }

    showTab(tab) {
      this.tab = tab;
      try {
        window.localStorage.setItem(TAB_STORAGE, tab);
      } catch (err) {
        // A browser that refuses storage still gets the tab for this visit.
      }
      this.render();
    }

    moreInfo(entityId) {
      this.root.host.dispatchEvent(new CustomEvent("hass-more-info", {
        detail: { entityId }, bubbles: true, composed: true,
      }));
    }

    call(entityId, value) {
      const call = serviceFor(entityId, value);
      if (!call) return;
      this.hass.callService(call.domain, call.service, call.data);
    }

    /** An entity that is unavailable carries no attributes at all, so its
     *  explanation goes with it - and the page would drop the ⓘ for as long as
     *  the pump is quiet. An explanation never changes, so the last one seen is
     *  kept and handed back. */
    remember(rows) {
      for (const row of rows) {
        if (row.description) this.descriptions.set(row.entityId, row.description);
        else row.description = this.descriptions.get(row.entityId) || "";
      }
      return rows;
    }

    render() {
      if (!this.hass) return;
      if (!this.built) this.build();
      const text = textFor(languageOf(this.hass));
      this.input.placeholder = text.filter;
      const rows = this.remember(collectRows(this.hass, this.deviceId));
      this.heading.textContent = this.deviceNames() || text.title;

      for (const [tab, button] of this.tabButtons) {
        button.textContent = text[tab];
        button.setAttribute("aria-selected", String(tab === this.tab));
        this.panels[tab].hidden = tab !== this.tab;
      }

      // Only the tab in front is drawn; the others keep what they had.
      if (this.tab === "overview") this.renderOverview(rows, text);
      if (this.tab === "controls") this.renderControls(rows, text);
      if (this.tab === "performance") this.renderGraphs(rows, text);
      if (this.tab === "values") this.renderList(false, rows, text);
    }

    deviceNames() {
      const devices = this.hass.devices || {};
      const names = new Set();
      for (const entry of Object.values(this.hass.entities || {})) {
        if (!entry || entry.platform !== DOMAIN || !entry.device_id) continue;
        if (this.deviceId && entry.device_id !== this.deviceId) continue;
        const device = devices[entry.device_id];
        if (device) names.add(device.name_by_user || device.name);
      }
      return [...names].join(" · ");
    }

    /* ----------------------------------------------------------- overview */

    renderOverview(rows, text) {
      const picked = pickOverview(rows);
      const structure = [
        structureOf(picked.status), structureOf(picked.readings), ids(picked.cop).join(","),
      ].join("|");
      this.statusHeading.textContent = text.now;
      this.quickHeading.textContent = text.quick;
      this.readingsHeading.textContent = text.readings;

      if (structure !== this.overviewSignature) {
        this.overviewSignature = structure;
        this.statusChips.clear();
        this.readingTiles.clear();
        this.statusChipsRow.innerHTML = "";
        this.readingsGrid.innerHTML = "";
        this.statusNote.hidden = true;
        for (const row of picked.status) {
          const chip = document.createElement("div");
          chip.className = "chip";
          const label = document.createElement("span");
          label.className = "label";
          label.textContent = row.name;
          const value = document.createElement("span");
          value.className = "value";
          chip.append(label, value);
          if (row.description) {
            chip.title = row.description;
            label.appendChild(this.explainButton(row, text, (open) => {
              this.statusNote.textContent = open ? row.description : "";
              this.statusNote.hidden = !open;
            }));
          }
          this.statusChipsRow.appendChild(chip);
          this.statusChips.set(row.entityId, { chip, value, isAlarm: row.isAlarm });
        }
        for (const row of picked.readings) {
          this.readingsGrid.appendChild(this.buildTile(row, row.isCop));
        }
      }
      this.statusCard.hidden = !picked.status.length;
      this.readingsCard.hidden = !picked.readings.length;

      for (const [entityId, chip] of this.statusChips) {
        const stateObj = this.hass.states[entityId];
        chip.value.textContent = formatState(stateObj, text);
        // An alarm that is not "no alarm" is the one thing on this page that
        // should be impossible to miss.
        const raised = chip.isAlarm && stateObj &&
          stateObj.attributes.alarm_code !== 0 && stateObj.state !== "unavailable";
        chip.chip.classList.toggle("alarm-on", Boolean(raised));
      }
      for (const [entityId, tile] of this.readingTiles) {
        const stateObj = this.hass.states[entityId];
        tile.value.textContent = formatState(stateObj, text);
        if (tile.sub) {
          tile.sub.textContent = (stateObj && stateObj.attributes.basis) || "";
        }
      }
      this.renderQuickControls(rows, text);
      this.renderOverviewGraph(rows, text);
    }

    /** The most important controls, on the overview, as the same widgets the
     *  controls tab uses. They keep their own map: both tabs can hold a widget
     *  for the same entity, and each has to update its own. */
    renderQuickControls(rows, text) {
      const controls = pickQuickControls(rows);
      const structure = structureOf(controls);
      if (structure !== this.quickSignature) {
        this.quickSignature = structure;
        this.quickWidgets.clear();
        this.quickBody.innerHTML = "";
        for (const row of controls) {
          this.quickBody.appendChild(this.buildControl(row, text, this.quickWidgets));
        }
      }
      this.quickCard.hidden = !controls.length;
      for (const widget of this.quickWidgets.values()) widget.update();
    }

    buildTile(row, withBasis = false, text = null) {
      text = text || textFor(languageOf(this.hass));
      const tile = document.createElement("div");
      tile.className = "tile";
      const label = document.createElement("div");
      label.className = "label";
      label.textContent = row.name;
      const value = document.createElement("div");
      value.className = "big";
      tile.append(label, value);
      let note = null;
      if (row.description) {
        tile.title = row.description;
        note = document.createElement("div");
        note.className = "note";
        note.textContent = row.description;
        note.hidden = !this.explained.has(row.entityId);
        label.appendChild(
          this.explainButton(row, text, (open) => { note.hidden = !open; })
        );
      }
      let sub = null;
      if (withBasis) {
        sub = document.createElement("div");
        sub.className = "sub";
        tile.appendChild(sub);
      }
      // The explanation stands under the figure and what it rests on.
      if (note) tile.appendChild(note);
      this.readingTiles.set(row.entityId, { value, sub });
      return tile;
    }

    /** One graph on the overview: the circuit over the last day. */
    renderOverviewGraph(rows, text) {
      const temps = pickGraphs(rows).filter((graph) => graph.key === "temps");
      const structure = temps.map((graph) => graph.entities.join(",")).join("|");
      if (structure !== this.overviewGraphSignature) {
        this.overviewGraphSignature = structure;
        this.fillGraphs(this.overviewGraphs, temps, rows, text, this.overviewBoxes);
      }
      for (const box of this.overviewBoxes.values()) box.refresh(this.hass, text);
    }

    /* ----------------------------------------------------------- controls */

    renderControls(rows, text) {
      const controls = controlRows(rows);
      const structure = structureOf(controls);
      if (structure !== this.controlSignature) {
        this.controlSignature = structure;
        this.buildControls(controls, text);
      }
      for (const widget of this.widgets.values()) widget.update();
    }

    buildControls(controls, text) {
      this.controlsBody.innerHTML = "";
      this.widgets.clear();
      if (!controls.length) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = text.noControls;
        this.controlsBody.appendChild(empty);
        return;
      }
      for (const group of CONTROL_GROUP_ORDER) {
        const members = controls.filter((row) => controlGroupOf(row) === group);
        if (!members.length) continue;
        const card = document.createElement("div");
        card.className = "card";
        const heading = document.createElement("h3");
        heading.textContent = text[group];
        card.appendChild(heading);
        for (const row of members) card.appendChild(this.buildControl(row, text, this.widgets));
        this.controlsBody.appendChild(card);
      }
    }

    /** The blue "i" that opens an explanation. Everything the page shows has
     *  one: a value is only worth reading if you know what it is. */
    explainButton(row, text, toggle) {
      const why = document.createElement("button");
      why.className = "why";
      why.type = "button";
      why.textContent = "ⓘ";
      why.setAttribute("aria-label", text.explain);
      why.addEventListener("click", (event) => {
        event.stopPropagation();
        if (this.explained.has(row.entityId)) this.explained.delete(row.entityId);
        else this.explained.add(row.entityId);
        toggle(this.explained.has(row.entityId));
      });
      return why;
    }

    buildControl(row, text, registry) {
      const el = document.createElement("div");
      el.className = "control";

      const name = document.createElement("span");
      name.className = "name";
      name.textContent = row.name;
      const note = document.createElement("div");
      note.className = "note";
      note.textContent = row.description;
      note.hidden = !this.explained.has(row.entityId);
      if (row.description) {
        name.title = row.description;
        name.appendChild(
          this.explainButton(row, text, (open) => { note.hidden = !open; })
        );
      }

      const widget = document.createElement("span");
      widget.className = "widget";
      el.append(name, widget, note);
      registry.set(row.entityId, this.fillWidget(widget, row, text));
      return el;
    }

    /** Build the widget itself and return how to keep it current. A widget the
     *  user is holding is left alone: Home Assistant sends a new state while a
     *  slider is being dragged, and writing it back would fight the thumb. */
    fillWidget(container, row, text) {
      const entityId = row.entityId;
      const kind = widgetFor(entityId, (this.hass.states[entityId] || {}).attributes);
      const send = (value) => {
        container.dataset.pending = "1";
        this.call(entityId, value);
        setTimeout(() => { container.dataset.pending = "0"; }, 6000);
      };

      if (kind === "select") {
        const select = document.createElement("select");
        select.addEventListener("change", () => send(select.value));
        container.appendChild(select);
        return { update: () => {
          const stateObj = this.hass.states[entityId];
          const options = (stateObj && stateObj.attributes.options) || [];
          if (select.options.length !== options.length ||
              [...select.options].some((option, i) => option.value !== options[i])) {
            select.innerHTML = "";
            for (const option of options) {
              const item = document.createElement("option");
              item.value = option;
              item.textContent = option;
              select.appendChild(item);
            }
          }
          if (document.activeElement !== select && stateObj) {
            select.value = stateObj.state;
            if (select.value === stateObj.state) container.dataset.pending = "0";
          }
          select.disabled = !stateObj || stateObj.state === "unavailable";
        } };
      }

      if (kind === "toggle") {
        const label = document.createElement("label");
        label.className = "switch";
        const input = document.createElement("input");
        input.type = "checkbox";
        const track = document.createElement("span");
        track.className = "track";
        const knob = document.createElement("span");
        knob.className = "knob";
        input.addEventListener("change", () => send(input.checked));
        label.append(input, track, knob);
        container.appendChild(label);
        return { update: () => {
          const stateObj = this.hass.states[entityId];
          if (document.activeElement !== input) input.checked = Boolean(stateObj && stateObj.state === "on");
          input.disabled = !stateObj || stateObj.state === "unavailable";
          if (stateObj && (stateObj.state === "on") === input.checked) container.dataset.pending = "0";
        } };
      }

      if (kind === "button") {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = text.press;
        button.addEventListener("click", () => send(null));
        container.appendChild(button);
        return { update: () => {} };
      }

      if (kind === "slider") {
        const attrs = (this.hass.states[entityId] || {}).attributes || {};
        const slider = document.createElement("input");
        slider.type = "range";
        slider.min = attrs.min;
        slider.max = attrs.max;
        slider.step = attrs.step || 1;
        const reading = document.createElement("span");
        reading.className = "reading";
        slider.addEventListener("input", () => {
          reading.textContent = withUnit(slider.value, attrs.unit_of_measurement);
        });
        slider.addEventListener("change", () => send(slider.value));
        container.append(slider, reading);
        return { update: () => {
          const stateObj = this.hass.states[entityId];
          if (!stateObj) return;
          if (document.activeElement !== slider) {
            slider.value = stateObj.state;
            reading.textContent = formatState(stateObj, text);
            if (String(slider.value) === String(stateObj.state)) container.dataset.pending = "0";
          }
          slider.disabled = stateObj.state === "unavailable";
        } };
      }

      const attrs = (this.hass.states[entityId] || {}).attributes || {};
      const field = document.createElement("input");
      field.type = "number";
      if (attrs.min !== undefined) field.min = attrs.min;
      if (attrs.max !== undefined) field.max = attrs.max;
      field.step = attrs.step || "any";
      const unit = document.createElement("span");
      unit.className = "reading";
      unit.textContent = attrs.unit_of_measurement || "";
      field.addEventListener("change", () => send(field.value));
      container.append(field, unit);
      return { update: () => {
        const stateObj = this.hass.states[entityId];
        if (!stateObj) return;
        if (document.activeElement !== field) {
          field.value = stateObj.state;
          if (String(field.value) === String(stateObj.state)) container.dataset.pending = "0";
        }
        field.disabled = stateObj.state === "unavailable";
      } };
    }

    /* ------------------------------------------------------------- graphs */

    renderGraphs(rows, text) {
      const graphs = pickGraphs(rows);
      const structure = graphs.map((graph) => `${graph.key}:${graph.entities.join(",")}`).join("|");
      if (structure !== this.graphSignature) {
        this.graphSignature = structure;
        this.fillGraphs(this.graphsBody, graphs, rows, text, this.graphBoxes);
      }
      for (const box of this.graphBoxes.values()) box.refresh(this.hass, text);
    }

    /** Build one GraphBox per graph in a container, in two hand-filled columns
     *  on the performance tab: a grid row is as tall as its tallest card, which
     *  would leave a day of temperatures stretched out beside a taller graph
     *  instead of letting the next one up. */
    fillGraphs(container, graphs, rows, text, boxes) {
      for (const box of boxes.values()) box.dispose();
      boxes.clear();
      container.innerHTML = "";
      if (!graphs.length) return;
      const flow = container.classList.contains("flow");
      const columns = [];
      if (flow) {
        for (let i = 0; i < Math.min(2, graphs.length); i += 1) {
          const column = document.createElement("div");
          column.className = "column";
          container.appendChild(column);
          columns.push(column);
        }
      }
      const labels = {};
      for (const row of rows) {
        const stateObj = this.hass.states[row.entityId];
        labels[row.entityId] = {
          name: row.name,
          unit: (stateObj && stateObj.attributes.unit_of_measurement) || "",
        };
      }
      graphs.forEach((graph, index) => {
        const box = new GraphBox(graph, labels, text);
        (columns.length ? columns[index % columns.length] : container).appendChild(box.el);
        boxes.set(graph.key, box);
      });
    }

    /* --------------------------------------------------------- all values */

    renderList(force = false, rows = null, text = null) {
      if (!this.hass) return;
      text = text || textFor(languageOf(this.hass));
      const all = rows || this.remember(collectRows(this.hass, this.deviceId));

      const current = signature(this.hass, all);
      if (!force && current === this.lastSignature) return;
      this.lastSignature = current;
      const shown = all.filter((row) => matchesFilter(this.filter, row.name, row.description));
      this.count.textContent = `${shown.length} / ${all.length}`;

      this.body.innerHTML = "";
      if (!all.length || !shown.length) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = all.length ? text.none : text.empty;
        this.body.appendChild(empty);
        return;
      }

      for (const group of GROUP_ORDER) {
        const members = shown.filter((row) => row.group === group);
        if (!members.length) continue;
        const heading = document.createElement("h2");
        heading.textContent = text[group];
        const grid = document.createElement("div");
        grid.className = "grid";
        for (const row of members) grid.appendChild(this.renderRow(row, text));
        this.body.append(heading, grid);
      }
    }

    renderRow(row, text) {
      const el = document.createElement("div");
      el.className = "row";
      el.tabIndex = 0;
      el.setAttribute("role", "button");
      el.setAttribute("aria-expanded", String(this.open.has(row.entityId)));
      // Hover, for a mouse. The same text is written out on tap below.
      if (row.description) el.title = row.description;

      const name = document.createElement("span");
      name.className = "name";
      name.textContent = row.name;
      if (row.description) {
        const info = document.createElement("span");
        info.className = "info";
        info.textContent = "ⓘ";
        info.setAttribute("aria-hidden", "true");
        name.appendChild(info);
      }

      const value = document.createElement("span");
      value.className = "value";
      const stateObj = this.hass.states[row.entityId];
      value.textContent = formatState(stateObj, text);
      // Green for an accessory the pump has, red for one it has not: the point
      // of the section is which is which, at a glance.
      const answer = accessoryAnswer(row, stateObj);
      if (answer) value.classList.add(answer);
      el.append(name, value);

      if (this.open.has(row.entityId)) {
        const detail = document.createElement("div");
        detail.className = "detail";
        detail.textContent = row.description || row.nibeTitle || "";
        const meta = document.createElement("span");
        meta.className = "meta";
        if (row.nibeTitle) meta.append(`NIBE: ${row.nibeTitle}`);
        if (row.register !== undefined) meta.append(`${row.nibeTitle ? " · " : ""}register ${row.register}`);
        const link = document.createElement("a");
        link.textContent = text.details;
        link.addEventListener("click", (event) => {
          event.stopPropagation();
          this.moreInfo(row.entityId);
        });
        meta.append(" · ", link);
        detail.appendChild(meta);
        el.appendChild(detail);
      }

      const toggle = () => {
        if (this.open.has(row.entityId)) this.open.delete(row.entityId);
        else this.open.add(row.entityId);
        this.renderList(true);
      };
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      });
      return el;
    }
  }

  function withUnit(value, unit) {
    return unit ? `${value} ${unit}` : String(value);
  }

  function restoreTab() {
    try {
      const saved = window.localStorage.getItem(TAB_STORAGE);
      if (saved && TAB_ORDER.includes(saved)) return saved;
    } catch (err) {
      // No storage: start on the overview, like a first visit.
    }
    return TAB_ORDER[0];
  }

  class NibeEasyconfCard extends HTMLElement {
    constructor() {
      super();
      this.view = new NibeEasyconfView(this.attachShadow({ mode: "open" }));
    }
    setConfig(config) {
      this.view.deviceId = (config && config.device_id) || null;
      const tabs = config && config.tabs;
      this.view.tabs = Array.isArray(tabs) && tabs.length
        ? TAB_ORDER.filter((tab) => tabs.includes(tab))
        : TAB_ORDER;
      this.view.built = false;
      this.view.lastSignature = null;
      this.view.controlSignature = null;
      this.view.graphSignature = null;
      for (const box of this.view.graphBoxes.values()) box.dispose();
      this.view.graphBoxes.clear();
      for (const box of this.view.overviewBoxes.values()) box.dispose();
      this.view.overviewBoxes.clear();
      this.view.overviewSignature = null;
      this.view.quickSignature = null;
      this.view.overviewGraphSignature = null;
    }
    set hass(hass) {
      this.view.hass = hass;
      this.view.render();
    }
    getCardSize() {
      return 20;
    }
    static getStubConfig() {
      return {};
    }
  }

  class NibeEasyconfPanel extends HTMLElement {
    constructor() {
      super();
      this.view = new NibeEasyconfView(this.attachShadow({ mode: "open" }));
    }
    set hass(hass) {
      this.view.hass = hass;
      this.view.render();
    }
    set panel(_panel) {}
    set narrow(_narrow) {}
  }

  if (!customElements.get("nibe-easyconf-card")) {
    customElements.define("nibe-easyconf-card", NibeEasyconfCard);
  }
  if (!customElements.get("nibe-easyconf-panel")) {
    customElements.define("nibe-easyconf-panel", NibeEasyconfPanel);
  }

  window.customCards = window.customCards || [];
  if (!window.customCards.some((card) => card.type === "nibe-easyconf-card")) {
    window.customCards.push({
      type: "nibe-easyconf-card",
      name: "Nibe Local Easyconf",
      description: "The pump's controls, a few graphs, and every value with its explanation.",
    });
  }
}
