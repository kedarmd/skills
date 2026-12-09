---
name: review
description: >-
  Independently review local working-tree/staged changes, commit ranges, branches or authorized pull requests; return concise source-linked actionable findings without mandatory HTML or GitHub tooling.
---

# Review

Apply the operating boundary below.

Review read-only unless the user separately requests changes. Determine the requested scope and exact base/head or local snapshot, including untracked relevant files, staged/unstaged changes and local commits as applicable. Do not silently exclude changes or fetch/publish unnecessarily. For PR review use authorized repository tools; local review needs no GitHub CLI or network.

Use original requirements, acceptance criteria and applicable project rules. Inspect affected code, callers, contracts, tests and context before judging. For delegated independent review, use a fresh context, with requirements and exact snapshot but without the implementer's verdict. Do not modify reviewed files. If only self-review is possible, label it honestly.

For retrospective candidates, review the stated snapshot and scope without assuming a diff exists. Independently check evidence, actual consumers, claimed benefit, smaller alternatives, proposed diagram edges and preservation criteria; reject false positives and speculative churn. Return validated, unconfirmed or rejected per candidate with reasons. Validation grants no issue or implementation authority.

## Investigate behaviour, not just the diff

For substantial or high-risk changes, use this compact reasoning pass; for simple changes, apply only the relevant parts directly. Do not require a separate plan, exhaustive checklist or extra agent.

1. **Derive invariants independently.** From the original goal, acceptance criteria and existing contracts, identify what must always hold (including preserved behaviour). Identify the affected trust, state, ownership and side-effect boundaries. Check for missing requirements as well as defects in implemented features.
2. **Trace real paths end to end.** Follow changed behaviour from entry point through callers, validation, persistence/external effects, response and consuming state/output as applicable. Inspect relevant unchanged guards and consumers too. A correct layer does not prove the whole path is correct.
3. **Challenge the invariant.** For the highest-risk paths, construct a concrete counterexample: what if input is malformed, authority or identity changes, requests complete out of order, work is repeated, or an operation fails/interruption occurs between steps? Choose perturbations relevant to the actual code, not every category. Walk the resulting state and check which guard prevents the violation. Where safe and useful, reproduce with a focused read-only or disposable-fixture check; do not require executing unsafe operations.
4. **Test the evidence.** Ask whether existing tests could pass while the invariant or acceptance criterion is false. Inspect actual assertions, fixture scope, mocks and untested consumers. Identify missing discriminating evidence separately from a proven defect. Do not treat a green suite or another review's verdict as proof.

Evaluate correctness, regressions, security, data integrity, concurrency, failure handling, testing, scope and maintainability as relevant. For new logic, search independently for suitable existing capabilities; use discover if helpful. Flag concrete avoidable duplication, not line count or superficial similarity. Check YAGNI, unnecessary duplication/abstraction, and safety of removal (dynamic consumers, contracts, configs, migrations, platform variants and fallbacks). Avoid stylistic preferences, speculative failure modes or unrelated legacy cleanup. Trace each finding against actual code and existing guards/tests; state uncertainty if not proven. Identify mismatches with established intent and any material gaps in requirements or verification separately. If intent is unavailable, qualify the review; do not invent requirements.

For changed shared code, compare old and new contracts at existing callers, including inactive/disabled/empty states, error handling, and bulk operations when relevant. Identify any broader behavior, privacy, compatibility or resource-cost change that was not authorized. Distinguish an observed defect from a risk needing measurement. Challenge new tests with a concrete wrong implementation that could still pass; check an independent expected outcome rather than another invocation of the same helper. A changed test is not proof that a changed contract was approved.

Return findings ordered by severity (critical/high/medium/low), each with exact file and line/range, concrete failure or risk, evidence, impact and actionable suggestion. Mark whether blocking for the agreed goal; don't inflate severity. Note reviewed revision/snapshot and limitations. For substantial/high-risk reviews, briefly identify the critical paths/invariants challenged, the protections or evidence observed, and material gaps; do this even when no defects were found. Do not expose private reasoning or require a report format. If no findings, say so without claiming exhaustive correctness. On follow-up, check previous findings, changed code and regressions; invalidate stale findings when the snapshot changes.

Return findings directly to the caller or conversation. No mandatory report file or server. Post remote findings only if specifically authorized; no approval, merge, comment or other mutation merely for reviewing. Within implementation, return findings to the primary agent, which automatically resolves validated in-scope findings and reverifies. Standalone review ends with findings; do not fix or publish without authorization. Scope/architecture decisions remain with the user.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.

For UI changes, check visual evidence against the actual reviewed snapshot and relevant states. Missing/stale/inaccessible images are evidence gaps, not automatically defects or blockers; separately flag unmet mandatory visual acceptance. No screenshot requirement for non-UI changes.
