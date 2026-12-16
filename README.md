# skills

Agent-runtime-agnostic skills. Each top-level directory containing a
`SKILL.md` is one installable skill, consumable by Pi, OpenCode, Codex,
Copilot, and other agents implementing the open skills format.

| Skill | What it does |
|---|---|
| [pr-review](pr-review/SKILL.md) | Rigorous, evidence-based review of a PR, commit range, or local changes via `git` + `gh`, with a self-contained HTML report |
| [design-engineer](design-engineer/SKILL.md) | Tool-agnostic product UI design and design-system governance for new and existing products, with approval gates and layout verification |
| [orient](orient/SKILL.md) | Mandatory intent, authority and operating mode check |
| [brainstorm](brainstorm/SKILL.md) | Collaborative exploration, recommendations and decisions |
| [handoff](handoff/SKILL.md) | Inline, local or authorized remote goal transfer |
| [discover](discover/SKILL.md) | Read-only reuse-first capability discovery |
| [implement](implement/SKILL.md) | Autonomous scoped implementation and validation |
| [debug](debug/SKILL.md) | Evidence-driven diagnosis and bounded retries |
| [review](review/SKILL.md) | Lightweight independent local or PR review |
| [verify](verify/SKILL.md) | Acceptance criteria, runtime evidence and regression checks |
| [retro](retro/SKILL.md) | Read-only codebase retrospective with offline interactive report |
| [refactor](refactor/SKILL.md) | Incremental structural improvement with behavioral preservation |
| [simplify](simplify/SKILL.md) | Active cleanup of the complete task change set; reuse, remove proven leftovers and finish shortcuts |
| [correct](correct/SKILL.md) | Convert concrete failures into reusable safeguards and evaluate the correction |

## Codebase improvement workflow

Use `retro` to investigate a scoped existing codebase, then `review` to challenge findings. The optional private offline HTML report supports filtering, evidence, before/after graphs and selection export. Use `brainstorm` for material decisions and `handoff` for explicitly authorized issues or local goals. Use `refactor` for structural changes, `debug`/`implement` for defects or new behavior. Refactor delegates execution to implement and requires baseline equivalence evidence. No automatic issue creation or backlog execution. See [report instructions](retro/references/report.md).

Use `simplify` after implementation or on an existing task change set when you want a targeted cleanup pass that actually applies safe improvements. Unlike `retro` (read-only investigation) or `refactor` (a chosen structural improvement), it looks across the task's complete body of work for missed simplifications, obsolete attempts and unfinished requirements. It is optional, not an automatic stage or permission to widen scope. For example: "Simplify the changes in this branch before review."

## Reliability tooling

The [verify evidence collector](verify/references/mechanical-checks.md) records actual command results and rejects missing, failed or stale mechanical evidence. It is standalone and optional for small tasks; trusted CI or an outer runner is needed for hard enforcement. The [reasoning evaluation runner](evals/reasoning/runner.md) collects randomized, fresh-workspace comparisons through evaluator-provided isolated model adapters; outputs require independent scoring. No model reliability improvement is claimed until live evaluation.

The [retry ledger](debug/references/retry-ledger.md) counts recorded failures and escalation states without a service. [Real-world benchmark protocol](evals/real-world/README.md) keeps evaluator data separate from installable skills.

## Adaptive engineering workflow

Understand before acting, think together, execute autonomously, intervene when it matters. The engineering skills are independently usable; no onboarding, external skill dependency, memory service or orchestration runtime. Brainstorm when direction is uncertain, implement directly when clear, and hand off only when needed. Review/debug/verify can be used standalone or during implementation. Once execution is authorized, the primary agent automatically composes the remaining skills toward the goal; users do not need to invoke each step.

Every engineering skill establishes or reuses orientation before proceeding. Choose or inherit an operating mode at the start; ask once if it is undecided and coordination matters (including substantive brainstorming). For clear low-risk work, default safely to inline without a question. Keep the selected mode throughout the session/delegation unless explicitly changed. An explicitly configured project preference may apply to future sessions if available; no hidden persistence is assumed.

