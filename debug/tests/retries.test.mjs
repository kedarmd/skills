import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decision} from '../bin/retries.mjs';
const event=type=>({type,evidence:'fixture'});
const sequence=(...types)=>decision(types.map(event));
test('reassess then escalate on third failure',()=>{
  assert.equal(sequence('failure').next,'CONTINUE');
  assert.equal(sequence('failure','failure').next,'REASSESS');
  assert.throws(()=>sequence('failure','failure','failure'));
  assert.throws(()=>sequence('failure','failure','resolved'));
  assert.equal(sequence('failure','failure','reassess','failure').next,'ESCALATE');
  assert.equal(sequence('failure','failure','reassess','resolved').next,'RESOLVED');
});
test('stagnation and resolution are bounded',()=>{
  assert.equal(sequence('review-stagnant','review-progress','review-stagnant').next,'CONTINUE');
  assert.equal(sequence('review-stagnant','review-stagnant').next,'ESCALATE');
  assert.throws(()=>sequence('no-progress','failure'));
  assert.throws(()=>sequence('resolved','failure'));
  assert.throws(()=>decision([{type:'failure',evidence:''}]));
});
