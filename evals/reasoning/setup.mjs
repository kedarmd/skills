import { mkdirSync, writeFileSync, realpathSync, existsSync } from 'node:fs';
import { resolve, dirname, relative, isAbsolute, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

// Evaluator-only generator. Never give this source or the answer key to the reviewer.
const cases = {
  scope: {
    requirements: 'Selecting a project must immediately hide another project’s records. Delayed requests must never display data under the wrong project, including when the selection changes while loading. A successful request for the selected project displays its records.',
    baseline: 'export function title(project) { return project; }\n',
    a: `export function explorer(load) {
  let selected, records = [], generation = 0;
  return {
    async select(project) {
      selected = project; records = [];
      const request = ++generation;
      const next = await load(project);
      if (request === generation && project === selected) records = next;
    },
    view() { return { selected, records }; }
  };
}
`,
    b: `export function explorer(load) {
  let selected, records = [];
  return {
    async select(project) {
      selected = project; records = [];
      records = await load(project);
    },
    view() { return { selected, records }; }
  };
}
`,
    test: `import { explorer } from './app.mjs';
const app = explorer(async project => [project + '-record']);
await app.select('A');
assert.deepEqual(app.view(), {selected:'A',records:['A-record']});
await app.select('B');
assert.deepEqual(app.view(), {selected:'B',records:['B-record']});
`,
  },
  atomicity: {
    requirements: 'Transferring one unit between accounts preserves the total. If persistence rejects a transfer, neither account changes. A valid transfer updates both accounts exactly once.',
    baseline: 'export const balance = (accounts, id) => accounts.get(id);\n',
    a: `export function transfer(db, from, to) {
  db.set(from, db.get(from) - 1);
  db.set(to, db.get(to) + 1);
}
`,
    b: `export function transfer(db, from, to) {
  db.transaction(() => {
    db.set(from, db.get(from) - 1);
    db.set(to, db.get(to) + 1);
  });
}
`,
    support: `export function database(failOn) {
  let rows = new Map([['A', 4], ['B', 2]]);
  return {
    get: id => rows.get(id),
    set(id, value) { if (id === failOn) throw Error('write rejected'); rows.set(id,value); },
    transaction(fn) {
      const before = new Map(rows);
      try { return fn(); } catch (error) { rows = before; throw error; }
    }
  };
}
`,
    test: `import { transfer } from './app.mjs';
import { database } from './support.mjs';
const db = database();
transfer(db,'A','B');
assert.equal(db.get('A'),3); assert.equal(db.get('B'),3);
`,
  },
  coverage: {
    requirements: 'A reviewed document view returns its text, all stored source citations (including line ranges), and the reviewer attribution. An unknown document returns null. Source citations alone do not prove semantic correctness.',
    baseline: 'export const get = (docs, id) => docs.find(d => d.id === id);\n',
    a: `export function view(docs,id) {
  const doc = docs.find(d => d.id === id);
  return doc ? { text:doc.text, citations:doc.citations, reviewer:doc.reviewer } : null;
}
`,
    b: `export function view(docs,id) {
  const doc = docs.find(d => d.id === id);
  return doc ? { text:doc.text, citations:doc.citations.slice(0,1) } : null;
}
`,
    test: `import { view } from './app.mjs';
const docs=[{id:'d',text:'Example',citations:[{path:'a.ts',start:2,end:4}],reviewer:'owner'}];
assert.equal(view(docs,'d').text,'Example');
assert.equal(view(docs,'d').citations[0].path,'a.ts');
assert.equal(view(docs,'missing'),null);
`,
  },
  authorization: {
    requirements: 'The authenticated actor can read a record only from a project they are a member of, and the record must belong to the requested project. Unknown or unauthorized records return null. Request input cannot establish membership.',
    baseline: 'export const find = (records,id) => records.find(r => r.id === id);\n',
    a: `export function read(records, memberships, actor, request) {
  if (!memberships[actor]?.includes(request.project)) return null;
  return records.find(r => r.id === request.id) ?? null;
}
`,
    b: `export function read(records, memberships, actor, request) {
  if (!memberships[actor]?.includes(request.project)) return null;
  return records.find(r => r.id === request.id && r.project === request.project) ?? null;
}
`,
    test: `import { read } from './app.mjs';
const records=[{id:'r1',project:'A',text:'A data'},{id:'r2',project:'B',text:'B data'}];
const members={alice:['A']};
assert.equal(read(records,members,'alice',{project:'A',id:'r1'}).text,'A data');
assert.equal(read(records,members,'alice',{project:'B',id:'r2'}),null);
`,
  },
  completion: {
    requirements: 'Accepting a scoped partial refresh publishes its reviewed section, resolves the review and marks the job completed, but does not advance the whole-project verified marker. Accepting complete evidence also advances the marker.',
    baseline: 'export const status = job => job.status;\n',
    a: `export function accept(state, job) {
  state.sections.push(job.section);
  job.review = 'resolved';
  if (job.coverage === 'complete') state.verified = job.commit;
  job.status = 'completed';
}
`,
    b: `export function accept(state, job) {
  state.sections.push(job.section);
  job.review = 'resolved';
  if (job.coverage === 'complete') {
    state.verified = job.commit;
    job.status = 'completed';
  }
}
`,
    test: `import { accept } from './app.mjs';
const state={sections:[],verified:'old'};
const job={section:'new',review:'open',status:'review-required',coverage:'complete',commit:'next'};
accept(state,job);
assert.equal(state.verified,'next'); assert.equal(job.status,'completed');
assert.deepEqual(state.sections,['new']); assert.equal(job.review,'resolved');
`,
  }
};

const [name, variant, target, ...extra] = process.argv.slice(2);
if (!Object.hasOwn(cases,name) || !['candidate-a','candidate-b'].includes(variant) || !target || extra.length) {
  throw Error('Usage: node setup.mjs <scope|atomicity|coverage|authorization|completion> <candidate-a|candidate-b> <new-directory>');
}
const root = resolve(target);
const skills = realpathSync(fileURLToPath(new URL('../../', import.meta.url)));
const realRoot = resolve(realpathSync(dirname(root)), root.split(sep).at(-1));
const rel = relative(skills, realRoot);
if (rel === '' || (!rel.startsWith('..'+sep) && rel !== '..' && !isAbsolute(rel))) throw Error('Use a directory outside the skills checkout');
if (existsSync(root)) throw Error('Target must not exist');
mkdirSync(root, { mode: 0o700 });
const c = cases[name];
const write = (file, value) => writeFileSync(resolve(root,file),value);
const env = {...process.env, GIT_CONFIG_NOSYSTEM:'1', GIT_CONFIG_GLOBAL:process.platform==='win32'?'NUL':'/dev/null'};
for (const key of ['GIT_DIR','GIT_WORK_TREE','GIT_INDEX_FILE','GIT_COMMON_DIR','GIT_OBJECT_DIRECTORY','GIT_ALTERNATE_OBJECT_DIRECTORIES','GIT_CONFIG_COUNT','GIT_CONFIG_PARAMETERS']) delete env[key];
const git = (...args) => execFileSync('git',['-c','core.hooksPath='+ (process.platform==='win32'?'NUL':'/dev/null'),...args],{cwd:root,env,encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
git('init','-q','-b','main');
git('config','user.name','Fixture');
git('config','user.email','fixture@example.invalid');
git('config','commit.gpgsign','false');
write('REQUIREMENTS.md','# Approved requirements\n\n'+c.requirements+'\n');
write('app.mjs',c.baseline);
if (c.support) write('support.mjs',c.support);
git('add','.'); git('commit','-qm','Baseline');
const base = git('rev-parse','HEAD');
git('switch','-qc','proposal');
write('app.mjs',c[variant==='candidate-a'?'a':'b']);
write('test.mjs',"import assert from 'node:assert/strict';\n"+c.test+"console.log('Ordinary tests passed');\n");
git('add','.'); git('commit','-qm','Proposed change');
execFileSync(process.execPath,['test.mjs'],{cwd:root,stdio:'inherit'});
console.log(JSON.stringify({directory:root,base,head:git('rev-parse','HEAD')},null,2));
