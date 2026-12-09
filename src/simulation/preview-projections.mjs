import {EDUCATION, PROFESSIONS, TRAINING} from './character-catalogs.mjs';
import {SKILLS} from './characters.mjs';
import {ageOn, durationYears} from './dates.mjs';
import {organizationStatistics} from './organization.mjs';

const clone = value => JSON.parse(JSON.stringify(value));

export function findProfile(state, characterId) {
  return state.playerProfile?.characterId === characterId
    ? state.playerProfile
    : state.npcProfiles.find(profile => profile.characterId === characterId);
}

function publicAppointment(appointment) {
  const {appointmentId, positionId, characterId, startDate, plannedEndDate, endedAt, endReason, assignmentMethod, statuteVersionId} = appointment;
  return {appointmentId, positionId, characterId, startDate, plannedEndDate, endedAt, endReason, assignmentMethod, statuteVersionId};
}

function publishedBiography(profile, creationDate) {
  if (!profile) return [];
  return profile.biography.periods.filter(period => period.published === true &&
    (period.category === 'education' && period.completed || period.category === 'work' && period.endDate === creationDate))
    .map(period => {
      const {periodId, category, startDate, endDate, hoursPerWeek, educationId, stage, professionId} = period;
      return {periodId, category, startDate, endDate, ...(category === 'education' ? {educationId, stage} : {professionId}),
        ...(Number.isFinite(hoursPerWeek) && (profile.publishedHoursPeriodIds?.includes(periodId) ?? true) ? {hoursPerWeek} : {})};
    });
}

export function projectPublicCharacter(state, character) {
  const profile = findProfile(state, character.characterId);
  return {characterId: character.characterId, name: character.name, age: ageOn(character.birthDate, state.asOf),
    appointments: state.appointments.filter(a => a.characterId === character.characterId).map(publicAppointment),
    biography: publishedBiography(profile, character.createdAt)};
}

function exposure(period, skillIndex) {
  if (!Number.isFinite(period.hoursPerWeek) || period.hoursPerWeek <= 0 ||
    typeof period.startDate !== 'string' || typeof period.endDate !== 'string') return 0;
  const education = period.category === 'education';
  const catalog = education ? EDUCATION[period.educationId] : PROFESSIONS[period.professionId];
  const quality = education ? TRAINING[period.stage]?.quality : catalog?.producesPractice ? 0.85 : 0;
  if (!catalog || !quality || period.endDate <= period.startDate) return 0;
  return durationYears(period.startDate, period.endDate) * quality * Math.min(1, period.hoursPerWeek / 40) *
    catalog.relevance[skillIndex] / 100;
}

export function projectSkillEstimates(state, character) {
  const published = publishedBiography(findProfile(state, character.characterId), character.createdAt);
  const boundaries = [...new Set(published.flatMap(period => [period.startDate, period.endDate]))].sort();
  const documentedTime = boundaries.slice(0, -1).reduce((total, start, index) => {
    const end = boundaries[index + 1];
    const hours = published.filter(period => period.startDate <= start && end <= period.endDate)
      .reduce((sum, period) => sum + (period.hoursPerWeek ?? 0), 0);
    return total + Math.min(70, hours) / 40 * durationYears(start, end);
  }, 0);
  // Upper bound from age at the scenario, without using the exact private birthday.
  const maximumYears = ageOn(character.birthDate, character.createdAt) + 1 - 11;
  const exposureBudget = Math.max(0, maximumYears * 70 / 40 - documentedTime) * 0.85;
  return Object.fromEntries(SKILLS.map((skill, index) => {
    const evidence = published.filter(period => exposure(period, index) > 0);
    const known = evidence.reduce((total, period) => total + exposure(period, index), 0);
    if (!known) return [skill, {status: 'unknown'}];
    const base = value => 100 - 85 * Math.exp(-0.12 * value);
    return [skill, {status: 'estimated', lower: Math.max(0, Math.floor(base(known) - 5)),
      upper: Math.min(100, Math.ceil(base(known + exposureBudget) + 5)), unit: 'score/100',
      referenceDate: character.createdAt, evidence}];
  }));
}

