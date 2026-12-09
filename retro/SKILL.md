---
name: retro
description: Investigate existing codebase quality and architecture, validate worthwhile improvements and present an interactive offline retrospective report.
---

# Retro

Establish or reuse intent, scope, authority and mode via orient (or equivalent checks). Read-only toward the project; no implementation or publication. Inline returns findings without files unless explicitly authorized; local/remote may generate a private temporary report. No remote writes without specific authority.

1. Scope investigation to the user's concerns or recent Git change hotspots. Read relevant project rules, architecture decisions, tests and callers. Use [investigation guidance](references/investigation.md) when needed. Inspect actual behavior, not just metrics; do not install analysis tools without authority.
2. Identify concrete friction, evidence, impact, proposed improvement, preserved contracts, acceptance checks, risk and dependencies. Distinguish proven defects from hypotheses; reject cosmetic churn and forced reuse. No findings is a valid outcome.
3. Ask review to independently challenge candidates against the exact snapshot, including legitimate differences, hidden consumers and existing decisions. If fresh review is unavailable, self-check and label it. Keep rejected/unconfirmed candidates separate from validated recommendations.
4. Present prioritized findings and limitations. When a report artifact is permitted, follow [report generation](references/report.md); use before/after diagrams grounded in source evidence, clearly marking proposed flows. If tooling is unavailable, return concise text and disclose it.
5. Use brainstorm for material decisions. After selection and explicit publication/transfer authority, use handoff for scoped issues or private local goals; otherwise stop at recommendations. Deduplicate existing issues before authorized creation. Route behavior-preserving changes to refactor, defects to debug/implement, new behavior to implement. Never infer execution or merge authority from reviewer validation.

No mandatory subagent, repository files, onboarding or ongoing debt database.
