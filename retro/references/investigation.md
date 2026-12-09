# Investigation

Inspired by Matt Pocock's improve-codebase-architecture and codebase-design skills (see CREDITS.md in the package root).

Use recent change frequency as a lead, not proof of debt. Read existing domain terminology and ADRs where present; flag real conflicts rather than reopening decisions casually. Sample relevant paths and state coverage limits.

Look for duplicated rules, unnecessary layers/dependencies, shallow modules, coupling/cycles, missing regression coverage, concrete correctness/security problems and measured performance friction. Prefer existing project analyzers and read-only source/history inspection.

A deep module hides meaningful complexity behind a simple caller contract. Consider locality (where changes concentrate), leverage (what callers gain) and seams (where behavior varies). Apply the deletion test mentally: would removing a module eliminate complexity or distribute it among callers? Test through meaningful interfaces. Do not force new seams or consolidation of semantically distinct behavior.

For each candidate trace actual callers and source locations, explain the cost of leaving it alone, compare a smaller alternative and doing nothing, and identify tests that distinguish success. Static absence of callers is not proof of dead code. Preserve intentional differences, dynamic registration and public contracts. Prioritize demonstrated benefit over line count. A proposed flow is not observed behavior.
