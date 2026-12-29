#!/usr/bin/env node
/**
 * master-import.mjs — writes one state's import file for the rebate master.
 * Zero dependencies. Node 22+. Used by the /check-state command.
 *
 * WHY IT EXISTS. The operator keeps every rebate in one database on his own
 * computer (the master). Once a state is in it with proof, we only look at what
 * the scraper flags. So a record without proof defeats the purpose: this script
 * refuses to write a file unless every quote is a proven one from the page the
 * record links to, and every amount is inside its own quote.
 *
 * USAGE (from repo root):
 *   node scripts/master-import.mjs leads OH      # the scraper's flags, to _sources/OH/leads.md
 *   node scripts/master-import.mjs now OH        # what the master says today, to _sources/OH/master-now.json
 *   node scripts/master-import.mjs build OH      # master-rows.json -> OH-master.csv, tested on a copy
 *   node scripts/master-import.mjs selftest      # offline tests
 *
 * It never opens the master itself. It copies it to a temporary folder and works
 * on the copy. Only the operator imports the file.
 *
 * master-rows.json is a list. A record that's in the master already has its "id"
 * and only the fields that change. A new one has no "id".
 *   { "id": 408, "amount": "$500-$1,000", "source_url": "https://...",
 *     "quotes": ["exact words from facts.json", "more exact words"], "rules": "..." }
 *   { "id": 415, "left": "No page found that shows it" }     <- not changed, and why
 * Every record the master has for the state must be on the list, one way or the other.
 *
 * "source_url" is the page the scraper will watch, so it's the program's own page. If
 * the amount is proven somewhere else, such as a federal limit for a state program that
 * isn't open, add "proof_url" with that page. Quotes may then come from either one.
 */

