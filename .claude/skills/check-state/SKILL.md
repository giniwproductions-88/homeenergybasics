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
- Note everything that ends December 31. Give next year's amount, or say it isn't posted yet.

WebSearch and WebFetch are for finding pages. Then save the page with `source-proof.mjs fetch $0 <url>` and quote that.

## 3. Write down the proof

Write `_sources/$0/facts.json`. The format is in the comment above `evaluate` in `scripts/source-proof.mjs`.

- One entry for every amount, deadline, rule and open or closed claim the page will make, with the exact words copied
  from the saved text. Never retype a quote from memory.
- Figures we work out go in `math`. Figures with no official source, such as a typical price, go in `assumptions`.
- Something we can't prove comes off the page, or the page says it isn't confirmed.

## 4. Make all the edits at once

- Edit `page.tsx` and the state's entry in `incentives.ts`. Set `lastUpdated` to today. Leave `lastVerified` alone.
- After each new sentence or table row, compare it with the summary cards, tables, FAQ, stacking examples and cost
  box on the same page. New text that clashes with old text is our most common mistake.
- Don't count one heat pump under two programs unless the rules allow it. Keep water heater rebates out of heat pump
  totals.
- Don't write "every incentive" or "complete guide". Change them where you find them.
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

Start one subagent that hasn't seen your work. Give it only `_sources/$0/built-page.txt`, `report.md` and the saved
pages, not your conclusions. Ask it for:

- any two lines on the page that disagree
- any amount sitting under the wrong program, utility, state or year
- any sentence the saved pages don't support
- any rebate in the saved pages that our page leaves out

Check each finding against the saved text yourself. Fix the real ones in one pass, then run section 5 again.

## 7. Report and stop

Short and plain, most important first:

1. What was wrong or missing on our page, and what it says now
2. NEEDS YOUR EYE: each link, what to look for, and the amount
3. What you couldn't confirm, and which utilities you didn't check
4. Lines on other pages that are now wrong
5. The proof result, word for word: proven, need your eye, failed, no proof
6. The files changed, and the exact `git add` command for them

End with: "Read the diff and the report at `_sources/$0/report.md`. To move 'Sources last checked', reply with the date."

When the operator replies with a date, set `lastVerified` to it, build once more, and stop.
