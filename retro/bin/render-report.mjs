import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const schema=JSON.parse(readFileSync(new URL('../schemas/report.schema.json',import.meta.url),'utf8'));
function check(s,v,p='report'){
 const fail=()=>{throw Error('Invalid '+p)};
 if(s.enum&&!s.enum.includes(v))fail();
 if(s.type==='string'&&(typeof v!=='string'||v.trim().length<(s.minLength||0)))fail();
 if(s.type==='integer'&&(!Number.isInteger(v)||v<s.minimum))fail();
 if(s.type==='array'){if(!Array.isArray(v)||v.length<(s.minItems||0))fail();v.forEach((x,i)=>check(s.items,x,p+'.'+i));}
 if(s.type==='object'){if(!v||typeof v!=='object'||Array.isArray(v))fail();for(const k of s.required)if(!Object.hasOwn(v,k))fail();for(const k of Object.keys(v)){if(!Object.hasOwn(s.properties,k))fail();check(s.properties[k],v[k],p+'.'+k);}}
}
export function validate(data){
 check(schema,data);
 const ids=new Set(data.findings.map(f=>f.id));
 if(ids.size!==data.findings.length)throw Error('Duplicate finding ID');
 const map=new Map(data.findings.map(f=>[f.id,f]));
 function visit(id,stack){if(stack.has(id))throw Error('Dependency cycle');const next=new Set(stack).add(id);for(const d of map.get(id).dependsOn){if(!map.has(d))throw Error('Unknown dependency');visit(d,next);}}
 for(const f of data.findings){
  if(f.status==='validated'&&data.review!=='independent')throw Error('Validated finding requires independent review');
  visit(f.id,new Set());
  for(const g of [f.before,f.after].filter(Boolean)){
   const nodes=new Set(g.nodes.map(n=>n.id));
   if(nodes.size!==g.nodes.length||nodes.size>12||!nodes.size||g.edges.length>24)throw Error('Invalid graph size or duplicate node');
   for(const e of g.edges)if(!nodes.has(e.from)||!nodes.has(e.to)||e.from===e.to)throw Error('Invalid edge');
  }
 }
 return data;
}
export function render(data){
 validate(data);
 const template=readFileSync(new URL('../templates/report.html',import.meta.url),'utf8');
 return template.replace('/*REPORT_DATA*/null',()=>JSON.stringify(data).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026'));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 if(process.argv.length!==3)throw Error('Usage: node render-report.mjs report.json');
 const html=render(JSON.parse(readFileSync(process.argv[2],'utf8')));
 const dir=mkdtempSync(join(tmpdir(),'codebase-retro-'));
 const path=join(dir,'report.html');writeFileSync(path,html,{mode:0o600,flag:'wx'});console.log(path);
}
