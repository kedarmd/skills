import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {render,validate} from '../bin/render-report.mjs';
const fixture=()=>JSON.parse(readFileSync(new URL('../examples/sample.json',import.meta.url),'utf8'));
test('valid and empty reports render offline',()=>{const d=fixture();assert.match(render(d),/Duplicated validation/);d.findings=[];assert.match(render(d),/"findings":\[\]/);assert.doesNotMatch(render(d),/<script[^>]+src=/)});
test('script breakout escaped',()=>{const d=fixture();d.project='</script><script>alert(1)</script>';assert.ok(!render(d).includes(d.project));assert.ok(render(d).includes('\\u003c/script'))});
test('invalid evidence and review rejected',()=>{const d=fixture();d.review='self';assert.throws(()=>validate(d));d.review='independent';d.findings[0].evidence=[];assert.throws(()=>validate(d))});
test('duplicate ids, dangling edges and dependency cycles rejected',()=>{let d=fixture();d.findings.push(d.findings[0]);assert.throws(()=>validate(d));d=fixture();d.findings[0].before.edges[0].to='missing';assert.throws(()=>validate(d));d=fixture();d.findings[0].dependsOn=['R-01'];assert.throws(()=>validate(d))});
