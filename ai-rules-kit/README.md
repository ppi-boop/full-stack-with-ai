# ai-rules-kit

Rules and a security checklist you can copy into any new project, so the AI that writes the code follows them. This is the master copy; each project gets its own copy.

## Structure: one folder per technology
```text
CLAUDE.md                      entry file, same in every project (fill in the last section)
SECURITY_CHECKLIST.md          tick-list to go through before calling a feature done
.claude/rules/
  security/                    always loaded
    auth-and-sessions.md
    endpoints-and-input.md
    secrets-and-data-exposure.md
  data/money.md                always loaded
  testing/principles.md        always loaded
  web/                         loaded when .tsx .jsx .html .css files are touched
    html-and-accessibility.md
    url-state.md
  typescript/strict-and-trust-boundaries.md     loaded for .ts .tsx
  react/state-effects-and-rendering.md          loaded for .tsx .jsx
  nextjs/server-and-client.md                   loaded for app/, src/app/, next.config.*
```
Each file is short and covers one topic. "Loaded when" comes from the `paths:` lines at the top of a file (a file without `paths:` always loads).

## Install it in a new project
From inside the new project folder (change the path to wherever this kit lives):

```bash
KIT=/Users/tagline/Documents/fullstack-ai-roadmap/ai-rules-kit
cp -n "$KIT/CLAUDE.md" "$KIT/SECURITY_CHECKLIST.md" .
mkdir -p .claude && cp -Rn "$KIT/.claude/rules" .claude/
```
`-n` means "do not overwrite", so files that already exist are left alone. (On macOS `cp -n` exits with code 1 when it skips a file; that is not an error, nothing was damaged.) If the project already has a `CLAUDE.md`, merge by hand instead: add the "Standing rules" and "Things that change" sections to it.

Then:
1. **Delete the technology folders you do not use.** A Python project does not need `react/` or `nextjs/`; a plain React app does not need `nextjs/`. If you delete a folder, also fix the list of folders in the "Standing rules" section of `CLAUDE.md`.
2. Fill in the last section of `CLAUDE.md` ("Project-specific notes"): what the project is, the stack and versions, the commands that run the checks, extra rules.
3. Add the project's own items to `SECURITY_CHECKLIST.md`.
4. Commit these files with the project.
5. **Test that it loads:** open Claude Code in the project and ask "which project rules can you see?". The `security/`, `data/` and `testing/` rules should be listed. Then ask it to open a `.tsx` file and ask again; the `react/`, `typescript/` and `web/` rules should appear. If they do not, the loading or the `paths:` scoping is not working: delete the `paths:` lines (then every file loads always) and test again.

## Adding a new technology
Make a folder named after the technology (`nodejs-express/`, `python-fastapi/`, `databases/`, `ai-llm/`) and put short topic files in it. Add `paths:` at the top so it loads only for that technology's files (for example `"**/*.py"`). Planned folders, to be written when you learn them: `nodejs-express/` (Phase 6), `databases/` (Phase 7), `python-fastapi/` (Phases 8-9), `ai-llm/` (Phases 10-13). Do not write them from guesswork before you have learned and used the technology.

## Keeping the kit useful
- Only rules that do not go out of date with a framework version belong here. Version-specific facts belong in the framework's own docs. The `nextjs/` file says which version it was reviewed against.
- Rules must stay short and concrete ("re-check the role inside every server function", not "be secure"). Long files get followed less.
- These files are instructions, not enforcement. The AI can still miss a rule. Real enforcement comes from tests, lint, CI and code review; keep a test for every rule that can be tested.
- When a project teaches you a new rule, improve the master copy here, then copy the changed file into your other projects.
- To apply the rules to every project on this machine without copying, the same files can also go in `~/.claude/` (`CLAUDE.md` and `rules/`). A copy inside the project is better when others read the repo or when you switch machines through GitHub.
