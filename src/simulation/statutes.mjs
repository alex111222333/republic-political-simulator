import {ageOn, dateDay} from './dates.mjs';
import {activeAppointments, positionVacancy} from './organization.mjs';

const PRESETS = {
  leaderistic: {secretaryElector: 'congress', treasurer: 'secretary', organizer: 'secretary',
    territorialSecretary: 'nationalSecretary', territorialFiduciary: 'localSecretary', autonomy: 'limited',
    amendment: 'congress', bodies: ['secretariat', 'nationalDirection', 'congress']},
  collegial: {secretaryElector: 'nationalDirection', treasurer: 'nationalDirection', organizer: 'secretary',
    territorialSecretary: 'localElectorate', territorialFiduciary: 'localSecretary', autonomy: 'medium',
    amendment: 'congress', bodies: ['secretariat', 'nationalDirection', 'nationalAssembly', 'congress', 'territorialAssembly']},
  federal: {secretaryElector: 'federalCongress', treasurer: 'federalDirection', organizer: 'secretary',
    territorialSecretary: 'localElectorate', territorialFiduciary: 'localSecretary', autonomy: 'wide',
    amendment: 'federalCongress', bodies: ['secretariat', 'federalDirection', 'federalCongress', 'territorialAssembly']},
  assembly: {secretaryElector: 'membership', treasurer: 'nationalAssembly', organizer: 'nationalAssembly',
    territorialSecretary: 'localElectorate', territorialFiduciary: 'territorialAssembly', autonomy: 'wide',
    amendment: 'nationalAssembly', bodies: ['secretariat', 'nationalDirection', 'nationalAssembly', 'territorialAssembly']},
};
const MATRIX = [
  [0,0,0,0,1,1], [0,0,0,1,0,1], [0,0,0,1,1,1],
  [0,1,1,0,0,0], [1,0,1,0,0,0], [1,1,1,0,0,0],
];
const ROLES = ['secretary', 'treasurer', 'organizer'];
const LEVEL_ROLES = {
  national: ROLES,
  region: ROLES,
  province: ['secretary', 'organizer'],
  municipality: ['secretary'],
};
const sortIds = ids => [...new Set(ids)].sort();

export function statutePresetIds() {
  return Object.keys(PRESETS);
}

export function createInitialStatute(partyId, presetId, options = {}) {
  if (typeof partyId !== 'string' || !partyId.trim() || !Object.hasOwn(PRESETS, presetId) ||
    !options || Object.keys(options).some(key => !['electiveYears', 'fiduciaryYears', 'regencyEnabled', 'regencyDays', 'regencyOrder'].includes(key))) {
    throw new Error('Invalid statute');
  }
  const {electiveYears = 4, fiduciaryYears = null, regencyEnabled = true, regencyDays = 90,
    regencyOrder = ['organizer', 'treasurer']} = options;
  const validYears = years => Number.isInteger(years) && years >= 1 && years <= 6;
  if (!validYears(electiveYears) || (fiduciaryYears !== null && !validYears(fiduciaryYears)) ||
    typeof regencyEnabled !== 'boolean' || !Number.isInteger(regencyDays) || regencyDays < 30 || regencyDays > 180 ||
    !Array.isArray(regencyOrder) || regencyOrder.length !== 2 ||
    [...regencyOrder].sort().join(',') !== 'organizer,treasurer') throw new Error('Invalid statute settings');
  const preset = PRESETS[presetId];
  return {versionId: partyId + ':statute:1', partyId, presetId, electiveYears, fiduciaryYears,
    nationalElector: preset.secretaryElector, nationalTreasurer: preset.treasurer, nationalOrganizer: preset.organizer,
    territorialSecretary: preset.territorialSecretary, territorialFiduciary: preset.territorialFiduciary,
    autonomy: preset.autonomy, amendmentAuthority: preset.amendment, bodyTypes: [...preset.bodies],
    levels: Object.fromEntries(Object.entries(LEVEL_ROLES).map(([level, roles]) => [level, [...roles]])),
    compatibility: MATRIX.map(row => [...row]),
    regency: {enabled: regencyEnabled, days: regencyDays, order: [...regencyOrder]}};
}

export function nationalSecretaryPosition(state, partyId) {
  const root = state.units.find(unit => unit.partyId === partyId && unit.level === 'national');
  return state.positions.find(position => position.unitId === root?.unitId &&
    position.kind === 'ordinary' && position.roleTypeId === 'secretary');
}

function positionAndUnit(state, positionId) {
  const position = state.positions.find(p => p.positionId === positionId);
  const unit = position && state.units.find(u => u.unitId === position.unitId);
  return {position, unit};
}

