---
name: check-state
description: Fully re-check one state's heat pump page against its official sources, with proof for every amount
argument-hint: "[state code] [layout only] [notes]"
disable-model-invocation: true
---

# Check one state: $0

Operator's input: $ARGUMENTS
The first word is the state code. Anything after it is a note from the operator.
Below, `<xx>` is the state code in small letters.

CLAUDE.md applies in full, 1.4 and 1.5 above all. One state per run. No git writes.
Every step below is here because skipping it caused a mistake.

Every state ends up on the rebate sheet, the layout Missouri has. If `src/data/states/<xx>.ts` doesn't exist yet, this
run also moves the state to it. Section 4 says how.

**If the note says `layout only`:** the state was checked in the last few days, so don't research it again.
`_sources/$0/facts.json` and the saved pages are what you work from. If they aren't there, stop and say so. Skip section
2. In section 1, save again only the pages that are more than 7 days old. In section 3, add what's missing: the headings,
who applies, and `finder.md`. You may open and save each rebate's own page, its application and the contractor page. If you
notice a rebate the old page left out, put it in the report.

## 0. Start clean

- `git status --short` must print nothing. If it doesn't, stop and show it.
- Read the state's `page.tsx` top to bottom, its entry in `src/data/incentives.ts`, and `src/data/states/<xx>.ts` if
  there is one. List every amount, deadline, open or closed claim, phone number and utility named.
- Read `src/data/states/types.ts`, `src/data/states/mo.ts` and `src/app/heat-pumps/states/mo/page.tsx`. They're the model.

## 1. Save the sources

- Run `node scripts/source-proof.mjs fetch $0`.
- Read the saved text of every page, all of it. Closed sections are included. So is hidden leftover text: if a page
  shows two amounts for the same thing, open it in Chrome to see which one readers see.
- Page didn't load, or nearly empty? Try it in the operator's Chrome if the browser tools are connected. Save the words
  you see to a file and run `node scripts/source-proof.mjs hand $0 <url> <file>`.
- At a login or a human check, stop using that site. Collect these and ask the operator ONCE, in one list.

## 2. Find what our page is missing

This is where we have failed most. A page can match all its own links and still leave out half the state's rebates.

- Open each utility's FULL rebate menu, not only the link we have. Use the LINKS list at the end of each saved page.
- A list of rebates isn't enough. Open and save the page behind each heat pump rebate ("Find out more", "Apply"), and its
  application. Boone Electric's list shows $300. The page behind it adds $300 or $500 a ton.
- If a page names a rebate but gives no amount, the amount may be on a site that blocks the script. Don't write "call for
  the amount" yet. Put the address under NEEDS YOUR EYE so it gets opened in a browser. That's how we found that Citizens
  Electric pays $500 to $1,500.
- Look at its contractor page too. It often says who sends in the application, and some programs pay only if you use a
  contractor on their list. Save the link to that list.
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
- **A rule counts only for the rebate it's written under.** Missouri's draft gave heat pump buyers a yearly usage
  rule that was only in the co-op's EV charger section. So for every saved page with more than one rebate, list all of its
  section headings in `headings`, the ones we don't use too, and give each quote its `under`. The script fails a quote
  that sits below a different heading.
- A deadline or limit covers the whole company only if the page says so, or it's in a section about all rebates. If it's
  written under two rebates, it covers those two. For the others, the sheet tells the reader to ask.
- **When two official sources disagree,** never pick one quietly.
  1. Make sure they're about the same rebate, state, kind of home and year. Often they aren't.
  2. If one has a newer date on it, use that one. SWEPCO's page, updated August 2026, says $1,650 and its undated rules say
     $1,150, so we say $1,650.
  3. If the dates don't settle it, show both on our page, say which source says which, and tell the reader to ask before
     buying. The lower amount, the earlier deadline and the stricter rule are the safe ones, so those go first. If it's
     the main heat pump amount, the sheet's `status` is `call`.
  4. The company's own page or form beats anyone else's: the state, a contractor, another website.
  5. Put both quotes in `facts.json`, and list it in the report under "Sources that disagree".
- For every rebate, look for six things: who qualifies, what it has to replace, the deadline to apply, when the
  program ends, who sends in the application, and the date on the source. Application forms often have rules the
  web page leaves out: the deadline, yearly electricity use, the foundation and land, who has to install it, how many
  rebates a year, and whether the company may control the equipment. Those go on the sheet too.
- Who applies is `you`, `contractor`, `either` or `ask`. A form the customer or member fills in or signs as the applicant
  means `you`. A form the installer has to send in means `contractor`. If the words don't settle it, it's `ask`. A
  contractor's signature somewhere on the form doesn't make it `contractor`.
- Include each program's heat pump water heater rebate, listed separately from the heat pump amounts.
- Write `_sources/$0/finder.md`, a table with one row for each heat pump and heat pump water heater rebate. Columns:
  company or program (name every co-op or city it covers), rebate, amount, old heat pump, electric furnace or baseboard,
  gas/propane/oil, who applies, the source's exact words, link.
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

Three files, and no others in `src/`:

