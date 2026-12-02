# ai-rules-kit

Rules and a security checklist you can copy into any new project, so the AI that writes the code follows them. This is the master copy; each project gets its own copy.

## What is in it
| File | What it is |
| --- | --- |
| `CLAUDE.md` | The entry file. Same in every project, except the last section ("Project-specific notes"), which you fill in per project. |
| `.claude/rules/web-ui.md` | HTML, accessibility and URL-state rules (button `type`, `tabIndex` on scroll boxes, `aria-invalid`, ...). |
| `.claude/rules/security.md` | Security rules (re-check auth in every endpoint, never trust client ids, validate input, DTOs, secrets, cookies, ...). |
| `.claude/rules/data-and-testing.md` | Money as integer units, and which tests security rules need. |
| `SECURITY_CHECKLIST.md` | A tick-list to go through before calling a feature done, with a "Known gaps" section. |

## Install it in a new project
From inside the new project folder (change the path to wherever this kit lives):

```bash
KIT=/Users/tagline/Documents/fullstack-ai-roadmap/ai-rules-kit
cp -n "$KIT/CLAUDE.md" "$KIT/SECURITY_CHECKLIST.md" .
mkdir -p .claude && cp -Rn "$KIT/.claude/rules" .claude/
```
`-n` means "do not overwrite", so files that already exist are left alone. (On macOS `cp -n` exits with code 1 when it skips a file; that is not an error, nothing was damaged.) If the project already has a `CLAUDE.md`, merge by hand instead: add the "Standing rules" and "Things that change" sections to it.

Then:
1. Fill in the last section of `CLAUDE.md` ("Project-specific notes"): what the project is, the stack and versions, the commands that run the checks, extra rules.
2. Add the project's own items to `SECURITY_CHECKLIST.md`.
3. Commit these files with the project.
4. **Test that it loads:** open Claude Code in the project and ask "which project rules can you see?". If it cannot list the three files in `.claude/rules/`, the loading is not working and the files are not doing anything yet.

## Adding rules for another technology
Add one more file in `.claude/rules/` (for example `node-express.md`, `python-fastapi.md`). Keep each file short. Add a rule only when it does not go out of date with a framework version; put version-specific facts in the framework's own docs, not here.

## Keeping the kit useful
- The rules must stay short and concrete ("re-check the role inside every server function", not "be secure"). Long files get followed less.
- These files are instructions, not enforcement. The AI can still miss a rule. Real enforcement comes from tests, lint, CI and code review; keep a test for every rule that can be tested.
- Improve the master copy here when a project teaches you a new rule, then copy the changed file into your other projects.
- To apply the rules to every project on this machine without copying, the same files can also go in `~/.claude/` (`CLAUDE.md` and `rules/`). A copy inside the project is better when others read the repo or when you switch machines through GitHub.
