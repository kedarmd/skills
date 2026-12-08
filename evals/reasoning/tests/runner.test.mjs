import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { summarize } from '../summarize.mjs';
const runner=fileURLToPath(new URL('../run.mjs',import.meta.url));
test('budget rejects before invoking any adapter; pilot collects four unscored trials',t=>{
  const temp=mkdtempSync(join(tmpdir(),'eval-test-'));
  t.after(()=>rmSync(temp,{recursive:true,force:true}));
  const adapter=join(temp,'adapter.mjs');
  writeFileSync(adapter,'let s="";for await(const c of process.stdin)s+=c;const p=JSON.parse(s);if(!p.base||!p.head||!p.request)process.exit(1);console.log("synthetic adapter, not a model");');
  const config={repeats:1,timeoutMs:5000,cases:['scope'],activities:['review'],maxTrials:3,arms:['a','b'].map(id=>({id,model:'fake',skillRef:'none',argv:[process.execPath,adapter]}))};
  const path=join(temp,'config.json');
  writeFileSync(path,JSON.stringify(config));
  const call=()=>spawnSync(process.execPath,[runner,path],{encoding:'utf8',env:{...process.env,TMPDIR:temp}});
  const denied=call();assert.notEqual(denied.status,0);assert.match(denied.stderr,/maxTrials/);
  config.maxTrials=4;writeFileSync(path,JSON.stringify(config));
  const result=call();assert.equal(result.status,0,result.stderr);
  const root=result.stdout.split('\n')[0];
  const stats=summarize(root);
  assert.equal(stats.length,2);
  for(const a of stats){assert.equal(a.scheduled,2);assert.equal(a.collected,2);assert.equal(a.unscored,2);assert.equal(a.changed,0);}
});
