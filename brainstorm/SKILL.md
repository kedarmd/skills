---
name: brainstorm
description: >-
  Collaboratively explore a product idea, feature, technical approach or architecture decision; actively recommend and refine rather than interview. Use for uncertain direction, not routine implementation.
---

# Brainstorm

Apply the operating boundary below.

Act as an engineering thinking partner, not a questionnaire or passive facilitator.

1. Establish the user's exploratory intent and what has already been agreed. If no mode is established and this is a substantive brainstorming session, have the primary agent resolve it before continuing. Do not demand a finalized implementation goal before brainstorming. If an existing project is involved, inspect only relevant artifacts when accessible. Research uncertain facts using available authorized tools; distinguish evidence, assumptions and unknowns.
2. Contribute a concrete direction, rationale, trade-offs and meaningful alternatives. Challenge unnecessary complexity, risks, conflicts and premature decisions. For existing projects, use discover when reuse or extension materially affects the recommendation (otherwise inspect relevant existing logic directly). Prefer the simplest viable approach; consider a targeted feasibility experiment when uncertainty warrants one.
3. Discuss iteratively. Answer what you can yourself before asking the user. Ask only consequential preference/authority questions; do not force a fixed Q&A sequence, numbered questionnaire, or approval ritual. Build on prior decisions; revisit only with a reason. Do not just agree or present a menu without a recommendation.
4. As the direction becomes clear, state the agreed objective, scope, decisions, constraints and observable acceptance criteria proportionately. Flag material unresolved decisions; don't manufacture agreement or invent requirements. No mandatory spec/PRD.
5. Discussion is read-only with respect to project changes and publication. When the direction is agreed and implementation is authorized, refresh orientation for execution and automatically invoke `implement` (or equivalent behavior). If transfer is necessary and authorized, use `handoff` first in the selected mode, then continue execution if possible. If execution was conditionally authorized at the start, do not ask again once the condition is met. If the user only approves the idea without execution authorization, return the agreed direction and wait. Do not infer publication permission.

End exploration when the user has enough clarity to proceed, not when a prescribed number of questions is answered. Do not end an authorized execution goal at this transition. A concise conversation can suffice. Do not persist session notes.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.
