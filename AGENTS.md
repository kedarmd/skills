# Developing this skill collection

Each top-level directory with SKILL.md is a separately installable skill. Keep runtime resources within that directory. Keep existing skills compatible; do not change their behavior as a side effect of developing another skill.

- Follow YAGNI: no orchestration service, database, external skill dependency or mandatory project setup.
- Prefer concise behavioral instructions and progressive disclosure over rigid templates. Skills must work independently and degrade honestly when tools or subagents are unavailable.
- Preserve the mandatory orientation and inline/local/remote contract in instructions/AGENTS.md across the seven engineering skills. Keep the standalone fallback and automatic transition contract aligned; orient is a shared prerequisite, not a coordinator. Do not make standalone read-only or handoff-only requests implicitly executable. Do not confuse mode with authorization or task complexity.
- When improving skills from real-world failures, keep agent-facing packages generic; evaluator-only project fixtures and reference answers belong in evals. Prefer executable guards and negative/clean controls before additional prose. Do not claim improved model behavior without matched trials.

- Update README for changed usage. Do not automatically overwrite users' global instructions or install skills without their consent.
- Evaluate behavior using evals/README.md. A structural check is not a live behavioral pass. Protect existing functionality and report actual verification limits.