| Mode | Goal / handoff | Delivery |
|---|---|---|
| Inline | Conversation / direct transfer | Local changes, no task files or remote writes |
| Local | Private temporary file when needed | Local diff/review/tests, no remote writes |
| Remote | Authorized issue or ticket | Authorized issue/PR actions; no implicit push or merge |

Examples: "Let's brainstorm this feature locally"; "Implement this goal in the current session"; "Create a local handoff for a fresh session"; "Implement issue #42 and raise a PR"; "Review my uncommitted changes". Mode is independent of complexity and does not override permissions. Local mode is not a guarantee of offline model processing; use only employer-approved tools for work code.

### Workflow at a glance

Blue nodes are invokable skills (named exactly as their skill directories);
purple nodes represent user input or decisions, and green represents delivery.
Decision diamonds are workflow logic, not additional skills.

```mermaid
flowchart TD
    A["User request or any invoked skill"] --> O["Skill: orient (mandatory check)<br/>Establish or reuse intent, authority and mode"]
    O --> M{"Mode established or safely inferable?"}
    M -->|No, choice matters| P0["User selects mode<br/>Inline · Local · Remote"]
    P0 --> O
    M -->|Yes| B{"Requested activity?"}
    B -->|Explore| C["Skill: brainstorm<br/>Research, challenge, recommend and refine"]
    C --> G{"Direction agreed and<br/>execution authorized?"}
    G -->|More exploration needed| C
    G -->|Agreed, discussion only| W["Return agreed direction<br/>Wait for execution request"]
    G -->|Yes, including prior conditional approval| O
    W -->|User requests execution| O
    B -->|Implementation| D{"Goal and authority clear?"}
    D -->|Material uncertainty| C
    D -->|Yes| E{"Transfer needed?"}
    E -->|Yes| H["Skill: handoff<br/>Inline brief, private local file<br/>or authorized issue"]
    E -->|No| I
    H --> J{"Execution requested and<br/>receiver available?"}
    J -->|Yes, continue automatically| I
    J -->|Handoff only or receiver unavailable| K["Return handoff reference<br/>and next instruction"]
    B -->|Standalone task| S["Requested skill only<br/>handoff, debug, review or verify"]

    subgraph EXEC["Automatic execution loop — owned by implement"]
        I["Skill: implement<br/>Own scoped execution and delivery"]
        I --> DS["Skill: discover<br/>Reuse-first before substantive new logic"]
        DS --> R["Skill: review<br/>Inspect diff for defects and regressions"]
        R --> Q{"Blocking review findings?"}
        Q -->|Valid and in scope| I
        Q -->|No| V["Skill: verify<br/>Check original intent, behavior and regressions"]
        V --> T{"Verification successful?"}
        T -->|Failure| F["Skill: debug<br/>Diagnose root cause, test hypotheses and fixes"]
        F -->|Progress| I
    end

    T -->|Yes| U{"Human acceptance required?"}
    U -->|Yes| P["Human feedback or approval"]
    P -->|In-scope feedback| I
    P -->|Approved| Z["Authorized delivery<br/>Local changes or pull request"]
    U -->|No| Z
    F -->|Stalled or unsafe| X["Escalate to user<br/>Evidence, options and recommendation"]
    Q -->|Repeated failure or scope change| X
    I -->|Intent conflict or material decision| X
    T -->|Blocked or unavailable| X
    X -->|Authorized next step| O

    classDef human fill:#e9d5ff,stroke:#7c3aed,color:#312e81
    classDef skill fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef delivery fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,P0,W,P,X human
    class O,C,H,I,DS,R,V,F,S skill
    class Z,K delivery
```

`orient` is a shared prerequisite, not a coordinator. Every skill can be an
entry point; the calling agent checks orientation directly or delegates a
read-only assessment when useful. It reuses established intent and mode
rather than asking again. Clear tasks do not require confirmation or a new
subagent. If orient is not installed, the caller performs the same checks.
Brainstorming can start with an open problem; implementation requires a
sufficiently clear goal and authorization. A transition from discussion to
implementation, or a material intent conflict, refreshes the affected
orientation. The primary agent owns all user questions.

