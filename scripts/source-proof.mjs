#!/usr/bin/env node
/**
 * source-proof.mjs — homeenergybasics.com proof checker
 * Zero dependencies. Node 18+. Used by the /check-state command.
 *
 * WHY IT EXISTS. Rule 1 says a date moves only when the operator can see the
 * source's own words. This script, not a model, downloads each page and keeps
 * the text, then confirms that every quote we rely on is really in it.
 *
 * USAGE (from repo root):
 *   node scripts/source-proof.mjs fetch VA                 # save every source listed for VA
 *   node scripts/source-proof.mjs fetch VA <url> [<url>]   # save extra pages
 *   node scripts/source-proof.mjs hand VA <url> <file>     # file away text read in a browser
 *   node scripts/source-proof.mjs check VA                 # test facts.json, write report.md
 *   node scripts/source-proof.mjs page VA                  # after a build: the page as plain text
 *   node scripts/source-proof.mjs selftest                 # offline tests
 *
 * Everything goes in _sources/<STATE>/ (gitignored: the repo is public and
 * the saved pages belong to other people). It never writes anywhere else, and
 * it never touches src/, a date or the baseline.
 *
 * WHAT A PASS MEANS: the quote is on the page this script downloaded, and the
 * figure is in the quote. WHAT IT DOES NOT MEAN: that it is the newest version
 * of the document, the right state, the right program, or that nothing was
 * missed. Amounts are matched by number alone, so a $400 proven for one program
 * also covers a $400 printed under another. Those checks stay with the reader.
 *
 * Text that came through a browser is reported as NEEDS YOUR EYE, never as
 * PROVEN: a model typed that file, so finding a quote in it proves nothing.
 */

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "src", "data", "incentives.ts");
const OUT = path.join(ROOT, "_sources");
const TIMEOUT_MS = 25000;
const MAX_AGE_DAYS = 7; // a saved page older than this has to be saved again
const THIN_CHARS = 600; // less text than this is probably an empty shell
const LINKS_MARK = "\n===== LINKS ON THIS PAGE =====\n";
const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
const WALL =
  /you are being redirected|javascript is required|checking your browser|enable javascript and cookies|verify(?:ing)? (?:that )?you are (?:a )?human|are you a robot|request unsuccessful|just a moment|attention required|access denied|\bblocked\b/i;

const sha = (x) => createHash("sha256").update(x).digest("hex");
const pagePath = (st) => path.join(ROOT, "src", "app", "heat-pumps", "states", st.toLowerCase(), "page.tsx");
// States on the rebate sheet layout keep their amounts here instead of in page.tsx.
const sheetPath = (st) => path.join(ROOT, "src", "data", "states", `${st.toLowerCase()}.ts`);

/* ---------------- text helpers ---------------- */

function decode(s) {
  return s
    .replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
    .replace(/&nbsp;/gi, " ").replace(/&quot;/gi, '"').replace(/&(?:apos|rsquo|lsquo);/gi, "'")
    .replace(/&(?:ldquo|rdquo);/gi, '"').replace(/&ndash;/gi, "–").replace(/&mdash;/gi, "—")
    .replace(/&lt;/gi, "<").replace(/&gt;/gi, ">")
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
    .replace(/&amp;/gi, "&");
}

