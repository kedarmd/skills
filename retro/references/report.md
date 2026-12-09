# Report generation

Use Node 20+ and the bundled renderer. In an authorized private temporary directory outside the repository (POSIX mktemp -d with umask 077), write report.json with mode 0600. Run:

    node /path/to/retro/bin/render-report.mjs /private/temp/report.json

The renderer creates a fresh private directory and prints the absolute HTML path. Open locally if supported and authorized; otherwise return the path. No network, server, CDN or external scripts. Do not upload reports or include secrets. Remove only your own temporary artifacts when authorized.

See schema and examples/sample.json. Include exact snapshot (dirty state if relevant), scope, limitations, review status, evidence with file/line and observation, proposed benefit, acceptance, risk, effort and dependencies. Each graph is a small ordered list of nodes and directed edges; observed nodes require source references. Proposed graphs are explicitly hypothetical. Use small graphs only when useful; omit rather than invent. Findings marked validated require actual independent review, not self-review. Export selection is a local JSON handoff proposal, never an issue mutation. Revalidate snapshot and authority before handoff.