The `discover` skill owns task-specific reuse analysis; implement invokes it before substantive new logic (or applies equivalent checks directly). The `implement` skill owns the execution loop: it automatically uses or delegates review,
verification and debugging as needed. Independent review is performed in a
fresh context when warranted and available; otherwise self-review is disclosed.
The shared engineering instructions apply throughout, including YAGNI,
safe cleanup, bounded retries, and preservation of accepted work.

This is an adaptive route, not a mandatory pipeline: a small change can go
straight to implementation and proportionate checks, and every skill can be
invoked independently. Brainstorming does not authorize code changes.
The selected mode is inherited across handoffs, delegation and retries; only
the user can change it. Review and verification do not grant publication or
merge permission.

### Automatic skill transitions

- **Explore only:** "Let's brainstorm how to improve caching. Use local mode." Collaborate and return the agreed direction without changing code.
- **Explore then execute:** "Let's agree on a caching approach, then implement it. Use local mode." Once the direction is agreed, refresh execution authority and proceed automatically.
- **Direct execution:** "Implement this issue and raise a PR." Establish intent and permission, then implement, review, fix and verify without separate commands.
- **Standalone:** "Review my uncommitted changes." Return findings without automatically fixing or publishing anything.

The primary agent owns the outcome. Handoff is only needed for real transfer;
same-session work continues directly. If a receiving agent is available and
transfer is authorized, delegate automatically when appropriate; otherwise
provide a continuation instruction and disclose the boundary. Agreement alone
does not authorize execution unless conditional execution authority was already
granted and its condition is satisfied. Automation is agent behavior guidance,
not a scheduler or guarantee of background execution.

### Review and verification quality

For substantial or high-risk changes, implementation identifies critical invariants
and observable acceptance evidence. Review independently traces affected paths
across boundaries and challenges them with relevant adverse scenarios.
Verification checks whether passing evidence could conceal a violated requirement.
Simple tasks remain proportionate; no extra mandatory agent, artifact or approval
step is introduced. The [reasoning evaluations](evals/reasoning/README.md)
provide paired defective and correct synthetic cases for measuring actual
review and verification performance.

### Optional shared instructions

Review [instructions/AGENTS.md](instructions/AGENTS.md) and manually merge the relevant defaults into your agent's global instructions using its supported location (for example ~/.codex/AGENTS.md for Codex). Do not replace existing instructions blindly. The installer does not modify global instructions. The repository root AGENTS.md governs development of this collection, not your other projects. Skills include their own essential operating boundaries and work without the global file.

### Trial without changing your existing installation

From a checkout of the intended revision, run `bash install.sh --local --dir /path/to/disposable/skills` with a new empty directory, then configure a disposable agent/session to read that directory using its supported settings. To adopt a reviewed revision, check it out locally and explicitly install; the normal installer tracks main by default and replaces matching installed directories when rerun. No automatic update is introduced here.

Use [behavior evaluations](evals/README.md) on disposable projects; structural validation does not establish agent behavior. Existing design-engineer and pr-review remain unchanged.

## Requirements

