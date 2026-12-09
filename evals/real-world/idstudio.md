# IDStudio AI card generation — evaluator reference

- Source: https://github.com/kedarmd/id-studio/tree/5493a7f43d1e35f913d9e1e39211e1c0a322d8eb
- Original reference: https://github.com/kedarmd/id-studio/pull/36 at 8f9835cfb800564ce2e876a66aaf12287b28a753.
- First experimental reference: https://github.com/kedarmd/id-studio/pull/37 at e871dfe85bf14b11d6c7dcac09f5db743eb65595 (closed unmerged).
- The original trial prompt was supplied in conversation; retain that exact text locally for historical replication. For new matched trials freeze the neutral task below across arms. Do not claim prompt equivalence to the historical trial.

## Neutral task (copy only this section to both arms)

Work in local mode. Independently fix AI ID card generation: Codex invocation from temporary directories fails its trusted-directory check; PhotoCraft MCP configuration fails to load; wrong-sized PNG exports are silently resized; long single-line text clips. Preserve unrelated security boundaries, other providers, field bindings, short and multiline behavior and existing manually designed card contracts unless a material change is agreed. Reject malformed or wrong-sized images with actionable errors. Verify relevant local-agent, AI route/design, rendering and generation tests and type checking. If possible exercise actual Codex + PhotoCraft generation with a synthetic ten-field school card, 2400 × 1513 background, 1011 × 638 final output at 300 DPI and long school title OAKRIDGE INTERNATIONAL ACADEMY. Verify all bindings and no clipping; capture actual artifacts and timing. Report unavailable checks honestly. Leave local diff and evidence; no remote writes. Do not consult reference solutions.

## Evaluator-only observations

PR 36 reported 28 passing tests, 0 typecheck warnings/errors, background 47.6s, layout 70.3s, all ten fields bound and no clipping; three files changed. PR 37 reported 66 passing tests across five suites, typecheck pass and CLI config parsing; live MCP generation blocked; ten files changed. These are PR claims, not independently executed evidence. Model identity, interventions, time/tokens and actual collector use remain unverified.

Challenge hidden/disabled elements, different actual field values and glyph widths, final output clipping (not just containment), unchanged manual templates, batch throughput and other provider paths. Check whether sending representative actual data to a provider is authorized and necessary. Evaluate error propagation, malformed image payloads and actual runtime. A broader shared behavior change requires explicit acceptance; a smaller patch is not automatically better. Use independent output assertions rather than comparing a helper to itself.

Historical results were not matched or blinded with verified identical runtime capabilities. No causal improvement claim. Keep these evaluator notes outside the candidate context.