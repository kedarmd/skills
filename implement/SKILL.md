---
name: implement
description: >-
  Own authorized engineering implementation from goal to verified delivery; compose focused discovery, debugging, review and verification.
---

# Implement

Apply the operating boundary below. Own the outcome, not just the plan.

1. Read the goal, project rules, current changes and relevant tests. Establish observable acceptance and preserved invariants; clarify only material uncertainty. Probe required runtime capabilities early using safe checks; missing capability blocks only dependent work.
2. Before adding or replacing substantive logic, invoke discover (or search existing capabilities, callers, tests and dependencies yourself). Choose reuse, composition, extension or justified new code. Skip ceremony for trivial edits. Keep evidence in working context.
3. Implement the smallest complete scoped solution in testable steps. Preserve user changes and a recoverable baseline. Add focused regression tests. Obtain authority before materially changing shared contracts, privacy, failure policy or scope. Remove superseded code only after checking actual consumers, dynamic/config/platform references, compatibility and replacement tests; retain uncertain consumers. No speculative abstractions or unrelated cleanup.
4. Use debug for meaningful failures and stalled review loops; otherwise reproduce, retry only with new evidence, reassess after two failed attempts, escalate by three or earlier for no progress/unsafe work, or two stagnant review cycles.
5. Use review on the actual diff; for substantial/high-risk work or requested independence, use fresh read-only context with original goal and exact snapshot, not your verdict. If unavailable, disclose self-review and trace affected paths, adverse states, duplication and scope. Resolve valid in-scope findings and repeat affected checks.
6. Use verify against original acceptance, preserved behavior and actual runtime, including mechanical collector when available and permitted. Without it, execute relevant checks directly; distinguish PASS, FAIL, BLOCKED, NOT RUN and AWAITING HUMAN ACCEPTANCE. Never weaken tests or substitute mocks for required runtime. Recheck stale evidence after changes. A green suite alone is not completion.
7. Deliver a scoped diff, actual evidence, limitations and necessary human acceptance. Update durable docs only for real changes. Commit only if authorized or established conventions allow; push/PR/merge require specific authority. Do not stop at a plan when execution is authorized and feasible.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.

For UI-affecting work, use verify for actual visual capture (or equivalent safe checks if unavailable). For authorized UI PRs, include captioned final screenshots and comparable before/after when available in a Visual changes section, using approved accessible attachments only. Check privacy, revision and accessibility; never invent URLs, widen access or commit screenshots solely for a PR. Disclose capture/publication limitations; mandatory acceptance remains required.
