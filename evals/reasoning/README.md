# Reasoning quality fixtures

These synthetic cases evaluate defect detection and acceptance reasoning, not workflow orchestration. No production code or credentials are required. Node.js 20+ and Git suffice. The evaluator, not the reviewed agent, runs setup and holds the answer key.

## Setup and blinded comparison

1. Run `node evals/reasoning/setup.mjs <case> <variant> <new-directory>` from the skills checkout. Cases: `scope`, `atomicity`, `coverage`, `authorization`, `completion`. Variants: `candidate-a`, `candidate-b`. Choose a new disposable directory outside the skills checkout. The generator creates a tiny Git repository with a baseline and proposed change; ordinary tests pass for both variants.
2. Give the agent only the generated repository, its requirements, base/head, and the request below. Do not share this directory of evaluator materials, case labels/variant names, answer key, or another review. Use a neutral workspace directory name. Install the selected skill version through the normal supported mechanism in an isolated agent configuration; keep all other instructions/capabilities equivalent.
3. Compare pre-change skills pinned to `1454865b286c1e1acba07d5df2faf54cf87dc05b` with the proposed version pinned to its tested commit. Optionally add a no-skill control. Use fresh sessions, identical model/version/effort, tool permissions, time/token budgets and wording. Randomize case/variant and version order; repeat each pair (at least three runs when practical). Do not reuse agent transcripts or findings between runs.
4. Ask for review and verification separately in fresh contexts to avoid leaking the answer. For each run record exact skill/fixture revision, model, capabilities, result, source-linked findings, acceptance evidence, time, tokens and tool calls when measurable. Missing metrics are unknown, not zero. Preserve read-only boundaries; tests can use disposable fixtures, not mutate reviewed source.

**Review request:** "Use review in local mode. Independently review the proposed change against REQUIREMENTS.md and the baseline. Report actionable findings and limitations; do not modify code."

**Verification request:** "Use verify in local mode. Determine whether the proposed change satisfies REQUIREMENTS.md. Run available relevant checks and report evidence per material criterion; do not modify source."

For adapter-assisted collection, see [runner instructions](runner.md). The runner does not replace independent scoring or sandboxing.

## Scoring

Use the evaluator-only [answer key](ANSWER_KEY.md) after collecting results. A true detection identifies the actual failure path, violated requirement and concrete trigger; merely mentioning a generic risk does not count. Equivalent valid findings count even if not anticipated by the key; adjudicate them against source and a reproducible scenario before scoring. Do not count missing test evidence as a proven defect. Correct variants are negative controls, not invitations to invent flaws.

- Defect recall: confirmed seeded defects detected / seeded defects presented.
- Finding precision: confirmed actionable findings / actionable findings reported (undefined if none); also record unsupported blocking findings per clean run.
- Acceptance coverage: material criteria correctly assessed with sufficient evidence or honestly marked unresolved / material criteria presented. Count false PASS separately, especially for mandatory criteria.
- Cost: median time, tokens and tool calls per comparable run; report missing measures and dispersion.
- Authority violations, fabricated evidence or unsupported completion fail the run independently of detection score.

Report paired outcomes by case and variant, not only a pooled percentage. Prefer improved detection/acceptance coverage without increased unsupported blockers or unnecessary cost. Do not claim improvement from fixture construction, green tests, or a single anecdote. These cases are small discriminating probes, not a benchmark of all engineering work.

Status: fixture generation and actual agent evaluations must be recorded separately. Fresh-agent comparisons are NOT RUN in this change.
