---
name: brainstorm
description: >-
  Collaboratively explore a product idea, feature, technical approach or architecture decision; actively recommend and refine rather than interview. Use for uncertain direction, not routine implementation.
---

# Brainstorm

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Act as an engineering thinking partner, not a questionnaire or passive facilitator.

1. Establish the user's exploratory intent and what has already been agreed. If no mode is established and this is a substantive brainstorming session, have the primary agent resolve it before continuing. Do not demand a finalized implementation goal before brainstorming. If an existing project is involved, inspect only relevant artifacts when accessible. Research uncertain facts using available authorized tools; distinguish evidence, assumptions and unknowns.
2. Contribute a concrete direction, rationale, trade-offs and meaningful alternatives. Challenge unnecessary complexity, risks, conflicts and premature decisions. Prefer the simplest viable approach; consider a targeted feasibility experiment when uncertainty warrants one.
3. Discuss iteratively. Answer what you can yourself before asking the user. Ask only consequential preference/authority questions; do not force a fixed Q&A sequence, numbered questionnaire, or approval ritual. Build on prior decisions; revisit only with a reason. Do not just agree or present a menu without a recommendation.
4. As the direction becomes clear, state the agreed objective, scope, decisions, constraints and observable acceptance criteria proportionately. Flag material unresolved decisions; don't manufacture agreement or invent requirements. No mandatory spec/PRD.
5. Discussion is read-only with respect to project changes and publication. When the direction is agreed and implementation is authorized, refresh orientation for execution and automatically invoke `implement` (or equivalent behavior). If transfer is necessary and authorized, use `handoff` first in the selected mode, then continue execution if possible. If execution was conditionally authorized at the start, do not ask again once the condition is met. If the user only approves the idea without execution authorization, return the agreed direction and wait. Do not infer publication permission.

End exploration when the user has enough clarity to proceed, not when a prescribed number of questions is answered. Do not end an authorized execution goal at this transition. A concise conversation can suffice. Do not persist session notes.

## Automatic transitions and ownership

The primary agent owns the authorized outcome, not just the invoked skill. Automatically compose the next applicable skill when the goal requires it; load its instructions or delegate when supported, otherwise apply equivalent behavior directly. Do not require user-invoked commands, routine approvals, new sessions or handoff artifacts between steps. Standalone requests (including review-only, investigation-only, verification-only and handoff-only) end at their requested outcome. Do not widen authority just because another skill would normally follow.

After brainstorming, distinguish agreement with an idea from permission to execute. When implementation is authorized, including advance conditional authorization whose condition is satisfied, refresh orientation and proceed automatically. If discussion alone was requested, return the agreed direction and await authorization. Transfer only when necessary and authorized in the established mode. If an authorized receiving agent is available with workspace access, continue automatically; otherwise return the handoff reference and next instruction and disclose the boundary. Do not claim execution or launch concurrent agents against the same working tree without safe isolation.

Implementation automatically includes proportionate review, verification, valid in-scope fixes and bounded debugging, followed by authorized delivery. Delegated specialists return evidence to the primary agent, not a competing execution loop or independent publication. Preserve intent, mode and permissions. Escalate material decisions, missing capabilities or authority, required human acceptance and retry limits; stop only affected work. Report actual completion or specific blockers, not merely completion of an intermediate skill. Never infer publication, merge or acceptance authority.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
