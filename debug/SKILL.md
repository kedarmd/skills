---
name: debug
description: >-
  Diagnose and fix reproducible bugs, failing tests, runtime errors or stalled implementations using evidence, targeted hypotheses and bounded retries; escalate meaningful blockers early.
---

# Debug

Apply the operating boundary below.

Understand expected vs observed behavior. Inspect relevant code, logs, tests and user changes; reproduce safely or explain why reproduction is unavailable. Identify pre-existing failures and protect the last known good behavior. If asked only to investigate, remain read-only.

1. Establish a minimal reproduction or reliable observation. Form a falsifiable hypothesis; trace the relevant path and gather evidence. Prefer a discriminating test over speculative edits.
2. Make the smallest authorized fix that restores the intended behavior and addresses the cause, not just the symptom. Do not change the goal to make the failure disappear. Verify the reproduction and nearby regressions; remove temporary instrumentation and abandoned changes without touching unrelated work.
3. If unsuccessful, compare the result against the baseline. Retry only with new evidence or a materially different hypothesis. First meaningful failure: diagnose/retry. Second failed attempt at the same objective: reassess before another attempt. Third unsuccessful attempt: escalate. Escalate sooner if no new evidence, repeated regression, missing authority, unsafe workaround or material architectural choice. Two review/fix cycles with no meaningful improvement also require escalation. Distinct routine compiler/test errors and transient faults may be handled separately, with reasonable limits; do not disguise repeated attempts as new objectives.
4. Preserve accepted work before experiments; avoid destructive resets or broad rewrites. If a proposed replacement is worse, safely undo only your own changes. Keep independent authorized work moving when the blocked objective is separable.

For repeated meaningful failures on a substantial objective, use [the retry ledger](references/retry-ledger.md) when temporary evidence is permitted and Node is available. Keep the same objective identifier through delegation and retries; consult the ledger before another attempt. Do not reset it to avoid escalation. The ledger counts explicitly recorded outcomes; it does not infer hypothesis quality or control an unrestricted agent. Inline or unavailable-tool fallback: retain the counts in working context and disclose limitations.

Within authorized implementation, return reproduction, result and remaining checks to the primary agent; it automatically resumes affected review and verification after a fix. Standalone investigation returns evidence without automatically modifying code. When escalating, state the objective, attempts and evidence, current preserved state, remaining blocker, practical options and your recommendation. Distinguish proven root cause from hypothesis. When fixed, report the reproduction, change and verification; do not infer a fix merely because a build passes.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.
