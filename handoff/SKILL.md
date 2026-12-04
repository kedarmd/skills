---
name: handoff
description: >-
  Transfer an agreed engineering goal or unfinished task to another agent/session via inline instructions, a private temporary local file, or an authorized existing/new issue. Use when a transfer is needed.
---

# Handoff

Transfer the minimum context the receiver needs, not a transcript. Identify purpose: implementation, continuation, review, verification or debugging. Include, as relevant:

- Objective and observable acceptance criteria; distinguish agreed requirements from proposals.
- Scope, non-goals, approved decisions, constraints and selected operating mode/explicit permissions.
- Relevant repository, branch/revision, working-tree status and artifact references; state unknowns rather than guessing.
- For continuation: actual progress, remaining work, meaningful failed approaches and verification limitations. For independent review: original requirements and exact diff/snapshot, not the implementer's verdict. For debugging: reproduction and evidence.

Use the selected mode, not a new mode merely because the task became complex.

- Inline: provide the brief directly to the receiving agent or in conversation. No file creation. If a fresh session cannot access it, give the user copyable text.
- Local: when a file is necessary for transfer, create a unique private temporary directory outside the repository using the OS/runtime's secure temporary-file facility (on POSIX, umask 077 and mktemp -d; file permissions 0600). Use the user's approved private cache only if survival across reboot is explicitly needed. No predictable shared paths, secrets, unnecessary source dumps or repository files. Return the exact path and a copyable instruction to consume it; identify it as temporary. Remove only your own handoff when the user confirms it is no longer needed or explicitly authorizes cleanup; do not remove a handoff before the receiver has used it.
- Remote: prefer the existing authorized issue/ticket. Create or update one only when authorized, after verifying destination and scope. Use a concise goal with acceptance criteria, constraints and references; put implementation/review evidence in the associated PR when authorized. No session transcript, routine progress spam or confidential local notes. If no authorized write/tool exists, provide the proposed issue text inline and report the limitation; do not silently change mode.

Confirm the receiving agent can access the relevant artifacts; uncommitted changes may not be visible in another checkout. Never commit/push merely to make a handoff portable. Give a simple next instruction such as "Implement the goal in [verified issue URL or local path], within the specified boundaries." No permanent session document or memory service.

## Operating boundary

Resolve the mode from explicit user direction, the established session mode, an explicitly configured project default, then clear request intent; otherwise use inline. Ask only if an unresolved choice affects the work. Inline: conversation/direct delegation, no task files or remote writes. Local: local work and private temporary handoffs, no remote writes. Remote: coordinate via authorized issues/PRs. Remote mode alone does not grant permission to publish, push, edit tickets or merge; follow the user's specific authorization and project rules. Authorized remote reads are distinct from writes. Never send workplace data to unapproved tools.

Keep the selected mode for the session (or explicitly configured project), inherit it in every delegation/handoff, and change it only on user instruction. Do not migrate, publish or delete prior artifacts on a mode change. No onboarding or session files are required.
