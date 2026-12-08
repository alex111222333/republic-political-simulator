import {ageOn, dateDay} from './dates.mjs';

const LEVELS = ['national', 'region', 'province', 'municipality'];
const ROLES = ['secretary', 'treasurer', 'organizer'];
const id = value => {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Invalid organization ID');
  return value;
};
const byId = key => (a, b) => a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0;
function index(records, key) {
  if (!Array.isArray(records)) throw new Error(`Missing ${key} records`);
  const result = new Map();
  for (const record of records) {
    id(record?.[key]);
    if (result.has(record[key])) throw new Error(`Duplicate ${key}`);
    result.set(record[key], record);
  }
  return result;
}
function interval(start, end) {
  dateDay(start);
  if (end !== null && dateDay(end) <= dateDay(start)) throw new Error('Invalid organization interval');
}
function effectiveEnd(appointment) {
  return [appointment.plannedEndDate, appointment.endedAt].filter(v => v !== null).sort()[0] ?? null;
}
function active(record, date, end = record.endedAt) {
  return record.startDate <= date && (end === null || date < end);
}
function overlaps(a, b, endA, endB) {
  return (endB === null || a.startDate < endB) && (endA === null || b.startDate < endA);
}

// Structural validation for internal registries, NOT authorization or a command API.
// No appointments, people, membership, or past events are generated here.
export function validateOrganization(state, characters, asOf) {
  dateDay(asOf);
  const people = index(characters, 'characterId');
  const parties = index(state.parties, 'partyId');
  const territories = index(state.territories, 'territoryId');
  const units = index(state.units, 'unitId');
  const positions = index(state.positions, 'positionId');
  const memberships = index(state.memberships, 'membershipId');
  index(state.appointments, 'appointmentId');
  for (const party of parties.values()) if (!Number.isSafeInteger(party.members) || party.members < 0) throw new Error('Invalid member total');
  for (const territory of territories.values()) {
    if (!LEVELS.includes(territory.level)) throw new Error('Invalid geographic level');
    const parent = territories.get(territory.parentTerritoryId);
    if (territory.level === 'national' ? territory.parentTerritoryId !== null : !parent || LEVELS.indexOf(parent.level) >= LEVELS.indexOf(territory.level)) throw new Error('Invalid geographic parent');
  }
  const occupiedTerritories = new Set();
  for (const unit of units.values()) {
    const territory = territories.get(unit.territoryId);
    if (!parties.has(unit.partyId) || !territory || unit.level !== territory.level) throw new Error('Invalid unit reference');
    const key = JSON.stringify([unit.partyId, unit.territoryId]);
    if (occupiedTerritories.has(key)) throw new Error('Duplicate party territory');
    occupiedTerritories.add(key);
    if (unit.level === 'national') {
      if (unit.parentUnitId !== null) throw new Error('Invalid national root');
    } else {
      let ancestor = territory.parentTerritoryId;
      let nearest = null;
      while (ancestor !== null) {
        nearest = state.units.find(u => u.partyId === unit.partyId && u.territoryId === ancestor);
        if (nearest) break;
        ancestor = territories.get(ancestor).parentTerritoryId;
      }
      if (!nearest || unit.parentUnitId !== nearest.unitId) throw new Error('Parent must be nearest constituted ancestor');
    }
  }
  for (const party of parties.values()) if (state.units.filter(u => u.partyId === party.partyId && u.level === 'national').length !== 1) throw new Error('One national root required');
  const roleKeys = new Set();
  for (const position of positions.values()) {
    const unit = units.get(position.unitId);
    const regency = position.kind === 'regency';
    if (!unit || !['active', 'inactive'].includes(position.status) || !['ordinary', 'regency'].includes(position.kind) || (regency ? position.roleTypeId !== 'secretary' || unit.level !== 'national' : !ROLES.includes(position.roleTypeId))) throw new Error('Invalid position');
    const key = JSON.stringify([position.unitId, position.kind, position.roleTypeId]);
    if (roleKeys.has(key)) throw new Error('Duplicate role in unit');
    roleKeys.add(key);
  }
  for (const unit of units.values()) {
    const ordinary = state.positions.filter(p => p.unitId === unit.unitId && p.kind === 'ordinary' && p.status === 'active');
    if (!ordinary.length || unit.level === 'national' && !ROLES.every(role => ordinary.some(p => p.roleTypeId === role))) throw new Error('Missing required unit positions');
  }
  for (const membership of memberships.values()) {
    if (!people.has(membership.characterId) || !parties.has(membership.partyId) || !territories.has(membership.territoryId)) throw new Error('Invalid membership reference');
    interval(membership.startDate, membership.endedAt);
    if (ageOn(people.get(membership.characterId).birthDate, membership.startDate) < 18) throw new Error('Membership before adulthood');
  }
  const memberList = [...memberships.values()];
  for (let i = 0; i < memberList.length; i++) for (let j = i + 1; j < memberList.length; j++) {
    const a = memberList[i], b = memberList[j];
    if (a.characterId === b.characterId && overlaps(a, b, a.endedAt, b.endedAt)) throw new Error('Overlapping memberships');
  }
  for (const party of parties.values()) if (memberList.filter(m => m.partyId === party.partyId && active(m, asOf)).length > party.members) throw new Error('Individual members exceed total');
  for (const appointment of state.appointments) {
    const position = positions.get(appointment.positionId);
    const person = people.get(appointment.characterId);
    if (!position || !person) throw new Error('Invalid appointment reference');
    interval(appointment.startDate, appointment.plannedEndDate);
    interval(appointment.startDate, appointment.endedAt);
    id(appointment.statuteVersionId);
    id(appointment.assignmentMethod);
    if (appointment.appointedBy !== null && !people.has(appointment.appointedBy)) throw new Error('Invalid appointing character');
    if (appointment.endedAt === null ? appointment.endReason !== null : typeof appointment.endReason !== 'string' || !appointment.endReason.trim()) throw new Error('Missing end reason');
    const end = effectiveEnd(appointment), partyId = units.get(position.unitId).partyId;
    if (ageOn(person.birthDate, appointment.startDate) < 18) throw new Error('Appointment before adulthood');
    if (!memberList.some(m => m.characterId === person.characterId && m.partyId === partyId && m.startDate <= appointment.startDate && (m.endedAt === null || end !== null && end <= m.endedAt))) throw new Error('Appointment outside membership');
    if (position.kind === 'regency' && appointment.plannedEndDate === null) throw new Error('Regency requires an end date');
    if (active(appointment, asOf, end) && position.status !== 'active') throw new Error('Active appointment on inactive position');
  }
  for (let i = 0; i < state.appointments.length; i++) for (let j = i + 1; j < state.appointments.length; j++) {
    const a = state.appointments[i], b = state.appointments[j];
    if (a.positionId === b.positionId && overlaps(a, b, effectiveEnd(a), effectiveEnd(b))) throw new Error('Overlapping position holders');
  }
  return true;
}