import { readFileSync, writeFileSync, existsSync, mkdirSync, mkdtempSync, copyFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { homedir, tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { evaluate, norm } from "./source-proof.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PROJECTS = path.join(homedir(), "Desktop", "projects");
const MASTER = process.env.REBATE_MASTER || path.join(PROJECTS, "rebate-database");
const FLAGS = process.env.REBATE_FLAGS ||
  path.join(PROJECTS, "pain-point-radar-v3", "pain-point-radar-v3", "data", "rebates", "to-check.md");
const FIELDS = ["id", "state", "provider", "area", "name", "equipment", "kind", "amount", "amount_starts", "next_amount",
  "next_amount_starts", "status", "ends_on", "income", "rules", "min_seer2", "min_hspf2", "apply_within", "stacking",
  "conflict", "phone", "source_url", "source_quote", "source_page", "last_checked", "next_review"];
const today = () => new Date().toLocaleDateString("sv-SE"); // yyyy-mm-dd, this computer's day
const dirOf = (st) => path.join(ROOT, "_sources", st);
const cell = (v) => { const s = v == null ? "" : String(v); return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
const figures = (t) => [...String(t || "").matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)|(\d+(?:\.\d+)?)\s?%/g)]
  .map((m) => (m[1] ? `$${parseFloat(m[1].replace(/,/g, ""))}` : `${parseFloat(m[2])}%`));
const samePage = (a, b) => String(a).split("#")[0] === String(b).split("#")[0];

/** Pure, so it can be tested offline. proof: evaluate(...).rows. now: the state's records in the master today. */
export function plan({ st, rows, now, proof, day = today() }) {
  const errors = [], look = [], left = [], out = [];
  const old = new Map(now.map((r) => [Number(r.id), r]));
  const seen = new Set();
  const good = proof.filter((p) => p.quote && p.status !== "FAIL");
  for (const r of rows) {
    const was = r.id ? old.get(Number(r.id)) : null;
    const who = `${r.provider || was?.provider || "?"}, ${r.name || was?.name || "?"}`;
    const bad = (why) => errors.push(`${who}: ${why}`);
    if (r.id && !was) { bad(`record ${r.id} isn't one of ${st}'s records in the master`); continue; }
    if (r.id && seen.has(Number(r.id))) { bad(`record ${r.id} is on the list twice`); continue; }
    if (r.id) seen.add(Number(r.id));
    if ("left" in r) { if (!r.id || !String(r.left).trim()) bad(`"left" needs the record's id and a reason`); else left.push(`${who}: ${r.left}`); continue; }
    const odd = Object.keys(r).filter((k) => !FIELDS.includes(k) && k !== "quotes" && k !== "proof_url");
    if (odd.length) bad(`unknown field ${odd.join(", ")}`);
    if ("source_quote" in r) bad(`put the words in "quotes", one piece each`);
    const quotes = r.quotes || [];
    if (!quotes.length) { bad("no quote"); continue; }
    const row = { ...(was || {}), ...r, state: st, last_checked: r.last_checked || day, source_quote: quotes.join(" … ") };
    delete row.quotes;
    if (r.proof_url) { row.source_page = `Amount from ${r.proof_url}`; delete row.proof_url; }
    if (was && r.amount && r.amount !== was.amount && !("amount_starts" in r)) row.amount_starts = "";
    if (row.last_checked > day) bad("last_checked is in the future");
    for (const k of ["provider", "name", "equipment", "kind", "amount", "status", "source_url"]) if (!row[k]) bad(`${k} is missing`);
    for (const q of quotes) {
      const w = norm(q);
      const hits = w ? good.filter((p) => ` ${norm(p.quote)} `.includes(` ${w} `)) : [];
      const here = hits.filter((p) => samePage(p.url, row.source_url) || (r.proof_url && samePage(p.url, r.proof_url)));
      if (!hits.length) bad(`these words aren't in a quote that passed the proof check: "${q.slice(0, 90)}"`);
      else if (!here.length) bad(`these words are from ${hits[0].url}, not from the page this record links to: "${q.slice(0, 60)}"`);
      else if (here.every((p) => p.status === "EYE")) look.push(`${who}: ${row.source_url}\n    "${q.slice(0, 160)}"`);
    }
    if (r.proof_url && !proof.some((p) => p.status !== "FAIL" && samePage(p.url, row.source_url))) bad(`nothing in facts.json is proven from the page it links to, ${row.source_url}`);
    const inQuote = new Set(figures(quotes.join(" ")));
    for (const k of ["amount", "next_amount"]) {
      if (!(k in r) && k === "next_amount") continue;
      const miss = figures(row[k]).filter((x) => !inQuote.has(x));
      if (miss.length) bad(`${miss.join(", ")} is in ${k}, but not in this record's quotes`);
    }
    const site = new Set(good.filter((p) => { try { return new URL(p.url).host === new URL(row.source_url).host; } catch { return false; } }).flatMap((p) => figures(p.quote)));
    const loose = ["rules", "stacking", "conflict"].flatMap((k) => (k in r ? figures(row[k]) : [])).filter((x) => !site.has(x));
    if (loose.length) look.push(`${who}: ${[...new Set(loose)].join(", ")} is in its rules, but not in a proven quote from that website`);
    out.push(row);
  }
  for (const [id, r] of old) if (!seen.has(id)) errors.push(`${r.provider}, ${r.name}: record ${id} is in the master and isn't on the list. Check it, or say why it's left alone`);
  return { errors, look, left, out, added: out.filter((r) => !r.id).length, changed: out.filter((r) => r.id).length };
}

export const toCsv = (rows) => "\ufeff" + [FIELDS.join(","), ...rows.map((r) => FIELDS.map((k) => cell(r[k])).join(","))].join("\r\n") + "\r\n";

/** The scraper's report for one state: every section, only this state's companies. */
export function flagsFor(st, text) {
  const out = [];
  let section = "", inState = false, last = "";
  for (const line of text.replace(/\0/g, "").split(/\r?\n/)) {
    if (line.startsWith("## ")) { section = line; inState = false; continue; }
    if (/^### [A-Z]{2}\s*$/.test(line)) { inState = false; continue; }
    const co = line.match(/^(?:\*\*|\d+\. |- )([A-Z]{2}), /);
    if (co) inState = co[1] === st;
    if (!inState) continue;
    if (section !== last) { out.push("", section, ""); last = section; }
    out.push(line);
  }
  return out.join("\n").trim();
}

function copyMaster() {
  const file = path.join(MASTER, "rebates.db");
  if (!existsSync(file)) throw new Error(`can't find the master at ${file}`);
  const tmp = mkdtempSync(path.join(tmpdir(), "rebate-master-"));
  for (const f of ["rebates.db", "rebates.db-wal", "rebates.db-shm"]) if (existsSync(path.join(MASTER, f))) copyFileSync(path.join(MASTER, f), path.join(tmp, f));
  const run = (...a) => {
    try { return { ok: true, text: execFileSync(process.execPath, [path.join(MASTER, "rebates.mjs"), ...a], { encoding: "utf8", env: { ...process.env, REBATES_DB: path.join(tmp, "rebates.db") }, stdio: ["ignore", "pipe", "pipe"], maxBuffer: 5e7 }) }; }
    catch (e) { return { ok: false, text: `${e.stdout || ""}${e.stderr || ""}` }; }
  };
  return { tmp, run, done: () => rmSync(tmp, { recursive: true, force: true }) };
}

async function recordsFor(st, m) {
  const csv = path.join(m.tmp, "all.csv");
  const r = m.run("export", csv);
  if (!r.ok) throw new Error(`the master didn't export: ${r.text.slice(-300)}`);
  return parse(readFileSync(csv, "utf8")).filter((x) => x.state === st);
}

export function parse(text) {
  const rows = [[]]; let v = "", q = false; const t = text.replace(/^\ufeff/, "");
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c !== '"') v += c; else if (t[i + 1] === '"') { v += '"'; i++; } else q = false; }
    else if (c === '"') q = true;
    else if (c === ",") { rows.at(-1).push(v); v = ""; }
    else if (c === "\n") { rows.at(-1).push(v.replace(/\r$/, "")); v = ""; rows.push([]); }
    else v += c;
  }
  if (v || rows.at(-1).length) rows.at(-1).push(v);
  const [head, ...body] = rows.filter((r) => r.some(Boolean));
  // The export puts ' in front of a cell a spreadsheet could run as a formula.
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").replace(/^'(?=[=+@-])/, "")])));
}

