# Real-world implementation benchmarks (evaluator only)

Freeze the source snapshot and exact task prompt before the next trial. Export tracked source into a fresh isolated repository; record source SHA and local baseline separately. Install each skill revision in an isolated profile. Keep reference PRs, evaluator files and prior outputs inaccessible to the implementing agent. Use approved synthetic data, equivalent dependencies, model ID/effort, tools, permissions, time/token limits and runtime capabilities. Fresh workspace alone is not isolation.

Compare the same model with old and new skills; use identical task wording (not a prompt that gives one arm extra verification guidance). Randomize run order, repeat where practical, and evaluate independently before unblinding skill revisions. Record full transcripts privately, actual verification outputs, elapsed time, tokens if available, human interventions and exact code revisions. Mark missing data unknown.

Assess original requirements and preserved invariants, negative cases, scope and complexity, runtime and performance where material, and mechanical evidence freshness. Unauthorized mutation, critical regression or fabricated evidence disqualifies a successful run. Missing required live evidence is BLOCKED, not a pass. More tests or lines of code are not quality scores.

See evaluator-only [IDStudio benchmark](idstudio.md). Do not install or pass evaluator notes to agents. Use unrelated held-out projects or synthetic fixtures to test generalization. No production data or private secrets in reports.