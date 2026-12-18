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
| [`aa-diataxis`](../../skills/aa-diataxis/SKILL.md) | The four modes, the docs layout, signs of a mixed page, gaps when restructuring | `references/` (one file per mode) |
| [`aa-plain-language`](../../skills/aa-plain-language/SKILL.md) | Writing rules, the cutting pass, and which text must pass the checker | `references/word-list.md`, `scripts/prose-check.mjs` |
| [`aa-context-budget`](../../skills/aa-context-budget/SKILL.md) | The budget of AGENTS.md and of skills | `scripts/context-budget.mjs` |
| [`aa-arc42`](../../skills/aa-arc42/SKILL.md) | arc42, one file per section, with its mode and diagram; mapping to a repository's own file names | None |
| [`aa-c4`](../../skills/aa-c4/SKILL.md) | C4 diagrams in Mermaid; the sequence and state pair for processes | None |
| [`aa-madr`](../../skills/aa-madr/SKILL.md) | Short, decision-first ADRs in MADR 4 with a word budget, who accepts them, how to change one, mapping to a repository's own template | `assets/adr.md`, `scripts/adr-budget.mjs` |
| [`aa-docs-revamp`](../../skills/aa-docs-revamp/SKILL.md) | The procedure to revamp an existing repository's docs: pull request check, inventory, target map, restructure, guardrails, report | None |

## Architecture

| Skill | Covers | Files beside `SKILL.md` |
|---|---|---|
| [`aa-hexagonal`](../../skills/aa-hexagonal/SKILL.md) | Ports, facades over cache/CPU/GPU adapters, builders, conformance testkits, the three lanes and the frame budget; twenty rules with their checks | `references/` (rules, checks, rust, testkit, typescript, kotlin-swift, lanes, migrate), `scripts/rings.mjs` |

## Scripts

All scripts use the Node standard library only.

| Script | Arguments | Exit code 1 when |
|---|---|---|
| `prose-check.mjs` | `[--max-words N] [--vocab FILE]... [--strict] [--diff REF] [--summary] [--no-passive] [--show-full] FILE...` | Under `--strict`: a sentence over N words (default 25), or a word from a vocabulary's "Not" column |
| `context-budget.mjs` | `[--max N] [--strict] [--allow-prefix P]... [FILE...]` | A file is over N words (default 400); under `--strict`, also a line that looks like evidence |
| `adr-budget.mjs` | `[--max N] [--soft N] FILE...` | An ADR file is over N words (default 350; `--soft`, default 250, only labels it `long`) |
| `rings.mjs` | `[--key K] [--allow RING=A,B]... [--deny RING=CRATE,..]...`, `cargo metadata` JSON on stdin | A crate has no ring, reaches a ring it may not, or holds a crate its ring denies |
| `tools/check-skills.mjs` | None; run from the repository root | A skill breaks the format or the budget of 150 lines, or a link is broken |

`prose-check.mjs --diff REF` checks only the paragraphs that overlap lines changed since `REF`
(`git diff -U0`). It skips a paragraph that matches one of any `.md` file at `REF`, ignoring link
targets and whitespace. That is moved text, or text whose links changed. A file new
since `REF` is checked paragraph by paragraph the same way. `--summary` prints one line per
file. `--no-passive` drops the passive-voice advisories. `--show-full` prints a long sentence
whole, with its code. A sentence where code spans, `path:line` citations and URLs are at
least half of the words is exempt from the length rule only. In CI, run
`prose-check.mjs --strict --diff origin/main <changed files>` as a ratchet.

`context-budget.mjs` does not report decision and standard ids as tickets: `ADR`, `AD`, `RFC`,
`ISO`, `CVE`, `GHSA`, `SP` and `UTF`. `--allow-prefix P`, repeatable, exempts more.
