---
name: check-state
description: Fully re-check one state's heat pump page against its official sources, with proof for every amount
argument-hint: "[state code] [notes]"
disable-model-invocation: true
---

# Check one state: $0

Operator's input: $ARGUMENTS
The first word is the state code. Anything after it is a note from the operator.

CLAUDE.md applies in full, 1.4 and 1.5 above all. One state per run. No git writes.
Every step below is here because skipping it caused a mistake.

## 0. Start clean

- `git status --short` must print nothing. If it doesn't, stop and show it.
- Read the state's `page.tsx` top to bottom, and its entry in `src/data/incentives.ts`. List every amount, deadline,
  open or closed claim, and utility named.

## 1. Save the sources

- Run `node scripts/source-proof.mjs fetch $0`.
- Read the saved text of every page, all of it. Closed sections are included. So is hidden leftover text: if a page
  shows two amounts for the same thing, open it in Chrome to see which one readers see.
- Page didn't load, or nearly empty? Try it in the operator's Chrome if the browser tools are connected. Save the words
  you see to a file and run `node scripts/source-proof.mjs hand $0 <url> <file>`.
- At a login or a human check, stop using that site. Collect these and ask the operator ONCE, in one list.

## 2. Find what our page is missing

This is where we have failed most. A page can match all its own links and still leave out half the state's rebates.

- Open each utility's FULL rebate menu, not only the link we have. Use the LINKS list at the end of each saved page. Look
  at its contractor page too.
- Search for electric co-ops and city utilities our page doesn't name. Check each one's own site.
- For every form, chart, manual or PDF, find the current one from the utility's own page and check the year on it.
- On sites that serve several states, confirm the page is showing this state.
- HEAR and HOMES: read this state's own rules. Is it open? Who qualifies? Can a home keep its gas system? What do
  middle incomes get? Never carry an answer over from another state.
- The federal HEAR rule since May 29, 2026: it won't pay to REPLACE gas, propane or oil heat, but a home may keep that
  system and add a heat pump. Don't write that gas homes get nothing. A state can be stricter.
- Note everything that ends December 31. Give next year's amount, or say it isn't posted yet.

WebSearch and WebFetch are for finding pages. Then save the page with `source-proof.mjs fetch $0 <url>` and quote that.

## 3. Write down the proof

Write `_sources/$0/facts.json`. The format is in the comment above `evaluate` in `scripts/source-proof.mjs`.

- One entry for every amount, deadline, rule and open or closed claim the page will make, with the exact words copied
  from the saved text. Never retype a quote from memory.
- For every rebate, look for five things: who qualifies, what it has to replace, the deadline to apply, when the
  program ends, and the date on the source. Application forms often have a deadline the web page leaves out.
- Include each program's heat pump water heater rebate, listed separately from the heat pump amounts.
- Write `_sources/$0/finder.md`, a table with one row for each heat pump and heat pump water heater rebate. Columns:
  company or program (name every co-op or city it covers), rebate, amount, old heat pump, electric furnace or baseboard,
  gas/propane/oil, the source's exact words, link.
  - The three heat columns answer: can a home that heats this way now get this rebate? Write `yes`, `no`,
    `only if it keeps that system`, or `not stated`.
  - `not stated` is a good answer. Never guess, and never carry an answer over from another utility or state.
  - For a water heater, the columns are still about the home's heat. Say in the rebate column what kind of water heater
    it has to replace.
  - If gas/propane/oil is `not stated`, our page tells the reader to ask before buying, and who to ask.
- If a source is more than a year old, give its year on the page and tell the reader to confirm.
- Figures we work out go in `math`. Figures with no official source, such as a typical price, go in `assumptions`.
- Something we can't prove comes off the page, or the page says it isn't confirmed.

## 4. Make all the edits at once

- Edit `page.tsx` and the state's entry in `incentives.ts`. Set `lastUpdated` to today. Leave `lastVerified` alone.
- After each new sentence or table row, compare it with the summary cards, tables, FAQ, stacking examples and cost
  box on the same page. New text that clashes with old text is our most common mistake.
- Don't count one heat pump under two programs unless the rules allow it. Keep water heater rebates out of heat pump
  totals.
- Don't write "every incentive" or "complete guide". Change them where you find them.
- "Largest", "one of the best" and similar claims need a source too, or they come off.
- Write for a homeowner. No double negatives: say "as long as it isn't replacing gas, propane or oil heat", not "that
  doesn't replace a non-electric system". Don't describe our own checking ("didn't load for us"); say what to ask and who.
- Keep the title short. Don't put one "up to" amount in front of a list of companies that don't all pay it.
- For a typical install price, use the range on our cost page unless the state has a sourced one.
- New source links go in the `sources` list.
- Then search the rest of `src/` for this state's facts. Do NOT edit other pages. List each line that is now wrong in
  the report, with the new wording. `rebates-by-state`, `stacking-rebates`, `vs-furnace` and `when-not-to` have 2027
  versions waiting, so those lines have to be added there.

## 5. Check

Run these, and fix problems together, not one at a time:

1. `node scripts/source-proof.mjs check $0`
2. The post-edit sweep in CLAUDE.md section 4
3. `node scripts/check-internal.mjs --states $0`
4. `npm run build`, once
5. `node scripts/source-proof.mjs page $0`

## 6. Get a second reader

Start one subagent that hasn't seen your work. Give it only `_sources/$0/built-page.txt`, `report.md`, `finder.md`
and the saved pages, not your conclusions. Ask it for:

- any two lines on the page that disagree
- any amount sitting under the wrong program, utility, state or year
- any sentence the saved pages don't support
- any rebate in the saved pages that our page leaves out
- any answer in `finder.md` that its quote doesn't support

Wait for it. Run it in the foreground if you can. If it has to run in the background, don't write a report or anything
that looks like one until it's back.

Check each finding against the saved text yourself. Fix the real ones in one pass, then run section 5 again.

## 7. Report and stop

First save the two files the operator sends to chat. Save them again after any later fix, so they're never out of date:

- `git diff --output=_sources/$0/$0-changes.txt -- src`
- copy `_sources/$0/report.md` to `_sources/$0/$0-report.md`, then add `finder.md` to the end of that copy

Then report. Short and plain, most important first:

1. What was wrong or missing on our page, and what it says now
2. NEEDS YOUR EYE: each link, what to look for, and the amount
3. What you couldn't confirm, and which utilities you didn't check
4. Lines on other pages that are now wrong
5. The proof result, word for word: proven, need your eye, failed, no proof
6. The files changed, and the exact `git add` command for them

The operator can't tell from the chat whether you're finished. So the LAST line of every message, from section 1 on, is
one of these three, in capitals:

- `STILL WORKING. Don't send anything yet.`
- `WAITING FOR YOU:` and the one thing you need
- `DONE. Send $0-changes.txt and $0-report.md to chat. They're in _sources/$0.`

The operator will usually come back with one fix list and the date. Make every fix at once, set `lastVerified` to the
date given, and run steps 1, 3 and 4 of section 5. Save the two files again. Report only the results and the exact
`git add` command, and end with `DONE. Ready to commit.` Never set `lastVerified` without a date from the operator.
