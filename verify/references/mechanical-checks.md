# Mechanical evidence (Node.js 20+, Git)

For substantial authorized local/remote implementation or verification, use this optional standalone collector when available. Inline mode prohibits task files; use ordinary checks there unless the user explicitly allows private temporary evidence. Do not make quick tasks wait on setup. If required verification cannot run, report BLOCKED/NOT RUN, not success.

Derive the required checks from original acceptance criteria and project instructions **before** running them. Use existing project commands, with argv arrays (no shell evaluation). Do not silently remove required checks after failure. The plan can be supplied by a trusted project/CI configuration; otherwise review the agent-proposed plan independently. Example plan in a private temporary directory outside the project:

```json
{"version":1,"checks":[{"id":"types","argv":["npm","run","typecheck"],"timeoutMs":120000},{"id":"tests","argv":["npm","test"],"timeoutMs":120000}]}
```

Run from the project root, using the absolute installed verify skill path:

```sh
node /path/to/verify/bin/check.mjs init /private/path/plan.json
node /path/to/verify/bin/check.mjs run STATE_DIR types
node /path/to/verify/bin/check.mjs run STATE_DIR tests
node /path/to/verify/bin/check.mjs complete STATE_DIR
```

Use the exact directory printed by init. Sequential use only. Exit 0 means the requested mechanical operation passed, 1 means a failed/incomplete check, 2 means tool error. Read state.json for actual bounded stdout/stderr, duration, exit and snapshot. Never publish raw logs without reviewing for secrets; delete only your temporary evidence after delivery when authorized. A changed tracked or nonignored untracked file, index or HEAD invalidates old evidence. Commands changing tracked source cannot pass. Ignored files, external services, environment, transient changes, symlink targets and dependency state are not fully fingerprinted. Submodules are rejected. Timeout terminates the direct child, not necessarily descendants; use an external sandbox/process supervisor for unattended runs.

The tool is **not a security boundary**: the agent can bypass it, alter files, choose weak tests or fabricate local state. A trusted outer runner/CI must independently select checks and execute them for enforcement. Mechanical PASS does not establish semantic correctness, independent review, user acceptance or publication authority. Retain all existing verify criteria and report missing evidence separately.
