import {generateInitialNpcRoster} from './character-npcs.mjs';
import {addCalendarYears, dateDay} from './dates.mjs';
import {validateOrganization} from './organization.mjs';
import {createInitialStatute, resolveProcedure, statutePresetIds} from './statutes.mjs';
import {availableRoles, createWorld, FOUNDING_BUDGET, partyNames} from './world.mjs';

export const SCENARIO_TERRITORY_VERSION = 'mec003-r6-synthetic';
const NATIONAL = 'scenario-national';
const PARTIES = [
  {partyId: 'uc', presetId: 'leaderistic', counts: [20, 40, 20]},
  {partyId: 'psd', presetId: 'collegial', counts: [20, 35, 15]},
  {partyId: 'al', presetId: 'federal', counts: [12, 15, 8]},
  {partyId: 'rc', presetId: 'assembly', counts: [1, 1, 0]},
];
const LEVELS = ['region', 'province', 'municipality'];
const topicId = (level, n) => 'scenario-' + level + '-' + String(n).padStart(2, '0');
const unitIdFor = (partyId, territoryId) => partyId + ':unit:' + territoryId;
const positionIdFor = (unitId, role) => unitId + ':position:' + role;
const LEGACY_ROLE = {member: 'Iscritto', secretary: 'Segretario nazionale', treasurer: 'Tesoriere', organizer: 'Responsabile organizzativo'};

function initialRoles(custom, name) {
  return availableRoles(custom, name).map(label => ({id: Object.keys(LEGACY_ROLE).find(id => LEGACY_ROLE[id] === label), label}));
}

export function initialOrganizationCatalog() {
  return {
    parties: PARTIES.map(({partyId}, index) => ({partyId, label: partyNames[index], roles: initialRoles(false, partyNames[index])})),
    founding: {partyId: 'founding', roles: initialRoles(true), presets: statutePresetIds(), budget: {...FOUNDING_BUDGET}},
    places: territoriesForFixture().map(({territoryId: id, level}) => ({id, level, label: id, synthetic: true})),
  };
}

function territoriesForFixture() {
  const territories = [{territoryId: NATIONAL, parentTerritoryId: null, level: 'national'}];
  for (const [level, count, parent] of [
    ['region', 20, () => NATIONAL],
    ['province', 40, index => topicId('region', Math.ceil(index / 2))],
    ['municipality', 20, index => topicId('province', 2 * index - 1)],
  ]) {
    for (let index = 1; index <= count; index++) {
      territories.push({territoryId: topicId(level, index), parentTerritoryId: parent(index), level});
    }
  }
  return territories;
}

function assembleUnits(parties, territories) {
  const units = [];
  for (const party of parties) {
    const included = new Set([NATIONAL]);
    LEVELS.forEach((level, index) => {
      for (let n = 1; n <= party.counts[index]; n++) included.add(topicId(level, n));
    });
    for (const territory of territories.filter(t => included.has(t.territoryId))) {
      let parent = territory.parentTerritoryId;
      while (parent !== null && !included.has(parent)) parent = territories.find(t => t.territoryId === parent).parentTerritoryId;
      units.push({unitId: unitIdFor(party.partyId, territory.territoryId), partyId: party.partyId,
        territoryId: territory.territoryId, level: territory.level, parentUnitId: parent === null ? null : unitIdFor(party.partyId, parent)});
    }
  }
  return units;
}

function assembleBodies(units, statutes) {
  const byParty = new Map(statutes.map(s => [s.partyId, s]));
  return units.flatMap(unit => byParty.get(unit.partyId).bodyTypes
    .filter(type => unit.level === 'national' ? type !== 'territorialAssembly' : type === 'territorialAssembly')
    .map(bodyType => {
      const delegate = ['congress', 'federalCongress'].includes(bodyType);
      const membershipRule = {
        secretariat: 'nationalOfficers', nationalDirection: 'nationalAndRegionalOfficers',
        federalDirection: 'nationalAndRegionalOfficers', nationalAssembly: 'allMembers',
        territorialAssembly: 'localMembers', congress: 'delegates', federalCongress: 'delegates',
      }[bodyType];
      return {bodyId: unit.unitId + ':body:' + bodyType, unitId: unit.unitId, bodyType, membershipRule,
        decisionRules: 'future', termRules: 'fromMembershipOrAppointment',
        state: delegate ? 'notConstituted' : 'constituted'};
    }));
}

function memberRecord(person, partyId, date) {
  return {membershipId: partyId + ':membership:' + person.characterId, characterId: person.characterId,
    partyId, territoryId: person.residenceId, startDate: date, endedAt: null};
}

function initialAppointment(state, binding, date, method) {
  const procedure = resolveProcedure(state, binding.slotId, 'fill', date);
  return {appointmentId: binding.slotId + ':initial', positionId: binding.slotId, characterId: binding.characterId,
    statuteVersionId: procedure.statuteVersionId, startDate: date,
    plannedEndDate: procedure.termYears === null ? null : addCalendarYears(date, procedure.termYears),
    endedAt: null, endReason: null, appointedBy: null, assignmentMethod: method};
}