const save = (st, file, body) => { mkdirSync(dirOf(st), { recursive: true }); writeFileSync(path.join(dirOf(st), file), body); return `_sources/${st}/${file}`; };
const json = (f, d) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : d);

function cmdLeads(st) {
  if (!existsSync(FLAGS)) { console.log(`No scraper report found at ${FLAGS}. Go on without it.`); return; }
  const text = readFileSync(FLAGS, "utf8"), body = flagsFor(st, text);
  const made = text.match(/Made (\d{4}-\d\d-\d\d)/)?.[1] || "an unknown date";
  console.log(`Saved ${save(st, "leads.md", `# Scraper flags for ${st}, made ${made}\n\nLeads, not proof. Open the page before you believe one. "Not shown on the pages that were read" doesn't mean a rebate ended.\n\n${body || "Nothing flagged for this state."}\n`)} (report made ${made})`);
}

async function cmdNow(st) {
  const m = copyMaster();
  try {
    const rows = (await recordsFor(st, m)).map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== "")));
    console.log(`Saved ${save(st, "master-now.json", JSON.stringify(rows, null, 1))}: ${rows.length} records in the master for ${st}.`);
  } finally { m.done(); }
}

async function cmdBuild(st) {
  const dir = dirOf(st), rows = json(path.join(dir, "master-rows.json")), doc = json(path.join(dir, "facts.json"));
  if (!rows || !doc) throw new Error(`needs _sources/${st}/master-rows.json and facts.json`);
  const pages = json(path.join(dir, "index.json"), {});
  for (const p of Object.values(pages)) p.text = p.file && existsSync(path.join(ROOT, p.file)) ? readFileSync(path.join(ROOT, p.file), "utf8") : null;
  const proof = evaluate({ doc, pages, siteText: "" }).rows;
  const csvFile = path.join(dir, `${st}-master.csv`);
  rmSync(csvFile, { force: true }); // an old file must never pass for a new one
  const m = copyMaster();
  try {
    const R = plan({ st, rows, now: await recordsFor(st, m), proof });
    let trial = "";
    if (!R.errors.length) {
      const tmpCsv = path.join(m.tmp, "try.csv");
      writeFileSync(tmpCsv, toCsv(R.out));
      const t = m.run("import", tmpCsv);
      trial = t.text.match(/\d+ new records?, \d+ changed, \d+ the same, \d+ problems?/)?.[0] || "";
      if (!t.ok || !trial.endsWith(" 0 problems")) R.errors.push(`the master wouldn't take it: ${t.text.split("\n").filter((l) => /^Row |problem/i.test(l)).slice(0, 8).join(" / ") || t.text.slice(-300)}`);
    }
    const list = (t, a) => (a.length ? `\n${t} (${a.length})\n${a.map((x) => `  - ${x}`).join("\n")}\n` : "");
    if (R.errors.length) { console.log(`NOT READY. No file was written.${list("FIX THESE", R.errors)}`); process.exitCode = 1; return; }
    writeFileSync(csvFile, toCsv(R.out));
    const note = `READY: ${trial}\n${list("NEEDS YOUR EYE: words that came through a browser, or figures in the rules with no quote", R.look)}${list("LEFT ALONE, not proven", R.left)}`;
    save(st, "master-report.txt", note);
    console.log(`${note}\nSaved _sources/${st}/${st}-master.csv. Only the operator imports it, once.`);
  } finally { m.done(); }
}

