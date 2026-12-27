#!/usr/bin/env node
/*
 * Data checker for Genealogy of Ideas. No dependencies: run with
 *   node tools/validate.js
 * from the project folder. It loads every subject listed in index.html the way the
 * browser does and reports errors (which break or mislead the app) and warnings.
 * Exit code 1 if there are errors, or with --strict if there are errors or warnings.
 * GitHub runs it with --strict on every push and publishes the site only if it passes
 * (.github/workflows/check.yml).
 */
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..");
// Optional `kind` on a reply or link; the app labels each one in the detail panel.
const LINK_KINDS = ["borrowing", "inheritance", "parallel", "development", "reception", "same-work"];
const errors = [];
const warnings = [];
const err = (m) => errors.push(m);
const warn = (m) => warnings.push(m);

// 1. Load the subject files in index.html order.
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const files = [...html.matchAll(/src="(src\/disciplines\/[^"]+)"/g)].map((m) => m[1]);
if (!files.length || !files[files.length - 1].endsWith("cross-links.js")) {
  err("index.html must load src/disciplines/cross-links.js after every subject file");
}
const onDisk = fs
  .readdirSync(path.join(root, "src/disciplines"))
  .filter((f) => f.endsWith(".js"))
  .map((f) => "src/disciplines/" + f);
onDisk.filter((f) => !files.includes(f)).forEach((f) => warn(f + " exists but is not loaded by index.html"));

const window = {};
const ctx = vm.createContext({ window });
for (const f of files) {
  try {
    vm.runInContext(fs.readFileSync(path.join(root, f), "utf8"), ctx, { filename: f });
  } catch (e) {
    err(f + ": " + e.message);
  }
}
const D = window.GenealogyDisciplines || [];
const U = window.GenealogyUniversalEras || [];
const L = window.GenealogyCrossLinks || [];
const uRank = new Map(U.map((e, i) => [e.id, i]));

// 2. Subjects, eras, traditions and entries.
const allBooks = new Map();
const colors = new Map();
const storage = new Set();
for (const d of D) {
  const where = "[" + d.id + "]";
  for (const k of ["id", "name", "shortName", "color", "soft", "subtitle", "storageKeys", "traditions", "eras", "books"]) {
    if (!d[k]) err(where + " missing '" + k + "'");
  }
  if (colors.has(d.color)) warn(where + " shares its colour " + d.color + " with [" + colors.get(d.color) + "] in the ALL view");
  else colors.set(d.color, d.id);
  const sk = JSON.stringify(d.storageKeys);
  if (storage.has(sk)) err(where + " reuses another subject's storageKeys");
  storage.add(sk);

  const eras = new Map();
  (d.eras || []).forEach((e) => {
    if (!e.period) err(where + " era '" + e.id + "' has no 'period'" + (e.span ? " (it uses 'span')" : ""));
    if (!uRank.has(e.universalEra)) err(where + " era '" + e.id + "' has unknown universalEra '" + e.universalEra + "'");
    eras.set(e.id, e);
  });
  const trads = new Set((d.traditions || []).map((t) => t.id));
  (d.traditions || []).forEach((t) => {
    if (!t.label || !t.color) err(where + " tradition '" + t.id + "' needs a label and a color");
  });
  const byId = new Map((d.books || []).map((b) => [b.id, b]));
  const ue = (b) => b.universalEra || (eras.get(b.era) || {}).universalEra;
  const eraIdx = (b) => (d.eras || []).findIndex((e) => e.id === b.era);
  const usedTrads = new Set();

  for (const b of d.books || []) {
    const w = where + " " + b.id;
    if (allBooks.has(b.id)) err(w + ": id also used in [" + allBooks.get(b.id).d + "]");
    allBooks.set(b.id, { d: d.id, ue: ue(b) });
    for (const k of ["id", "title", "author", "year", "era", "tradition", "tagline", "summary"]) {
      if (!b[k]) err(w + ": missing '" + k + "'");
    }
    if (!eras.has(b.era)) err(w + ": unknown era '" + b.era + "'");
    if (!trads.has(b.tradition)) err(w + ": unknown tradition '" + b.tradition + "'");
    usedTrads.add(b.tradition);
    if (b.universalEra && !uRank.has(b.universalEra)) err(w + ": unknown universalEra '" + b.universalEra + "'");
    if (b.repliesToExternal !== undefined && !Array.isArray(b.repliesToExternal)) err(w + ": repliesToExternal must be an array");
    // Every entry after a subject's first era should say what it answers ("every entry needs an arrow").
    if (eraIdx(b) > 0 && !(b.repliesTo || []).length && !(b.repliesToExternal || []).length) {
      warn(w + ": replies to nothing (add repliesTo or repliesToExternal)");
    }
    for (const r of b.repliesTo || []) {
      const p = byId.get(r.id);
      if (!p) { err(w + ": replies to unknown id '" + r.id + "'"); continue; }
      if (r.id === b.id) err(w + ": replies to itself");
      if (!r.note) warn(w + ": reply to " + r.id + " has no note");
      if (r.kind !== undefined && !LINK_KINDS.includes(r.kind)) err(w + ": reply to " + r.id + " has unknown kind '" + r.kind + "' (use " + LINK_KINDS.join(", ") + ")");
      if (eraIdx(p) > eraIdx(b)) err(w + ": replies to " + r.id + ", which is in a later era of this subject");
      if (uRank.get(ue(p)) > uRank.get(ue(b))) err(w + ": replies to " + r.id + ", which is later on the shared timeline");
    }
  }
  (d.traditions || []).forEach((t) => {
    if (!usedTrads.has(t.id) && !t.isSynthesis) warn(where + " tradition '" + t.id + "' has no entries (empty filter)");
  });
  (d.corePath || []).forEach((id) => { if (!byId.has(id)) err(where + " corePath has unknown id '" + id + "'"); });
}