function makeOrganization(store, input) {
  const {createdAt, names, birthplaceIds, residenceIds, player = null, founding = null, programs = {}} = input;
  dateDay(createdAt);
  const controlled = store.characters.find(person => person.characterId === store.controlledCharacterId);
  if (Boolean(controlled) !== Boolean(player) || player && (!Object.hasOwn(LEGACY_ROLE, player.role) || controlled.createdAt !== createdAt)) {
    throw new Error('Invalid controlled character placement');
  }
  if (founding && (typeof founding.name !== 'string' || typeof founding.presetId !== 'string')) {
    throw new Error('Invalid founding statute');
  }
  const base = founding
    ? createWorld({custom: true, name: founding.name, budget: founding.budget, role: LEGACY_ROLE[player?.role ?? 'member']})
    : createWorld({custom: false, name: partyNames[0], role: 'Iscritto'});
  const definitions = PARTIES.map((definition, index) => ({...base.parties[index], ...definition,
    vacant: initialRoles(false, partyNames[index]).map(role => role.id).filter(role => role !== 'member')}));
  if (founding) {
    if (player?.partyId !== 'founding') throw new Error('Invalid founding member');
    definitions.push({...base.parties[4], partyId: 'founding', presetId: founding.presetId,
      counts: [0, 0, 0], vacant: [], settings: founding.statute});
  }
  const selected = player && definitions.find(party => party.partyId === player.partyId);
  if (player && (!selected || (player.role !== 'member' && selected.partyId !== 'founding' && !selected.vacant.includes(player.role)))) {
    throw new Error('Unavailable initial role');
  }

  const territories = territoriesForFixture();
  const validTerritory = id => territories.some(t => t.territoryId === id);
  if (!(Array.isArray(birthplaceIds) && birthplaceIds.length && birthplaceIds.every(validTerritory)) ||
    !(Array.isArray(residenceIds) && residenceIds.length && residenceIds.every(validTerritory)) ||
    (controlled && ![controlled.residenceId, controlled.birthplaceId].every(validTerritory))) throw new Error('Invalid fixture geography');
  const statutes = definitions.map(party => createInitialStatute(party.partyId, party.presetId, party.settings));
  const units = assembleUnits(definitions, territories);
  const positions = [], plans = [], bodies = assembleBodies(units, statutes);
  let playerSlot = null;
  for (const party of definitions) {
    const statute = statutes.find(s => s.partyId === party.partyId);
    const occupiedNpcSlots = [];
    for (const unit of units.filter(u => u.partyId === party.partyId)) {
      for (const role of statute.levels[unit.level]) {
        const positionId = positionIdFor(unit.unitId, role);
        positions.push({positionId, unitId: unit.unitId, roleTypeId: role, status: 'active', kind: 'ordinary'});
        const national = unit.level === 'national';
        if (national && party.partyId === player?.partyId && role === player.role) playerSlot = positionId;
        else if (national ? !party.vacant.includes(role) : role === 'secretary') occupiedNpcSlots.push(positionId);
      }
      if (unit.level === 'national' && statute.regency.enabled) {
        positions.push({positionId: positionIdFor(unit.unitId, 'regency'), unitId: unit.unitId,
          roleTypeId: 'secretary', status: 'active', kind: 'regency'});
      }
    }
    const existingMembers = party.partyId === player?.partyId ? [
      {characterId: controlled.characterId, kind: player.role === 'member' ? 'member' : 'leader'},
    ] : [];
    plans.push({partyId: party.partyId, totalMembers: party.members, occupiedNpcSlots, existingMembers, program: programs[party.partyId]});
  }
  const roster = generateInitialNpcRoster(store, {createdAt, names, birthplaceIds, residenceIds, parties: plans});
  if (!roster.ok) return roster;
  const characterIndex = new Map(roster.store.characters.map(person => [person.characterId, person]));
  const memberships = roster.memberships.map(member => memberRecord(characterIndex.get(member.characterId), member.partyId, createdAt));
  if (controlled) memberships.push(memberRecord(controlled, player.partyId, createdAt));
  const parties = definitions.map(({partyId, name, cash, members, offices, seats, arrears, income, expenses}) =>
    ({partyId, name, cash, members, offices, seats, arrears, income, expenses,
      program: programs[partyId] ? [...programs[partyId]] : null}));
  const state = {asOf: createdAt, territoryVersion: SCENARIO_TERRITORY_VERSION, characterStore: roster.store, npcProfiles: roster.records,
    parties, territories, units, positions, memberships, statutes, bodies, appointments: []};
  state.appointments = roster.holderBindings.map(binding => initialAppointment(state, binding, createdAt, 'scenario_initial'));
  if (playerSlot) state.appointments.push(initialAppointment(state,
    {slotId: playerSlot, characterId: controlled.characterId}, createdAt, 'founding_selection'));
  validateOrganization(state, state.characterStore.characters, createdAt);
  return {ok: true, state};
}

export function createInitialOrganization(store, options) {
  if (!store || !Array.isArray(store.characters) || !options) return {ok: false, code: 'INVALID_ORGANIZATION_SCENARIO'};
  try {
    return makeOrganization(store, options);
  } catch (error) {
    if (!(error instanceof Error) || !/^(Invalid|Unavailable|Missing|Date out of range)/.test(error.message)) throw error;
    return {ok: false, code: 'INVALID_ORGANIZATION_SCENARIO'};
  }
}
