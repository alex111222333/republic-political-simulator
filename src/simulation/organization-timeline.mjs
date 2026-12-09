import {ideologicalCompatibility} from './characters.mjs';
import {EDUCATION, PROFESSIONS, TRAINING} from './character-catalogs.mjs';
import {addDays, dateDay} from './dates.mjs';
import {activeAppointments, positionVacancy} from './organization.mjs';
import {eligibleCandidate, nationalSecretaryPosition} from './statutes.mjs';

const SECRETARY_SKILLS = {leadership: 25, publicSpeaking: 15, negotiation: 25, communication: 15, strategicAnalysis: 20};
const HOURS = {secretary: 20, treasurer: 8, organizer: 12};
const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;

function copyTimeline(state, date) {
  return {...state, asOf: date, appointments: [...state.appointments], offers: [...(state.offers ?? [])],
    organizationEvents: [...(state.organizationEvents ?? [])], regencyEpisodes: [...(state.regencyEpisodes ?? [])]};
}

function publish(state, type, context, actorRef, visibility, causeCode = type) {
  const sequence = state.organizationEvents.length + 1;
  const entityId = context.appointmentId ?? context.offerId;
  state.organizationEvents.push({eventId: type + ':' + entityId, sequence, gameDate: state.asOf,
    type, ...context, actorRef, causeCode, visibility});
}

function context(state, positionId) {
  const position = state.positions.find(p => p.positionId === positionId);
  const unit = state.units.find(u => u.unitId === position.unitId);
  return {partyId: unit.partyId, unitId: unit.unitId, positionId};
}

function closeAppointment(state, appointment, reason) {
  const index = state.appointments.indexOf(appointment);
  const endedAt = reason === 'termExpired' ? appointment.plannedEndDate : state.asOf;
  state.appointments[index] = {...appointment, endedAt, endReason: reason};
  publish(state, 'appointmentEnded', {...context(state, appointment.positionId), appointmentId: appointment.appointmentId},
    {kind: 'statute'}, 'public', reason);
}

function concludeOffer(state, offer, outcome, causeCode, actorRef = {kind: 'statute'}) {
  const index = state.offers.indexOf(offer);
  state.offers[index] = {...offer, status: outcome, resolvedAt: state.asOf, reasonCode: causeCode};
  publish(state, 'offerResolved', {...context(state, offer.positionId), offerId: offer.offerId, candidateId: offer.candidateId,
    statuteVersionId: offer.statuteVersionId, outcome}, actorRef, 'private', causeCode);
}

function validOffer(state, offer) {
  if (offer.status !== 'pending' || state.asOf >= offer.expiresAt || state.asOf < offer.createdAt) return false;
  const {partyId} = context(state, offer.positionId);
  const statute = state.statutes.find(s => s.partyId === partyId);
  const episode = state.regencyEpisodes.find(e => e.episodeId === offer.episodeId);
  return statute?.versionId === offer.statuteVersionId && episode?.status === 'open' &&
    activeAppointments(state, offer.candidateId, state.asOf)
      .some(a => a.appointmentId === offer.originAppointmentId) &&
    eligibleCandidate(state, offer.candidateId, offer.positionId, state.asOf);
}

function resolveOffer(state, offer, decision) {
  const actor = {kind: 'character', characterId: offer.candidateId};
  if (decision === 'decline') {
    concludeOffer(state, offer, 'declined', 'declined', actor);
    return;
  }
  const scope = context(state, offer.positionId);
  const statute = state.statutes.find(s => s.partyId === scope.partyId);
  const index = state.regencyEpisodes.findIndex(e => e.episodeId === offer.episodeId);
  concludeOffer(state, offer, 'accepted', 'accepted', actor);
  state.regencyEpisodes[index] = {...state.regencyEpisodes[index], status: 'accepted'};
  const appointment = {appointmentId: offer.positionId + ':mandate:' + state.asOf, characterId: offer.candidateId, positionId: offer.positionId,
    startDate: state.asOf, plannedEndDate: addDays(state.asOf, statute.regency.days), statuteVersionId: statute.versionId,
    endedAt: null, endReason: null, appointedBy: null, assignmentMethod: 'statutorySuccession',
    originAppointmentId: offer.originAppointmentId};
  state.appointments.push(appointment);
  publish(state, 'appointmentStarted', {...scope, appointmentId: appointment.appointmentId,
    statuteVersionId: appointment.statuteVersionId}, actor, 'public');
}

