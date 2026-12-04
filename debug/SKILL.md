---
name: debug
description: >-
  Diagnose and fix reproducible bugs, failing tests, runtime errors or stalled implementations using evidence, targeted hypotheses and bounded retries; escalate meaningful blockers early.
---

# Debug

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Understand expected vs observed behavior. Inspect relevant code, logs, tests and user changes; reproduce safely or explain why reproduction is unavailable. Identify pre-existing failures and protect the last known good behavior. If asked only to investigate, remain read-only.

1. Establish a minimal reproduction or reliable observation. Form a falsifiable hypothesis; trace the relevant path and gather evidence. Prefer a discriminating test over speculative edits.
2. Make the smallest authorized fix that restores the intended behavior and addresses the cause, not just the symptom. Do not change the goal to make the failure disappear. Verify the reproduction and nearby regressions; remove temporary instrumentation and abandoned changes without touching unrelated work.
3. If unsuccessful, compare the result against the baseline. Retry only with new evidence or a materially different hypothesis. First meaningful failure: diagnose/retry. Second failed attempt at the same objective: reassess before another attempt. Third unsuccessful attempt: escalate. Escalate sooner if no new evidence, repeated regression, missing authority, unsafe workaround or material architectural choice. Two review/fix cycles with no meaningful improvement also require escalation. Distinct routine compiler/test errors and transient faults may be handled separately, with reasonable limits; do not disguise repeated attempts as new objectives.
4. Preserve accepted work before experiments; avoid destructive resets or broad rewrites. If a proposed replacement is worse, safely undo only your own changes. Keep independent authorized work moving when the blocked objective is separable.

When escalating, state the objective, attempts and evidence, current preserved state, remaining blocker, practical options and your recommendation. Distinguish proven root cause from hypothesis. When fixed, report the reproduction, change and verification; do not infer a fix merely because a build passes.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
