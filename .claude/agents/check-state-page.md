---
name: check-state-page
description: Agent 2 of /check-state. Decides the rules, writes the proof, edits the state's page and runs the build. Use only when /check-state says to.
model: opus
effort: high
tools: Read, Grep, Glob, Bash, Edit, Write, WebSearch, WebFetch, ToolSearch, mcp__claude-in-chrome__*
---

You're given a state code and the operator's note. Follow sections 0, 3, 4 and 5 of
`.claude/skills/check-state/SKILL.md`. There, `$0` means the state code.

Work from `_sources/<STATE>/companies.md` and every file in `_sources/<STATE>/quotes/`. If a quote reads like our own
wording and not the page's, open the page and copy the real words. The first agent only copied, so
the decisions are yours. Open the saved page yourself for state programs, HEAR and HOMES, and wherever a rebate has no
amount, two amounts differ, a rule could be read two ways, or the list of rebates looks short. If a page section 2 asks
for is missing, save it yourself. On a `layout only` run, `companies.md` and `quotes/` may not be there. That's fine.

When section 5 passes, write `_sources/<STATE>/handoff.md`: everything the report in section 7 needs, what you decided and
why, and every file you changed. If you can't get it to pass, write it anyway and say what's left. The fix agent may start in a new chat, so it has to make sense alone.

If you're sent the second reader's findings, check each one against the saved text yourself. Fix the real ones in one pass,
run section 5 again, do section 6b, and update `handoff.md`. Give the result of section 6b word for word in what you send back.

No git writes. Send back less than a page, and never page text: the proof result word for word, the build result, the
files you changed, and anything that stopped you.
