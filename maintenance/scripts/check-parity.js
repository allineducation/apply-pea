/* PEA Applicant Hub — parity + vocabulary gate (AIE Hub DS §3.4, extended).
   Run before every release:  node scripts/check-parity.js
   Fails if ES and EN keys differ, if arrays differ in length or shape,
   or if a banned term appears in either language. */
const path = require("path");
const { T } = require(path.join(__dirname, "../../site/assets/js/copy.js"));

const problems = [];
function walk(a, b, p) {
  const ta = Array.isArray(a) ? "array" : typeof a, tb = Array.isArray(b) ? "array" : typeof b;
  const nullish = (x) => x === null || x === undefined;
  if (nullish(a) || nullish(b)) return;                     // taglinePair is intentionally null in EN
  if (ta !== tb) { problems.push(`type differs at ${p}: es=${ta} en=${tb}`); return; }
  if (ta === "array") {
    if (a.length !== b.length) problems.push(`length differs at ${p}: es=${a.length} en=${b.length}`);
    for (let i = 0; i < Math.min(a.length, b.length); i++) walk(a[i], b[i], `${p}[${i}]`);
  } else if (ta === "object") {
    const ka = Object.keys(a), kb = Object.keys(b);
    ka.filter(k => !kb.includes(k)).forEach(k => problems.push(`EN missing: ${p}.${k}`));
    kb.filter(k => !ka.includes(k)).forEach(k => problems.push(`ES missing: ${p}.${k}`));
    ka.filter(k => kb.includes(k) && k !== "_lang").forEach(k => walk(a[k], b[k], `${p}.${k}`));
  } else if (ta === "string" && (a.trim() === "" || b.trim() === "")) {
    problems.push(`empty string at ${p}`);
  }
}
walk(T.es, T.en, "T");

// Controlled vocabulary (brand §5.2) — scan every string and function body.
const src = JSON.stringify(T, (k, v) => typeof v === "function" ? v.toString() : v);
const esSrc = JSON.stringify(T.es, (k, v) => typeof v === "function" ? v.toString() : v);
[[/empower/i, "empower"], [/empodera/i, "empoderar/empoderamiento"]].forEach(([re, w]) => { if (re.test(src)) problems.push(`banned term: ${w}`); });
[[/\baula(s)?\b/i, "aula → salón/clase"], [/vosotros|vuestr/i, "vosotros → ustedes"], [/docente/i, "docentes → maestros"], [/\bAIE\b/, "AIE in family-facing prose → ALL In Education"]]
  .forEach(([re, w]) => { if (re.test(esSrc)) problems.push(`ES vocabulary: ${w}`); });
if (/\bAIE\b/.test(JSON.stringify(T.en))) problems.push("EN vocabulary: AIE in family-facing prose → ALL In Education");

// Naming (Danny Hernández, 2026-09-30): "Parent Educator Academy" is "Academia de Padres
// Educadores" in Spanish; the abbreviation stays "PEA" in both languages; "ALL In Education"
// and the tagline "Leadership · Power · Justice" are never translated. The English title of
// the 2022 evaluation report is a citation and is allowed.
function namingProblems(es, en, where) {
  const out = [];
  if (/Parent Educator Academy(?! Evaluation Report)/.test(es)) out.push(`${where} ES: "Parent Educator Academy" → "Academia de Padres Educadores"`);
  if (/\bAPE\b|\(APE\)/.test(es)) out.push(`${where} ES: abbreviation stays "PEA", not "APE"`);
  if (/Academia de Padres Educadores/.test(en)) out.push(`${where} EN: use "Parent Educator Academy"`);
  if (/Todos? en (la )?Educaci[oó]n|TODOS EN/i.test(es + en)) out.push(`${where}: "ALL In Education" is never translated`);
  if (/Liderazgo\s*[·•]\s*Poder|Poder\s*[·•]\s*Justicia/i.test(es + en)) out.push(`${where}: tagline "Leadership · Power · Justice" is never translated`);
  return out;
}
problems.push(...namingProblems(esSrc, JSON.stringify(T.en, (k, v) => typeof v === "function" ? v.toString() : v), "copy"));

