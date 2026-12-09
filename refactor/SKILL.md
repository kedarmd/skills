---
name: refactor
description: Plan and execute scoped structural improvements while preserving established behavior, using implement for execution and verification.
---

# Refactor

Establish or reuse intent, scope, authority and mode via orient; without it check directly. Discussion is read-only; implementation requires authority. Inherit mode and permissions; no implicit publication or merge.

1. Identify the demonstrated structural problem, expected benefit and smallest useful change. Use discover to inspect callers, existing abstractions and dependencies. Reject speculative cleanup; separate behavior changes and defects from refactoring.
2. Establish a recoverable baseline and preservation contract: public interfaces, outputs, side effects, errors, data compatibility and relevant performance. Run representative existing checks; add characterization tests where needed before changing structure. Record pre-existing failures; do not silently bless incorrect behavior.
3. Choose incremental independently testable steps. Delegate execution to implement with the structural acceptance criteria and preservation contract; if unavailable, apply equivalent scoped edits, bounded debugging, review and verification directly. Preserve unrelated user changes. Avoid new layers unless justified; remove obsolete code only after checking real and dynamic consumers.
4. Require evidence of both structural benefit and behavioral equivalence through relevant callers, including adverse paths. Compare performance when relevant. Do not weaken assertions or claim equivalence from a green build alone. Report missing baseline/runtime evidence as limitations or blockers.
5. Deliver only the authorized improvement. Continue another issue only if authorized, with a fresh affected baseline. No automatic backlog execution or publication.
