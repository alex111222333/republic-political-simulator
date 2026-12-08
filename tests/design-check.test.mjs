import test from 'node:test';
import assert from 'node:assert/strict';
import {checkDesign, digest, needsMechanic} from '../scripts/design-check.mjs';
import {mkdtempSync, mkdirSync, writeFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {execFileSync, spawnSync} from 'node:child_process';

const spec = ['Scope', 'Rules', 'Permissions', 'Systemic effects', 'Dependencies', 'Statistics', 'Design principles', 'Acceptance criteria', 'Test plan'].map(h => `## ${h}\nConcrete requirement for ${h}.\n`).join('\n');
function fixture() {
  const m = {id:'MEC-001',title:'Headquarters',target:'0.0.3',status:'approved',spec:'docs/mechanics/MEC-001-headquarters.md',approval:{by:'Project owner',date:'2026-12-08',source:'https://example.test/approval/1',quote:'I approve MEC-001 revision 1.',specSha256:digest(spec)}};
  const registry = {version:1,mechanics:[m]};
  const manifest = {version:1,mechanics:[{id:m.id,files:['src/simulation/new.mjs'],tests:['tests/new.test.mjs'],docs:['docs/PROJECT_STATE.md']}]};
  const files = {'docs/mechanics/registry.json':JSON.stringify(registry),[m.spec]:spec,'.design/change.json':JSON.stringify(manifest),'tests/new.test.mjs':'test code','docs/PROJECT_STATE.md':'state'};
  const base = {...files};
  const changed = ['src/simulation/new.mjs','.design/change.json','tests/new.test.mjs','docs/PROJECT_STATE.md'];
  const run = () => checkDesign({read:p=>files[p],baseRead:p=>base[p],changed,listSpecs:()=>Object.keys(files).filter(p=>p.endsWith('.md')&&p.startsWith('docs/mechanics/'))});
  const update = () => files['docs/mechanics/registry.json'] = JSON.stringify(registry);
  return {m,registry,manifest,files,base,changed,run,update};
}
test('approved implementation with prior approval, coverage, tests and docs passes', () => assert.deepEqual(fixture().run(), []));
test('documentation-only proposal passes without approval', () => { const f=fixture();f.m.status='proposed';f.m.approval=null;f.update();f.changed.splice(0,4,'docs/mechanics/registry.json');assert.deepEqual(f.run(),[]); });
test('missing specification fails', () => { const f=fixture();delete f.files[f.m.spec];assert.match(f.run().join(),/missing specification/); });
test('proposed implementation fails', () => { const f=fixture();f.m.status='proposed';f.m.approval=null;f.update();assert.match(f.run().join(),/approval must already exist/); });
test('approval first added in implementation PR fails', () => { const f=fixture();f.base['docs/mechanics/registry.json']=JSON.stringify({version:1,mechanics:[]});assert.match(f.run().join(),/already exist/); });
test('changed spec invalidates approval hash', () => { const f=fixture();f.files[f.m.spec]+='\nNew rule';assert.match(f.run().join(),/matching spec hash/); });
test('reapproval of new spec in same PR fails', () => { const f=fixture();f.files[f.m.spec]+='\nNew rule';f.m.approval.specSha256=digest(f.files[f.m.spec]);f.update();assert.match(f.run().join(),/already exist/); });
test('missing explicit approval evidence fails', () => { const f=fixture();f.m.approval.quote='';f.update();assert.match(f.run().join(),/explicit approval/); });
test('duplicate IDs and unknown states fail', () => { const f=fixture();f.registry.mechanics.push({...f.m,status:'magic'});f.update();assert.match(f.run().join(),/duplicate ID/);assert.match(f.run().join(),/invalid status/); });
test('unregistered specification fails', () => { const f=fixture();f.files['docs/mechanics/MEC-002-other.md']=spec;assert.match(f.run().join(),/Unregistered/); });
test('acceptance criteria and test plan are mandatory', () => { const f=fixture();f.files[f.m.spec]=spec.replace('## Acceptance criteria','## Missing').replace('## Test plan','## Missing again');assert.match(f.run().join(),/missing Acceptance criteria/);assert.match(f.run().join(),/missing Test plan/); });
test('uncovered runtime file, including deletion/rename, fails', () => { const f=fixture();f.changed.push('App.js');assert.match(f.run().join(),/No approved mechanic covers App.js/); });
test('missing/stale manifest fails', () => { const f=fixture();f.changed.splice(1,1);assert.match(f.run().join(),/Update .design/);delete f.files['.design/change.json'];assert.match(f.run().join(),/require a manifest/); });
test('missing changed tests/docs fail', () => { const f=fixture();f.changed.splice(2,2);assert.match(f.run().join(),/changed test files/);assert.match(f.run().join(),/updated documentation/); });
test('tested/validated states require distinct evidence', () => { const f=fixture();f.m.status='validated';f.update();assert.match(f.run().join(),/test evidence/);assert.match(f.run().join(),/human validation/); });
test('unknown paths/config cannot silently bypass gate', () => { for(const p of ['App.js','src/new.ts','assets/a.png','package.json','app.json','new-folder/feature.js'])assert(needsMechanic(p));assert(!needsMechanic('scripts/design-check.mjs')); });
test('CRLF does not invalidate specification hash', () => assert.equal(digest(spec),digest(spec.replace(/\n/g,'\r\n'))));
test('CLI uses real Git diff, passes infrastructure and rejects unapproved runtime changes', () => {
  const cwd=mkdtempSync(join(tmpdir(),'republic-design-test-'));
  const git=(...args)=>execFileSync('git',args,{cwd,encoding:'utf8'}).trim();
  const write=(p,c)=>{mkdirSync(join(cwd,p,'..'),{recursive:true});writeFileSync(join(cwd,p),c);};
  const commit=()=>{git('add','.');git('-c','user.name=Gate Test','-c','user.email=gate@example.test','commit','-m','fixture');return git('rev-parse','HEAD');};
  const cli=resolve('scripts/design-check.mjs');
  try {
    git('init');write('docs/mechanics/registry.json',JSON.stringify({version:1,mechanics:[]}));
    const base=commit();write('docs/note.md','Infrastructure only');let head=commit();
    const run=()=>spawnSync(process.execPath,[cli],{cwd,encoding:'utf8',env:{...process.env,DESIGN_BASE:base,DESIGN_HEAD:head}});
    assert.equal(run().status,0);
    write('src/feature.mjs','export const feature = true;');head=commit();
    const denied=run();assert.equal(denied.status,1);assert.match(denied.stderr,/require a manifest/);
    const invalid=spawnSync(process.execPath,[cli],{cwd,encoding:'utf8',env:{...process.env,DESIGN_BASE:'',DESIGN_HEAD:head}});
    assert.equal(invalid.status,1);assert.match(invalid.stderr,/DESIGN_BASE is required/);
  } finally { rmSync(cwd,{recursive:true,force:true}); }
});