| File | What goes in it |
|---|---|
| `src/data/states/<xx>.ts` | Every company and program: amounts, rules, phone numbers, links |
| `src/app/heat-pumps/states/<xx>/page.tsx` | Built like Missouri's: the questions, what you'll pay, low-income help, temperatures, tax credit, sources, see also |
| `src/data/incentives.ts` | This state's entry. Set `lastUpdated` to today. Leave `lastVerified` alone |

Don't edit `types.ts` or anything in `src/components/state/`. If the sheet can't say something this state needs, put that
in the report and use the closest thing that's true.

**Moving a state to the sheet**

- Nothing true gets lost. Every amount, rule, deadline, phone number and link on the old page goes on a sheet, into the
  questions at the bottom, or on a list in the report of what you left out and why.
- Keep the address and `publishedTime`. Keep the page title and main heading unless something in them is wrong. Use 4 to 6 questions, and show the same text
  on the page and in the search data, the way Missouri does.
- Biggest companies first. State programs, open or not, get their own part of the list. Many small companies go in one
  group with a menu.
- Always include "Not sure, or not listed".

**What a sheet says**

- `status` is `open` only if someone can apply today. Add `endsOn` when the program has a last day.
- The big amount is what this visitor may get. Never write "you qualify".
- `a ton` only if it's paid by the ton. Between two set amounts write "or". Use "to" only for a real range.
- Ask a question only if the answer changes the amount, or whether they get it at all. An answer must never hide a higher
  amount that home could get.
- If the list shows more than an answer pays, `note` says who gets the higher amount.
- `watch` is the one rule most likely to cost this visitor the rebate. Don't warn about money the answer already rules
  out. If two rebates pay the same amount, say which one you mean.
- `applies` is needed on every sheet that's `open` or `call`. So is `form`, the link to the application, unless the
  contractor applies. The build stops without them.
- `form` is the current application for the main heat pump rebate, found from the company's own page. If the company has
  one page that lists all its forms, use that page. Save it with `source-proof.mjs fetch`, so we know it opens. If a form
  is only given out by phone, or behind a login, it's `none`.
- Add `contractors` only if the program has its own list. No other contractor links, and nothing we're paid for.
- Amounts are written out as text, such as "$300 a ton".

**On every page**

- After each new sentence or table row, compare it with the summary cards, tables, FAQ, stacking examples and cost
  box on the same page. New text that clashes with old text is our most common mistake.
- Don't count one heat pump under two programs unless the rules allow it. Keep water heater rebates out of heat pump
  totals.
- Don't write "every incentive" or "complete guide". Change them where you find them.
- "Largest", "one of the best" and similar claims need a source too, or they come off.
- Don't compare this state with another one. Those lines go wrong when the other state changes.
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
4. `npm run build`, once. If it stops with "rebate sheet isn't finished", the list under it says what's missing
5. `node scripts/source-proof.mjs page $0`

## 6. Get a second reader

Start one subagent that hasn't seen your work. Give it only `_sources/$0/built-page.txt`, `report.md`, `finder.md`,
the saved pages, and the old page from `git show HEAD:src/app/heat-pumps/states/<xx>/page.tsx`, not your conclusions.
Ask it for:

- any two lines on the page that disagree
- any amount sitting under the wrong program, utility, state or year
- any rule on a sheet that the source gives only for a different rebate
- anything on the old page that's still true and isn't on the new one
- any sentence the saved pages don't support
- any rebate in the saved pages that our page leaves out
- any answer in `finder.md` that its quote doesn't support

Wait for it. Run it in the foreground if you can. If it has to run in the background, don't write a report or anything
that looks like one until it's back.

Check each finding against the saved text yourself. Fix the real ones in one pass, then run section 5 again.

## 7. Report and stop

First save the two files the operator sends to chat. Save them again after any later fix, so they're never out of date:

- `git diff --output=_sources/$0/$0-changes.txt -- src`. A new file doesn't show up in that. For each one, add
  `git diff --no-index -- /dev/null <file>` to the end of `$0-changes.txt`. It exits with 1, which is normal here
- copy `_sources/$0/report.md` to `_sources/$0/$0-report.md`, then add `finder.md` to the end of that copy

Then report. Short and plain, most important first:

1. What was wrong or missing on our page, and what it says now. If the state moved to the sheet, what you left out and why
2. NEEDS YOUR EYE: each link, what to look for, and the amount. Include every OPEN IT line from the proof script
3. Sources that disagree: what each one says, its date, and what our page says now
4. What you couldn't confirm, which utilities you didn't check, and each company where who applies is `ask`
5. Lines on other pages that are now wrong
6. The proof result, word for word: proven, need your eye, failed, no proof
7. The files changed, and the exact `git add` command for them

The operator can't tell from the chat whether you're finished. So the LAST line of every message, from section 1 on, is
one of these three, in capitals:

- `STILL WORKING. Don't send anything yet.`
- `WAITING FOR YOU:` and the one thing you need
- `DONE. Send $0-changes.txt and $0-report.md to chat. They're in _sources/$0.`

The operator will usually come back with one fix list and the date. Make every fix at once, set `lastVerified` to the
date given, and run steps 1, 3 and 4 of section 5. Save the two files again. Report only the results and the exact
`git add` command, and end with `DONE. Ready to commit.` Never set `lastVerified` without a date from the operator.
