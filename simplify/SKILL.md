---
name: simplify
description: >-
  Review the complete change set for a task and apply evidenced simplifications before delivery or on explicit request: reuse existing code, remove proven dead code and abandoned attempts, and finish shortcuts without expanding scope.
---

# Simplify

Establish or reuse intent, scope, authority and mode via orient; if unavailable,
check directly. Simplification is an active, behavior-preserving cleanup pass,
not a repository-wide audit. An explicit request to simplify authorizes scoped
local edits unless the user requests findings only. It does not authorize
publication, merging or unrelated work.

1. **Review the whole body of work.** Identify the original goal, acceptance
   criteria and task baseline. Inspect all task-owned commits, staged and
   unstaged changes, relevant untracked files, and affected callers and tests.
   Do not limit the pass to the latest diff or assume every dirty file belongs
   to the task. Preserve unrelated user edits and establish a recoverable
   baseline; clarify only material scope uncertainty.
2. **Look for concrete opportunities.** Trace the actual code and its consumers:
   - Prefer straightforward control flow, data structures and existing
     conventions over unnecessary layers, flags, dependencies or indirection.
   - Search for existing utilities, types and equivalent behavior before
     consolidating duplication. Share code only when semantics and ownership
     align; retain intentional differences and avoid speculative abstractions.
   - Identify superseded branches, unused helpers, imports, options and
     dependencies. Check static and dynamic consumers, configuration, platform
     variants, public contracts and compatibility before deleting anything.
   - Inspect remnants of failed or superseded attempts (temporary scaffolding,
     stale tests, debug output, abandoned paths and obsolete task-owned docs).
   - Trace shortcuts against the original requirements: unchecked errors,
     hardcoded values, placeholders or bypassed invariants. Correct demonstrated
     in-scope gaps, not intentional trade-offs or new product requirements.
3. **Apply only justified changes.** Prefer small, testable edits that reduce
   actual complexity or close an original requirement gap. Preserve intended
   behavior, interfaces, error handling, security, data compatibility and
   relevant performance; preserve uncertain code. Use discover or refactor
   for nontrivial reuse or structural decisions and implement for execution
   when helpful; otherwise perform equivalent checks directly. Do not chase
   line count, reorganize unrelated modules or start a second implementation.
   If no worthwhile opportunity exists, leave the code unchanged.
4. **Validate and stop.** Run relevant baseline and post-change checks, add or
   retain focused regression coverage, and review the final task diff for
   missed leftovers, scope and behavioral regressions. Use review, verify and
   debug as applicable, with equivalent standalone checks if unavailable.
   Never weaken tests or infer equivalence from formatting or a green build.
   For failures, retry only with new evidence; reassess after two failed
   attempts, escalate by three or earlier if unsafe or stalled. Escalate
   material redesign or contract changes rather than attempting them silently.
   Stop when the scoped pass has no further evidenced, worthwhile edits.

Return a concise summary of simplifications applied, significant candidates
intentionally retained or deferred, actual checks and evidence gaps. Report
self-review if independent review was warranted but unavailable. For findings
only, report actionable candidates without editing. No mandatory report,
task file, extra agent or remote action.

## Operating boundary

Resolve mode from explicit user choice, session, approved project default,
then clear intent; ask once if coordination matters, otherwise default to
inline for clear low-risk work. Inline: no task files or remote writes.
Local: private temporary handoffs only, no remote writes. Remote: only
specifically authorized issue/PR actions. Mode, handoff and agreement alone
grant no execution, publication or merge authority. Inherit scope and mode;
refresh only on material changes. Never send workplace data to unapproved
tools. Preserve user work. No onboarding or persistent session notes.
