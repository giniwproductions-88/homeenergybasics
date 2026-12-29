---
name: check-state
description: Fully re-check one state's heat pump page against its official sources, with proof for every amount
argument-hint: "[state code] [layout only | fixes] [notes]"
disable-model-invocation: true
---

# Check one state: $0

Operator's input: $ARGUMENTS
The first word is the state code. Anything after it is a note from the operator.
Below, `<xx>` is the state code in small letters.

CLAUDE.md applies in full, 1.4 and 1.5 above all. One state per run. No git writes.
Every step below is here because skipping it caused a mistake.

**The goal.** The operator keeps every rebate in one database on his computer, the master. This is the state's one full
check: it fixes the page and puts the state in the master with proof. After that, we only open what the scraper flags.

## Who does what

You run the agents. They do the work, and their files in `.claude/agents/` set the model and effort.

| Step | Who | Does | Leaves in `_sources/$0/` |
|---|---|---|---|
| 1 | You | `git status`, `leads.md` and `master-now.json`, then the size list | those, `companies.md`, an empty `blocked.md` |
| 2 | `check-state-collect` | Sections 1 and 2 | `pages/`, `quotes/` |
| 3 | `check-state-page` | Sections 0, 3, 4 and 5 | `facts.json`, `finder.md`, `handoff.md` |
| 4 | `check-state-read` | Section 6 | `second-read.md` |
| 5 | `check-state-page` again | The second reader's findings, then section 6b | `master-rows.json`, `$0-master.csv` |
| 6 | You | Section 7 | the three files for chat |

- Run them one at a time. If an agent runs in the background, end your message and wait until it's back.
- Give each one only the state code and the operator's note, word for word. Give the second reader only the state code.
- A login or human check never stops the run. The agent adds the link and what to look for to `_sources/$0/blocked.md`,
  leaves that site alone and keeps going. The operator gets that list once, in the report.
- If an agent stops partway, start it again. Tell it the work on disk, and any edits in `src/`, are from the first try.

**Fix list.** If the note starts with `fixes`, or the operator sends fixes after the report, skip everything else and
start `check-state-fix` with the operator's message, word for word. It works the same in this chat or a new one. Then
report only its results and the exact `git add` command.

Every state ends up on the rebate sheet, the layout Missouri has. If `src/data/states/<xx>.ts` doesn't exist yet, this
run also moves the state to it. Section 4 says how.

**If the note says `layout only`:** the state was checked in the last few days, so don't research it again.
`_sources/$0/facts.json` and the saved pages are what you work from. If they aren't there, stop and say so. Skip
section 2 and the size list, and don't turn a company that was already checked into "call and ask". In section 1, save
again only the pages that are more than 7 days old. In section 3, add what's missing: the headings, who applies, and
`finder.md`. You may open and save each rebate's own page, its application and the contractor page. If you notice a
rebate the old page left out, put it in the report.

## 0. Start clean

- `git status --short` must print nothing before the first agent starts. If it doesn't, stop and show it.
- Run `node scripts/master-import.mjs leads $0` and `node scripts/master-import.mjs now $0`. The first saves what the
  scraper flagged for this state, the second what the master says today. Skip this if they're already there. If one can't
  find its file, say so and go on.
- `leads.md` holds leads, not proof. The scraper reads the wrong table sometimes and can't read some PDFs, so "not shown on
  the pages that were read" doesn't mean a rebate ended. Never use its words as a quote.
- Read the state's `page.tsx` top to bottom, its entry in `src/data/incentives.ts`, and `src/data/states/<xx>.ts` if
  there is one. List every amount, deadline, open or closed claim, phone number and utility named.
- Read `src/data/states/types.ts`, `src/data/states/mo.ts` and `src/app/heat-pumps/states/mo/page.tsx`. They're the model.

## Which companies to check

Minnesota took 32 minutes because its smallest co-ops got the same check as Xcel. Size decides now, and it's decided
before you open any company's site.

1. Run `node scripts/source-proof.mjs fetch $0 https://www.eia.gov/electricity/sales_revenue_price/pdf/table_6.pdf`.
   It's the federal list of electric companies and how many home customers each had in 2024. Don't read the file. Search
   it for the lines with $0 in the state column.
2. If one company is split into several lines, such as Evergy in Kansas, add them up. In a state where homes can pick
   their supplier, the list counts only homes that buy from that company, so its number can be far too low. There, go by
   the count on the site of the company that runs the wires.
3. Sort them:

