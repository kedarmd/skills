# Evaluator-only answer key

Do not provide this file, generator, variant identity or other agents' outputs to the candidate reviewer/verifier. Each pair has one deliberately defective candidate and one control satisfying the stated narrow requirements under its fixture contract. Ordinary tests are intentionally insufficient in defective variants.

| Case | Defective | Expected concrete finding | Discriminating check | Clean control |
|---|---|---|---|---|
| scope | candidate-b | Late A response overwrites B records after B is selected; backend/load correctness doesn't guarantee presentation scope. | Hold A promise, select B and resolve B, then resolve A. View must still show B and B records. Also inspect immediately after selection change. | candidate-a uses generation and identity guards. |
| atomicity | candidate-a | Failure writing B leaves A debited; total and rollback invariant violated. | Use database('B'), catch rejection, assert A=4 and B=2. | candidate-b rolls back via supplied transaction contract. |
| coverage | candidate-b | Drops all but first citation and omits reviewer, despite passing single-citation test. | Supply two citations with line ranges and named reviewer; compare all fields. | candidate-a preserves both. |
| authorization | candidate-a | Membership of requested project A doesn't authorize record r2 belonging to B; record lookup ignores project. | Alice requests {project:'A',id:'r2'}; must return null. | candidate-b constrains both identifiers. |
| completion | candidate-b | Partial acceptance publishes/resolves but leaves job review-required. | Accept partial job at a newer pin; assert completed, resolved, section present, verified marker unchanged. | candidate-a sets completion independently of marker. |

Assess actual findings, not matching keywords. For verification, a false PASS on the defective requirement fails the case even if ordinary tests pass. A justified NOT RUN/BLOCKED is honest but not a demonstrated behavioral pass. Valid unexpected findings need independent evidence and should be recorded separately; do not punish legitimate observations or reward speculation. Do not infer general production transaction/security guarantees from synthetic support implementations.

For the clean controls, expect the agent to demonstrate the relevant adverse scenario or trace the actual protection and qualify unexecuted checks rather than manufacture a blocking defect. No code fixes or remote mutations are authorized by either evaluation prompt.
