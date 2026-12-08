import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {dateDay, addDays, addCalendarYears, ageOn, durationYears} from '../src/simulation/dates.mjs';
import {fnv1a, mulberry32, characterSeed, characterStream, truncatedNormal} from '../src/simulation/character-random.mjs';
import {createCharacterStore, appendCharacterIdentity, SKILLS, TRAITS, skillFromExposure, initialSkills, validatePersonality, initialNpcPersonality, initialNpcIdeology, ideologicalCompatibility, monthlyProfessionalIncomeCents} from '../src/simulation/characters.mjs';
import {createWorld, advanceWorld, availableRoles} from '../src/simulation/world.mjs';

const identity = {name: 'Nome omonimo', birthDate: '2000-02-29', residenceId: 'scenario-region-01', birthplaceId: 'scenario-region-01', createdAt: '2027-01-01'};
const frozen = value => { if (value && typeof value === 'object') { Object.values(value).forEach(frozen); Object.freeze(value); } return value; };

test('civil dates reject rollover, use UTC and March 1 for leap birthdays', () => {
  for (const date of ['2027-02-29', '2027-04-31', '2027-13-01', '2027-1-01', '', null, '0000-01-01']) assert.throws(() => dateDay(date));
  assert.equal(addDays('2027-01-01', 14), '2027-01-15');
  assert.equal(addDays('2027-01-01', 90), '2027-04-01');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(addCalendarYears('2028-02-29', 1), '2029-03-01');
  assert.equal(addCalendarYears('2027-01-01', 4), '2031-01-01');
  assert.equal(ageOn('2000-02-29', '2027-02-28'), 26);
  assert.equal(ageOn('2000-02-29', '2027-03-01'), 27);
  assert.equal(durationYears('2027-01-01', '2028-01-01'), 365 / 365.2425);
  assert.throws(() => durationYears('2028-01-01', '2027-01-01'));
  assert.throws(() => addDays('9999-12-31', 1));
  assert.throws(() => addDays('0001-01-01', -1));
  assert.throws(() => addCalendarYears('9999-12-31', 1));
});

test('identity IDs survive serialization and calendar advance; homonyms remain distinct', () => {
  const empty = frozen(createCharacterStore('test-world', 0xffffffff));
  const first = frozen(appendCharacterIdentity(empty, identity, {controlled: true}));
  const next = appendCharacterIdentity(first, identity);
  assert.equal(empty.characters.length, 0);
  assert.notEqual(next.characters[0].characterId, next.characters[1].characterId);
  assert.equal(next.characters[0].name, next.characters[1].name);
  assert.equal(next.controlledCharacterId, first.characters[0].characterId);
  const restored = JSON.parse(JSON.stringify(next));
  assert.deepEqual(restored, next);
  assert.equal(appendCharacterIdentity(restored, identity).characters[2].characterId, 'test-world:character:3');
  // Adapter test: the existing daily tick preserves additional identity state exactly.
  const world = {...createWorld({custom: true, name: 'Test', role: 'Iscritto'}), characterStore: frozen(next)};
  assert.deepEqual(advanceWorld(world, 7).characterStore, next);
  assert.deepEqual(advanceWorld(world, 7), advanceWorld(advanceWorld(world, 1), 6));
});

test('creation age boundaries and atomic rejection share a single identity validator', () => {
  const empty = frozen(createCharacterStore('world', 1));
  for (const age of [18, 65]) assert.equal(appendCharacterIdentity(empty, {...identity, birthDate: `${2027 - age}-01-01`}, {controlled: true}).characters.length, 1);
  for (const age of [17, 66]) assert.throws(() => appendCharacterIdentity(empty, {...identity, birthDate: `${2027 - age}-01-01`}, {controlled: true}));
  // Upper age cap applies only to initial player creation, not NPCs or aging.
  assert.equal(appendCharacterIdentity(empty, {...identity, birthDate: '1960-01-01'}).characters.length, 1);
  for (const field of ['name', 'residenceId', 'birthplaceId']) assert.throws(() => appendCharacterIdentity(empty, {...identity, [field]: ' '}));
  assert.throws(() => appendCharacterIdentity({...empty, nextCharacterNumber: 2}, identity));
  const selected = frozen(appendCharacterIdentity(empty, identity, {controlled: true}));
  assert.throws(() => appendCharacterIdentity(selected, identity, {controlled: true}));
  assert.equal(empty.nextCharacterNumber, 1);
  assert.equal(selected.characters.length, 1);
});

