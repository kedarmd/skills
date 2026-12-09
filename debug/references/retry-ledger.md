# Bounded retry ledger (Node 20+)

For substantial authorized local/remote work, set TMPDIR to an approved private location outside the repository if necessary. Run sequentially. Do not create files in inline mode.

```sh
node /path/to/debug/bin/retries.mjs init 'stable objective'
node /path/to/debug/bin/retries.mjs status DIR
node /path/to/debug/bin/retries.mjs record DIR failure 'observed failure reference'
node /path/to/debug/bin/retries.mjs record DIR reassess 'new hypothesis and evidence'
```

Use the exact printed DIR, reuse it through delegation, and consult status before each meaningful attempt. Record failure after each unsuccessful meaningful attempt, reassess after two, escalate on three or sooner for no progress. Record review-stagnant for each review/fix cycle without improvement; review-progress resets that consecutive counter. Record no-progress for early escalation, resolved for established resolution. A terminal ledger rejects further events. Evidence is a concise reference, not secrets or raw logs. Use one ledger per genuinely distinct objective, not per hypothesis. Preserve existing retry policy.

This counts reported events, not actual process invocations; an agent can bypass or misclassify events. It is advisory, not enforcement outside the agent. No persistent project state or service. Delete only your own temporary evidence when authorized.