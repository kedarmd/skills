---
name: implement
description: >-
  Implement an authorized engineering goal from a direct request, handoff or existing issue; own scoped execution, debugging, review and verification, including safe cleanup and bounded retries.
---

# Implement

Own the outcome, not just the plan. Read the goal and applicable project instructions. Inspect the current tree/status, relevant code/tests and existing changes; use authorized issue or PR reads if relevant. No full-project onboarding. Clarify only uncertainty that materially affects correctness, scope or authority. If goal is discussion-only, do not edit.

## Execute

- Establish a proportional acceptance/verification target. For a small change, implement directly; for complex work, plan internally and split into independently testable steps. Preserve user changes; use a safe baseline before risky experiments, never destructive Git operations or unsolicited commits.
- Implement the simplest complete solution within scope. Reuse existing patterns; avoid hypothetical extensibility, duplicate implementations and dependencies without demonstrated need. Add focused tests or extend existing coverage where appropriate.
- When replacing code, verify the replacement then check references, dynamic registration, config/flags, external APIs, data/migrations, platform variants, build/CI and intentional fallbacks before removing obsolete code/dependencies. Remove safely within scope, retain uncertain consumers and report why. Do not undertake unrelated refactors. Remove temporary instrumentation and abandoned fixes.
- Use debug for meaningful failures if available; otherwise reproduce, hypothesize, make a targeted change and retest. Reassess after the second failed meaningful attempt on the same objective; escalate by the third unsuccessful attempt or earlier if no new evidence, unsafe workaround or material decision. Stop repeated review/fix loops after two cycles without meaningful improvement. Do not retry blindly or evade limits by renaming the problem. Continue independent work when safe.

## Review and verify

- Self-review the actual diff for correctness, regressions, scope, maintainability and safe removal. For substantial, high-risk or explicitly requested independent review, delegate to a fresh read-only reviewer with the original goal, exact revision/diff and mode, not your conclusions. Use review/verify skills if available; otherwise apply these contracts. If independent delegation is unavailable, report self-review as such; do not claim independence or waive a required gate.
- Validate findings against the code; resolve valid in-scope blockers automatically, then re-review affected changes and re-run relevant tests. Escalate architectural/scope changes, disputed material trade-offs or stalled progress. Do not simply forward routine findings to the user.
- Run relevant build/type/lint/test checks and actual runtime verification where needed; use the verify contract. Tests must exercise actual behavior where feasible; do not weaken assertions to pass. Separate new/pre-existing failures, not-run checks, unavailable capabilities and required user acceptance.

## Deliver

Update existing project documentation only if the real change warrants it (e.g. an approved architecture decision). No persistent task/session files. Leave a clean, reviewable scoped diff and preserve unrelated work. Deliver in the chosen mode; publication, commit and merge permissions are distinct. Commit only when authorized by the request or established project conventions; push/PR/issue mutations require scoped authorization. Never merge unless explicitly authorized.

Report the implemented outcome, relevant verification evidence, limitations and any needed manual acceptance. Completion means the agreed goal is satisfied with adequate evidence; otherwise say partial/blocked/awaiting acceptance. Do not stop at a plan when implementation is authorized and feasible.

## Operating boundary

Resolve the mode from explicit user direction, the established session mode, an explicitly configured project default, then clear request intent; otherwise use inline. Ask only if an unresolved choice affects the work. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Remote mode alone does not grant permission to publish, push, edit tickets or merge; follow the user's specific authorization and project rules. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Keep the selected mode for the session (or explicitly configured project), inherit it in every delegation/handoff, and change it only on user instruction. Do not migrate, publish or delete prior artifacts on a mode change. No onboarding or session files are required.
