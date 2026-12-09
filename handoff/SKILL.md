---
name: handoff
description: >-
  Transfer an agreed engineering goal or unfinished task to another agent/session via inline instructions, a private temporary local file, or an authorized existing/new issue. Use when a transfer is needed.
---

# Handoff

Apply the operating boundary below.

Transfer the minimum context the receiver needs, not a transcript. Identify purpose: implementation, continuation, review, verification or debugging. Include, as relevant:

- Objective and observable acceptance criteria; distinguish agreed requirements from proposals.
- Scope, non-goals, approved decisions, constraints, established operating mode and its scope/source, explicit permissions, material unresolved decisions and activity readiness. Preserve the user's authority; the receiver must not treat the handoff as a new grant.
- Relevant repository, branch/revision, working-tree status and artifact references; state unknowns rather than guessing.
- For continuation: actual progress, remaining work, meaningful failed approaches and verification limitations. For independent review: original requirements and exact diff/snapshot, not the implementer's verdict. For debugging: reproduction and evidence.

Use the selected mode, not a new mode merely because the task became complex.

- Inline: provide the brief directly to the receiving agent or in conversation. No file creation. If a fresh session cannot access it, give the user copyable text.
- Local: when a file is necessary for transfer, create a unique private temporary directory outside the repository using the OS/runtime's secure temporary-file facility (on POSIX, umask 077 and mktemp -d; file permissions 0600). Use the user's approved private cache only if survival across reboot is explicitly needed. No predictable shared paths, secrets, unnecessary source dumps or repository files. Return the exact path and a copyable instruction to consume it; identify it as temporary. Remove only your own handoff when the user confirms it is no longer needed or explicitly authorizes cleanup; do not remove a handoff before the receiver has used it.
- Remote: prefer the existing authorized issue/ticket. Create or update one only when authorized, after verifying destination and scope. Use a concise goal with acceptance criteria, constraints and references; put implementation/review evidence in the associated PR when authorized. No session transcript, routine progress spam or confidential local notes. If no authorized write/tool exists, provide the proposed issue text inline and report the limitation; do not silently change mode.

Confirm the receiving agent can access the relevant artifacts; uncommitted changes may not be visible in another checkout. Never commit/push merely to make a handoff portable. Give a simple next instruction such as "Implement the goal in [verified issue URL or local path], within the specified boundaries." For a handoff-only request, finish after returning the artifact or brief. If part of authorized execution, automatically continue in the current session or delegate to an available authorized receiver with workspace access. If another session cannot be started with available tools, disclose the transfer boundary; do not claim implementation is running. No permanent session document or memory service.

## Operating boundary

Establish or reuse intent, scope, authority and mode via orient before acting. Without orient: resolve mode from explicit user choice, session, approved project default, then clear intent; ask once if coordination matters (including substantive brainstorming), otherwise default to inline for clear low-risk work. Inline: no task files or remote writes. Local: private temporary handoffs only, no remote writes. Remote: only specifically authorized issue/PR actions. Mode, handoff and agreement alone grant no execution, publication or merge authority. Inherit boundaries in delegation; refresh only on material change. Never send workplace data to unapproved tools. Preserve user work. No onboarding or persistent session notes.

Compose applicable skills automatically only within the authorized goal; if unavailable, perform equivalent checks directly. Standalone read-only requests stay read-only. No mandatory subagent or intermediate approval. Escalate material decisions, missing authority/capability and stalled work; continue independent safe work.

For UI work, carry available preview instructions, affected states, safe capture evidence or limitations and publication constraints. Do not upload solely for handoff portability.
