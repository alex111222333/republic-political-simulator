import test from 'node:test';
import assert from 'node:assert/strict';
import {createCharacterStore, appendCharacterIdentity} from '../src/simulation/characters.mjs';
import {validateOrganization, activeAppointments, positionVacancy, organizationStatistics} from '../src/simulation/organization.mjs';

const DATE = '2027-01-01';
const clone = value => JSON.parse(JSON.stringify(value));
const freeze = value => { if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); } return value; };
function fixture() {
  let identities = createCharacterStore('organization-test', 12);
  for (let i = 0; i < 12; i++) identities = appendCharacterIdentity(identities, {name: 'Omonimo', birthDate: '1980-01-01', residenceId: 'country', birthplaceId: 'country', createdAt: DATE});
  const state = {parties: [{partyId: 'party', members: 100}], territories: [{territoryId: 'country', level: 'national', parentTerritoryId: null}],
    units: [{unitId: 'national', partyId: 'party', territoryId: 'country', level: 'national', parentUnitId: null}], positions: [], memberships: [], appointments: []};
  for (let i = 1; i <= 5; i++) {
    state.territories.push({territoryId: `r${i}`, level: 'region', parentTerritoryId: 'country'});
    state.units.push({unitId: `u${i}`, partyId: 'party', territoryId: `r${i}`, level: 'region', parentUnitId: 'national'});
  }
  for (const unit of state.units) for (const roleTypeId of ['secretary', 'treasurer', 'organizer']) state.positions.push({positionId: `${unit.unitId}-${roleTypeId}`, unitId: unit.unitId, roleTypeId, kind: 'ordinary', status: 'active'});
  state.memberships = identities.characters.map((c, i) => ({membershipId: `m${i}`, characterId: c.characterId, partyId: 'party', territoryId: 'country', startDate: DATE, endedAt: null}));
  const holderIndexes = [0, 1, 2, 1, 3, 4, 2, 5, 6, 7, 8, 9, 10, 11];
  state.appointments = holderIndexes.map((holder, i) => ({appointmentId: `a${String(i).padStart(2, '0')}`, characterId: identities.characters[holder].characterId, positionId: state.positions[i].positionId, startDate: DATE,
    plannedEndDate: '2031-01-01', endedAt: null, endReason: null, statuteVersionId: 'fixture-r6', assignmentMethod: 'scenario_initial', appointedBy: null}));
  return {state, characters: identities.characters};
}

test('registry references MEC-002 identities and conserves 100 aggregate members', () => {
  const {state, characters} = fixture();
  freeze(state); freeze(characters);
  assert.equal(validateOrganization(state, characters, DATE), true);
  const statistics = organizationStatistics(state, 'party', DATE);
  assert.deepEqual(statistics, {positions: 18, occupied: 14, vacant: 4, coveragePercent: 14 / 18 * 100, distinctHolders: 12, regents: 0});
  assert.equal(statistics.coveragePercent.toFixed(2), '77.78');
  assert.equal(state.parties[0].members, 100);
  assert.deepEqual(activeAppointments(state, characters[1].characterId, DATE).map(a => a.appointmentId), ['a01', 'a03']);
  assert.equal(positionVacancy(state, 'u5-secretary', DATE).status, 'vacant');
  assert.throws(() => positionVacancy(state, 'not-provided', DATE));
});

test('half-open mandates end on calendar anniversary and preserve historical records', () => {
  const {state, characters} = fixture();
  assert.equal(positionVacancy(state, 'national-secretary', '2030-12-31').status, 'occupied');
  assert.equal(positionVacancy(state, 'national-secretary', '2031-01-01').status, 'vacant');
  assert.equal(activeAppointments(state, characters[0].characterId, '2031-01-01').length, 0);
  const ended = clone(state);
  ended.appointments[0].endedAt = '2027-02-01';
  ended.appointments[0].endReason = 'resignation';
  assert.equal(validateOrganization(ended, characters, '2027-02-01'), true);
  assert.equal(positionVacancy(ended, 'national-secretary', '2027-01-31').status, 'occupied');
  assert.equal(positionVacancy(ended, 'national-secretary', '2027-02-01').status, 'vacant');
  assert.equal(ended.appointments.length, state.appointments.length);
  assert.deepEqual(characters, fixture().characters);
});

test('structural validator rejects overlapping holders, invalid intervals and references atomically', () => {
  const {state, characters} = fixture();
  freeze(state); freeze(characters);
  for (const corrupt of [
    s => s.appointments.push({...s.appointments[0], appointmentId: 'duplicate-holder', characterId: characters[3].characterId}),
    s => { s.appointments[0].plannedEndDate = DATE; },
    s => { s.appointments[0].characterId = 'unknown'; },
    s => { s.appointments[0].positionId = 'unknown'; },
    s => { s.appointments[0].endedAt = '2027-02-01'; },
    s => { s.positions[0].status = 'inactive'; },
    s => s.positions.push({...s.positions[0], positionId: 'duplicate-role'}),
    s => { s.appointments[0].appointedBy = 'unknown'; },
    s => { s.positions = s.positions.filter(p => p.positionId !== 'u5-secretary' && p.positionId !== 'u5-organizer' && p.positionId !== 'u5-treasurer'); },
  ]) {
    const invalid = clone(state); corrupt(invalid);
    assert.throws(() => validateOrganization(invalid, characters, DATE));
  }
  assert.equal(validateOrganization(state, characters, DATE), true);
  const succession = clone(state);
  succession.appointments.push({...succession.appointments[0], appointmentId: 'successor', characterId: characters[3].characterId, startDate: '2031-01-01', plannedEndDate: '2035-01-01'});
  assert.equal(validateOrganization(succession, characters, DATE), true);
});