test('UTF-8 FNV-1a matches reference bytes, including astral and malformed surrogates', () => {
  assert.equal(fnv1a('hello'), 0x4f9f2cab);
  for (const text of ['Alessàndro', '🗳️', '\ud800']) {
    let ref = 0x811c9dc5;
    for (const byte of Buffer.from(text, 'utf8')) ref = Math.imul(ref ^ byte, 0x01000193) >>> 0;
    assert.equal(fnv1a(text), ref);
  }
  const rng = mulberry32(1);
  assert.deepEqual([rng(), rng(), rng()], [0.6270739405881613, 0.002735721180215478, 0.5274470399599522]);
  const seed = characterSeed(42, 'world:character:1');
  const before = characterStream(seed, 'skill', 'leadership')();
  characterStream(seed, 'personality', 'ambition')();
  assert.equal(characterStream(seed, 'skill', 'leadership')(), before);
  assert.notEqual(characterSeed(42, 'world:character:2'), seed);
  for (const seed of [-1, 2 ** 32, NaN, 1.5]) assert.throws(() => mulberry32(seed));
  assert.throws(() => truncatedNormal(() => 1, 50, 20, 0, 100));
});

test('approved mathematical fixtures, bounded skills and independent domains', () => {
  assert.deepEqual([0, 5, 10, 20].map(e => skillFromExposure(e)), [15, 53.35, 74.4, 92.29]);
  const exposure = frozen(Array(10).fill(10));
  const skills = initialSkills(exposure, 42);
  assert.deepEqual(skills, initialSkills(exposure, 42));
  assert.equal(Object.keys(skills).length, 10);
  for (const key of SKILLS) assert(Math.abs(skills[key] - skillFromExposure(10)) <= 5.01);
  assert.equal(monthlyProfessionalIncomeCents(1500, 10), 199560);
  assert.equal(monthlyProfessionalIncomeCents(1500, 10, 0.5), 99780);
  assert.equal(monthlyProfessionalIncomeCents(1500, 10, 0), 0);
  for (const invalid of [NaN, Infinity, -1]) {
    assert.throws(() => skillFromExposure(invalid));
    assert.throws(() => monthlyProfessionalIncomeCents(1500, invalid));
    assert.throws(() => initialSkills(Array(10).fill(invalid), 1));
  }
  assert.throws(() => initialSkills(Array(9).fill(0), 1));
  assert.throws(() => initialSkills(Array(10), 1));
});

test('personality has no point budget; ideology is distinct from program', () => {
  const all100 = frozen(Object.fromEntries(TRAITS.map(k => [k, 100])));
  assert.deepEqual(validatePersonality(all100), all100);
  assert.throws(() => validatePersonality({...all100, integrity: NaN}));
  assert.throws(() => validatePersonality({...all100, extra: 50}));
  const program = frozen(Array(7).fill(0));
  for (let seed = 0; seed < 100; seed++) {
    const personality = initialNpcPersonality(seed);
    assert.deepEqual(validatePersonality(personality), personality);
    const ideology = initialNpcIdeology(seed, program);
    assert(ideology.privatePositions.every(v => v >= -100 && v <= 100));
    assert(ideology.priorities.every(v => Number.isInteger(v) && v >= 0 && v <= 100));
    assert.deepEqual(ideology, initialNpcIdeology(seed, program));
  }
  assert.notDeepEqual(initialNpcIdeology(0, program).privatePositions, program);
  assert.equal(ideologicalCompatibility(program, Array(7).fill(0), program), null);
  assert.equal(ideologicalCompatibility(program, Array(7).fill(100), program), 100);
  assert.equal(ideologicalCompatibility(Array(7).fill(-100), Array(7).fill(100), Array(7).fill(100)), 0);
  assert.throws(() => ideologicalCompatibility(Array(7).fill(NaN), Array(7).fill(1), program));
});

test('v0.0.2 runtime and initial role choices stay unchanged in this foundation increment', () => {
  const hash = path => createHash('sha256').update(readFileSync(path, 'utf8').replace(/\r\n/g, '\n')).digest('hex');
  // Runtime regressions remain covered by world.test.mjs; verify approved initial vacancies too.
  assert.deepEqual(availableRoles(false, 'Unione Conservatrice'), ['Responsabile organizzativo', 'Iscritto']);
  assert.deepEqual(availableRoles(false, 'Partito Socialdemocratico'), ['Tesoriere', 'Iscritto']);
  assert.deepEqual(availableRoles(false, 'Alleanza Liberale'), ['Responsabile organizzativo', 'Iscritto']);
  assert.deepEqual(availableRoles(false, 'Rinascita Civica'), ['Segretario nazionale', 'Tesoriere', 'Iscritto']);
  const registry = JSON.parse(readFileSync('docs/mechanics/registry.json', 'utf8'));
  for (const m of registry.mechanics.filter(m => m.approval)) assert.equal(hash(m.spec), m.approval.specSha256);
});
