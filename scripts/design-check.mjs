import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';

export const digest = text => createHash('sha256').update(text.replace(/\r\n/g, '\n')).digest('hex');
const approved = new Set(['approved', 'implementing', 'implemented', 'tested', 'validated']);
const states = new Set(['proposed', ...approved, 'rejected', 'superseded']);
const sections = ['Scope', 'Rules', 'Permissions', 'Systemic effects', 'Dependencies', 'Statistics', 'Design principles', 'Acceptance criteria', 'Test plan'];
// Every path outside this small infrastructure/documentation list needs a mechanic.
export const needsMechanic = p => !(/^(docs\/|tests\/|scripts\/|\.github\/)/.test(p) || ['AGENTS.md', 'README.md', 'CHANGELOG.md', '.gitignore', '.design/change.json'].includes(p));
const meaningful = x => typeof x === 'string' && x.trim() && !/^(TBD|TODO|pending|<.*>)$/i.test(x.trim());

export function checkDesign({read, listSpecs, changed = [], baseRead = () => null}) {
  const errors = [];
  const fail = s => errors.push(s);
  let registry;
  try { registry = JSON.parse(read('docs/mechanics/registry.json')); } catch { return ['Missing or invalid mechanic registry']; }
  if (!registry || registry.version !== 1 || !Array.isArray(registry.mechanics)) return ['Invalid registry schema'];
  const ids = new Set(), paths = new Set();
  for (const m of registry.mechanics) {
    if (!m || typeof m !== 'object') { fail('Invalid mechanic entry'); continue; }
    if (!/^MEC-\d{3,}$/.test(m.id) || ids.has(m.id)) fail(`Invalid or duplicate ID: ${m.id}`);
    ids.add(m.id);
    if (!states.has(m.status)) fail(`${m.id}: invalid status`);
    if (!meaningful(m.title) || !meaningful(m.target)) fail(`${m.id}: title/target required`);
    if (typeof m.spec !== 'string' || !/^docs\/mechanics\/MEC-\d{3,}[-a-z0-9]*\.md$/.test(m.spec) || !m.spec.split('/').pop().startsWith(m.id+'-') || paths.has(m.spec)) {
      fail(`${m.id}: invalid or duplicate spec path`); continue;
    }
    paths.add(m.spec);
    const spec = read(m.spec);
    if (!spec) { fail(`${m.id}: missing specification`); continue; }
    for (const heading of sections) {
      const body = spec.split(`## ${heading}\n`)[1]?.split('\n## ')[0]?.trim();
      if (!meaningful(body)) fail(`${m.id}: missing ${heading}`);
    }
    if (approved.has(m.status)) {
      const a = m.approval;
      if (!a || !meaningful(a.by) || !meaningful(a.source) || !meaningful(a.quote) || !/^\d{4}-\d{2}-\d{2}$/.test(a.date || '') || a.specSha256 !== digest(spec)) fail(`${m.id}: explicit approval evidence and matching spec hash required`);
    } else if (m.approval !== null) fail(`${m.id}: non-approved state must have null approval`);
    if (['tested', 'validated'].includes(m.status) && !meaningful(m.testEvidence)) fail(`${m.id}: test evidence required`);
    if (m.status === 'validated' && !meaningful(m.validationEvidence)) fail(`${m.id}: human validation evidence required`);
  }
  for (const p of listSpecs()) if (/\/MEC-.*\.md$/.test(p) && !paths.has(p)) fail(`Unregistered specification: ${p}`);
  const runtime = changed.filter(needsMechanic);
  if (!runtime.length) return errors;
  let manifest, base;
  try { manifest = JSON.parse(read('.design/change.json')); base = JSON.parse(baseRead('docs/mechanics/registry.json')); }
  catch { return [...errors, 'Gameplay/config changes require a manifest and previously registered approval on the base branch']; }
  if (!manifest || !base || !Array.isArray(base.mechanics)) return [...errors, 'Gameplay/config changes require a manifest and previously registered approval on the base branch'];
  if (!changed.includes('.design/change.json')) fail('Update .design/change.json for this implementation');
  if (manifest.version !== 1 || !Array.isArray(manifest.mechanics) || !manifest.mechanics.length) return [...errors, 'Invalid implementation manifest'];
  const covered = new Set();
  for (const item of manifest.mechanics) {
    if (!item || typeof item !== 'object') { fail('Invalid manifest entry'); continue; }
    const m = registry.mechanics.find(m => m?.id === item.id);
    const previous = base.mechanics.find(m => m?.id === item.id);
    if (!m || !approved.has(m.status) || !previous || !approved.has(previous.status) || !previous.approval || previous.approval.specSha256 !== m.approval?.specSha256 || digest(baseRead(previous.spec) || '') !== previous.approval.specSha256) fail(`${item.id}: approval must already exist on base for the same specification`);
    if (!Array.isArray(item.files) || !item.files.length) fail(`${item.id}: implementation files required`);
    for (const p of Array.isArray(item.files) ? item.files : []) { if (!runtime.includes(p)) fail(`${item.id}: stale/unrelated implementation path ${p}`); covered.add(p); }
    if (!Array.isArray(item.tests) || !item.tests.length || item.tests.some(p => typeof p !== 'string' || !p.startsWith('tests/') || !changed.includes(p) || !read(p))) fail(`${item.id}: changed test files required`);
    if (!Array.isArray(item.docs) || !item.docs.length || item.docs.some(p => typeof p !== 'string' || !p.startsWith('docs/') || !changed.includes(p) || !read(p))) fail(`${item.id}: updated documentation required`);
  }
  for (const p of runtime) if (!covered.has(p)) fail(`No approved mechanic covers ${p}`);
  return errors;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try {
    const base = process.env.DESIGN_BASE;
    const head = process.env.DESIGN_HEAD || 'HEAD';
    const git = args => execFileSync('git', args, {encoding:'utf8'});
    if (!base) throw new Error('DESIGN_BASE is required; use the PR base SHA or push before SHA');
    if (!/^[a-f0-9]{40}$/.test(base) || !/^[a-f0-9]{40}$/.test(head)) throw new Error('Expected full base/head commit SHAs');
    const changed = git(['diff', '--name-only', '--no-renames', '-z', base, head]).split('\0').filter(Boolean);
    const read = p => existsSync(p) ? readFileSync(p, 'utf8') : null;
    const baseRead = p => { try { return git(['show', `${base}:${p}`]); } catch { return null; } };
    const errors = checkDesign({read, baseRead, changed, listSpecs: () => readdirSync('docs/mechanics').map(p => `docs/mechanics/${p}`)});
    if (errors.length) throw new Error(errors.join('\n'));
    console.log(`Design check passed (${changed.length} changed files)`);
  } catch (e) { console.error(e.message); process.exitCode = 1; }
}
