import { readFileSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
export function summarize(root) {
  const manifest=JSON.parse(readFileSync(join(root,'manifest.json'),'utf8'));
  const arms=manifest.config.arms.map(a=>({id:a.id,model:a.model,skillRef:a.skillRef,scheduled:0,collected:0,failed:0,blocked:0,missing:0,changed:0,unscored:0,durations:[]}));
  const byId=new Map(arms.map(a=>[a.id,a]));
  for(const [index,job] of manifest.jobs.entries()){
    const a=byId.get(job.arm);
    if(!a) throw Error('Unknown manifest arm');
    a.scheduled++;
    const path=join(root,'result-'+index+'.json');
    if(!existsSync(path)){a.missing++;continue;}
    const r=JSON.parse(readFileSync(path,'utf8'));
    if(r.index!==index||r.arm!==job.arm) throw Error('Result identity mismatch: '+index);
    const status={COLLECTED:'collected',FAILED:'failed',BLOCKED:'blocked'}[r.execution];
    if(!status) throw Error('Unknown execution status');
    a[status]++;
    if(r.changed===true)a.changed++;
    if(r.behavioralVerdict==='UNSCORED')a.unscored++;
    if(Number.isFinite(r.durationMs)&&r.durationMs>=0)a.durations.push(r.durationMs);
  }
  return arms.map(({durations,...a})=>{
    durations.sort((a,b)=>a-b);
    const n=durations.length;
    return {...a,medianDurationMs:n?(durations[Math.floor((n-1)/2)]+durations[Math.floor(n/2)])/2:null};
  });
}
if(process.argv[1]&&resolve(process.argv[1])===new URL(import.meta.url).pathname){
  if(process.argv.length!==3)throw Error('Usage: summarize.mjs RUN_DIRECTORY');
  console.log(JSON.stringify({arms:summarize(process.argv[2]),note:'Collection statistics only; no behavioral reliability score.'},null,2));
}
