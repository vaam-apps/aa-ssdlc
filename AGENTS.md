# Agent guide: aa-ssdlc

`CLAUDE.md` is a symlink to this file. Edit `AGENTS.md` only.

This repository holds the AA-SSDLC agent skills, one folder each under `skills/`, in the
Agent Skills format. Other repositories install them with `npx skills add vaam-apps/aa-ssdlc`.
Its own docs are in `docs/`, one Diátaxis mode per page.

## Rules

1. The skills apply here too. Load `aa-ssdlc` before a change, and `aa-diataxis`,
   `aa-plain-language` and `aa-context-budget` before you write a page or a skill.
2. A skill is small: its `SKILL.md` stays within 150 lines, and its description says what it
   covers and when to load it. Detail goes in `references/`, loaded on demand.
3. Scripts use the Node standard library only. No dependency, no build step.
4. A skill restates a third-party framework in its own words and links to the source. It
   never copies the source text. Mark third-party facts *verified* (date, source) or
   *unverified*.
5. A change to a skill updates `docs/reference/skills.md` in the same pull request.

## Checks

These are what CI runs (`.github/workflows/check.yml`):

```sh
node tools/check-skills.mjs
node skills/aa-context-budget/scripts/context-budget.mjs --strict
node skills/aa-plain-language/scripts/prose-check.mjs --strict README.md AGENTS.md docs/*/*.md skills/*/SKILL.md skills/*/references/*.md
```

## Commits

Conventional Commits: `<type>[(scope)]: <description>`, the scope being the skill's name.
