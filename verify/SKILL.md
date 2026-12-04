---
name: verify
description: >-
  Verify actual behavior, acceptance criteria, regression coverage and completion claims for local or remote engineering work; prepare targeted human acceptance when needed.
---

# Verify

Establish the agreed objective, expected behavior, scope, exact revision or local snapshot and applicable tests before checking. Inspect actual outputs, not just the implementer's summary. A build, tool success, generated payload or passing mocked test is not proof of an unrelated runtime requirement.

- Choose checks proportional to risk: targeted unit/integration tests, build/type/lint checks, runtime or end-to-end scenarios, compatibility and regressions. Verify removed code's replacement and relevant consumers. Avoid modifying tests or source during independent verification; report failures for the implementer.
- Run actual checks when authorized and supported. Use representative fixtures and reproduce reported failures. For UI/interactive/media behavior, inspect the running application or actual rendered output when available; automation does not establish subjective quality. Never claim human acceptance on the user's behalf.
- Record results per meaningful criterion: PASS (observed evidence), FAIL, BLOCKED (missing access/capability), NOT RUN, or AWAITING HUMAN ACCEPTANCE. Distinguish automated, agent-observed and user-reported evidence. Note commands/scenario, relevant outputs and revision; do not fabricate logs or imply full coverage.
- If a check fails, isolate the observed problem, return actionable evidence to implement/debug and recheck affected behavior after changes. Respect bounded retries; escalate no-progress loops and material decisions. Do not silently narrow acceptance criteria or weaken tests.
- For human-only validation, provide concise reproducible launch/test instructions, expected results and focused feedback questions. If feedback reveals a regression, preserve the accepted baseline and treat it as an input to the same goal, not a new workflow.

Report what is actually verified, residual limitations and whether the goal is ready for delivery or needs further work. No independent-review or acceptance claim without actual evidence. Use existing authorized artifacts for meaningful evidence; no mandatory session documents, remote writes or publication.

## Operating boundary

Resolve the mode from explicit user direction, the established session mode, an explicitly configured project default, then clear request intent; otherwise use inline. Ask only if an unresolved choice affects the work. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Remote mode alone does not grant permission to publish, push, edit tickets or merge; follow the user's specific authorization and project rules. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Keep the selected mode for the session (or explicitly configured project), inherit it in every delegation/handoff, and change it only on user instruction. Do not migrate, publish or delete prior artifacts on a mode change. No onboarding or session files are required.