// Manual replies are limited to the currently controlled character and its own valid offer.
function ownPendingOffer(state, offerId) {
  const controlled = state.characterStore.controlledCharacterId;
  const offer = (state.offers ?? []).find(o => o.offerId === offerId && o.candidateId === controlled);
  return offer && validOffer(state, offer) ? offer : null;
}

export function canRespondToOwnRegencyOffer(state, offerId) {
  return Boolean(ownPendingOffer(state, offerId));
}

export function respondToOwnRegencyOffer(state, offerId, decision) {
  const offer = ownPendingOffer(state, offerId);
  if (!offer || !['accept', 'decline'].includes(decision)) {
    return {ok: false, code: 'PRECONDITION_FAILED', state};
  }
  const next = copyTimeline(state, state.asOf);
  resolveOffer(next, offer, decision);
  return {ok: true, state: next};
}

function numberOfHours(profile, date) {
  // Initial biographies end at the scenario date. Employment and ongoing studies
  // are initial conditions carried forward because no job-change system is active.
  const creation = profile.finances.asOf;
  return profile.biography.periods.filter(p => p.endDate === creation &&
    (p.category === 'work' || p.category === 'education' && !p.completed) && p.startDate <= date)
    .reduce((hours, p) => {
      if (p.hoursPerWeek !== undefined) return hours + p.hoursPerWeek;
      if (p.category === 'work') {
        const job = PROFESSIONS[p.professionId];
        return hours + (job.producesPractice ? job.fullTimeHours : 0);
      }
      const school = p.stage === 'core' && EDUCATION[p.educationId].level !== 'degree';
      return hours + (school ? 30 : TRAINING[p.stage].hours);
    }, 0);
}

export function regencyAcceptanceScore({ambition, roleSkill, ideologicalFit, riskTolerance, availableHours}) {
  const timeFit = 100 * Math.min(1, Math.max(0, availableHours) / 8);
  return 0.30 * ambition + 0.25 * roleSkill + 0.20 * (ideologicalFit ?? 50) +
    0.10 * riskTolerance + 0.15 * timeFit;
}

function npcScore(state, offer) {
  const profile = state.npcProfiles.find(p => p.characterId === offer.candidateId);
  const {partyId} = context(state, offer.positionId);
  const party = state.parties.find(p => p.partyId === partyId);
  const program = party.program ?? null;
  const heldHours = activeAppointments(state, offer.candidateId, state.asOf).reduce((sum, appointment) => {
    const position = state.positions.find(p => p.positionId === appointment.positionId);
    return sum + (position.kind === 'regency' ? 8 : HOURS[position.roleTypeId]);
  }, 0);
  const roleSkill = Object.entries(SECRETARY_SKILLS).reduce((score, [key, weight]) => score + profile.skills[key] * weight / 100, 0);
  const ideologicalFit = program === null ? null : ideologicalCompatibility(profile.ideology.privatePositions, profile.ideology.priorities, program);
  return regencyAcceptanceScore({ambition: profile.personality.ambition, roleSkill, ideologicalFit,
    riskTolerance: profile.personality.riskTolerance, availableHours: 70 - numberOfHours(profile, state.asOf) - 2 - heldHours});
}

