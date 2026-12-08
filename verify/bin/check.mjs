#!/usr/bin/env node
import { spawnSync, execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdtempSync, lstatSync, readlinkSync, realpathSync, existsSync, renameSync } from 'node:fs';
import { join, resolve, relative, isAbsolute, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const git = (cwd, args) => execFileSync('git', args, { cwd, maxBuffer: 32 * 1024 * 1024 });
const hash = value => createHash('sha256').update(value).digest('hex');
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const validId = id => typeof id === 'string' && /^[a-zA-Z0-9][a-zA-Z0-9_-]{0,63}$/.test(id);
const inside = (root, path) => { const rel = relative(root, path); return !rel || (!isAbsolute(rel) && rel !== '..' && !rel.startsWith('..'+sep)); };
const rootOf = cwd => realpathSync(git(cwd, ['rev-parse','--show-toplevel']).toString().trim());
export function snapshot(root) {
  const head = git(root, ['rev-parse','HEAD']).toString().trim();
  const index = git(root, ['ls-files','--stage','-z']);
  if (index.toString().split('\0').some(line => line.startsWith('160000 '))) throw Error('Submodules unsupported: verify separately');
  const names = [...new Set(git(root,['ls-files','--cached','--others','--exclude-standard','-z']).toString().split('\0').filter(Boolean))].sort();
  const entries = names.map(name => {
    const path = join(root,name);
    let stat;
    try { stat = lstatSync(path); } catch (e) { if (e.code === 'ENOENT' || e.code === 'ENOTDIR') return [name,'missing']; throw e; }
    if (!inside(root, realpathSync(resolve(path,'..')))) throw Error('Path escapes repository: '+name);
    if (stat.isSymbolicLink()) return [name,'symlink',readlinkSync(path)];
    if (!stat.isFile()) throw Error('Unsupported file type: '+name);
    return [name,stat.mode & 0o777,hash(readFileSync(path))];
  });
  return hash(JSON.stringify([head,hash(index),entries]));
}
export function validatePlan(plan) {
  if (!plan || plan.version !== 1 || !Array.isArray(plan.checks) || !plan.checks.length) throw Error('Expected version 1 and nonempty checks');
  const ids = new Set();
  for (const c of plan.checks) {
    if (!c || !validId(c.id) || ids.has(c.id) || !Array.isArray(c.argv) || !c.argv.length || c.argv.some(a => typeof a !== 'string' || !a.length || a.includes('\0')) || !Number.isSafeInteger(c.timeoutMs) || c.timeoutMs < 1 || c.timeoutMs > 3600000) throw Error('Invalid or duplicate check');
    ids.add(c.id);
  }
  return plan;
}
const statePath = dir => join(dir,'state.json');
const save = (dir,state) => {
  const tmp = join(dir,'state.tmp');
  writeFileSync(tmp,JSON.stringify(state,null,2),{mode:0o600,flag:'wx'});
  renameSync(tmp,statePath(dir));
};
export function init(cwd,planPath) {
  const root = rootOf(cwd), plan = validatePlan(read(planPath));
  const temp = realpathSync(tmpdir());
  if (inside(root,temp)) throw Error('Temporary directory must be outside repository');
  const dir = mkdtempSync(join(temp,'skill-check-'));
  save(dir,{version:1,root,plan,planHash:hash(JSON.stringify(plan)),results:{}});
  return dir;
}
function load(dir) {
  const state = read(statePath(dir));
  validatePlan(state.plan);
  if (state.version !== 1 || state.planHash !== hash(JSON.stringify(state.plan)) || rootOf(state.root) !== state.root || !state.results || typeof state.results !== 'object') throw Error('Invalid state');
  return state;
}
export function run(dir,id) {
  const s = load(dir), c = s.plan.checks.find(c => c.id === id);
  if (!c) throw Error('Unknown check: '+id);
  const before = snapshot(s.root);
  const started = Date.now();
  const r = spawnSync(c.argv[0],c.argv.slice(1),{cwd:s.root,timeout:c.timeoutMs,maxBuffer:4*1024*1024,encoding:'utf8',stdio:['ignore','pipe','pipe'],killSignal:'SIGKILL'});
  const after = snapshot(s.root);
  const record = {id,argv:c.argv,planHash:s.planHash,before,after,exitCode:r.status,signal:r.signal,error:r.error?.code ?? null,durationMs:Date.now()-started,stdout:r.stdout ?? '',stderr:r.stderr ?? '',status:!r.error && r.status===0 && before===after?'PASS':'FAIL'};
  Object.defineProperty(s.results,id,{value:record,enumerable:true,writable:true,configurable:true});
  save(dir,s);
  return record;
}
export function complete(dir) {
  const s=load(dir), current=snapshot(s.root);
  const checks=s.plan.checks.map(c=>{
    const r=Object.hasOwn(s.results,c.id)?s.results[c.id]:null;
    const status=!r?'NOT RUN':r.planHash!==s.planHash || JSON.stringify(r.argv)!==JSON.stringify(c.argv) || r.before!==current || r.after!==current?'STALE':r.status==='PASS' && r.exitCode===0 && r.signal===null && r.error===null?'PASS':'FAIL';
    return {id:c.id,status};
  });
  return {mechanicalChecksPassed:checks.every(c=>c.status==='PASS'),snapshot:current,checks,limitations:'Configured commands only; not proof of semantic acceptance, user authority, independent review, or tamper resistance.'};
}
if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  try {
    const [action,a,b,...extra]=process.argv.slice(2);
    if (extra.length) throw Error('Unexpected arguments');
    if (action==='init' && a && !b) console.log(init(process.cwd(),resolve(a)));
    else if (action==='run' && a && b) {const r=run(resolve(a),b); console.log(JSON.stringify({...r,stdout:undefined,stderr:undefined})); if(r.status!=='PASS') process.exitCode=1;}
    else if (action==='complete' && a && !b) {const r=complete(resolve(a)); console.log(JSON.stringify(r,null,2)); if(!r.mechanicalChecksPassed) process.exitCode=1;}
    else throw Error('Usage: check.mjs init PLAN | run STATE_DIR ID | complete STATE_DIR');
  } catch(e) {console.error(e.message);process.exitCode=2;}
}