// 3. Links between subjects.
const seen = new Set();
for (const l of L) {
  const k = l.from + " > " + l.to;
  if (seen.has(k)) err("link " + k + ": duplicate");
  seen.add(k);
  const a = allBooks.get(l.from);
  const b = allBooks.get(l.to);
  if (!a || !b) { err("link " + k + ": unknown id"); continue; }
  if (a.d === b.d) err("link " + k + ": both ends are in [" + a.d + "]; use repliesTo instead");
  if (!l.note) warn("link " + k + ": no note");
  if (l.kind !== undefined && !LINK_KINDS.includes(l.kind)) err("link " + k + ": unknown kind '" + l.kind + "'");
  const diff = uRank.get(b.ue) - uRank.get(a.ue);
  if (diff < 0) err("link " + k + ": points backwards in time (" + a.ue + " -> " + b.ue + ")");
  if (typeof l.cross !== "boolean") warn("link " + k + ": no boolean 'cross' flag");
  else if (l.cross !== diff > 1) warn("link " + k + ": cross should be " + (diff > 1) + " (eras apart: " + diff + ")");
}

// 4. Ideas, places, sources and moved entries (src/data).
for (const m of html.matchAll(/src="(src\/data\/[^"]+)"/g)) {
  try {
    vm.runInContext(fs.readFileSync(path.join(root, m[1]), "utf8"), ctx, { filename: m[1] });
  } catch (e) {
    err(m[1] + ": " + e.message);
  }
}
const IDEA_ROLES = ["origin", "develops", "challenges", "revives", "applies"];
const IDEAS = window.GenealogyIdeas || { groups: [], ideas: [] };
const ideaGroups = new Set(IDEAS.groups.map((g) => g.id));
const ideaById = new Map();
for (const i of IDEAS.ideas) {
  if (ideaById.has(i.id)) err("idea " + i.id + ": duplicate id");
  ideaById.set(i.id, i);
}
for (const i of IDEAS.ideas) {
  const w = "idea " + i.id;
  for (const k of ["id", "label", "summary", "group"]) if (!i[k]) err(w + ": missing '" + k + "'");
  if (!ideaGroups.has(i.group)) err(w + ": unknown group '" + i.group + "'");
  if (!Array.isArray(i.works) || i.works.length < 3) err(w + ": needs at least 3 works");
  const used = new Set();
  let last = -1;
  for (const x of i.works || []) {
    const b = allBooks.get(x.id);
    if (!b) { err(w + ": unknown entry '" + x.id + "'"); continue; }
    if (used.has(x.id)) err(w + ": lists " + x.id + " twice");
    used.add(x.id);
    if (!IDEA_ROLES.includes(x.role)) err(w + ": " + x.id + " has unknown role '" + x.role + "'");
    if (!x.note) warn(w + ": " + x.id + " has no note");
    if (uRank.get(b.ue) < last) err(w + ": " + x.id + " is out of time order");
    last = uRank.get(b.ue);
  }
  for (const r of [].concat(i.related || [], i.splitsFrom || [])) {
    if (!ideaById.has(r) || r === i.id) err(w + ": unknown idea '" + r + "'");
  }
}
const PLACES = window.GenealogyPlaces || {};
for (const [id, p] of Object.entries(PLACES)) {
  if (!allBooks.has(id)) err("place for unknown entry '" + id + "'");
  if (!Array.isArray(p) || !(Math.abs(p[0]) <= 90) || !(Math.abs(p[1]) <= 180) || !p[2]) err("place for " + id + " must be [latitude, longitude, name]");
}
const SOURCES = window.GenealogySources || {};
for (const [id, list] of Object.entries(SOURCES)) {
  if (!allBooks.has(id)) err("source for unknown entry '" + id + "'");
  if (!Array.isArray(list) || !list.length || list.some((x) => !x.t || !/^https:\/\/\S+$/.test(x.u))) err("sources for " + id + " must be a list of {t: title, u: https address}");
}
const TEXTS = window.GenealogyTexts || {};
for (const [id, list] of Object.entries(TEXTS)) {
  if (!allBooks.has(id)) err("free text for unknown entry '" + id + "'");
  if (!list.length || list.some((x) => !Number.isInteger(x[0]) || !x[1])) err("free texts for " + id + " must be a list of [Gutenberg number, title]");
}
const linked = new Set(L.map((l) => l.from + " " + l.to));
for (const d of D) for (const b of d.books) for (const r of b.repliesTo || []) linked.add(r.id + " " + b.id);
const DISPUTES = window.GenealogyDisputes || [];
for (const p of DISPUTES) if (!linked.has(p)) err("disputes.js: '" + p + "' is not a reply or a link");
const TRAILS = window.GenealogyTrails || [];
for (const t of TRAILS) for (const s of t.stops) {
  if (!allBooks.has(s[0])) err("trail " + t.id + ": unknown entry '" + s[0] + "'");
  if (!s[1]) warn("trail " + t.id + ": " + s[0] + " has no text");
}
const MOVED = window.GenealogyMoved || { subjects: {}, entries: {} };
const subjectIds = new Set(D.map((d) => d.id));
for (const [a, b] of Object.entries(MOVED.subjects)) if (subjectIds.has(a) || !subjectIds.has(b)) err("moved subject " + a + " > " + b + " is wrong");
for (const [a, b] of Object.entries(MOVED.entries)) if (allBooks.has(a) || !allBooks.has(b)) err("moved entry " + a + " > " + b + " is wrong");

// 5. Report.
console.log(D.length + " subjects, " + allBooks.size + " entries, " + L.length + " links between subjects, " + ideaById.size + " ideas, " +
  Object.keys(PLACES).length + " places, " + Object.keys(SOURCES).length + " entries with sources, " + Object.keys(TEXTS).length + " with free texts, " + DISPUTES.length + " disputes, " + TRAILS.length + " trails");
// On GitHub, print each problem as an annotation so it shows on the commit's check page.
const onGitHub = process.env.GITHUB_ACTIONS === "true";
const escapeAnnotation = (m) => m.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
warnings.forEach((m) => console.log(onGitHub ? "::warning title=Data check::" + escapeAnnotation(m) : "warning  " + m));
errors.forEach((m) => console.log(onGitHub ? "::error title=Data check::" + escapeAnnotation(m) : "ERROR    " + m));
console.log(errors.length + " errors, " + warnings.length + " warnings");
const strict = process.argv.includes("--strict");
process.exit(errors.length || (strict && warnings.length) ? 1 : 0);