function updateVacancy(state, statute) {
  const {partyId} = statute;
  const secretary = nationalSecretaryPosition(state, partyId);
  const regent = state.positions.find(p => p.unitId === secretary.unitId && p.kind === 'regency');
  if (!regent || !statute.regency.enabled) return;
  const restored = positionVacancy(state, secretary.positionId, state.asOf).status === 'occupied';
  const positionId = regent.positionId;
  let index = state.regencyEpisodes.findLastIndex(e => e.partyId === partyId && e.status !== 'closed');
  if (restored) {
    if (index >= 0) state.regencyEpisodes[index] = {...state.regencyEpisodes[index], status: 'closed'};
    return;
  }
  if (index < 0) {
    const seen = new Set();
    const candidates = statute.regency.order.flatMap(role => {
      const position = state.positions.find(p => p.unitId === secretary.unitId && p.kind === 'ordinary' && p.roleTypeId === role);
      const holder = positionVacancy(state, position.positionId, state.asOf).holder;
      if (!holder || seen.has(holder.characterId)) return [];
      seen.add(holder.characterId);
      return [{characterId: holder.characterId, appointmentId: holder.appointmentId}];
    });
    index = state.regencyEpisodes.length;
    state.regencyEpisodes.push({episodeId: partyId + ':regency:' + (index + 1), partyId, openedAt: state.asOf,
      status: 'open', candidates, cursor: 0});
  }
  const episode = state.regencyEpisodes[index];
  if (episode.status !== 'open' || state.offers.some(o => o.episodeId === episode.episodeId && o.status === 'pending')) return;
  for (let cursor = episode.cursor; cursor < episode.candidates.length; cursor++) {
    const candidate = episode.candidates[cursor];
    const current = activeAppointments(state, candidate.characterId, state.asOf);
    if (!current.some(a => a.appointmentId === candidate.appointmentId) ||
      !eligibleCandidate(state, candidate.characterId, positionId, state.asOf)) continue;
    const offer = {offerId: episode.episodeId + ':offer:' + (cursor + 1), episodeId: episode.episodeId,
      positionId, candidateId: candidate.characterId, originAppointmentId: candidate.appointmentId,
      authorizingAppointmentId: null, proposerCharacterId: null, statuteVersionId: statute.versionId,
      createdAt: state.asOf, expiresAt: addDays(state.asOf, 14), status: 'pending', resolvedAt: null, reasonCode: null};
    state.offers.push(offer);
    state.regencyEpisodes[index] = {...episode, cursor: cursor + 1};
    publish(state, 'offerCreated', {...context(state, positionId), offerId: offer.offerId, candidateId: offer.candidateId},
      {kind: 'statute'}, 'private');
    return;
  }
  state.regencyEpisodes[index] = {...episode, cursor: episode.candidates.length, status: 'exhausted'};
}

export function tickOrganization(state, date) {
  dateDay(date);
  if (date !== addDays(state.asOf, 1)) throw new Error('Invalid organization tick date');
  const next = copyTimeline(state, date);
  for (const appointment of [...next.appointments].sort((a,b) => compare(a.appointmentId,b.appointmentId))) {
    if (appointment.endedAt === null && appointment.plannedEndDate !== null && appointment.plannedEndDate <= date) {
      closeAppointment(next, appointment, 'termExpired');
    }
  }
  for (const appointment of [...next.appointments].sort((a,b) => compare(a.appointmentId,b.appointmentId))) {
    if (appointment.endedAt !== null || !appointment.originAppointmentId) continue;
    const {partyId} = context(next, appointment.positionId);
    const secretary = nationalSecretaryPosition(next, partyId);
    if (positionVacancy(next, secretary.positionId, date).status === 'occupied') closeAppointment(next, appointment, 'secretaryRestored');
    else if (!activeAppointments(next, appointment.characterId, date).some(a => a.appointmentId === appointment.originAppointmentId)) {
      closeAppointment(next, appointment, 'originMandateEnded');
    }
  }
  for (const offer of next.offers.filter(o => o.status === 'pending').sort((a,b) => compare(a.offerId,b.offerId))) {
    if (offer.expiresAt <= date) concludeOffer(next, offer, 'expired', 'expired');
    else if (!validOffer(next, offer)) concludeOffer(next, offer, 'invalidated', 'requirementsChanged');
  }
  for (const statute of [...next.statutes].sort((a,b) => compare(a.partyId,b.partyId))) updateVacancy(next, statute);
  const pending = next.offers.filter(o => o.status === 'pending' && o.createdAt < date &&
    o.candidateId !== next.characterStore.controlledCharacterId && next.npcProfiles.some(p => p.characterId === o.candidateId))
    .map(offer => ({offer, score: npcScore(next, offer)}))
    .sort((a,b) => compare(a.offer.candidateId,b.offer.candidateId) || b.score-a.score ||
      compare(a.offer.createdAt,b.offer.createdAt) || compare(a.offer.offerId,b.offer.offerId));
  for (const {offer} of pending) {
    if (!validOffer(next, offer)) concludeOffer(next, offer, 'invalidated', 'requirementsChanged');
    else resolveOffer(next, offer, npcScore(next, offer) >= 60 ? 'accept' : 'decline');
  }
  return next;
}
