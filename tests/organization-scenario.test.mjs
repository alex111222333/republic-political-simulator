import assert from 'node:assert/strict';
import test from 'node:test';
import {appendCharacterIdentity, createCharacterStore} from '../src/simulation/characters.mjs';
import {createInitialOrganization} from '../src/simulation/organization-scenario.mjs';
import {activeBodyMembers, createInitialStatute, eligibleCandidate, resolveProcedure} from '../src/simulation/statutes.mjs';
import {activeAppointments, organizationStatistics, positionVacancy} from '../src/simulation/organization.mjs';
import {createWorld, partyNames} from '../src/simulation/world.mjs';

const date = '2027-01-01';
const scenario = {createdAt: date, names: ['Ada', 'Elia'], birthplaceIds: ['scenario-national'],
  residenceIds: ['scenario-municipality-01', 'scenario-province-03']};
const exists = createInitialOrganization(createCharacterStore('fixture', 901), scenario);
assert.equal(exists.ok, true);
const {state} = exists;
const root = partyId => partyId + ':unit:scenario-national';
const national = (partyId, role) => root(partyId) + ':position:' + role;

test('scenario fixture reproduces approved totals and v0.0.2 finances/open roles', () => {
  const expected = {uc: [81,163,82,81], psd: [71,148,72,76], al: [36,77,37,40], rc: [3,8,3,5]};
  const legacy = createWorld({custom: false, name: partyNames[0], role: 'Iscritto'});
  assert.equal(state.territories.length, 81);
  assert.equal(state.units.length, 191);
  assert.equal(state.appointments.length, 194);
  assert.equal(state.npcProfiles.length, 234);
  assert.equal(state.memberships.length, 234);
  for (const [index, party] of state.parties.entries()) {
    const {partyId, cash, members, offices, seats} = party;
    assert.deepEqual({cash, members, offices, seats}, Object.fromEntries(['cash', 'members', 'offices', 'seats'].map(k => [k, legacy.parties[index][k]])));
    const statistics = organizationStatistics(state, partyId, date);
    assert.deepEqual([state.units.filter(u => u.partyId === partyId).length, statistics.positions, statistics.occupied, statistics.vacant], expected[partyId]);
    assert.equal(statistics.regents, 0);
    assert.equal(state.memberships.filter(m => m.partyId === partyId).length, statistics.distinctHolders + 10);
  }
  assert.equal(positionVacancy(state, national('uc', 'organizer'), date).status, 'vacant');
  assert.equal(positionVacancy(state, national('psd', 'treasurer'), date).status, 'vacant');
  assert.equal(positionVacancy(state, national('al', 'organizer'), date).status, 'vacant');
  assert.equal(positionVacancy(state, national('rc', 'secretary'), date).status, 'vacant');
  assert.equal(positionVacancy(state, national('rc', 'treasurer'), date).status, 'vacant');
  const ruralUnit = state.units.find(u => u.partyId === 'psd' && u.territoryId === 'scenario-municipality-15');
  assert.equal(ruralUnit.parentUnitId, 'psd:unit:scenario-province-29');
});

test('each statute exposes approved authorities, including future-only procedure and elective term', () => {
  const types = Object.fromEntries(state.statutes.map(s => [s.partyId, s.presetId]));
  assert.deepEqual(types, {uc:'leaderistic', psd:'collegial', al:'federal', rc:'assembly'});
  const election = resolveProcedure(state, national('uc', 'secretary'), 'fill', date);
  assert.equal(election.method, 'election');
  assert.equal(election.executable, false);
  assert.equal(election.termYears, 4);
  assert.equal(resolveProcedure(state, national('uc', 'secretary'), 'revoke', date), null);
  const t = resolveProcedure(state, national('uc', 'treasurer'), 'revoke', date);
  assert.equal(t.authorityPositionId, national('uc', 'secretary'));
  assert.equal(t.executable, true);
  assert.equal(resolveProcedure(state, national('psd', 'treasurer'), 'fill', date).authority, 'nationalDirection');
  assert.equal(resolveProcedure(state, national('al', 'treasurer'), 'fill', date).authority, 'federalDirection');
  assert.equal(resolveProcedure(state, national('rc', 'organizer'), 'fill', date).authority, 'nationalAssembly');
  assert.throws(() => createInitialStatute('x', 'federal', {electiveYears: 7}));
  assert.throws(() => createInitialStatute('x', 'leaderistic', {regencyOrder: ['secretary','treasurer']}));
  const chair = positionVacancy(state, national('uc', 'secretary'), date).holder;
  assert.equal(chair.plannedEndDate, '2031-01-01');
  assert.deepEqual(activeAppointments(state, chair.characterId, '2031-01-01'), []);
});

