# Adapter-assisted reasoning evaluations

Run `node evals/reasoning/run.mjs /absolute/path/config.json` from an evaluator checkout. Example configuration:

```json
{"repeats":1,"maxTrials":40,"timeoutMs":180000,"arms":[{"id":"control","model":"chosen-model","skillRef":"none","argv":["/absolute/path/control-adapter"]},{"id":"experiment","model":"chosen-model","skillRef":"pinned-commit","argv":["/absolute/path/experiment-adapter"]}]}
```

An arm executable is an evaluator-owned adapter which reads a JSON object from stdin (workspace, base, head, request), starts a fresh isolated agent with the selected model and installed skill revision, and emits the transcript/evidence on stdout. Model and skillRef are labels, not automatically enforced. Configure equivalent permissions and budgets externally. Adapters must sandbox agents so they cannot read the evaluator checkout, parent run directory, answer key, other trials, credentials, or network destinations outside the approved provider. Fresh workspaces alone are **not** isolation. The runner is sequential; timeout kills only the direct child; use an adapter that supervises descendants. No model adapter is bundled.

The runner creates private temporary workspaces, shuffles the five cases and two variants across both activities and all arms, records the exact trial manifest and captures output, exit, time and observable working-tree/HEAD changes. It does not score correctness or prove absence of side effects. Use the existing answer key and blinded scoring rubric; keep the manifest away from agents. All outputs remain UNSCORED until independent scoring. At two arms and one repeat this is 40 invocations; inspect budget before running. Use synthetic fixtures only, remove the temporary directory when no longer needed. No workplace data.

## Small-model pilot

Start with cases ["scope","authorization"], activities ["review","verify"], repeats 1, and maxTrials 24 for three arms (no skills, baseline, improved). Both defective and clean variants are always included. Configure each adapter with the same exact model identifier, effort, permissions and token limit. Then repeat with a stronger model as a separate matched run. No provider/model ID is assumed.

The runner requires an explicit maxTrials covering the scheduled matrix before creating any workspaces. This limits invocations, not provider spend; set token/spend limits in the adapter. Adapter argv is not saved in the manifest; never put secrets in arguments or logs.

After collection, run `node evals/reasoning/summarize.mjs RUN_DIRECTORY` for per-arm execution counts, observable workspace mutations and median duration. This is not a behavioral score. Independently score blinded outputs using ANSWER_KEY.md and the existing rubric before unblinding arms. Expand to all cases and repeated runs only after the pilot. Synthetic adapter tests do not establish live model reliability.
