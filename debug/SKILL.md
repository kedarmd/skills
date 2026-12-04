---
name: debug
description: >-
  Diagnose and fix reproducible bugs, failing tests, runtime errors or stalled implementations using evidence, targeted hypotheses and bounded retries; escalate meaningful blockers early.
---

# Debug

Understand expected vs observed behavior. Inspect relevant code, logs, tests and user changes; reproduce safely or explain why reproduction is unavailable. Identify pre-existing failures and protect the last known good behavior. If asked only to investigate, remain read-only.

1. Establish a minimal reproduction or reliable observation. Form a falsifiable hypothesis; trace the relevant path and gather evidence. Prefer a discriminating test over speculative edits.
2. Make the smallest authorized fix that addresses the cause, not just the symptom. Verify the reproduction and nearby regressions; remove temporary instrumentation and abandoned changes without touching unrelated work.
3. If unsuccessful, compare the result against the baseline. Retry only with new evidence or a materially different hypothesis. First meaningful failure: diagnose/retry. Second failed attempt at the same objective: reassess before another attempt. Third unsuccessful attempt: escalate. Escalate sooner if no new evidence, repeated regression, missing authority, unsafe workaround or material architectural choice. Two review/fix cycles with no meaningful improvement also require escalation. Distinct routine compiler/test errors and transient faults may be handled separately, with reasonable limits; do not disguise repeated attempts as new objectives.
4. Preserve accepted work before experiments; avoid destructive resets or broad rewrites. If a proposed replacement is worse, safely undo only your own changes. Keep independent authorized work moving when the blocked objective is separable.

When escalating, state the objective, attempts and evidence, current preserved state, remaining blocker, practical options and your recommendation. Distinguish proven root cause from hypothesis. When fixed, report the reproduction, change and verification; do not infer a fix merely because a build passes.

## Operating boundary

Resolve the mode from explicit user direction, the established session mode, an explicitly configured project default, then clear request intent; otherwise use inline. Ask only if an unresolved choice affects the work. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Remote mode alone does not grant permission to publish, push, edit tickets or merge; follow the user's specific authorization and project rules. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Keep the selected mode for the session (or explicitly configured project), inherit it in every delegation/handoff, and change it only on user instruction. Do not migrate, publish or delete prior artifacts on a mode change. No onboarding or session files are required.
