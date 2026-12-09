---
name: verify
description: >-
  Verify actual behavior, acceptance criteria, regression coverage and completion claims for local or remote engineering work; prepare targeted human acceptance when needed.
---

# Verify

Apply the operating boundary below.

Establish the agreed objective, expected behavior, scope, exact revision or local snapshot and applicable tests before checking. Inspect actual outputs, not just the implementer's summary. A build, tool success, generated payload or passing mocked test is not proof of an unrelated runtime requirement.

- For substantial work, map each material original acceptance criterion and preserved high-risk invariant to an observable outcome. Independently derive expected behaviour from the requirements, not the implementation's claims. Identify missing features even when every existing test passes.
- Challenge the evidence: could this check pass while the criterion is violated? Inspect fixture inputs, assertions, real boundary crossings and mocks. Choose a discriminating negative or end-to-end scenario for affected high-risk paths (for example delayed/reordered responses, partial failure, repeated operations, or scope changes). Test relevant state before and after the perturbation, not just success status. Reuse sufficient existing evidence; no mandatory new tests or exhaustive scenario matrix.
- Choose checks proportional to risk: targeted unit/integration tests, build/type/lint checks, runtime or end-to-end scenarios, compatibility and regressions. Verify removed code's replacement and relevant consumers. Avoid modifying tests or source during independent verification; report failures for the implementer.
- Run actual checks when authorized and supported. Use representative fixtures and reproduce reported failures. For UI/interactive/media behavior, inspect the running application or actual rendered output when available; automation does not establish subjective quality. Never claim human acceptance on the user's behalf.
- Record results per meaningful criterion, including those with no adequate evidence: PASS (observed evidence that establishes that criterion), FAIL, BLOCKED (missing access/capability), NOT RUN, or AWAITING HUMAN ACCEPTANCE. Distinguish automated, agent-observed and user-reported evidence. Note commands/scenario, relevant outputs and revision; do not fabricate logs or imply full coverage.
- If a check fails, isolate the observed problem, return actionable evidence to implement/debug and recheck affected behavior after changes. Respect bounded retries; escalate no-progress loops and material decisions. Do not silently narrow acceptance criteria or weaken tests.
- For human-only validation, provide concise reproducible launch/test instructions, expected results and focused feedback questions. If feedback reveals a regression, preserve the accepted baseline and treat it as an input to the same goal, not a new workflow.

For a material regression check, identify the actual wrong behavior the assertion would reject. Prefer a before-fails/after-passes reproduction or a safe disposable negative control when practical. For unchanged behavior, demonstrate that the preserved result still holds. For generated outputs, compare observable content to an independent expectation; existence, dimensions or containment alone do not establish correctness. For a changed shared hot path, use a representative workload and comparable baseline where feasible; otherwise report the performance gap.

Probe runtime capabilities before relying on them: distinguish configured, reachable and successfully exercised. At delivery include the mechanical collector's actual completion output (snapshot, per-check verdicts, exit codes where available) and private evidence reference or authorized sanitized excerpt, not merely a prose claim. If collector unavailable, say why. Keep semantic criteria, review and human acceptance separate.

Within authorized implementation, return actionable failures for automatic scoped repair and re-verification; when required checks pass, the primary agent proceeds to authorized delivery or required human acceptance. Standalone verification ends with evidence, not automatic fixes or publication. Compare evidence against the established intent, not just the implementation's own tests. If intent is missing, do not claim goal satisfaction. Report what is actually verified, residual limitations and whether the goal is ready for delivery or needs further work. No independent-review or acceptance claim without actual evidence. Use existing authorized artifacts for meaningful evidence; no mandatory session documents, remote writes or publication.

For substantial authorized verification, use the standalone [mechanical evidence collector](references/mechanical-checks.md) when Node.js and Git are available and temporary evidence is permitted. Collect real command results and check freshness before delivery; retain semantic acceptance and authority checks. If unavailable, use direct commands and explicitly report the limitation. Do not add task files in inline mode.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.

## UI visual evidence

For user-visible changes, automatically attempt proportionate capture of actual rendered UI using existing authorized tools. Prefer final screenshots, comparable before/after when readily feasible without disturbing user work, and relevant states/viewports or short motion recordings. Inspect for sensitive data, record snapshot and refresh stale captures. No new tooling solely for capture. Missing capture alone is not a blocker; required runtime/visual acceptance remains unverified if not exercised. Return evidence and limitations to implement; standalone verify never publishes.