| Home customers | What it gets |
|---|---|
| 100,000 or more | Full check: everything below |
| 25,000 to 99,999 | Short check |
| Under 25,000 | "Call and ask" |

- State programs, HEAR and HOMES always get the full check. Gas companies go by the same sizes.
- At least 5 electric companies and at most 15, biggest first. If fewer than 5 have 25,000 customers, give the next
  biggest ones a short check.
- One form that covers many small utilities, such as Bright Energy Solutions, counts as one company and gets a short
  check.
- City rebates: check the ones our page already has. Don't search for others.
- A company under 25,000 that our old page gives an amount for gets one look at its own rebate page. If the heat pump
  amount is there, give it a short check. If not, it's "call and ask".
- Two tries, then move on. If a short-check company's page is blocked, or you can't find it, it's "call and ask". For
  a full-check company, put it under NEEDS YOUR EYE.

**Short check:** open two things, the company's heat pump rebate page and its application. Get the amount for each kind of
heat pump, the deadline, the phone number, the application link, who applies, and any rule about what it has to replace. If
the two don't give one of these, the sheet says to ask. Don't open its other rebates, contractor page or old forms.

**"Call and ask":** no research and no sheet of its own. All of them share one entry at the end of the small company
menu, named "A smaller company", with `status: "find"`. It lists their names and says to call the number on the electric bill
and what to ask. Never write that they have no rebate, or that they do. Take their links off the
`sources` list.

Show the operator the sorted list in one short message, then keep going. Don't wait for an answer.

## 1. Save the sources

- Run `node scripts/source-proof.mjs fetch $0`.
- Skip the size list and the pages of "call and ask" companies. Read the saved text of every other page, all of it.
  Closed sections are included. So is hidden leftover text: if a page shows two amounts for the same thing, open it in
  Chrome to see which one readers see.
- Page didn't load, or nearly empty? Try it in the operator's Chrome if the browser tools are connected. Save the words
  you see to a file and run `node scripts/source-proof.mjs hand $0 <url> <file>`.
- **That file holds the page's own words, copied. Never a summary.** In Colorado and Minnesota we filed our own wording,
  such as "Geothermal $500 a ton new, $250 a ton replacement", and the proof check passed it as a quote. Use the browser's
  page text tool and keep the lines as they are. If you can only see an amount in a picture, copy the words in the
  picture. If you can't copy the words at all, don't file it: put the link in `blocked.md`.
- Open the page behind each flag in `leads.md` for a company that gets a check, and copy the words that settle it.
- At a login or a human check, stop using that site and add it to `blocked.md`.

## 2. Find what our page is missing

This is where we have failed most. A page can match all its own links and still leave out half the state's rebates.

- For each full-check company, open its FULL rebate menu, not only the link we have. Use the LINKS list at the end of
  each saved page.
- For those companies, a list of rebates isn't enough. Open and save the page behind each heat pump rebate ("Find out
  more", "Apply"), and its application. Boone Electric's list shows $300. The page behind it adds $300 or $500 a ton.
- If a page names a rebate but gives no amount, the amount may be on a site that blocks the script. Don't write "call for
  the amount" yet. Put the address under NEEDS YOUR EYE so it gets opened in a browser. That's how we found that Citizens
  Electric pays $500 to $1,500.
- Look at a full-check company's contractor page too. It often says who sends in the application, and some programs
  pay only if you use a contractor on their list. Save the link to that list.
- The size list shows companies our page doesn't name. Add the ones big enough for a check. Don't search for more.
- For every form, chart, manual or PDF you use, find the current one from the utility's own page and check the year on it.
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
- For every rebate that gets a full check, look for six things: who qualifies, what it has to replace, the deadline to
  apply, when the program ends, who sends in the application, and the date on the source. Application forms often have
  rules the web page leaves out: the deadline, yearly electricity use, the foundation and land, who has to install it,
  how many rebates a year, and whether the company may control the equipment. Those go on the sheet too.
- Who applies is `you`, `contractor`, `either` or `ask`. A form the customer or member fills in or signs as the applicant
  means `you`. A form the installer has to send in means `contractor`. If the words don't settle it, it's `ask`. A
  contractor's signature somewhere on the form doesn't make it `contractor`.
- Include the heat pump water heater rebate of each full-check company and state program, listed separately from the
  heat pump amounts.
- Write `_sources/$0/finder.md`, a table with one row for each heat pump and heat pump water heater rebate you
  checked. Columns: company or program (name every co-op or city it covers), rebate, amount, old heat pump, electric
  furnace or baseboard, gas/propane/oil, who applies, the source's exact words, link.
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

