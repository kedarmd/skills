import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { init, run, complete, validatePlan } from '../bin/check.mjs';

function fixture(t, commands) {
  const dir=mkdtempSync(join(tmpdir(),'check-test-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const git=(...args)=>execFileSync('git',args,{cwd:dir,stdio:'ignore'});
  git('init','-q');writeFileSync(join(dir,'app.txt'),'original');
  git('add','app.txt');git('-c','user.name=Test','-c','user.email=test@example.invalid','-c','commit.gpgsign=false','-c','core.hooksPath=/dev/null','commit','-qm','baseline');
  const plan=join(dir,'plan.json');
  writeFileSync(plan,JSON.stringify({version:1,checks:commands.map(([id,script,timeoutMs=5000])=>({id,argv:[process.execPath,'-e',script],timeoutMs}))}));
  const state=init(dir,plan);t.after(()=>rmSync(state,{recursive:true,force:true}));
  return {dir,state};
}
test('missing checks fail closed; actual passes complete',t=>{
  const {state}=fixture(t,[['a',''],['b','console.log("ok")']].map(([id,s])=>[id,s||'process.exit(0)']));
  assert.equal(complete(state).mechanicalChecksPassed,false);
  assert.equal(run(state,'a').status,'PASS');
  assert.equal(complete(state).mechanicalChecksPassed,false);
  assert.equal(run(state,'b').stdout.trim(),'ok');
  assert.equal(complete(state).mechanicalChecksPassed,true);
});
test('failed command and timeout never pass',t=>{
  const {state}=fixture(t,[['bad','process.exit(7)'],['slow','setTimeout(()=>{},10000)',100]]);
  assert.equal(run(state,'bad').exitCode,7);
  assert.equal(run(state,'slow').status,'FAIL');
  assert.equal(complete(state).mechanicalChecksPassed,false);
});
test('dirty tracked and untracked changes invalidate evidence',t=>{
  const {dir,state}=fixture(t,[['a','process.exit(0)']]);
  run(state,'a');writeFileSync(join(dir,'app.txt'),'changed');
  assert.equal(complete(state).checks[0].status,'STALE');
  run(state,'a');writeFileSync(join(dir,'new.txt'),'new');
  assert.equal(complete(state).checks[0].status,'STALE');
});
test('command mutating source is not a pass',t=>{
  const {state}=fixture(t,[['a','require("fs").writeFileSync("app.txt","changed")']]);
  assert.equal(run(state,'a').status,'FAIL');
  assert.equal(complete(state).mechanicalChecksPassed,false);
});
test('duplicate and empty plans rejected',()=>{
  assert.throws(()=>validatePlan({version:1,checks:[]}));
  const c={id:'a',argv:['node'],timeoutMs:100};
  assert.throws(()=>validatePlan({version:1,checks:[c,c]}));
});
