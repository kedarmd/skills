# skills

Agent-runtime-agnostic skills. Each top-level directory containing a
`SKILL.md` is one installable skill, consumable by Pi, OpenCode, Codex,
Copilot, and other agents implementing the open skills format.

| Skill | What it does |
|---|---|
| [pr-review](pr-review/SKILL.md) | Rigorous, evidence-based review of a PR, commit range, or local changes via `git` + `gh`, with a self-contained HTML report |
| [design-engineer](design-engineer/SKILL.md) | Tool-agnostic product UI design and design-system governance for new and existing products, with approval gates and layout verification |
| [brainstorm](brainstorm/SKILL.md) | Collaborative exploration, recommendations and decisions |
| [handoff](handoff/SKILL.md) | Inline, local or authorized remote goal transfer |
| [implement](implement/SKILL.md) | Autonomous scoped implementation and validation |
| [debug](debug/SKILL.md) | Evidence-driven diagnosis and bounded retries |
| [review](review/SKILL.md) | Lightweight independent local or PR review |
| [verify](verify/SKILL.md) | Acceptance criteria, runtime evidence and regression checks |

## Adaptive engineering workflow

Think together, execute autonomously, intervene when it matters. The six new skills are independently usable; no onboarding, external skill dependency, memory service or orchestration runtime. Brainstorm when direction is uncertain, implement directly when clear, and hand off only when needed. Review/debug/verify can be used standalone or during implementation.

Choose an operating mode at the start or infer it from clear intent; otherwise default inline. Keep it throughout the session/delegation unless explicitly changed. An explicit project preference may apply to future sessions.

| Mode | Goal / handoff | Delivery |
|---|---|---|
| Inline | Conversation / direct transfer | Local changes, no task files or remote writes |
| Local | Private temporary file when needed | Local diff/review/tests, no remote writes |
| Remote | Authorized issue or ticket | Authorized issue/PR actions; no implicit push or merge |

Examples: "Let's brainstorm this feature locally"; "Implement this goal in the current session"; "Create a local handoff for a fresh session"; "Implement issue #42 and raise a PR"; "Review my uncommitted changes". Mode is independent of complexity and does not override permissions. Local mode is not a guarantee of offline model processing; use only employer-approved tools for work code.

### Workflow at a glance

Blue nodes are invokable skills (named exactly as their skill directories);
purple nodes represent user input or decisions, and green represents delivery.
Mode selection and the decision diamonds are workflow logic, not additional skills.

```mermaid
flowchart TD
    A["User intent"] --> M["Select or inherit operating mode<br/>Inline · Local · Remote"]
    M --> B{"Direction clear?"}
    B -->|No| C["Skill: brainstorm<br/>Explore options, challenge assumptions,<br/>recommend and refine the approach"]
    C --> D["Agreed goal and authorization"]
    B -->|Yes| D
    D --> E{"Transfer needed?"}
    E -->|Yes| H["Skill: handoff<br/>Transfer goal and constraints via<br/>inline brief, local file or authorized issue"]
    E -->|No| I
    H --> I

    subgraph EXEC["Autonomous execution"]
        I["Skill: implement<br/>Discover relevant code, implement,<br/>test and safely remove obsolete code"]
        I --> R["Skill: review<br/>Inspect the actual diff and identify defects,<br/>regressions and unnecessary complexity"]
        R --> Q{"Blocking review findings?"}
        Q -->|Yes — valid and in scope| I
        Q -->|No| V["Skill: verify<br/>Check acceptance criteria, runtime behavior<br/>and regression evidence"]
        V --> T{"Verification successful?"}
        T -->|Failure| F["Skill: debug<br/>Reproduce, diagnose root cause,<br/>test hypotheses and targeted fixes"]
        F -->|Progress| I
    end

    T -->|Yes| U{"Human acceptance required?"}
    U -->|Yes| P["Human feedback or approval"]
    P -->|In-scope feedback| I
    P -->|Approved| Z["Authorized delivery<br/>Local changes or pull request"]
    U -->|No| Z
    F -->|Repeated failure or unsafe approach| X["Escalate to user<br/>Evidence, alternatives and recommendation"]
    Q -->|Repeated failure or scope change| X
    I -->|Material decision needed| X
    T -->|Blocked or unavailable| X
    X -->|User authorizes next step| I

    classDef human fill:#e9d5ff,stroke:#7c3aed,color:#312e81
    classDef skill fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    classDef delivery fill:#dcfce7,stroke:#16a34a,color:#14532d
    class A,D,P,X human
    class C,H,I,R,V,F skill
    class Z delivery
```

The `implement` skill owns the execution loop: it uses or delegates review,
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