// Queries require an internal registry validated at its construction boundary.
// Returning explicit public appointment fields avoids carrying private character data.
function appointmentView(a) {
  return {appointmentId: a.appointmentId, characterId: a.characterId, positionId: a.positionId,
    startDate: a.startDate, plannedEndDate: a.plannedEndDate, endedAt: a.endedAt,
    endReason: a.endReason, statuteVersionId: a.statuteVersionId,
    assignmentMethod: a.assignmentMethod, appointedBy: a.appointedBy};
}
export function activeAppointments(state, characterId, date) {
  id(characterId); dateDay(date);
  return state.appointments.filter(a => a.characterId === characterId && active(a, date, effectiveEnd(a))).sort(byId('appointmentId')).map(appointmentView);
}
export function positionVacancy(state, positionId, date) {
  id(positionId); dateDay(date);
  const position = state.positions.find(p => p.positionId === positionId);
  if (!position) throw new Error('Unknown position');
  if (position.status !== 'active') return {positionId, status: 'inactive', holder: null};
  const holders = state.appointments.filter(a => a.positionId === positionId && active(a, date, effectiveEnd(a)));
  if (holders.length > 1) throw new Error('Conflicting holders');
  return {positionId, status: holders.length ? 'occupied' : 'vacant', holder: holders.length ? appointmentView(holders[0]) : null};
}
export function organizationStatistics(state, partyId, date) {
  id(partyId); dateDay(date);
  if (!state.parties.some(p => p.partyId === partyId)) throw new Error('Unknown party');
  const unitIds = new Set(state.units.filter(u => u.partyId === partyId).map(u => u.unitId));
  const positions = state.positions.filter(p => unitIds.has(p.unitId) && p.status === 'active');
  const ordinary = positions.filter(p => p.kind === 'ordinary');
  const occupied = ordinary.map(p => positionVacancy(state, p.positionId, date)).filter(v => v.status === 'occupied');
  return {positions: ordinary.length, occupied: occupied.length, vacant: ordinary.length - occupied.length,
    coveragePercent: ordinary.length ? occupied.length / ordinary.length * 100 : null,
    distinctHolders: new Set(occupied.map(v => v.holder.characterId)).size,
    regents: positions.filter(p => p.kind === 'regency' && positionVacancy(state, p.positionId, date).status === 'occupied').length};
}