function selftest() {
  const u = "https://co.example/rebates";
  const proof = [{ status: "PROVEN", url: u, quote: "Central heat pump | $400 | 15.2 SEER2 or higher" }, { status: "EYE", url: u, quote: "Mini-split pays $1,500 for each home" },
    { status: "FAIL", url: u, quote: "Geothermal heat pump pays $900 a ton" }, { status: "PROVEN", url: "https://other.example/", quote: "Water heater rebate is $300 for each home" }];
  const now = [{ id: "7", state: "OH", provider: "Co", name: "Heat pump", equipment: "Heat pump", kind: "Rebate", amount: "$350", amount_starts: "2026-01-01", status: "Open", source_url: u, rules: "Old rule" }];
  const N = (o = {}) => ({ provider: "Co", name: "Mini-split", equipment: "Mini-split", kind: "Rebate", status: "Open", amount: "$1,500", source_url: u, quotes: ["Mini-split pays $1,500"], ...o });
  const K = (o = {}) => ({ id: 7, amount: "$400", quotes: ["Central heat pump $400"], ...o });
  const P = (rows) => plan({ st: "OH", rows, now, proof, day: "2026-12-29" });
  const err = (rows, re) => P(rows).errors.some((e) => re.test(e));
  const flags = "## New differences\n\n### OH\n\n**OH, Co**\n- Amount: \0one\n\n### OK\n\n**OK, Other**\n- Amount: two\n\n## NOT READ\n\n- OH, Co: three\n- PA, X: four";
  const tests = [
    ["a good list passes", P([K(), N()]).errors.length === 0 && P([K(), N()]).added === 1],
    ["fields that aren't on the list are kept", P([K()]).out[0].rules === "Old rule"],
    ["a new amount starts today, not on the old date", P([K()]).out[0].amount_starts === ""],
    ["made-up words fail", err([K({ quotes: ["Central heat pump pays $400"] })], /passed the proof/)],
    ["a quote that failed the proof check fails here too", err([K(), N({ amount: "$900/ton", quotes: ["Geothermal heat pump pays $900 a ton"] })], /passed the proof/)],
    ["an amount that isn't in the quote fails", err([K({ amount: "$450" })], /\$450 is in amount/)],
    ["the old amount is checked too when it isn't changed", err([{ id: 7, quotes: ["Central heat pump $400"] }], /\$350 is in amount/)],
    ["a percent has to be in the quote", err([K({ amount: "50% of cost, up to $400" })], /50%/)],
    ["words from another page fail", err([K(), N({ amount: "$300", quotes: ["Water heater rebate is $300"] })], /not from the page/)],
    ["an amount proven on another page needs proof_url", P([K(), N({ amount: "$300", quotes: ["Water heater rebate is $300"], proof_url: "https://other.example/" })]).errors.length === 0],
    ["with proof_url, the page it links to still has to be a proven one", err([K(), N({ amount: "$300", quotes: ["Water heater rebate is $300"], proof_url: "https://other.example/", source_url: "https://new.example/" })], /nothing in facts/)],
    ["a record nobody mentioned fails", err([N()], /isn't on the list/)],
    ["leaving one alone needs a reason", err([{ id: 7, left: "" }], /reason/) && P([{ id: 7, left: "no page" }]).left.length === 1],
    ["no quote fails", err([K({ quotes: [] })], /no quote/)],
    ["a record from another state fails", err([K(), K({ id: 99 })], /isn't one of/)],
    ["the same record twice fails", err([K(), K()], /twice/)],
    ["a date in the future fails", err([K({ last_checked: "2027-01-01" })], /future/)],
    ["browser words are listed for the operator", P([K(), N()]).look.length === 1],
    ["a loose figure in the rules is listed", P([K({ rules: "Up to $999 a year" })]).look.some((x) => /\$999/.test(x))],
    ["the file reads back the same", parse(toCsv([{ id: 1, rules: 'a "b", c\nd', state: "OH" }]))[0].rules === 'a "b", c\nd'],
    ["flags: only this state", ["one", "three"].every((w) => flagsFor("OH", flags).includes(w)) && !/two|four/.test(flagsFor("OH", flags))],
  ];
  const bad = tests.filter(([, ok]) => !ok);
  for (const [n, ok] of tests) console.log(`${ok ? "ok  " : "FAIL"} ${n}`);
  console.log(`\n${tests.length - bad.length} of ${tests.length} passed`);
  if (bad.length) process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const [cmd, code] = process.argv.slice(2), st = (code || "").toUpperCase();
  try {
    if (cmd === "selftest") selftest();
    else if (!/^[A-Z]{2}$/.test(st)) throw new Error("usage: leads | now | build <STATE>, or selftest");
    else if (cmd === "leads") cmdLeads(st);
    else if (cmd === "now") await cmdNow(st);
    else if (cmd === "build") await cmdBuild(st);
    else throw new Error("usage: leads | now | build <STATE>, or selftest");
  } catch (e) { console.error(`STOPPED: ${e.message}`); process.exitCode = 1; }
}
