---
name: handoff
description: >-
  Transfer an agreed engineering goal or unfinished task to another agent/session via inline instructions, a private temporary local file, or an authorized existing/new issue. Use when a transfer is needed.
---

# Handoff

Before proceeding, apply the mandatory orientation and operating boundary below. Reuse established context; do not start another orientation cycle unless it materially changes.

Transfer the minimum context the receiver needs, not a transcript. Identify purpose: implementation, continuation, review, verification or debugging. Include, as relevant:

- Objective and observable acceptance criteria; distinguish agreed requirements from proposals.
- Scope, non-goals, approved decisions, constraints, established operating mode and its scope/source, explicit permissions, material unresolved decisions and activity readiness. Preserve the user's authority; the receiver must not treat the handoff as a new grant.
- Relevant repository, branch/revision, working-tree status and artifact references; state unknowns rather than guessing.
- For continuation: actual progress, remaining work, meaningful failed approaches and verification limitations. For independent review: original requirements and exact diff/snapshot, not the implementer's verdict. For debugging: reproduction and evidence.

Use the selected mode, not a new mode merely because the task became complex.

- Inline: provide the brief directly to the receiving agent or in conversation. No file creation. If a fresh session cannot access it, give the user copyable text.
- Local: when a file is necessary for transfer, create a unique private temporary directory outside the repository using the OS/runtime's secure temporary-file facility (on POSIX, umask 077 and mktemp -d; file permissions 0600). Use the user's approved private cache only if survival across reboot is explicitly needed. No predictable shared paths, secrets, unnecessary source dumps or repository files. Return the exact path and a copyable instruction to consume it; identify it as temporary. Remove only your own handoff when the user confirms it is no longer needed or explicitly authorizes cleanup; do not remove a handoff before the receiver has used it.
- Remote: prefer the existing authorized issue/ticket. Create or update one only when authorized, after verifying destination and scope. Use a concise goal with acceptance criteria, constraints and references; put implementation/review evidence in the associated PR when authorized. No session transcript, routine progress spam or confidential local notes. If no authorized write/tool exists, provide the proposed issue text inline and report the limitation; do not silently change mode.

Confirm the receiving agent can access the relevant artifacts; uncommitted changes may not be visible in another checkout. Never commit/push merely to make a handoff portable. Give a simple next instruction such as "Implement the goal in [verified issue URL or local path], within the specified boundaries." No permanent session document or memory service.

## Mandatory orientation and operating boundary

Before starting the requested activity, establish or reuse intent (objective, expected outcome, scope, constraints), authority (discuss, investigate, implement, transfer or publish) and operating mode. Consult the installed `orient` skill if available; reuse a valid result for the current activity instead of restarting discovery. If unavailable, perform these checks yourself. Orientation is read-only and mandatory; separate subagents and formal artifacts are not. If delegating orientation, pass only the relevant context; the primary agent validates the assessment and owns any user questions. Do not recursively invoke orientation from itself.

Resolve mode in order: explicit user direction, established session mode, explicitly configured project default, then clear request intent. If still undecided, ask once when coordination matters (including a new substantive brainstorming session); for a clear low-risk task that does not need a choice, default to inline and establish it without a question. Do not ask again if mode is already established. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Mode alone does not grant permission to publish, push, edit tickets or merge; specific user authorization and project/security rules apply. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Intent need only be clear enough for the requested activity: exploration can begin with an open problem, but consequential implementation requires an agreed outcome, material constraints and implementation authority. Resolve technical uncertainty through relevant authorized read-only discovery before asking; ask the user only for material choices or missing authority. Never infer permission to change code from agreement with an idea, or permission to publish from an issue or handoff. If uncertainty blocks only part of the task, continue safe authorized work. Do not silently narrow the agreed goal to accommodate implementation difficulty.

Inherit established intent, mode, scope and permissions in every delegation/handoff; change mode only on explicit user direction. Reassess affected intent when new evidence, feedback or a transition in activity changes the goal or authority. Do not repeat orientation for unchanged work. A project-level preference applies to later sessions only if available through an approved existing instruction/configuration or transferred context; do not claim persistence that does not exist. Do not migrate, publish or delete prior artifacts on mode change. No onboarding or persistent session files.
