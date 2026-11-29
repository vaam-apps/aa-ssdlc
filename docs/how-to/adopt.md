# Adopt AA-SSDLC in a repository

To adopt AA-SSDLC, you need Node 20 or later and write access to the repository.

1. Install the skills for the agents you use:

   ```sh
   npx skills add vaam-apps/aa-ssdlc -a claude-code -a codex -a opencode
   ```

   To install some skills only, name each with `-s`, for example `-s aa-diataxis -s aa-madr`.
2. Commit `skills-lock.json` and the installed skill folders. The lock pins the version.
3. Paste the snippet from `skills/aa-ssdlc/assets/AGENTS.snippet.md` into `AGENTS.md`. If the
   repository has no `AGENTS.md`, create one, and make `CLAUDE.md` a symlink to it.
4. Move out of `AGENTS.md` what the `aa-context-budget` skill lists under "What moves out".
5. Add the checks to CI:

   ```sh
   node .agents/skills/aa-context-budget/scripts/context-budget.mjs --strict
   node .agents/skills/aa-plain-language/scripts/prose-check.mjs --strict --diff origin/main <changed .md files>
   ```

   The second line checks only the paragraphs a change touches, so untouched pages never fail.
   It reads the base branch, so check out with `fetch-depth: 0`. A docs script that lists the
   changed files from commits must run after you commit.
   Adjust the path if your agent installs skills somewhere else.
6. Put tests, CI configuration and lint configuration under `CODEOWNERS`, as the
   `aa-guardrails` skill says.

To check it worked, ask an agent to start a small change. It loads `aa-ssdlc` and opens a
change record before it writes code.

To update the skills later, run `npx skills update`, then review the diff of the skill
folders like any other code.

Related: [the skills](../reference/skills.md), [why AA-SSDLC works this way](../explanation/aa-ssdlc.md).
