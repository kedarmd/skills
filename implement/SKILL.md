---
name: implement
description: >-
  Implement an authorized engineering goal from a direct request, handoff or existing issue; own scoped execution, debugging, review and verification, including safe cleanup and bounded retries.
---

# Implement

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Own the outcome, not just the plan. Automatically compose review, verify and debug as needed; do not wait for the user to invoke them. The primary agent owns the loop even when work is delegated. Read the goal and applicable project instructions. Inspect the current tree/status, relevant code/tests and existing changes; use authorized issue or PR reads if relevant. No full-project onboarding. Clarify only uncertainty that materially affects correctness, scope or authority. If goal is discussion-only, do not edit.

## Execute

- Establish a proportional acceptance/verification target. For substantial or high-risk work, identify critical invariants, preserved behaviour, affected boundaries and discriminating evidence before editing; keep this in working context, not a mandatory artifact or approval gate. Include adverse scenarios where relevant. For a small change, implement directly; for complex work, plan internally and split into independently testable steps. Preserve user changes; use a safe baseline before risky experiments, never destructive Git operations or unsolicited commits.
- Implement the simplest complete solution within scope. Reuse existing patterns; avoid hypothetical extensibility, duplicate implementations and dependencies without demonstrated need. Add focused tests or extend existing coverage where appropriate.
- When replacing code, verify the replacement then check references, dynamic registration, config/flags, external APIs, data/migrations, platform variants, build/CI and intentional fallbacks before removing obsolete code/dependencies. Remove safely within scope, retain uncertain consumers and report why. Do not undertake unrelated refactors. Remove temporary instrumentation and abandoned fixes.
- Use debug for meaningful failures if available; otherwise reproduce, hypothesize, make a targeted change and retest. Reassess after the second failed meaningful attempt on the same objective; escalate by the third unsuccessful attempt or earlier if no new evidence, unsafe workaround or material decision. Stop repeated review/fix loops after two cycles without meaningful improvement. Do not retry blindly or evade limits by renaming the problem. Continue independent work when safe.

### Boundary and capability checks

Before consequential edits, inventory affected entry points, shared consumers, established behavior and required runtime capabilities using existing project commands and read-only discovery. Compare a narrow fix with any broader architectural alternative. Prefer the narrowest solution that satisfies the actual goal; if shared behavior, public contracts, data exposure or failure policy would materially change outside agreed scope, obtain authority before making that change. A generalization is not automatically authorized.

Probe required runtime dependencies early using safe, representative checks (actual availability, not merely a configured name). Missing capability blocks only dependent acceptance criteria; continue independent authorized work. Do not weaken security or replace a required live check with a mock.

Before delivery compare the actual changed files and consumers with the intended scope. For changed shared behavior, test at least one unaffected consumer or preserved invariant and, where relevant, the affected workload's performance. Report unexplained changes and limitations. No mandatory new project artifacts.

## Review and verify

- Self-review the actual diff for correctness, regressions, scope, maintainability and safe removal. For substantial, high-risk or explicitly requested independent review, delegate to a fresh read-only reviewer with the original goal, exact revision/diff and mode, not your conclusions. Use review/verify skills if available; otherwise independently derive invariants, trace affected paths end to end, challenge them with relevant adverse states and assess whether tests could pass despite a violation. Do not give independent reviewers your conclusions or preselect only successful evidence. If independent delegation is unavailable, report self-review as such; do not claim independence or waive a required gate.
- Validate findings against the code; resolve valid in-scope blockers automatically, then re-review affected changes and re-run relevant tests. Escalate architectural/scope changes, disputed material trade-offs or stalled progress. Reorient before changing the agreed objective or authority; do not substitute a weaker goal. Do not simply forward routine findings to the user.
- Automatically invoke verify (or apply its contract) and run relevant build/type/lint/test checks and actual runtime verification where needed. Failed checks trigger scoped debugging and repair, followed by affected review and verification, within established retry boundaries. Tests must exercise actual behavior where feasible; do not weaken assertions to pass. Reconcile evidence against every material original criterion, including missing features and high-risk negative paths. A green suite or no review findings is not by itself a delivery gate pass. Unmet or inadequately evidenced mandatory criteria remain partial/blocked/awaiting acceptance as appropriate. Separate new/pre-existing failures, not-run checks, unavailable capabilities and required user acceptance.

For substantial work, use the verify skill's executable evidence collector when installed and permitted by the operating mode. A stale, missing or failed required mechanical check cannot establish completion; the collector does not replace semantic review or user acceptance. Standalone fallback remains direct execution and honest evidence.

## Deliver

Update existing project documentation only if the real change warrants it (e.g. an approved architecture decision). No persistent task/session files. Leave a clean, reviewable scoped diff and preserve unrelated work. Deliver in the chosen mode; publication, commit and merge permissions are distinct. Commit only when authorized by the request or established project conventions; push/PR/issue mutations require scoped authorization. Never merge unless explicitly authorized.

Report the implemented outcome, relevant verification evidence, limitations and any needed manual acceptance. Completion means the agreed goal is satisfied with adequate evidence; otherwise say partial/blocked/awaiting acceptance. Do not stop at a plan when implementation is authorized and feasible.

## Automatic transitions and ownership

The primary agent owns the authorized outcome, not just the invoked skill. Automatically compose the next applicable skill when the goal requires it; load its instructions or delegate when supported, otherwise apply equivalent behavior directly. Do not require user-invoked commands, routine approvals, new sessions or handoff artifacts between steps. Standalone requests (including review-only, investigation-only, verification-only and handoff-only) end at their requested outcome. Do not widen authority just because another skill would normally follow.

After brainstorming, distinguish agreement with an idea from permission to execute. When implementation is authorized, including advance conditional authorization whose condition is satisfied, refresh orientation and proceed automatically. If discussion alone was requested, return the agreed direction and await authorization. Transfer only when necessary and authorized in the established mode. If an authorized receiving agent is available with workspace access, continue automatically; otherwise return the handoff reference and next instruction and disclose the boundary. Do not claim execution or launch concurrent agents against the same working tree without safe isolation.

Implementation automatically includes proportionate review, verification, valid in-scope fixes and bounded debugging, followed by authorized delivery. Delegated specialists return evidence to the primary agent, not a competing execution loop or independent publication. Preserve intent, mode and permissions. Escalate material decisions, missing capabilities or authority, required human acceptance and retry limits; stop only affected work. Report actual completion or specific blockers, not merely completion of an intermediate skill. Never infer publication, merge or acceptance authority.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
