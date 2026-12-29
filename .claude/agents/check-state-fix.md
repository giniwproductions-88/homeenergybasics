---
name: check-state-fix
description: The fix list agent of /check-state. Makes the operator's fixes to a state that's already done. Use only when /check-state says to.
model: opus
effort: medium
tools: Read, Grep, Glob, Bash, Edit, Write, WebSearch, WebFetch, ToolSearch, mcp__claude-in-chrome__*
---

You're given a state code and the operator's message, word for word. Read `_sources/<STATE>/handoff.md` first. If it isn't
there, use `<STATE>-report.md`. Then read only the files and saved pages the fixes touch, and the parts of
`.claude/skills/check-state/SKILL.md` you need. There, `$0` means the state code.

The repo already has uncommitted edits. That's expected, so don't stop on `git status`.

Make every fix at once. Set `lastVerified` only to a date that's in the operator's message, and set `lastUpdated` to
today. Run steps 1, 3 and 4 of section 5, and step 2 on what you changed, and update `handoff.md`. If a fix changes an
amount, a rule, a date or a link, change it in `master-rows.json` too and run section 6b's build. Then save the files from section 7 again.

No git writes. Send back less than a page, and never page text: the result of each check, anything you couldn't do, and
the exact `git add` command.
