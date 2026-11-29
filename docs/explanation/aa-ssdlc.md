# Why AA-SSDLC works this way

With agents, work rarely follows a fixed order of phases. AA-SSDLC accepts that. It sets
gates that a change must pass before it merges, and leaves the order of work to the agents.
It puts people where only people can decide: the goals, the hard-to-reverse choices and the
final review.

```mermaid
sequenceDiagram
  participant H as Human
  participant A as Agent
  participant R as Repository and CI
  H->>A: Intent
  A->>R: Change record with proposed KPIs and threat note
  H->>R: Approves the KPIs and any ADR
  A->>R: Guardrail pull request, failing without the change
  H->>R: Reviews and merges the guardrails
  loop Any number of times
    A->>A: Spike and implement
    A->>R: Push
    R-->>A: A guardrail fails
  end
  R->>H: Every check passes, with evidence and the risk tier
  H->>R: Validates, or policy merges a low-tier change
  R-->>H: KPI values after the release, for the next intent
```

```mermaid
stateDiagram-v2
  [*] --> Intent
  Intent --> KPIsApproved: a human approves the targets
  KPIsApproved --> GuardrailsMerged: a human reviews the guardrail pull request
  GuardrailsMerged --> Building
  Building --> Building: spike and implement
  Building --> Evidence: every check passes
  Building --> GuardrailsMerged: refused, the implementation changed a guardrail
  Evidence --> Validated: the reviewer of the risk tier accepts
  Evidence --> Building: the reviewer rejects
  Validated --> Measured: KPI values after the release
  Measured --> Intent
```

## Gates instead of phases

A phase model says what to do next. Agents ignore it: they spike before the goals are clear
and find a goal halfway through the build. A gate says what must be true before a merge, and
that is something CI can check. So the gates are the fixed part, and the order of work is free.

## Why guardrails come first, and apart

An agent that writes both the test and the code can make both agree, right or wrong. The
guardrail pull request breaks that loop. A person reviews the checks before the code exists,
and the code cannot change them. A measured target also invites gaming, so each KPI has a
counter-measure that must not get worse.

## Why roles are not agents

Many frameworks give agents personas: an analyst, an architect, a developer. With frontier
models, a persona adds little, and the OpenSSF guide for AI code assistants does not
recommend one either. AA-SSDLC splits the work by decision instead. People own the targets,
the hard choices and the review. Agents own the rest, and record what they decided.

## Why the docs rules are this strict

Agents read every word of AGENTS.md on every turn and follow it. A 2026 study found that
generated context files lowered success and raised cost. Models also write dense text when
nobody stops them. So the skills set a word budget, one Diátaxis mode per page, and plain
language with a checker. Architecture uses arc42 and C4, and decisions use MADR. These
templates are well known, so a reader meets the same shape in every repository.

## Sources

- [Diátaxis](https://diataxis.fr/), Daniele Procida
- [Google developer documentation style guide](https://developers.google.com/style)
- [arc42](https://arc42.org/), [C4 model](https://c4model.com/), [MADR](https://adr.github.io/madr/)
- [OpenSSF security-focused guide for AI code assistant instructions](https://best.openssf.org/Security-Focused-Guide-for-AI-Code-Assistant-Instructions)
- [Evaluating AGENTS.md](https://arxiv.org/abs/2602.11988), Gloaguen and others, 2026
- [NIST SP 800-218A](https://csrc.nist.gov/pubs/sp/800/218/a/final), the secure development profile for generative AI