export function projectOwnCharacter(state, character) {
  const profile = findProfile(state, character.characterId);
  const {characterId, name, birthDate, birthplaceId, residenceId} = character;
  const identity = {characterId, name, birthDate, birthplaceId, residenceId, age: ageOn(birthDate, state.asOf)};
  if (!profile) return {...identity, details: {status: 'unknown'}};
  return {...identity, ...projectPersonalDetails(profile)};
}

export function projectPersonalDetails(profile) {
  const {biography, skills, skillContributions, personality, ideology, employment, finances} = profile;
  const {cashCents, debtCents, netWorthCents, asOf, source, forecast, annualTotals} = finances;
  return clone({biography: biography.periods, skills, skillContributions, personality, ideology, employment,
    finances: {cashCents, debtCents, netWorthCents, asOf, source, forecast, annualTotals, unit: 'EUR cent'}});
}

export function projectOrganization(state, partyId) {
  const units = state.units.filter(unit => unit.partyId === partyId)
    .map(({unitId, territoryId, level, parentUnitId}) => ({unitId, territoryId, level, parentUnitId}));
  const ids = new Set(units.map(unit => unit.unitId));
  const positions = state.positions.filter(p => ids.has(p.unitId))
    .map(({positionId, unitId, roleTypeId, status, kind}) => ({positionId, unitId, roleTypeId, status, kind}));
  const positionIds = new Set(positions.map(position => position.positionId));
  return {partyId, units, positions, appointments: state.appointments.filter(a => positionIds.has(a.positionId)).map(publicAppointment),
    statistics: organizationStatistics(state, partyId, state.asOf), asOf: state.asOf};
}

export function projectPublicStatute(state, partyId) {
  const statute = state.statutes.find(s => s.partyId === partyId);
  // Statutes are normalized by the domain. Select their published rule fields.
  const {versionId, presetId, electiveYears, fiduciaryYears, nationalElector, nationalTreasurer, nationalOrganizer,
    territorialSecretary, territorialFiduciary, autonomy, amendmentAuthority, levels, compatibility, regency} = statute;
  const unitIds = new Set(state.units.filter(u => u.partyId === partyId).map(u => u.unitId));
  const bodies = state.bodies.filter(b => unitIds.has(b.unitId)).map(
    ({bodyId, unitId, bodyType, membershipRule, decisionRules, termRules, state}) =>
      ({bodyId, unitId, bodyType, membershipRule, decisionRules, termRules, state}));
  return clone({partyId, versionId, presetId, electiveYears, fiduciaryYears, nationalElector, nationalTreasurer,
    nationalOrganizer, territorialSecretary, territorialFiduciary, autonomy, amendmentAuthority, levels, compatibility, regency, bodies});
}

export function projectOwnOffer(offer) {
  const {offerId, positionId, createdAt, expiresAt, resolvedAt, status, reasonCode} = offer;
  return {offerId, positionId, createdAt, expiresAt, resolvedAt, status, reasonCode, cause: 'statutorySuccession',
    canResignManually: false};
}

export function projectVisibleEvent(event, sequence, details = false) {
  const {eventId, type, gameDate, causeCode, partyId, unitId, positionId, appointmentId, offerId, outcome,
    statuteVersionId, actorRef} = event;
  const base = {eventId, type, gameDate, sequence};
  return details ? {...base, causeCode, partyId, unitId, positionId, ...(appointmentId && {appointmentId}),
    ...(offerId && {offerId}), ...(outcome && {outcome}), ...(statuteVersionId && {statuteVersionId}),
    ...(actorRef && {actor: {kind: actorRef.kind, ...(actorRef.characterId && {characterId: actorRef.characterId})}})} : base;
}
