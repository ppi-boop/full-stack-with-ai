# Project rules for AI assistants

<!-- This top part comes from ai-rules-kit and is the same in every project. Keep it as it is.
     Put anything specific to THIS project in the last section. -->

## How to work here
- The owner reviews every change and is learning from it: explain each concept when it first appears, and say why a decision was made.
- Before calling a task done, run the project's checks (see "Project-specific notes") and report honestly what was verified and what was not.
- Write only what the current task needs. No unused abstractions.

## Standing rules
The files in `.claude/rules/` apply to every task: `web-ui.md`, `security.md`, `data-and-testing.md`.
Before calling a feature done, go through `SECURITY_CHECKLIST.md`.

@SECURITY_CHECKLIST.md

## Things that change (do not write these from memory)
- Framework and library APIs change between versions. Before writing framework or library code, check the docs for the installed version. If anything in these rules conflicts with the docs, the docs win and the rule gets fixed.

## Project-specific notes
<!-- Replace this section in each project: what the project is, the stack and versions,
     the commands that run the checks, the folder layout, and any extra rules. -->
