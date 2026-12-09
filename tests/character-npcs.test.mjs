import assert from 'node:assert/strict';
import test from 'node:test';
import {generateInitialNpc, generateInitialNpcRoster} from '../src/simulation/character-npcs.mjs';
import {reconstructInitialEconomy} from '../src/simulation/character-economy.mjs';
import {validateBiography} from '../src/simulation/character-biography.mjs';
import {PROFESSIONS} from '../src/simulation/character-catalogs.mjs';
import {appendCharacterIdentity, createCharacterStore} from '../src/simulation/characters.mjs';
import {ageOn} from '../src/simulation/dates.mjs';

const scenario = {
  createdAt: '2026-01-01', names: ['A'], birthplaceIds: ['B'], residenceIds: ['C'],
};

test('seeded NPCs can reach every catalog profession with valid prerequisites and covered finances', () => {
  const fixtures = {
    merchant: 0, socialWorker: 1, technician: 2, administrativeClerk: 3, unemployed: 5,
    itSpecialist: 7, bankClerk: 8, farmer: 9, pressOfficer: 10, publicOfficial: 14,
    industrialExecutive: 20, worker: 23, journalist: 25, unionOfficial: 27, publicExecutive: 36,
    entrepreneur: 40, legalConsultant: 44, student: 47, teacher: 56, economist: 74,
    manager: 76, designer: 83, engineer: 87, doctor: 101, lawyer: 192, communicationSpecialist: 215,
    nurse: 370, accountant: 524, financialAdvisor: 1426, professor: 1532,
  };
  assert.deepEqual(Object.keys(fixtures).sort(), Object.keys(PROFESSIONS).sort());
  for (const [profession, seed] of Object.entries(fixtures)) {
    const result = generateInitialNpc(createCharacterStore('test', seed), {...scenario, kind: seed % 2 ? 'member' : 'leader'});
    assert.equal(result.ok, true, profession);
    const [character] = result.store.characters;
    const {record} = result;
    assert.equal(record.employment.professionId, profession);
    assert.equal(validateBiography(character, record.biography).ok, true);
    assert.deepEqual(reconstructInitialEconomy(character, record.biography, record.financeInputs), record.finances);
    assert.ok(record.finances.cashCents >= 0);
    assert.equal(record.finances.debtCents, 0);
    assert.equal(Object.keys(record.skills).length, 10);
    assert.equal(Object.keys(record.personality).length, 10);
    assert.equal(record.ideology.privatePositions.length, 7);
    assert.equal(record.ideology.priorities.length, 7);
  }
});

test('same seed and slot replay after serialization and changing party programs leaves biography intact', () => {
  const store = createCharacterStore('world', 89);
  const input = {...scenario, createdAt: '2024-02-29', kind: 'leader', partyProgram: [10, 10, 10, 10, 10, 10, 10]};
  const a = generateInitialNpc(store, input);
  const b = generateInitialNpc(JSON.parse(JSON.stringify(store)), input);
  assert.equal(a.ok, true);
  assert.deepEqual(a, b);
  assert.deepEqual(a, JSON.parse(JSON.stringify(a)));
  const [person] = a.store.characters;
  assert.ok(ageOn(person.birthDate, input.createdAt) >= 18);
  assert.ok(ageOn(person.birthDate, input.createdAt) <= 65);
  const c = generateInitialNpc(store, {...input, partyProgram: [-10, -10, -10, -10, -10, -10, -10]});
  assert.deepEqual(a.store, c.store);
  assert.deepEqual(a.record.biography, c.record.biography);
  assert.notDeepEqual(a.record.ideology.privatePositions, c.record.ideology.privatePositions);
});

test('roster preserves party counts, occupied-slot bindings and controlled member identity', () => {
  const store = appendCharacterIdentity(createCharacterStore('world', 23), {
    name: 'A', birthDate: '2000-01-01', createdAt: scenario.createdAt, residenceId: 'C', birthplaceId: 'B',
  }, {controlled: true});
  const playerId = store.controlledCharacterId;
  const parties = [
    {partyId: 'b', totalMembers: 2, occupiedNpcSlots: ['b:secretary'], existingMembers: []},
    {partyId: 'a', totalMembers: 100, occupiedNpcSlots: ['a:organizer', 'a:secretary'],
      existingMembers: [{kind: 'member', characterId: playerId}]},
  ];
  const result = generateInitialNpcRoster(store, {...scenario, parties});
  assert.equal(result.ok, true);
  assert.deepEqual(result, generateInitialNpcRoster(store, {...scenario, parties: [...parties].reverse()}));
  assert.equal(result.store.controlledCharacterId, playerId);
  assert.equal(result.store.characters.length, 14);
  assert.equal(result.memberships.filter(m => m.partyId === 'a' && m.kind === 'member').length, 9);
  assert.equal(result.memberships.filter(m => m.partyId === 'b').length, 2);
  assert.equal(result.memberships.some(m => m.characterId === playerId), false);
  assert.deepEqual(result.holderBindings.map(b => b.slotId), ['a:organizer', 'a:secretary', 'b:secretary']);
  assert.ok(result.store.characters.every(c => c.name === 'A'));
});

test('invalid input fails without publishing identities allocated earlier in a roster', () => {
  const store = createCharacterStore('frozen', 2);
  Object.freeze(store.characters);
  Object.freeze(store);
  const a = {partyId: 'a', totalMembers: 1, occupiedNpcSlots: [], existingMembers: []};
  const b = {...a, partyId: 'b', program: [200]};
  assert.deepEqual(generateInitialNpcRoster(store, {...scenario, parties: [a, b]}),
    {ok: false, code: 'INVALID_NPC_SCENARIO', partyId: 'b'});
  assert.equal(store.nextCharacterNumber, 1);
  assert.deepEqual(store.characters, []);
  assert.equal(generateInitialNpcRoster(store, {...scenario, parties: [{...a, totalMembers: 0, occupiedNpcSlots: ['a:occupied']}]}).ok, false);
});