// Keeps text inside closed accordions, because it is in the HTML either way.
// That cuts both ways: hidden leftovers from last year are kept too.
export function htmlToText(html) {
  return decode(
    html
      .replace(/<(script|style|noscript|svg|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/\s+/g, " ")
      .replace(/<\/(?:td|th)>/gi, " | ")
      .replace(/<br\s*\/?>|<\/?(?:p|div|li|ul|ol|tr|table|section|article|h[1-6]|summary|details|dt|dd|button)\b[^>]*>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/[ \t\u00a0]+/g, " ").replace(/ ?\n\s*/g, "\n").trim();
}

function linksIn(html, base) {
  const seen = new Map();
  for (const m of html.matchAll(/<a\b[^>]*\bhref\s*=\s*["']([^"'#][^"']*)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    let u;
    try { u = new URL(decode(m[1]), base).href; } catch { continue; }
    if (!/^https?:/.test(u) || seen.has(u)) continue;
    seen.set(u, htmlToText(m[2]).replace(/\s+/g, " ").slice(0, 100));
  }
  return [...seen].map(([u, t]) => `${t || "(no text)"} -> ${u}`).join("\n");
}

// Compare wording only: case, punctuation, dashes, table bars and line breaks
// don't count. Words, digits, $ and % do.
export function norm(s) {
  return decode(String(s)).toLowerCase()
    .replace(/(\d),(?=\d{3})/g, "$1").replace(/\$\s+(?=\d)/g, "$")
    .replace(/['’‘]/g, "").replace(/\.(?!\d)/g, " ")
    .replace(/[^a-z0-9$%.]+/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Says what's wrong if a quote doesn't sit below the heading it's filed under.
 * Returns "" when it does. Headings are matched to the start of a line, and the
 * longest one wins, so "Heat pump" is never mistaken for "Heat pump water heater".
 * A quote that shows up more than once passes if any one of them is in place.
 */
function misplaced(text, quote, under, listed) {
  if (!under) return "this page has more than one rebate, so say which heading the quote is under";
  const known = [...new Set([...listed, under].map(norm))].sort((a, b) => b.length - a.length);
  const want = norm(under);
  const marks = [];
  let body = "";
  for (const line of text.split(LINKS_MARK)[0].split("\n").map(norm)) {
    if (!line) continue;
    const head = known.find((h) => line === h || line.startsWith(`${h} `));
    if (head) marks.push({ head, at: body.length });
    body += `${line} `;
  }
  const missing = known.find((h) => !marks.some((m) => m.head === h));
  if (missing) return `the heading "${missing}" isn't at the start of any line on the saved page`;
  let found = null;
  for (let at = ` ${body}`.indexOf(` ${quote} `); at >= 0; at = ` ${body}`.indexOf(` ${quote} `, at + 1)) {
    found = marks.filter((m) => m.at <= at).pop()?.head ?? "no heading";
    if (found === want) return "";
  }
  return found ? `the quote is under "${found}", not "${want}"` : "couldn't tell which heading the quote is under";
}

const UNIT = { million: 1e6, m: 1e6, billion: 1e9, b: 1e9 };
const toNum = (n, unit) => Math.round(parseFloat(n.replace(/,/g, "")) * (UNIT[(unit || "").toLowerCase()] || 1) * 100) / 100;

function numbersIn(text) {
  const out = new Set();
  for (const m of decode(text).matchAll(/(\d[\d,]*(?:\.\d+)?)(?:\s?(million|billion|m|b)\b)?/gi)) {
    out.add(toNum(m[1]));
    if (m[2]) out.add(toNum(m[1], m[2]));
  }
  return out;
}

function dollarsIn(text) {
  const out = [];
  decode(text).split("\n").forEach((line, i) => {
    for (const m of line.matchAll(/\$\s?(\d[\d,]*(?:\.\d+)?)(?:\s?(million|billion|m|b)\b)?/gi)) {
      out.push({ value: toNum(m[1], m[2]), text: m[0].replace(/,$/, ""), line: i + 1,
        near: line.slice(Math.max(0, m.index - 50), m.index + 60).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() });
    }
  });
  return out;
}

const one = (fig) => {
  const m = String(fig).match(/(-?)\s*\$?\s*(\d[\d,]*(?:\.\d+)?)\s*(million|billion|m|b)?\b/i);
  return m ? (m[1] ? -1 : 1) * toNum(m[2], m[3]) : NaN;
};

/* ---------------- the check (pure, so it can be tested offline) ---------------- */

/**
 * facts.json:
 * {
 *   "facts": [
 *     { "claim": "...", "figures": ["$400"], "quote": "exact words", "url": "https://...",
 *       "under": "Heat Pump Water Heaters" },
 *     { "claim": "lists no water heater rebate", "absent": ["water heater"], "url": "https://..." }
 *   ],
 *   "headings": { "https://...": ["Dual Fuel Heat Pumps", "Heat Pump Water Heaters", "EV Chargers"] },
 *   "math": [ { "figure": "$4,650", "from": ["$3,500", "$1,150"], "why": "..." } ],
 *   "assumptions": [ { "figure": "$8,000", "why": "typical price, no official source" } ]
 * }
 *
 * "under" and "headings" catch a rule that belongs to a different rebate on the
 * same page. For a page with more than one rebate, list EVERY section heading in
 * "headings", even the ones we don't use, word for word as the saved page has
 * them. Every quote from that page then has to name the heading it sits below,
 * and it fails if another heading comes between the two.
 */
export function evaluate({ doc, pages, siteText, now = Date.now() }) {
  const headings = doc.headings || {};
  const rows = [];
  const known = new Set();
  for (const f of doc.facts || []) {
    const figs = f.figures || [];
    const row = { claim: f.claim || "(no claim)", figs, url: f.url, quote: f.quote || "", under: f.under || "", status: "FAIL", why: "", context: "" };
    rows.push(row);
    const p = pages[f.url];
    if (!p) { row.why = "this page was never saved"; continue; }
    if (p.error) { row.why = `the page didn't load: ${p.error}`; continue; }
    if ((now - Date.parse(p.savedAt)) / 864e5 > MAX_AGE_DAYS) { row.why = `saved more than ${MAX_AGE_DAYS} days ago, so save it again`; continue; }
    if (p.text != null && p.sha && sha(p.text) !== p.sha) { row.why = "the saved text was changed after it was downloaded"; continue; }
    if (figs.some((x) => Number.isNaN(one(x)))) { row.why = `can't read a number in ${JSON.stringify(figs)}`; continue; }
    const byEye = p.method !== "script";
    const body = p.text == null ? null : norm(p.text.split(LINKS_MARK)[0]);
    if (f.absent) {
      if (!f.absent.length) { row.why = "no words given to look for"; continue; }
      const hit = body == null ? null : f.absent.find((w) => ` ${body} `.includes(` ${norm(w)} `));
      if (hit) { row.why = `the page does mention "${hit}"`; continue; }
      row.status = "EYE"; row.why = `looked for ${f.absent.map((w) => `"${w}"`).join(", ")} and didn't find it`; continue;
    }
    const q = norm(f.quote || "");
    if (q.length < 20 || q.split(" ").length < 4) { row.why = "the quote is too short to prove anything"; continue; }
    const nums = numbersIn(f.quote);
    const miss = figs.filter((x) => !nums.has(Math.abs(one(x))));
    if (miss.length) { row.why = `${miss.join(", ")} isn't in the quote`; continue; }
    if (body == null) { row.status = "EYE"; row.why = "PDF or image the script can't read"; }
    else {
      const at = ` ${body} `.indexOf(` ${q} `);
      if (at < 0) { row.why = "the quote isn't on the saved page"; continue; }
      const wrong = headings[f.url] || f.under ? misplaced(p.text, q, f.under, headings[f.url] || []) : "";
      if (wrong) { row.why = wrong; continue; }
      row.context = body.slice(Math.max(0, at - 120), at + q.length + 120);
      row.status = byEye ? "EYE" : "PROVEN";
      if (byEye) row.why = "read in a browser, not downloaded by the script";
    }
    figs.forEach((x) => known.add(Math.abs(one(x))));
  }
  const assumed = (doc.assumptions || []).map((a) => ({ ...a, value: Math.abs(one(a.figure)) }));
  const base = new Set([...known, ...assumed.map((a) => a.value)]);
  const math = [];
  for (const m of doc.math || []) {
    const parts = (m.from || []).map(one);
    const sum = Math.round(parts.reduce((a, b) => a + b, 0) * 100) / 100;
    const bad = (m.from || []).filter((x) => !base.has(Math.abs(one(x))));
    const why = !parts.length ? "no parts given" : bad.length ? `${bad.join(", ")} has no proof` : sum !== one(m.figure) ? `the parts add up to ${sum}` : "";
    math.push({ ...m, ok: !why, why });
    if (!why) base.add(Math.abs(one(m.figure)));
  }
  const loose = new Map();
  for (const d of dollarsIn(siteText)) if (d.value && !base.has(d.value)) loose.set(d.value, [...(loose.get(d.value) || []), d]);
  const unproven = [...loose.values()];
  const failed = rows.filter((r) => r.status === "FAIL").length + math.filter((m) => !m.ok).length;
  return { rows, math, assumed, unproven, ok: rows.length > 0 && failed === 0 && unproven.length === 0 };
}

/* ---------------- files ---------------- */

const dirOf = (st) => path.join(OUT, st);
const loadJson = (f, d) => (existsSync(f) ? JSON.parse(readFileSync(f, "utf8")) : d);
const slug = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/[^a-z0-9]+/gi, "-").slice(0, 70).replace(/^-|-$/g, "") + "-" + sha(u).slice(0, 6);

function save(st, file, body) {
  const full = path.join(dirOf(st), file);
  if (!full.startsWith(OUT + path.sep)) throw new Error("refusing to write outside _sources");
  mkdirSync(path.dirname(full), { recursive: true });
  writeFileSync(full, body);
  return path.relative(ROOT, full).split(path.sep).join("/");
}

function stateBlock(st) {
  const src = readFileSync(DATA, "utf8");
  const marks = [...src.matchAll(/stateCode:\s*"([A-Z]{2})"/g)];
  const i = marks.findIndex((m) => m[1] === st);
  if (i < 0) throw new Error(`${st} isn't in incentives.ts`);
  const block = src.slice(marks[i].index, marks[i + 1] ? marks[i + 1].index : src.length);
  return block.slice(0, (block.search(/\n  \},?\r?\n/) + 1 || block.length) + 5);
}

// Everything of ours that can print an amount for this state. "read" and "has"
// are passed in only by the tests.
export function siteTextFor(st, block, read = (f) => readFileSync(f, "utf8"), has = existsSync) {
  const files = [pagePath(st), sheetPath(st)].filter((f, i) => i === 0 || has(f));
  return [...files.map((f) => read(f)), block].join("\n");
}

// Web addresses on the rebate sheet that were never saved, or didn't load. A
// dead application link looks fine in the code, so it has to be listed.
export function unopened(sheetText, pages) {
  const urls = [...new Set([...sheetText.matchAll(/["'`](https?:\/\/[^"'`\s]+)["'`]/g)].map((m) => decode(m[1])))];
  return urls.filter((u) => !pages[u] || pages[u].error).map((u) => ({ url: u, why: pages[u]?.error || "never saved" }));
}

async function download(url) {
  for (let n = 0; ; n++) {
    try {
      const res = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,application/pdf,*/*;q=0.8", "accept-language": "en-US,en;q=0.9" } });
      const buf = Buffer.from(await res.arrayBuffer());
      return { finalUrl: res.url || url, status: res.status, type: (res.headers.get("content-type") || "").toLowerCase(), buf };
    } catch (e) {
      if (n) return { error: e.name === "TimeoutError" ? "timed out" : String(e.cause?.code || e.message).slice(0, 120) };
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}

async function cmdFetch(st, extra) {
  const urls = extra.length ? extra : [...stateBlock(st).matchAll(/url:\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => decode(m[1]));
  const idxFile = path.join(dirOf(st), "index.json");
  const idx = loadJson(idxFile, {});
  for (const url of urls) {
    if (!/^https?:\/\//.test(url)) { console.log(`SKIP    ${url} (not a web address)`); continue; }
    const r = await download(url);
    const e = { savedAt: new Date().toISOString(), method: "script", finalUrl: r.finalUrl, status: r.status };
    let say = "";
    if (r.error) e.error = r.error;
    else if (r.status >= 400) e.error = `HTTP ${r.status}`;
    else if (r.type.includes("pdf") || r.buf.subarray(0, 5).toString() === "%PDF-") {
      const rel = save(st, `pages/${slug(url)}.pdf`, r.buf);
      let text = "";
      try { text = execFileSync("pdftotext", ["-layout", path.join(ROOT, rel), "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], maxBuffer: 5e7 }); } catch { /* not installed */ }
      e.pdf = rel;
      if (text.trim().length > 200) { e.file = save(st, `pages/${slug(url)}.txt`, text); e.sha = sha(text); say = "PDF, text saved"; }
      else say = "PDF saved, but its text needs your eye";
    } else {
      const html = r.buf.toString("utf8");
      const text = htmlToText(html);
      if (text.length < 2000 && WALL.test(text)) e.error = "the site showed a block or robot check";
      else {
        const full = text + LINKS_MARK + linksIn(html, r.finalUrl);
        e.file = save(st, `pages/${slug(url)}.txt`, full); e.sha = sha(full); e.chars = text.length;
        say = `${text.length} characters, ${dollarsIn(text).length} dollar amounts`;
        if (text.length < THIN_CHARS) say += "  <- nearly empty, open it in the browser";
      }
    }
    if (r.finalUrl && new URL(r.finalUrl).href !== new URL(url).href) say += `  <- redirected to ${r.finalUrl}`;
    idx[url] = e;
    save(st, "index.json", JSON.stringify(idx, null, 2));
    console.log(`${e.error ? "FAILED " : "SAVED  "} ${url}\n        ${e.error || say}${e.file ? `\n        ${e.file}` : ""}`);
  }
  const bad = urls.filter((u) => idx[u]?.error).length;
  console.log(`\n${urls.length - bad} of ${urls.length} saved. ${bad ? `${bad} need the browser or the operator.` : ""}`);
}

function cmdHand(st, url, file) {
  if (!url || !file || !/^https?:\/\//.test(url) || !existsSync(file)) throw new Error("usage: hand <STATE> <url> <file with the text>");
  const raw = readFileSync(file, "utf8");
  const text = /<html|<body|<div/i.test(raw) ? htmlToText(raw) : raw;
  const idx = loadJson(path.join(dirOf(st), "index.json"), {});
  idx[url] = { savedAt: new Date().toISOString(), method: "hand", finalUrl: url, file: save(st, `pages/${slug(url)}.hand.txt`, text), sha: sha(text) };
  save(st, "index.json", JSON.stringify(idx, null, 2));
  console.log("Filed. The report will mark every fact from this page NEEDS YOUR EYE.");
}

function cmdCheck(st) {
  const dir = dirOf(st);
  const factsFile = path.join(dir, "facts.json");
  if (!existsSync(factsFile)) throw new Error(`no _sources/${st}/facts.json yet`);
  const pages = loadJson(path.join(dir, "index.json"), {});
  for (const p of Object.values(pages)) p.text = p.file && existsSync(path.join(ROOT, p.file)) ? readFileSync(path.join(ROOT, p.file), "utf8") : null;
  const R = evaluate({ doc: loadJson(factsFile, {}), pages, siteText: siteTextFor(st, stateBlock(st)) });
  const by = (s) => R.rows.filter((r) => r.status === s);
  const show = (r) => `- **${r.claim}** ${r.figs.join(", ")}\n  - ${r.url}${r.under ? `\n  - Under: ${r.under}` : ""}${r.why ? `\n  - ${r.why}` : ""}${r.quote ? `\n  - Quote: "${r.quote}"` : ""}${r.context ? `\n  - Around it: …${r.context}…` : ""}`;
  const sec = (t, list) => (list.length ? `## ${t} (${list.length})\n\n${list.join("\n")}\n\n` : "");
  const loads = Object.entries(pages);
  const headed = loadJson(factsFile, {}).headings || {};
  const dead = existsSync(sheetPath(st)) ? unopened(readFileSync(sheetPath(st), "utf8"), pages) : [];
  const plain = [...new Set(R.rows.filter((r) => r.quote && !headed[r.url]).map((r) => r.url))];
  const md = `# Proof report: ${st}\n\nWritten ${new Date().toISOString().slice(0, 16).replace("T", " ")} UTC by scripts/source-proof.mjs\n\n` +
    `**${R.ok ? "PASS" : "NOT READY"}**: ${by("PROVEN").length} proven, ${by("EYE").length} need your eye, ${by("FAIL").length} failed, ${R.unproven.length} amounts on our page with no proof.\n\n` +
    `A pass doesn't show that a document is the newest version or that no program was missed. Amounts are matched by number only, so $400 proven for one program also covers a $400 listed under another. Check that each one sits under the right program.\n\n` +
    sec("Failed", by("FAIL").map(show)) +
    sec("Amounts on our page with no proof", R.unproven.map((g) => `- **${g[0].text}** (${g.length}x) …${g[0].near}…`)) +
    sec("Math that doesn't work", R.math.filter((m) => !m.ok).map((m) => `- ${m.figure} from ${(m.from || []).join(", ")}: ${m.why}`)) +
    sec("Needs your eye: open the link and look", by("EYE").map(show)) +
    sec("Assumptions, not from a source", R.assumed.map((a) => `- ${a.figure}: ${a.why || "no reason given"}`)) +
    sec("Links on the sheet to open by hand", dead.map((d) => `- ${d.url}: ${d.why}`)) +
    sec("Pages with no headings listed: right only if the page is about one rebate", plain.map((u) => `- ${u}`)) +
    sec("Pages that didn't load", loads.filter(([, p]) => p.error).map(([u, p]) => `- ${u}: ${p.error}`)) +
    sec("Math checked", R.math.filter((m) => m.ok).map((m) => `- ${m.figure} = ${m.from.join(" + ")}`)) +
    sec("Proven", by("PROVEN").map(show));
  const rel = save(st, "report.md", md);
  console.log(md.split("\n").find((l) => l.startsWith("**")).replace(/\*/g, ""));
  for (const r of by("FAIL")) console.log(`FAIL      ${r.claim}: ${r.why}`);
  for (const m of R.math.filter((x) => !x.ok)) console.log(`MATH      ${m.figure}: ${m.why}`);
  for (const g of R.unproven) console.log(`NO PROOF  ${g[0].text} (${g.length}x) …${g[0].near}…`);
  for (const d of dead) console.log(`OPEN IT   ${d.url}: ${d.why}`);
  console.log(`Report: ${rel}`);
  if (!R.ok) process.exitCode = 1;
}

function cmdPage(st) {
  const built = path.join(ROOT, ".next", "server", "app", "heat-pumps", "states", `${st.toLowerCase()}.html`);
  if (!existsSync(built)) throw new Error("no built page found, so run npm run build first");
  console.log(`Saved ${save(st, "built-page.txt", htmlToText(readFileSync(built, "utf8")))}`);
}

/* ---------------- offline tests ---------------- */

function selftest() {
  const now = Date.parse("2026-12-26T12:00:00Z");
  const text = "Heat pump rebates\nCentral heat pump | $400 | 15.2 SEER2 or higher\nMini-split | $1,500\nApply within 90 days of installation. The program has $188 million." + LINKS_MARK + "Old form pays $9,999 for heat pumps today -> https://u.example/x";
  const P = (o = {}) => ({ "https://u.example": { savedAt: "2026-12-26T01:00:00Z", method: "script", text, sha: sha(text), ...o } });
  const F = (o) => ({ claim: "c", figures: ["$400"], quote: "Central heat pump $400 15.2 SEER2 or higher", url: "https://u.example", ...o });
  const run = (doc, pages = P(), siteText = "") => evaluate({ doc, pages, siteText, now });
  const st = (f, pages) => run({ facts: [f] }, pages).rows[0].status;
  const tests = [
    ["quote across table cells is found", st(F()) === "PROVEN"],
    ["different dashes, case and apostrophes still match", st(F({ quote: "CENTRAL HEAT PUMP — $400 – 15.2 seer2 or higher" })) === "PROVEN"],
    ["a wrong amount in the quote fails", st(F({ figures: ["$500"], quote: "Central heat pump $500 15.2 SEER2 or higher" })) === "FAIL"],
    ["a figure missing from its quote fails", st(F({ figures: ["$1,500"] })) === "FAIL"],
    ["$40 is not accepted from $400", st(F({ figures: ["$40"], quote: "Central heat pump $40" })) === "FAIL"],
    ["a very short quote fails", st(F({ quote: "$400" })) === "FAIL"],
    ["link text doesn't count as page text", st(F({ figures: ["$9,999"], quote: "Old form pays $9,999 for heat pumps" })) === "FAIL"],
    ["a page that was never saved fails", st(F({ url: "https://other.example" })) === "FAIL"],
    ["a page that didn't load fails", st(F(), P({ error: "HTTP 403" })) === "FAIL"],
    ["a page saved long ago fails", st(F(), P({ savedAt: "2026-12-01T00:00:00Z" })) === "FAIL"],
    ["saved text edited afterwards fails", st(F(), P({ text: text.replace("$400", "$700") })) === "FAIL"],
    ["browser text is never PROVEN", st(F(), P({ method: "hand" })) === "EYE"],
    ["an unreadable PDF needs an eye", st(F(), P({ text: null, sha: undefined })) === "EYE"],
    ["'not listed' is refused when it is listed", st(F({ figures: [], absent: ["mini-split"] })) === "FAIL"],
    ["'not listed' still needs an eye", st(F({ figures: [], absent: ["water heater"] })) === "EYE"],
    ["$188M on our page matches $188 million", run({ facts: [F({ figures: ["$188 million"], quote: "The program has $188 million." })] }, P(), "Virginia's $188M share").ok],
    ["an amount on our page with no proof is caught", run({ facts: [F()] }, P(), "pays $400 or $650").unproven.length === 1],
    ["coded dashes on our page are read", run({ facts: [F()] }, P(), "$400&ndash;$650 and $400\\u2013$650").unproven[0]?.length === 2],
    ["a failed fact doesn't count as proof", run({ facts: [F({ quote: "$400" })] }, P(), "pays $400").unproven.length === 1],
    ["math that adds up passes", run({ facts: [F(), F({ figures: ["$1,500"], quote: "Mini-split | $1,500 Apply within 90 days" })], math: [{ figure: "$1,900", from: ["$400", "$1,500"] }] }, P(), "$1,900 total").ok],
    ["math that doesn't add up fails", !run({ facts: [F()], math: [{ figure: "$900", from: ["$400", "$400"] }] }).ok],
    ["math on an unproven part fails", !run({ facts: [F()], math: [{ figure: "$700", from: ["$400", "$300"] }] }).ok],
    ["subtraction works", run({ facts: [F()], assumptions: [{ figure: "$8,000", why: "typical" }], math: [{ figure: "$7,600", from: ["$8,000", "-$400"] }] }, P(), "$7,600 after").ok],
    ["$0 on our page needs no proof", run({ facts: [F()] }, P(), "Federal credit: $0, rebate $400").ok],
    ...(() => {
      const co = "Dual Fuel Heat Pump\n$300 a ton with existing backup\nMust be installed by a certified dealer\nHeat Pump\nMust be installed by a certified dealer\nHeat Pump Water Heater\n50% of cost up to $750 for each home\nEV Chargers\nMember must use 6,000 kWh a year to get this";
      const all = ["Dual Fuel Heat Pump", "Heat Pump", "Heat Pump Water Heater", "EV Chargers"];
      const at = (f, heads = all) => run({ facts: [F({ figures: [], ...f })], headings: { "https://u.example": heads } }, P({ text: co, sha: sha(co) })).rows[0];
      const usage = "Member must use 6,000 kWh a year";
      return [
        ["a quote under its own heading passes", at({ under: "EV Chargers", quote: usage }).status === "PROVEN"],
        ["a rule that belongs to another rebate fails", /ev chargers/.test(at({ under: "Dual Fuel Heat Pump", quote: usage }).why)],
        ["a longer heading isn't mistaken for a shorter one", at({ under: "Heat Pump", quote: "50% of cost up to $750 for each home" }).status === "FAIL"],
        ["a rule repeated under two headings passes for both", ["Dual Fuel Heat Pump", "Heat Pump"].every((under) => at({ under, quote: "Must be installed by a certified dealer" }).status === "PROVEN")],
        ["a page with headings needs one for every quote", at({ quote: usage }).status === "FAIL"],
        ["a heading that isn't on the page fails", at({ under: "EV Chargers", quote: usage }, [...all, "Solar Panels"]).status === "FAIL"],
        ["a quote that starts with its own heading passes", at({ under: "EV Chargers", quote: `EV Chargers ${usage}` }).status === "PROVEN"],
        ["a page with no headings works as before", run({ facts: [F({ figures: [], quote: usage })] }, P({ text: co, sha: sha(co) })).rows[0].status === "PROVEN"],
      ];
    })(),
    ["an empty fact list is not a pass", !run({ facts: [] }).ok],
    ["an amount in the state's data file is checked too", (() => {
      const files = { [pagePath("ZZ")]: "<p>pays $400</p>", [sheetPath("ZZ")]: 'big: "$650 a ton"' };
      const t = siteTextFor("ZZ", "summary: pays $400", (f) => files[f], (f) => f in files);
      return run({ facts: [F()] }, P(), t).unproven.map((g) => g[0].text).join() === "$650";
    })()],
    ["links on the sheet that weren't opened are listed", (() => {
      const text = 'url: "https://a.example/ok", form: ["https://a.example/form.pdf", "Apply online"], contractors: ["https://a.example/gone", "List"]';
      const got = unopened(text, { "https://a.example/ok": {}, "https://a.example/gone": { error: "HTTP 404" } });
      return got.map((d) => d.url).join() === "https://a.example/form.pdf,https://a.example/gone";
    })()],
    ["a state with no data file still works", siteTextFor("ZZ", "b", () => "a", () => false) === "a\nb"],
    ["closed accordions are kept, scripts are dropped", (() => { const t = htmlToText("<details><summary>More</summary><p>Pays $250&nbsp;back</p></details><script>$999</script>"); return t.includes("Pays $250 back") && !t.includes("999"); })()],
  ];
  let bad = 0;
  for (const [name, ok] of tests) { if (!ok) bad++; console.log(`${ok ? "PASS" : "FAIL"}  ${name}`); }
  console.log(`\n${tests.length - bad}/${tests.length} passed`);
  if (bad) process.exitCode = 1;
}

/* ---------------- main ---------------- */

const [cmd, code, ...rest] = process.argv.slice(2);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  try {
    if (cmd === "selftest") selftest();
    else {
      const st = (code || "").toUpperCase();
      if (!["fetch", "hand", "check", "page"].includes(cmd) || !/^[A-Z]{2}$/.test(st)) throw new Error("usage: fetch|hand|check|page <STATE>, or selftest");
      if (!existsSync(pagePath(st))) throw new Error(`no page for ${st}`);
      if (cmd === "fetch") await cmdFetch(st, rest);
      if (cmd === "hand") cmdHand(st, rest[0], rest[1]);
      if (cmd === "check") cmdCheck(st);
      if (cmd === "page") cmdPage(st);
    }
  } catch (e) { console.error(`STOPPED: ${e.message}`); process.exitCode = 1; }
}