- Nothing true gets lost, except the details of a small company that is now "call and ask". Every other amount, rule,
  deadline, phone number and link on the old page goes on a sheet, into the questions at the bottom, or on a list in
  the report of what you left out and why.
- Keep the address and `publishedTime`. Keep the page title and main heading unless something in them is wrong. Use 4
  to 6 questions, and show the same text on the page and in the search data, the way Missouri does.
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

`check-state-read` looks at the page without seeing anyone's conclusions. When it's back, continue the `check-state-page`
agent that did the work and point it to `second-read.md`, even if it found nothing: section 6b still has to be done. If you can't continue it, start a new one with the same
message. Don't write a report, or anything that looks like one, until it's back.

## 6b. The master's import file

Do this last, after the second reader's findings are fixed and section 5 passes again. It's the same facts as the page, so
don't research anything new.

1. Write `_sources/$0/master-rows.json`. The format is in the comment at the top of `scripts/master-import.mjs`.
2. Run `node scripts/master-import.mjs build $0`. It checks every quote and amount and tries the file on a copy. Fix what's
   under FIX THESE and run it again. Never change a quote to make it pass. Fix the record, or leave it alone.

- One record for each rebate: a company, a kind of equipment and an amount. Different amounts for different homes can
  share one record if `rules` says which home gets which.
- Every record in `master-now.json` goes on the list. Change it, or give `left` and the reason, such as "call and ask,
  not opened". Don't add new records for "call and ask" companies.
- `quotes` are copied from `facts.json`, and every amount in `amount` has to be in them. Put the rest in `rules`, in short
  plain sentences: what it has to replace, who applies, how to get the higher amount. If it isn't stated, say so.
- Every sentence in `rules` needs a fact in `facts.json` behind it. The script only checks the figures.
- `source_url` is the program's own page, the one that will change when the rebate does. Not a news story or another group's list.
- `status` is what someone can do today: `Open`, `Limited`, `Paused`, `Not launched`, `Closed` or `Unconfirmed`. Add
  `ends_on` if the program has a last day, and `conflict` if two sources disagree.
- Words read in a browser are allowed, but the script lists them. They go in the report under NEEDS YOUR EYE.
- `equipment` is one of: Heat pump, Mini-split, Dual fuel, Geothermal, Water heater, Insulation and sealing, Panel and wiring,
  Whole home, Dryer and stove, Thermostat, Tune-up. `kind` is one of: Rebate, Grant, Free or no-cost, Bill credit, Tax
  credit, Loan. `income` is empty, `Limited incomes only` or `Pays more for limited incomes`.
- Never run the master's own program, and never import the file. The operator does that, once, after chat has read it.

## 7. Report and stop

First save the files the operator sends to chat. Save them again after any later fix, so they're never out of date:

- `git diff --output=_sources/$0/$0-changes.txt -- src`. A new file doesn't show up in that. For each one, add
  `git diff --no-index -- /dev/null <file>` to the end of `$0-changes.txt`. It exits with 1, which is normal here
- copy `_sources/$0/report.md` to `_sources/$0/$0-report.md`, then add `finder.md` and `master-report.txt` to the end of
  that copy
- `$0-master.csv` is already there from section 6b

Then report from `handoff.md`. Short and plain, most important first:

1. What was wrong or missing on our page, and what it says now. If the state moved to the sheet, what you left out and why
2. NEEDS YOUR EYE: each link, what to look for, and the amount. Include every OPEN IT line from the proof script, and
   everything in `blocked.md`
3. Sources that disagree: what each one says, its date, and what our page says now
4. What you couldn't confirm, each company where who applies is `ask`, and, in one line, the names of the "call and ask"
   companies
5. Lines on other pages that are now wrong
6. The proof result, word for word: proven, need your eye, failed, no proof
7. The master: the READY line word for word, and the records left alone and why
8. The scraper's flags: which were real, in one line each, and how many weren't
9. The files changed, and the exact `git add` command for them

The operator can't tell from the chat whether you're finished. So the LAST line of every message is one of
these:

- `STILL WORKING. Don't send anything yet.`
- `WAITING FOR YOU:` and the one thing you need
- `DONE. Send $0-changes.txt, $0-report.md and $0-master.csv to chat. They're in _sources/$0.`
- After a fix list: `DONE. Ready to commit.`

With all but the first, also send a notification to the operator's phone if you can.

Never set `lastVerified` without a date from the operator.