test('organs derive unique members and distinguish territorial aggregate and future congress', () => {
  assert.equal(activeBodyMembers(state, root('uc') + ':body:nationalDirection', date).characterIds.length, 22);
  assert.deepEqual(activeBodyMembers(state, root('uc') + ':body:congress', date), {status:'notConstituted', characterIds:[], aggregateTotal:null});
  const nationalAssembly = activeBodyMembers(state, root('psd') + ':body:nationalAssembly', date);
  assert.equal(nationalAssembly.aggregateTotal, 96000);
  assert.equal(nationalAssembly.characterIds.length, 82);
  const localAssembly = activeBodyMembers(state, 'psd:unit:scenario-region-01:body:territorialAssembly', date);
  assert.equal(localAssembly.aggregateTotal, null);
  assert.ok(localAssembly.characterIds.length > 0);
});

test('objective eligibility excludes incompatible mandates, other parties and vacancy already filled', () => {
  const secretary = positionVacancy(state, national('uc', 'secretary'), date).holder.characterId;
  assert.equal(eligibleCandidate(state, secretary, national('uc', 'organizer'), date), false);
  assert.equal(eligibleCandidate(state, secretary, national('al', 'organizer'), date), false);
  const rcOrganizer = positionVacancy(state, national('rc', 'organizer'), date).holder.characterId;
  assert.equal(eligibleCandidate(state, rcOrganizer, national('rc', 'regency'), date), true);
  assert.equal(eligibleCandidate(state, rcOrganizer, national('rc', 'organizer'), date), false);
  const ordinary = state.memberships.find(m => m.partyId === 'uc' && !activeAppointments(state,m.characterId,date).length);
  assert.equal(eligibleCandidate(state, ordinary.characterId, national('uc', 'organizer'), date), true);
});

test('founding selection retains 100 aggregate founders and original budget without extra holder', () => {
  const store = appendCharacterIdentity(createCharacterStore('founding', 901), {
    name: 'F', createdAt: date, birthDate: '2000-01-01', residenceId: 'scenario-national', birthplaceId: 'scenario-national',
  }, {controlled: true});
  const result = createInitialOrganization(store, {...scenario, player: {partyId:'founding', role:'treasurer'},
    founding: {name:'Test', budget:15000, presetId:'federal', statute:{regencyEnabled:false, electiveYears:5}}});
  assert.equal(result.ok, true);
  const founded = result.state.parties.find(p => p.partyId === 'founding');
  assert.equal(founded.cash, 15000);
  assert.equal(founded.members, 100);
  assert.equal(result.state.units.filter(u => u.partyId === 'founding').length, 1);
  assert.equal(result.state.memberships.filter(m => m.partyId === 'founding').length, 13);
  assert.equal(positionVacancy(result.state, national('founding', 'treasurer'), date).holder.characterId, store.controlledCharacterId);
  assert.equal(positionVacancy(result.state, national('founding', 'secretary'), date).holder.plannedEndDate, '2032-01-01');
  assert.equal(result.state.positions.some(p => p.positionId === national('founding', 'regency')), false);
  assert.deepEqual(createInitialOrganization(store, {...scenario, player:{partyId:'uc',role:'secretary'}}), {ok:false, code:'INVALID_ORGANIZATION_SCENARIO'});
});