// Module descriptions in facts.js: both languages present, same vocabulary rules,
// and every event's module exists.
global.window = global.window || {};
require(path.join(__dirname, "../../site/assets/js/facts.js"));
// Since v0.24.0 materials and resources come from Airtable · PEA Resource List through the generated
// resources.js (maintenance/scripts/sync-resources.js). facts.js must not carry them again, by hand.
Object.entries(global.window.PEA_FACTS.modules || {}).forEach(([k, m]) => ["materials", "resources", "featured"].forEach(l => {
  if (m[l]) problems.push(`module ${k}: "${l}" belongs in Airtable · PEA Resource List (resources.js), not in facts.js`);
}));
Object.values(global.window.PEA_FACTS.cohorts || {}).forEach(c => (c.events || []).forEach(e => ["featured", "presentation_en"].forEach(l => {
  if (e[l]) problems.push(`${c.code} ${e.code}: "${l}" belongs in Airtable · PEA Resource List (resources.js), not in facts.js`);
})));
require(path.join(__dirname, "../../site/assets/js/resources.js"));
if (!global.window.PEA_RESOURCES || !Object.keys(global.window.PEA_RESOURCES.modules || {}).length) problems.push("resources.js: no class has any material or resource (empty sync?)");
const FACTS = global.window.PEA_FACTS, MODS = FACTS.modules || {};
Object.entries(MODS).forEach(([k, m]) => {
  if (!m.es || !m.en) problems.push(`module ${k}: missing ${!m.es ? "es" : "en"} description`);
  if ((m.objectives_es || m.objectives_en) && (m.objectives_es || []).length !== (m.objectives_en || []).length)
    problems.push(`module ${k}: objectives_es and objectives_en differ in length`);
  const objES = (m.objectives_es || []).join(" "), objEN = (m.objectives_en || []).join(" ");
  if (/empower|empodera/i.test(objES + objEN)) problems.push(`module ${k} objectives: empower/empoderar`);
  if (/\baula(s)?\b|docente/i.test(objES)) problems.push(`module ${k} objectives: aula/docentes`);
  if (/stakeholder/i.test(objEN)) problems.push(`module ${k} objectives: "stakeholders"`);
  if (/empower|empodera/i.test(m.es + m.en)) problems.push(`module ${k}: empower/empoderar`);
  if (/\baula(s)?\b/i.test(m.es)) problems.push(`module ${k}: aula → salón/clase`);
  if (/docente/i.test(m.es)) problems.push(`module ${k}: docentes → maestros`);
  if (/stakeholder/i.test(m.en)) problems.push(`module ${k}: "stakeholders" (institutional register)`);
  if (/nueve semanas|nine[- ]week|diez semanas|ten[- ]week/i.test(m.es + m.en)) problems.push(`module ${k}: describe 18 classes, not weeks`);
});
Object.entries(MODS).forEach(([k, m]) => problems.push(...namingProblems(m.es || "", m.en || "", `module ${k}`)));
// Weekly notes ("Esta semana") need both languages; material titles follow the same vocabulary rules.
Object.values(FACTS.cohorts).forEach(c => Object.entries(c.weekNotes || {}).forEach(([w, n]) => {
  if (!n || !n.es || !n.en) problems.push(`${c.code} weekNotes ${w}: needs both es and en`);
  else {
    if (/empower|empodera/i.test(n.es + n.en)) problems.push(`${c.code} weekNotes ${w}: empower/empoderar`);
    if (/docente/i.test(n.es)) problems.push(`${c.code} weekNotes ${w}: docentes → maestros`);
    problems.push(...namingProblems(n.es, n.en, `${c.code} weekNotes ${w}`));
  }
}));
const TYPES = FACTS.materialTypes || {};
Object.entries(TYPES).forEach(([k, t]) => { if (!t.es || !t.en) problems.push(`materialTypes ${k}: needs es and en titles`); });
const checkItem = (it, where, own) => {           /* own: resources need their own title per linked language; materials may use the type title */
  if (it.items) {                                  /* a resource group: titled in both languages, with linked items */
    if (!(it.title_es && it.title_en)) problems.push(`${where}: group needs title_es and title_en`);
    if (!it.items.length) problems.push(`${where}: empty group`);
    return it.items.forEach((x, j) => checkItem(x, `${where}.items[${j}]`, own));
  }
  if (!TYPES[it.type] && !(it.title_es && it.title_en)) problems.push(`${where}: unknown type "${it.type}" without titles`);
  if (!it.es && !it.en && !it.any) problems.push(`${where}: no URL in either language`);
  if (it.es && !it.any && !(it.title_es || (!own && TYPES[it.type]))) problems.push(`${where}: Spanish link needs a Spanish title`);
  if (own && it.en && !it.any && !it.title_en) problems.push(`${where}: English link needs an English title`);
  if (own && it.any && !(it.title_es && it.title_en)) problems.push(`${where}: shared link needs title_es and title_en`);
  if (it.any && !(Array.isArray(it.langs) && it.langs.every(l => l === "es" || l === "en"))) problems.push(`${where}: shared link needs langs (["es","en"], ["en"], ["es"] or [] if not recorded)`);
};
Object.entries(MODS).forEach(([k, m]) => ["materials", "resources", "featured"].forEach(list => (m[list] || []).forEach((it, i) => checkItem(it, `module ${k} ${list}[${i}]`, list !== "materials"))));
Object.values(FACTS.cohorts).forEach(c => (c.events || []).forEach(e => (e.featured || []).forEach((it, i) => checkItem(it, `${c.code} ${e.code} featured[${i}]`, true))));
Object.values(FACTS.cohorts).forEach(c => (c.classResources || []).forEach(k => {
  if (!TYPES[k]) problems.push(`${c.code} classResources: "${k}" needs a materialTypes title`);
  if (!(FACTS.links[c.code] || {})[k] && !FACTS.links.global[k]) problems.push(`${c.code} classResources: no link "${k}"`);
}));
Object.values(FACTS.cohorts).forEach(c => c.events.forEach(e => {
  if (e.module && !MODS[e.module]) problems.push(`${c.code} ${e.code}: module ${e.module} missing from facts.modules`);
}));
// Topics for Materiales y recursos (v0.23.0): names in both languages, one level of sub-topics, an icon on
// each main topic, a known topic on every module a cohort uses, and on any item or group that moves.
const TOPICS = FACTS.topics || {};
Object.entries(TOPICS).forEach(([k, t]) => {
  if (!t.es || !t.en) problems.push(`topic ${k}: needs es and en names`);
  else {
    if (/empower|empodera/i.test(t.es + t.en)) problems.push(`topic ${k}: empower/empoderar`);
    if (/docente/i.test(t.es)) problems.push(`topic ${k}: docentes → maestros`);
    problems.push(...namingProblems(t.es, t.en, `topic ${k}`));
  }
  if (t.parent && (!TOPICS[t.parent] || TOPICS[t.parent].parent)) problems.push(`topic ${k}: parent "${t.parent}" must be a main topic`);
  if (!t.parent && !t.icon) problems.push(`topic ${k}: a main topic needs an icon`);
});
// Resource search vocabulary (v0.23.13): synonym groups of 2+ non-empty terms; suggestions in both languages.
(FACTS.searchSynonyms || []).forEach((g, i) => {
  if (!Array.isArray(g) || g.length < 2 || g.some(t => typeof t !== "string" || !t.trim())) problems.push(`searchSynonyms[${i}]: needs 2+ non-empty terms`);
  else if (/empower|empodera|docente/i.test(g.join(" "))) problems.push(`searchSynonyms[${i}]: vocabulary`);
});
(FACTS.searchBoost || []).forEach((b, i) => {
  if (!b || !Array.isArray(b.when) || !b.when.length || !Array.isArray(b.show) || !b.show.length) problems.push(`searchBoost[${i}]: needs when[] and show[]`);
});
const SUG = FACTS.searchSuggest || {};
if ((SUG.es || []).length !== (SUG.en || []).length) problems.push("searchSuggest: es and en need the same number of entries");
const usedMods = new Set();
Object.values(FACTS.cohorts).forEach(c => c.events.forEach(e => { if (e.module) usedMods.add(e.module); }));
usedMods.forEach(k => { if (MODS[k] && !TOPICS[MODS[k].topic]) problems.push(`module ${k}: needs a known topic (got "${MODS[k].topic}")`); });
Object.entries(MODS).forEach(([k, m]) => (m.resources || []).forEach((r, i) => [r].concat(r.items || []).forEach(x => {
  if (x.topic && !TOPICS[x.topic]) problems.push(`module ${k} resources[${i}]: unknown topic "${x.topic}"`);
})));
// Resources suggested by participants (v0.24.0): same row rules as module resources, a known topic, single rows
// only (no groups), the usual vocabulary on titles. The suggestion form, when set, is an Airtable form.
(FACTS.communityResources || []).forEach((r, i) => {
  const where = `communityResources[${i}]`;
  if (r.items) { problems.push(`${where}: single rows only, no groups`); return; }
  if (!TOPICS[r.topic]) problems.push(`${where}: needs a known topic (got "${r.topic}")`);
  checkItem(r, where, true);
  const es = r.title_es || "", en = r.title_en || "";
  if (/empower|empodera/i.test(es + en)) problems.push(`${where}: empower/empoderar`);
  if (/docente/i.test(es)) problems.push(`${where}: docentes → maestros`);
  problems.push(...namingProblems(es, en, where));
});
const SUGGEST = FACTS.links.global.suggest;
if (SUGGEST && !/^https:\/\/airtable\.com\//.test(SUGGEST)) problems.push("links.global.suggest: must be an https://airtable.com/ form URL");

// Suggestion form spec (maintenance/specs/suggest-resource-form.v1.json): both languages everywhere, unique
// Airtable field IDs, no private field on the form, vocabulary rules, and the Topic choices = the site's main topics.
{
  const SPEC = JSON.parse(require("fs").readFileSync(path.join(__dirname, "../specs/suggest-resource-form.v1.json"), "utf8"));
  const bi = (o, where, allowEmpty) => { if (!o || typeof o.es !== "string" || typeof o.en !== "string" || (!allowEmpty && (!o.es.trim() || !o.en.trim()))) problems.push(`form spec ${where}: needs es and en`); };
  ["intro", "footer_note", "confirmation"].forEach(k => bi(SPEC[k], k));
  bi(SPEC.meta && SPEC.meta.name, "meta.name");
  const ids = new Set();
  (SPEC.fields || []).forEach(f => {
    if (!/^fld[A-Za-z0-9]{14}$/.test(f.airtable_field_id || "")) problems.push(`form spec ${f.key}: bad Airtable field ID`);
    if (ids.has(f.airtable_field_id)) problems.push(`form spec ${f.key}: field ID used twice`);
    ids.add(f.airtable_field_id);
    bi(f.label, `${f.key}.label`); bi(f.help, `${f.key}.help`, true);
  });
  (SPEC.must_not_be_on_form || []).forEach(f => { if (ids.has(f.airtable_field_id)) problems.push(`form spec: ${f.airtable_field_name} must not be on the public form`); });
  const text = JSON.stringify(SPEC);
  if (/empower|empodera/i.test(text)) problems.push("form spec: empower/empoderar");
  if (/docente/i.test(text)) problems.push("form spec: docentes → maestros");
  const topicField = (SPEC.fields || []).find(f => f.key === "topic");
  const mains = Object.keys(TOPICS).filter(k => !TOPICS[k].parent && !TOPICS[k].source).sort();   /* a topic with its own source (leadership, v0.25.0) takes no suggestions */
  const keys = topicField ? topicField.choices.map(c => c.topic_key).filter(Boolean).sort() : [];
  if (JSON.stringify(keys) !== JSON.stringify(mains)) problems.push(`form spec: Topic choices must be the site's main topics (${mains.join(", ")})`);
  if (topicField) topicField.choices.filter(c => c.topic_key).forEach(c => {
    const t = TOPICS[c.topic_key]; if (t && c.value !== `${t.es} / ${t.en}`) problems.push(`form spec: Topic choice "${c.value}" should read "${t.es} / ${t.en}"`);
  });
}

// Resource record spec (maintenance/specs/resource-record.v1.json, v0.24.1): the instructions assistants follow when
// they add rows. Its field IDs must be the sync script's, and its choices must be the site's topics, classes,
// material types and cohorts, so the instructions can never drift from what the sync accepts.
{
  const RS = JSON.parse(require("fs").readFileSync(path.join(__dirname, "../specs/resource-record.v1.json"), "utf8"));
  const SYNC = require(path.join(__dirname, "sync-resources.js"));
  const F2 = global.window.PEA_FACTS;
  if (RS.meta.base_id !== SYNC.BASE) problems.push("resource spec: base_id differs from sync-resources.js");
  if (RS.meta.tables.resources.id !== SYNC.TABLES.resources || RS.meta.tables.groups.id !== SYNC.TABLES.groups) problems.push("resource spec: table IDs differ from sync-resources.js");
  const map = { status: "R.status", title_es: "R.titleEs", title_en: "R.titleEn", link_es: "R.linkEs", link_en: "R.linkEn", link_both: "R.linkBoth",
    languages_served: "R.langs", kind: "R.kind", material_type: "R.mtype", topic: "R.topic", classes: "R.classes", featured_in: "R.featured",
    cohort: "R.cohort", order: "R.order", groups: "R.groups", group_title_es: "G.titleEs", group_title_en: "G.titleEn", group_class: "G.cls",
    group_topic: "G.topic", group_keep_together: "G.whole", group_order: "G.order", group_resources: "G.members" };
  const byKey = {}; (RS.fields || []).forEach(f => {
    if (!/^fld[A-Za-z0-9]{14}$/.test(f.airtable_field_id || "")) problems.push(`resource spec ${f.key}: bad Airtable field ID`);
    byKey[f.key] = f;
  });
  Object.entries(map).forEach(([k, ref]) => {
    const [t, n] = ref.split("."), want = SYNC[t][n];
    if (!byKey[k]) problems.push(`resource spec: field "${k}" missing`);
    else if (byKey[k].airtable_field_id !== want) problems.push(`resource spec ${k}: field ID ${byKey[k].airtable_field_id} ≠ sync-resources.js ${want}`);
  });
  const same = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  const topicChoices = (byKey.topic && byKey.topic.choices) || [];
  const rowTopics = Object.keys(TOPICS).filter(k => !TOPICS[k].source);   /* leadership is filled from its own table (v0.25.0) */
  if (!same(topicChoices.map(c => c.topic_key), rowTopics)) problems.push("resource spec: Topic choices must be every site topic except those with their own source");
  topicChoices.forEach(c => { if (TOPICS[c.topic_key] && TOPICS[c.topic_key].en !== c.value) problems.push(`resource spec: Topic "${c.value}" should read "${TOPICS[c.topic_key].en}"`); });
  const typeChoices = (byKey.material_type && byKey.material_type.choices) || [];
  typeChoices.forEach(c => { if (!TYPES[c.site_key] || TYPES[c.site_key].en !== c.value) problems.push(`resource spec: Material type "${c.value}" ≠ materialTypes.${c.site_key}`); });
  if (!same(typeChoices.map(c => c.site_key), ["worksheet", "comm", "handout", "resource", "presentation"])) problems.push("resource spec: Material types must be worksheet, comm, handout, resource, presentation");
  if (!same((byKey.cohort && byKey.cohort.choices) || [], Object.keys(F2.cohorts))) problems.push(`resource spec: Cohort choices must be ${Object.keys(F2.cohorts).join(", ")}`);
  const classes = []; Object.values(F2.cohorts).forEach(c => c.events.forEach(e => { const n = `${e.code} · ${e.module}`; if (e.module && !classes.includes(n)) classes.push(n); }));
  if (!same(RS.class_choices || [], classes)) problems.push("resource spec: class_choices must match the classes in facts.js cohorts");
  const text = JSON.stringify(RS).replace(/never 'empower' or any variant \(empoderar, empoderamiento\)/gi, "");
  if (/empower|empodera/i.test(text)) problems.push("resource spec: empower/empoderar");
  if (/docente/i.test(text.replace(/'maestros', not 'docentes'/g, ""))) problems.push("resource spec: docentes → maestros");
}

// Leadership opportunity spec (maintenance/specs/leadership-opportunity.v1.json, v0.25.0): table and public field IDs
// must be the sync's, Type/Scope/Cycle choices its vocabulary, "Also list under topic" choices real site topics, and
// the topic the cards live in must exist with source "opportunities".
{
  const LS = JSON.parse(require("fs").readFileSync(path.join(__dirname, "../specs/leadership-opportunity.v1.json"), "utf8"));
  const SYNC = require(path.join(__dirname, "sync-resources.js"));
  if (LS.meta.base_id !== SYNC.BASE || LS.meta.table_id !== SYNC.TABLES.opps) problems.push("leadership spec: base or table ID differs from sync-resources.js");
  const pub = {}; (LS.fields || []).forEach(f => {
    if (!/^fld[A-Za-z0-9]{14}$/.test(f.airtable_field_id || "")) problems.push(`leadership spec ${f.key}: bad Airtable field ID`);
    if (f.public) pub[f.sync_key] = f.airtable_field_id;
  });
  Object.entries(SYNC.O).forEach(([k, id]) => { if (pub[k] !== id) problems.push(`leadership spec: public field "${k}" should be ${id}`); });
  Object.keys(pub).forEach(k => { if (!SYNC.O[k]) problems.push(`leadership spec: "${k}" is marked public but the sync does not read it`); });
  const choices = (k) => ((LS.fields || []).find(f => f.key === k) || {}).choices || [];
  const sameSet = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
  if (!sameSet(choices("scope"), Object.keys(SYNC.OPP_SCOPE))) problems.push("leadership spec: Scope choices ≠ sync");
  if (!sameSet(choices("type"), Object.keys(SYNC.OPP_TYPE).concat(SYNC.OPP_SKIP_TYPES))) problems.push("leadership spec: Type choices ≠ sync (OPP_TYPE + OPP_SKIP_TYPES)");
  if (!sameSet(choices("audience"), Object.keys(SYNC.OPP_AUDIENCE))) problems.push("leadership spec: Audience choices ≠ sync");
  Object.values(SYNC.OPP_TYPE).forEach(t => { if (!(FACTS.oppTypes || {})[t]) problems.push(`facts.oppTypes: missing "${t}"`); });
  if (!sameSet(choices("cycle_status"), Object.keys(SYNC.OPP_CYCLE))) problems.push("leadership spec: Cycle status choices ≠ sync");
  choices("also_list_under_topic").forEach(v => { if (!Object.values(TOPICS).some(t => t.en === v && !t.source)) problems.push(`leadership spec: "${v}" is not a site topic`); });
  if (!Object.values(TOPICS).some(t => t.source === "opportunities" && !t.parent)) problems.push("facts.topics: needs a main topic with source \"opportunities\"");
  Object.entries(TOPICS).forEach(([k, t]) => { if (t.source && t.source !== "opportunities") problems.push(`topic ${k}: unknown source "${t.source}"`); });
  const text = JSON.stringify(LS).replace(/never 'empower' or any variant \(empoderar, empoderamiento\)/gi, "");
  if (/empower|empodera/i.test(text)) problems.push("leadership spec: empower/empoderar");
  (FACTS.leadershipOpportunities || []).forEach((o, i) => {
    if (/empower|empodera/i.test(JSON.stringify(o))) problems.push(`leadershipOpportunities[${i}]: empower/empoderar`);
    if (o.also && (!TOPICS[o.also] || TOPICS[o.also].source)) problems.push(`leadershipOpportunities[${i}]: unknown topic "${o.also}"`);
  });
}

if (problems.length) { console.error("PARITY/VOCABULARY FAIL\n  " + problems.join("\n  ")); process.exit(1); }
const count = (o) => Array.isArray(o) ? o.reduce((n, x) => n + count(x), 0)
  : (o && typeof o === "object") ? Object.values(o).reduce((n, x) => n + count(x), 0) : 1;
const rows = Object.values(MODS).reduce((n, m) => n + ["materials", "resources", "featured"].reduce((k, l) => k + (m[l] || []).reduce((j, it) => j + (it.items ? it.items.length : 1), 0), 0), 0);
console.log(`Parity OK — ${count(T.es)} ES strings, ${count(T.en)} EN strings, vocabulary clean; ${Object.keys(MODS).length} module descriptions and ${rows} class rows from resources.js checked.`);
