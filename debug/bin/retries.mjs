import { mkdtempSync, readFileSync, writeFileSync, renameSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function decision(events) {
  let failures=0, stagnantReviews=0, reassessed=false, stopped=false, resolved=false;
  for(const e of events){
    if(stopped||resolved) throw Error('Objective already stopped or resolved');
    if(!e||typeof e.evidence!=='string'||!e.evidence.trim())throw Error('Evidence required');
    switch(e.type){
      case 'failure':
        if(failures===2&&!reassessed)throw Error('Reassess before third attempt');
        failures++; if(failures>=3)stopped=true; break;
      case 'reassess':
        if(failures!==2||reassessed)throw Error('Reassessment not due');
        reassessed=true; break;
      case 'review-stagnant': stagnantReviews++;if(stagnantReviews>=2)stopped=true;break;
      case 'review-progress': stagnantReviews=0;break;
      case 'no-progress': stopped=true;break;
      case 'resolved': if(failures===2&&!reassessed)throw Error('Reassess before further attempt');resolved=true;break;
      default:throw Error('Unknown event');
    }
  }
  return {failures,stagnantReviews,next:stopped?'ESCALATE':resolved?'RESOLVED':failures===2&&!reassessed?'REASSESS':'CONTINUE'};
}
const file=dir=>join(dir,'ledger.json');
function save(dir,state){const p=join(dir,'ledger.tmp');writeFileSync(p,JSON.stringify(state,null,2),{mode:0o600,flag:'wx'});renameSync(p,file(dir));}
function load(dir){const s=JSON.parse(readFileSync(file(dir),'utf8'));if(s.version!==1||typeof s.objective!=='string'||!s.objective.trim()||!Array.isArray(s.events))throw Error('Invalid ledger');decision(s.events);return s;}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  try{
    const [cmd,a,b,c,...rest]=process.argv.slice(2);
    if(rest.length)throw Error('Unexpected arguments');
    if(cmd==='init'&&a?.trim()&&!b&&!c){const dir=mkdtempSync(join(tmpdir(),'skill-retry-'));save(dir,{version:1,objective:a,events:[]});console.log(dir);}
    else if(cmd==='status'&&a&&!b&&!c){const s=load(a);console.log(JSON.stringify({objective:s.objective,...decision(s.events)}));}
    else if(cmd==='record'&&a&&b&&c){const s=load(a);s.events.push({type:b,evidence:c});const d=decision(s.events);save(a,s);console.log(JSON.stringify(d));}
    else throw Error('Usage: retries.mjs init OBJECTIVE | status DIR | record DIR EVENT EVIDENCE');
  }catch(e){console.error(e.message);process.exitCode=2;}
}
