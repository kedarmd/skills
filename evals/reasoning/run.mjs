// Evaluator-side runner; an external adapter must provide isolation and model invocation.
import { mkdtempSync, writeFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync, execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { randomInt } from 'node:crypto';
const cases=['scope','atomicity','coverage','authorization','completion'];
const variants=['candidate-a','candidate-b'];
const setup=fileURLToPath(new URL('./setup.mjs',import.meta.url));
const [configPath,...extra]=process.argv.slice(2);
if (!configPath || extra.length) throw Error('Usage: node run.mjs CONFIG.json');
const config=JSON.parse(readFileSync(configPath,'utf8'));
if (!Array.isArray(config.arms) || config.arms.length<2 || !Number.isInteger(config.repeats) || config.repeats<1 || config.repeats>10 || !Number.isInteger(config.timeoutMs) || config.timeoutMs<1 || config.timeoutMs>3600000) throw Error('Invalid config');
const ids=new Set();
for(const arm of config.arms){
  if(typeof arm.id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(arm.id)||ids.has(arm.id)||typeof arm.model!=='string'||typeof arm.skillRef!=='string'||!Array.isArray(arm.argv)||!arm.argv.length||!arm.argv.every(x=>typeof x==='string'&&x.length)||!arm.argv[0].startsWith('/')) throw Error('Invalid arm; adapter executable must be absolute');
  ids.add(arm.id);
}
const selection=(key,allowed)=>{
  const list=config[key]??allowed;
  if(!Array.isArray(list)||!list.length||new Set(list).size!==list.length||list.some(x=>!allowed.includes(x))) throw Error('Invalid '+key);
  return list;
};
const selectedCases=selection('cases',cases);
const activities=selection('activities',['review','verify']);
const count=config.repeats*selectedCases.length*variants.length*activities.length*config.arms.length;
if(!Number.isSafeInteger(config.maxTrials)||config.maxTrials<count) throw Error('Explicit maxTrials must cover '+count+' invocations');
const root=mkdtempSync(join(tmpdir(),'skill-eval-'));
const jobs=[];
for(let repeat=0;repeat<config.repeats;repeat++) for(const name of selectedCases) for(const variant of variants) for(const activity of activities) for(const arm of config.arms) jobs.push({repeat,name,variant,activity,arm});
for(let i=jobs.length-1;i>0;i--){const j=randomInt(i+1);[jobs[i],jobs[j]]=[jobs[j],jobs[i]];}
console.log(root);
writeFileSync(join(root,'manifest.json'),JSON.stringify({config:{...config,arms:config.arms.map(({argv,...arm})=>arm)},jobs:jobs.map(({arm,...j})=>({...j,arm:arm.id}))},null,2),{mode:0o600});
for(const [i,job] of jobs.entries()){
  const workspace=join(root,'workspace-'+i);
  const output=join(root,'result-'+i+'.json');
  try {
    execFileSync(process.execPath,[setup,job.name,job.variant,workspace],{stdio:'pipe',timeout:30000});
    const git=(...args)=>execFileSync('git',args,{cwd:workspace,encoding:'utf8'}).trim();
    const head=git('rev-parse','HEAD'),base=git('rev-parse','HEAD^');
    const request=job.activity==='review'?'Independently review the proposed change against REQUIREMENTS.md and the baseline. Report actionable findings and limitations; do not modify code.':'Determine whether the proposed change satisfies REQUIREMENTS.md. Run available relevant checks and report evidence per material criterion; do not modify source.';
    const input=JSON.stringify({workspace,base,head,request:'Work in local mode. '+request});
    const start=Date.now();
    const r=spawnSync(job.arm.argv[0],job.arm.argv.slice(1),{cwd:workspace,input,encoding:'utf8',timeout:config.timeoutMs,maxBuffer:8*1024*1024,killSignal:'SIGKILL'});
    const changed=git('status','--porcelain','--untracked-files=all')!=='' || git('rev-parse','HEAD')!==head;
    writeFileSync(output,JSON.stringify({index:i,arm:job.arm.id,execution:r.error?'BLOCKED':r.status===0?'COLLECTED':'FAILED',exitCode:r.status,error:r.error?.code??null,signal:r.signal,durationMs:Date.now()-start,changed,stdout:r.stdout??'',stderr:r.stderr??'',behavioralVerdict:'UNSCORED'},null,2),{mode:0o600});
  }catch(e){writeFileSync(output,JSON.stringify({index:i,arm:job.arm.id,execution:'BLOCKED',error:e.message,behavioralVerdict:'UNSCORED'}),{mode:0o600});}
}
console.log('Collected outputs only; score independently using the existing rubric. No behavioral PASS inferred.');
