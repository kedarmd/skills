---
name: review
description: >-
  Independently review local working-tree/staged changes, commit ranges, branches or authorized pull requests; return concise source-linked actionable findings without mandatory HTML or GitHub tooling.
---

# Review

Review read-only unless the user separately requests changes. Determine the requested scope and exact base/head or local snapshot, including untracked relevant files, staged/unstaged changes and local commits as applicable. Do not silently exclude changes or fetch/publish unnecessarily. For PR review use authorized repository tools; local review needs no GitHub CLI or network.

Use original requirements, acceptance criteria and applicable project rules. Inspect affected code, callers, contracts, tests and context before judging. For delegated independent review, use a fresh context, with requirements and exact snapshot but without the implementer's verdict. Do not modify reviewed files. If only self-review is possible, label it honestly.

Evaluate correctness, regressions, security, data integrity, concurrency, failure handling, testing, scope and maintainability as relevant. Check YAGNI, unnecessary duplication/abstraction, and safety of removal (dynamic consumers, contracts, configs, migrations, platform variants and fallbacks). Avoid stylistic preferences, speculative failure modes or unrelated legacy cleanup. Trace each finding against actual code and existing guards/tests; state uncertainty if not proven. Identify any material gaps in requirements or verification separately.

Return findings ordered by severity (critical/high/medium/low), each with exact file and line/range, concrete failure or risk, evidence, impact and actionable suggestion. Mark whether blocking for the agreed goal; don't inflate severity. Note reviewed revision/snapshot and limitations. If no findings, say so without claiming exhaustive correctness. On follow-up, check previous findings, changed code and regressions; invalidate stale findings when the snapshot changes.

Return findings directly to the caller or conversation. No mandatory report file or server. Post remote findings only if specifically authorized; no approval, merge, comment or other mutation merely for reviewing. The implementer should resolve validated in-scope findings and reverify; scope/architecture decisions remain with the user.

## Operating boundary

Resolve the mode from explicit user direction, the established session mode, an explicitly configured project default, then clear request intent; otherwise use inline. Ask only if an unresolved choice affects the work. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Remote mode alone does not grant permission to publish, push, edit tickets or merge; follow the user's specific authorization and project rules. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Keep the selected mode for the session (or explicitly configured project), inherit it in every delegation/handoff, and change it only on user instruction. Do not migrate, publish or delete prior artifacts on a mode change. No onboarding or session files are required.