test('membership is unique over time, separate from appointments and bounded by aggregate total', () => {
  const {state, characters} = fixture();
  for (const corrupt of [
    s => s.memberships.push({...s.memberships[0], membershipId: 'duplicate-member'}),
    s => { s.parties[0].members = 11; },
    s => { s.memberships[0].endedAt = '2027-02-01'; },
    s => { s.memberships[0].partyId = 'unknown'; },
    s => { s.memberships[0].territoryId = 'unknown'; },
  ]) {
    const invalid = clone(state); corrupt(invalid);
    assert.throws(() => validateOrganization(invalid, characters, DATE));
  }
  const history = clone(state);
  history.memberships.push({...history.memberships[0], membershipId: 'past', startDate: '2026-01-01', endedAt: DATE});
  assert.equal(validateOrganization(history, characters, DATE), true);
});

test('sparse hierarchy uses nearest constituted geographic ancestor, independently of offices', () => {
  const {state, characters} = fixture();
  state.territories.push({territoryId: 'province', level: 'province', parentTerritoryId: 'r1'}, {territoryId: 'town', level: 'municipality', parentTerritoryId: 'province'});
  state.units.push({unitId: 'town-unit', partyId: 'party', territoryId: 'town', level: 'municipality', parentUnitId: 'u1'});
  state.positions.push({positionId: 'town-secretary', unitId: 'town-unit', roleTypeId: 'secretary', kind: 'ordinary', status: 'active'});
  assert.equal(validateOrganization(state, characters, DATE), true);
  for (const corrupt of [
    s => { s.units.at(-1).parentUnitId = 'national'; },
    s => { s.units.at(-1).parentUnitId = 'town-unit'; },
    s => { s.territories.at(-1).parentTerritoryId = 'town'; },
    s => { s.units[1].partyId = 'other-party'; },
    s => s.units.push({...s.units[1], unitId: 'duplicate-unit'}),
  ]) {
    const invalid = clone(state); corrupt(invalid);
    assert.throws(() => validateOrganization(invalid, characters, DATE));
  }
  // No office, expense or finance records are required or created by the graph.
  assert.equal('offices' in state, false);
});

test('regency is distinct from ordinary secretary vacancy and coverage', () => {
  const {state, characters} = fixture();
  state.appointments = state.appointments.filter(a => a.appointmentId !== 'a00');
  state.positions.push({positionId: 'regency', unitId: 'national', roleTypeId: 'secretary', kind: 'regency', status: 'active'});
  state.appointments.push({...state.appointments[1], appointmentId: 'regency-mandate', positionId: 'regency', plannedEndDate: '2027-04-01'});
  assert.equal(validateOrganization(state, characters, DATE), true);
  assert.equal(positionVacancy(state, 'national-secretary', DATE).status, 'vacant');
  assert.equal(organizationStatistics(state, 'party', DATE).positions, 18);
  assert.equal(organizationStatistics(state, 'party', DATE).regents, 1);
  assert.equal(organizationStatistics(state, 'party', '2027-04-01').regents, 0);
  state.appointments.at(-1).plannedEndDate = null;
  assert.throws(() => validateOrganization(state, characters, DATE));
});

test('queries whitelist public mandate fields and preserve deterministic JSON round-trip', () => {
  const {state, characters} = fixture();
  state.appointments[0].privateSeed = 123;
  state.appointments[0].privateSkill = 90;
  const dto = activeAppointments(state, characters[0].characterId, DATE);
  assert(!JSON.stringify(dto).includes('private'));
  dto[0].characterId = 'tampered';
  assert.equal(state.appointments[0].characterId, characters[0].characterId);
  const serialized = clone(state);
  serialized.appointments.reverse();
  assert.deepEqual(activeAppointments(serialized, characters[1].characterId, DATE), activeAppointments(state, characters[1].characterId, DATE));
  assert.deepEqual(organizationStatistics(serialized, 'party', DATE), organizationStatistics(state, 'party', DATE));
  assert.equal(validateOrganization(serialized, characters, DATE), true);
  assert.throws(() => organizationStatistics(state, 'party', '2027-02-30'));
  assert.throws(() => organizationStatistics(state, 'unknown', DATE));
  const empty = {...state, positions: [], appointments: []};
  assert.equal(organizationStatistics(empty, 'party', DATE).coveragePercent, null);
});