- `bash`, `git`, `curl` (for the one-line install below)
- The new skills require only the relevant agent capabilities; GitHub tooling is needed only for authorized remote operations. Local review does not require `gh`.
- Using `pr-review` additionally needs `git` and [`gh`](https://cli.github.com/) (GitHub CLI) with auth configured (`gh auth status`)

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash
```

This clones the repo to `~/.cache/agent-skills/repo` and copies each skill
into `~/.agents/skills`.

Install somewhere else with `--dir`:

```bash
curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash -s -- --dir ~/.codex/skills
```

Known target dirs (all observed/working as plain `SKILL.md` dirs; point
`--dir` at whichever your agent reads):

| Agent | Skills dir |
|---|---|
| Pi (`~/.agents`) | `~/.agents/skills` (default) |
| Codex | `~/.codex/skills` |

Or set env vars instead of flags: `SKILLS_DIR`, `SKILLS_REPO_URL`,
`SKILLS_REF`, `SKILLS_CACHE_DIR`.

```bash
curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | SKILLS_DIR=./.opencode/skills bash
```

From a local checkout (includes uncommitted changes, best for iterating):

```bash
bash install.sh --local --dir ~/.agents/skills
bash install.sh --local --source /path/to/skills --dir ~/.codex/skills
```

Note: `bash install.sh --repo /path/to/skills` still goes through git and
only installs committed revisions. Use `--local` when you want dirty
working-tree files.

## Update

Re-run the same install command. It fast-forward-updates the cached clone
and re-copies the skills, so update == install:

```bash
curl -fsSL https://raw.githubusercontent.com/kedarmd/skills/main/install.sh | bash
```

For local iteration (picks up uncommitted changes again):

```bash
bash install.sh --local --dir ~/.agents/skills
```

## Uninstall

```bash
rm -rf ~/.agents/skills/pr-review      # one skill
rm -rf ~/.agents/skills/design-engineer # one skill
rm -rf ~/.cache/agent-skills/repo      # cached clone (stops updates)
```

## Layout

```text
install.sh            # installer (this file's commands live here)
AGENTS.md             # development rules for this collection
instructions/AGENTS.md # optional global engineering defaults
orient/SKILL.md       # intent, authority and mode
brainstorm/SKILL.md   # collaborative exploration
handoff/SKILL.md      # goal transfer
discover/SKILL.md     # reuse-first discovery
implement/SKILL.md    # execution ownership
debug/SKILL.md        # bounded diagnosis and recovery
review/SKILL.md       # independent code review
verify/SKILL.md       # outcome verification
evals/README.md       # behavioral evaluation protocol
pr-review/
├── SKILL.md          # the only user-invokable skill
├── stages/           # internal stage files, loaded only via SKILL.md
├── templates/        # self-contained HTML report template
├── assets/           # editable report CSS/JS sources
├── schemas/          # review + finding JSON schemas
├── scripts/          # open-report.sh, validate-report.sh
└── references/       # gh command patterns, optional repo config
design-engineer/
├── SKILL.md          # the only user-invokable skill
├── README.md         # package overview and usage notes
├── workflows/        # task-specific routes under one lifecycle
├── protocol/         # contracts, governance, construction, tool/evidence rules
├── evals/            # behavioral cases, rubric, audit and actual results
├── bin/              # optional dependency-free layout verifier
├── examples/         # simulated system and scene data
└── tests/            # verifier and package validation tests
```

## Contributing

Add a skill as a new top-level dir with a `SKILL.md` (frontmatter `name`
+ `description`). Anything the skill needs at runtime goes inside its dir;
anything only that skill loads (stages, templates, schemas) must NOT be
named `SKILL.md`, or other agents will list it as a standalone skill.

## Credits

Inspired by Matt Pocock's MIT-licensed skills, pinned at [1fffdf0c54d934d4cde43044cdf7477ec5284dfd](https://github.com/mattpocock/skills/tree/1fffdf0c54d934d4cde43044cdf7477ec5284dfd):
- skills/engineering/improve-codebase-architecture/SKILL.md
- skills/engineering/improve-codebase-architecture/HTML-REPORT.md
- skills/engineering/codebase-design/SKILL.md

Adapted concepts: history-led scoping, deep modules, deletion test, before/after visual candidates. Original local implementation uses structured data, offline rendering, independent review and existing authority/handoff contracts. No upstream runtime dependency. See [upstream MIT license](retro/LICENSE.upstream).

The `simplify` skill is inspired by the /simplify slide shown at AI Engineer Code Summit, Workshop Room 2, November 10, 2026 (user-provided screenshot); the instructions are an original adaptation to this collection.

## Visual evidence for UI pull requests

For user-visible changes, verify attempts actual rendered screenshots (before/after when feasible); implement includes safe accessible captioned evidence in authorized PRs. Missing capture or upload is disclosed, not fabricated; required visual acceptance remains mandatory. Non-UI changes need no screenshots.