export function resolveProcedure(state, positionId, action, date) {
  dateDay(date);
  const {position, unit} = positionAndUnit(state, positionId);
  if (!unit || position.status !== 'active') return null;
  const statute = state.statutes.find(s => s.partyId === unit.partyId);
  if (!statute) return null;
  if (position.kind === 'regency') {
    return statute.regency.enabled && action === 'fill'
      ? {method: 'statutorySuccession', executable: true, partyId: unit.partyId, statuteVersionId: statute.versionId}
      : null;
  }
  const secretary = position.roleTypeId === 'secretary';
  const national = unit.level === 'national';
  const authority = secretary
    ? national ? statute.nationalElector : statute.territorialSecretary
    : national ? position.roleTypeId === 'treasurer' ? statute.nationalTreasurer : statute.nationalOrganizer
      : statute.territorialFiduciary;
  const elective = secretary && (national || authority === 'localElectorate');
  if (action !== 'fill' && (action !== 'revoke' || elective)) return null;
  const direct = ['secretary', 'nationalSecretary', 'localSecretary'].includes(authority);
  let authorityPositionId = null, authorityBodyId = null;
  if (direct) {
    authorityPositionId = authority === 'localSecretary'
      ? state.positions.find(p => p.unitId === unit.unitId && p.roleTypeId === 'secretary' && p.kind === 'ordinary')?.positionId
      : nationalSecretaryPosition(state, unit.partyId)?.positionId;
  } else {
    authorityBodyId = state.bodies.find(body => body.unitId === unit.unitId && body.bodyType === authority)?.bodyId ?? null;
  }
  return {method: elective ? 'election' : direct ? 'directAppointment' : 'bodyDecision',
    executable: direct && Boolean(authorityPositionId),
    partyId: unit.partyId, authority, authorityPositionId: authorityPositionId ?? null, authorityBodyId,
    statuteVersionId: statute.versionId, termYears: elective ? statute.electiveYears : statute.fiduciaryYears};
}

export function eligibleCandidate(state, characterId, positionId, date) {
  dateDay(date);
  const {position, unit} = positionAndUnit(state, positionId);
  const character = state.characterStore.characters.find(person => person.characterId === characterId);
  if (!unit || !character || position.status !== 'active' || character.status !== 'active' ||
    date < character.createdAt || ageOn(character.birthDate, date) < 18) return false;
  if (!state.memberships.some(record => record.characterId === characterId && record.partyId === unit.partyId &&
    record.startDate <= date && (record.endedAt === null || date < record.endedAt))) return false;
  if (positionVacancy(state, positionId, date).status !== 'vacant') return false;
  const statute = state.statutes.find(s => s.partyId === unit.partyId);
  const appointments = activeAppointments(state, characterId, date);
  if (position.kind === 'regency') {
    const secretary = nationalSecretaryPosition(state, unit.partyId);
    return statute.regency.enabled && positionVacancy(state, secretary.positionId, date).status === 'vacant' &&
      appointments.some(appointment => {
        const held = positionAndUnit(state, appointment.positionId);
        return held.unit.partyId === unit.partyId && held.unit.level === 'national' &&
          held.position.kind === 'ordinary' && statute.regency.order.includes(held.position.roleTypeId);
      });
  }
  const index = (p, u) => ROLES.indexOf(p.roleTypeId) + (u.level === 'national' ? 0 : 3);
  return appointments.filter(appointment => {
    const held = positionAndUnit(state, appointment.positionId);
    return held.position.kind === 'ordinary';
  }).every(appointment => {
    const held = positionAndUnit(state, appointment.positionId);
    return statute.compatibility[index(position, unit)][index(held.position, held.unit)] === 1;
  });
}

function isInTerritory(state, child, parent) {
  for (let territoryId = child; territoryId !== null;) {
    if (territoryId === parent) return true;
    territoryId = state.territories.find(t => t.territoryId === territoryId)?.parentTerritoryId ?? null;
  }
  return false;
}

export function activeBodyMembers(state, bodyId, date) {
  dateDay(date);
  const body = state.bodies.find(record => record.bodyId === bodyId);
  if (!body) return null;
  const unit = state.units.find(record => record.unitId === body.unitId);
  if (body.state === 'notConstituted') return {characterIds: [], aggregateTotal: null, status: body.state};
  if (body.membershipRule === 'allMembers' || body.membershipRule === 'localMembers') {
    const local = body.membershipRule === 'localMembers';
    const ids = state.memberships.filter(m => m.partyId === unit.partyId && m.startDate <= date &&
      (m.endedAt === null || date < m.endedAt) && (!local || isInTerritory(state, m.territoryId, unit.territoryId)))
      .map(m => m.characterId);
    return {characterIds: sortIds(ids), aggregateTotal: local ? null : state.parties.find(p => p.partyId === unit.partyId).members, status: body.state};
  }
  const direction = body.membershipRule === 'nationalAndRegionalOfficers';
  const included = state.units.filter(u => u.partyId === unit.partyId &&
    (u.level === 'national' || direction && u.level === 'region'));
  const holders = included.flatMap(u => state.positions.filter(p => p.unitId === u.unitId && p.kind === 'ordinary' &&
    (u.level === 'national' || p.roleTypeId === 'secretary')).map(p => positionVacancy(state, p.positionId, date).holder?.characterId).filter(Boolean));
  const characterIds = sortIds(holders);
  return {characterIds, aggregateTotal: characterIds.length, status: body.state};
}
