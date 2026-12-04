---
name: verify
description: >-
  Verify actual behavior, acceptance criteria, regression coverage and completion claims for local or remote engineering work; prepare targeted human acceptance when needed.
---

# Verify

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Establish the agreed objective, expected behavior, scope, exact revision or local snapshot and applicable tests before checking. Inspect actual outputs, not just the implementer's summary. A build, tool success, generated payload or passing mocked test is not proof of an unrelated runtime requirement.

- Choose checks proportional to risk: targeted unit/integration tests, build/type/lint checks, runtime or end-to-end scenarios, compatibility and regressions. Verify removed code's replacement and relevant consumers. Avoid modifying tests or source during independent verification; report failures for the implementer.
- Run actual checks when authorized and supported. Use representative fixtures and reproduce reported failures. For UI/interactive/media behavior, inspect the running application or actual rendered output when available; automation does not establish subjective quality. Never claim human acceptance on the user's behalf.
- Record results per meaningful criterion: PASS (observed evidence), FAIL, BLOCKED (missing access/capability), NOT RUN, or AWAITING HUMAN ACCEPTANCE. Distinguish automated, agent-observed and user-reported evidence. Note commands/scenario, relevant outputs and revision; do not fabricate logs or imply full coverage.
- If a check fails, isolate the observed problem, return actionable evidence to implement/debug and recheck affected behavior after changes. Respect bounded retries; escalate no-progress loops and material decisions. Do not silently narrow acceptance criteria or weaken tests.
- For human-only validation, provide concise reproducible launch/test instructions, expected results and focused feedback questions. If feedback reveals a regression, preserve the accepted baseline and treat it as an input to the same goal, not a new workflow.

Compare evidence against the established intent, not just the implementation's own tests. If intent is missing, do not claim goal satisfaction. Report what is actually verified, residual limitations and whether the goal is ready for delivery or needs further work. No independent-review or acceptance claim without actual evidence. Use existing authorized artifacts for meaningful evidence; no mandatory session documents, remote writes or publication.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
