# Skills reference

Each skill is a folder under `skills/` in the [Agent Skills](https://agentskills.io/) format.
An agent loads a skill's description always and its body on demand.

## Lifecycle

| Skill | Covers | Files beside `SKILL.md` |
|---|---|---|
| [`aa-ssdlc`](../../skills/aa-ssdlc/SKILL.md) | The five gates, who decides, the risk tiers, which skill to load | `assets/AGENTS.snippet.md` |
| [`aa-change-record`](../../skills/aa-change-record/SKILL.md) | The record of one change, and what moves into the docs | `assets/change-record.md` |
| [`aa-kpis`](../../skills/aa-kpis/SKILL.md) | Business and quality KPIs with baselines and counter-measures | None |
| [`aa-guardrails`](../../skills/aa-guardrails/SKILL.md) | Tests and checks first, protected, never weakened; new dependencies | None |
| [`aa-threat-note`](../../skills/aa-threat-note/SKILL.md) | A short threat model with STRIDE and AI threats; the risk tier | None |

## Documentation

| Skill | Covers | Files beside `SKILL.md` |
|---|---|---|
| [`aa-diataxis`](../../skills/aa-diataxis/SKILL.md) | The four modes, the docs layout, signs of a mixed page | `references/` (one file per mode) |
| [`aa-plain-language`](../../skills/aa-plain-language/SKILL.md) | Writing rules and the cutting pass | `references/word-list.md`, `scripts/prose-check.mjs` |
| [`aa-context-budget`](../../skills/aa-context-budget/SKILL.md) | The budget of AGENTS.md and of skills | `scripts/context-budget.mjs` |
| [`aa-arc42`](../../skills/aa-arc42/SKILL.md) | arc42, one file per section, with its mode and diagram | None |
| [`aa-c4`](../../skills/aa-c4/SKILL.md) | C4 diagrams in Mermaid; the sequence and state pair for processes | None |
| [`aa-madr`](../../skills/aa-madr/SKILL.md) | ADRs in MADR 4, who accepts them, how to change one | `assets/adr.md` |

## Scripts

All scripts use the Node standard library only.

| Script | Arguments | Exit code 1 when |
|---|---|---|
| `prose-check.mjs` | `[--max-words N] [--vocab FILE]... [--strict] FILE...` | Under `--strict`: a sentence over N words (default 25), or a word from a vocabulary's "Not" column |
| `context-budget.mjs` | `[--max N] [--strict] [FILE...]` | A file is over N words (default 400); under `--strict`, also a line that looks like evidence |
| `tools/check-skills.mjs` | None; run from the repository root | A skill breaks the format or the budget of 150 lines, or a link is broken |
