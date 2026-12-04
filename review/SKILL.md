---
name: review
description: >-
  Independently review local working-tree/staged changes, commit ranges, branches or authorized pull requests; return concise source-linked actionable findings without mandatory HTML or GitHub tooling.
---

# Review

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Review read-only unless the user separately requests changes. Determine the requested scope and exact base/head or local snapshot, including untracked relevant files, staged/unstaged changes and local commits as applicable. Do not silently exclude changes or fetch/publish unnecessarily. For PR review use authorized repository tools; local review needs no GitHub CLI or network.

Use original requirements, acceptance criteria and applicable project rules. Inspect affected code, callers, contracts, tests and context before judging. For delegated independent review, use a fresh context, with requirements and exact snapshot but without the implementer's verdict. Do not modify reviewed files. If only self-review is possible, label it honestly.

Evaluate correctness, regressions, security, data integrity, concurrency, failure handling, testing, scope and maintainability as relevant. Check YAGNI, unnecessary duplication/abstraction, and safety of removal (dynamic consumers, contracts, configs, migrations, platform variants and fallbacks). Avoid stylistic preferences, speculative failure modes or unrelated legacy cleanup. Trace each finding against actual code and existing guards/tests; state uncertainty if not proven. Identify mismatches with established intent and any material gaps in requirements or verification separately. If intent is unavailable, qualify the review; do not invent requirements.

Return findings ordered by severity (critical/high/medium/low), each with exact file and line/range, concrete failure or risk, evidence, impact and actionable suggestion. Mark whether blocking for the agreed goal; don't inflate severity. Note reviewed revision/snapshot and limitations. If no findings, say so without claiming exhaustive correctness. On follow-up, check previous findings, changed code and regressions; invalidate stale findings when the snapshot changes.

Return findings directly to the caller or conversation. No mandatory report file or server. Post remote findings only if specifically authorized; no approval, merge, comment or other mutation merely for reviewing. The implementer should resolve validated in-scope findings and reverify; scope/architecture decisions remain with the user.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
