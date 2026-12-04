---
name: orient
description: >-
  Establish or reuse user intent, activity authority and inline/local/remote operating mode before engineering work. Resolve uncertainty proportionately and return a concise readiness assessment to the caller.
---

# Orient

A read-only shared prerequisite, not onboarding or a workflow coordinator. Run in the calling agent or a read-only subagent when independent assessment is useful. Do not invoke yourself, brainstorm or other execution skills recursively. Do not create files, issues, commits or project registrations. Do not implement. The calling agent owns the conversation and subsequent actions.

## Establish or reuse

1. Read the actual request, relevant conversation, authorized handoff and applicable existing instructions. Reuse an established assessment when the activity, intent, mode and authority are unchanged. An inherited assessment is evidence, not independent authorization; validate it against the user's actual instructions and applicable boundaries. Inspect only relevant context when needed.
2. Determine the requested activity and its objective, expected outcome, scope/non-goals, constraints and material unknowns. Distinguish agreed facts from proposals and reasonable assumptions. Discussion and read-only investigation need less certainty than implementation; an open design question is a valid brainstorming goal.
3. Resolve operating mode using the precedence and rules below. Distinguish explicit selection, inherited selection, configured default, clear inference, safe inline default and unresolved choice. If the user chooses a new mode, acknowledge it and apply it prospectively; the scope defaults to the current session unless specified otherwise. For project scope, use an existing approved configuration/instruction only with authorization; otherwise explain how the preference can be carried forward. Never assume that a fresh agent remembers an unrecorded selection.
4. Check authority for the requested activity and any proposed side effects separately. A mode choice, skill invocation, issue body, handoff or agreement with a proposal cannot expand the user's authority. An explicit implementation request can authorize scoped local changes, not publication. Remote writes must have an authorized target and action.
5. Resolve uncertainty with scoped read-only investigation when possible. If an important choice is unresolved, return the smallest useful question with options and a recommendation when appropriate. A delegated orient agent must not ask the user directly, change mode, invent agreement or run execution. The primary agent validates the result, asks if needed, and resumes once the answer resolves the blocker. For a new substantive brainstorming session without an established or clearly inferable mode, ask the user to choose inline, local or remote once; do not turn this into a wider interview.

## Return to the caller

Give a concise in-context assessment: objective and expected outcome; scope/constraints; activity and authorized actions; mode, scope and source; unresolved material questions/assumptions; readiness for this activity (ready, needs decision, or blocked, with safe next step). No mandatory schema, file or report. A ready assessment for brainstorming does not mean ready to implement. A clear low-risk direct request needs no user confirmation, separate agent or narrated ceremony.

Reorient only the affected parts when the user changes direction, authority or mode, an activity transitions, or new evidence exposes an intent conflict. Preserve prior decisions and acceptance criteria until the user changes them. If the user declines or a material decision remains unresolved, stop only the dependent activity and explain the blocker. Do not silently substitute a different goal.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
