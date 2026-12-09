import {addDays} from './dates.mjs';
import {activeAppointments, positionVacancy} from './organization.mjs';
import {canRespondToOwnRegencyOffer, respondToOwnRegencyOffer, tickOrganization} from './organization-timeline.mjs';
import {projectOrganization, projectOwnCharacter, projectOwnOffer, projectPublicCharacter, projectPublicStatute,
  projectSkillEstimates, projectVisibleEvent} from './preview-projections.mjs';
import {advanceWorld} from './world.mjs';

const ACTIONS = Object.freeze({
  organization: 'party', coverage: 'party', publicStatute: 'party', nationalFinances: 'party',
  publicCharacter: 'character', skillEstimates: 'character', ownCharacter: 'character', privateCharacter: 'character',
  ownOffer: 'offer', ownOffers: 'history', replyToOwnOffer: 'offer', visibleEvents: 'history', eventDetails: 'event',
  macroIndicators: 'macro', advanceCalendar: 'calendar',
  editCharacter: 'character', editStatute: 'party', spend: 'party', newOffice: 'party',
  delegate: 'party', nominate: 'position', revoke: 'appointment', resign: 'appointment',
  election: 'position', vote: 'party', changeIncompatiblePost: 'position', privateArchive: 'party',
});
const UNAVAILABLE = new Set(['editCharacter','editStatute','spend','newOffice','delegate','nominate','revoke','resign',
  'election','vote','changeIncompatiblePost','privateArchive']);
const COMMANDS = new Set(['advanceCalendar','replyToOwnOffer']);
const SINGLETONS = new Set(['history','macro','calendar']);
const result = (status, reasonCode) => reasonCode ? {status, reasonCode} : {status};
const invalid = () => result('invalid', 'INVALID_INPUT');
const denied = code => result('denied', code);

function keysAllowed(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value) && Object.keys(value).every(key => keys.includes(key));
}

function validRequest(request) {
  if (!request || typeof request.actionId !== 'string' || !Object.hasOwn(ACTIONS, request.actionId)) return false;
  const {actionId, resource, days, decision} = request;
  const extra = actionId === 'advanceCalendar' ? ['days'] : actionId === 'replyToOwnOffer' ? ['decision'] : [];
  if (!keysAllowed(request, ['actionId','resource',...extra]) || !keysAllowed(resource, ['type','id']) ||
    resource.type !== ACTIONS[actionId]) return false;
  if (SINGLETONS.has(resource.type) ? Object.hasOwn(resource,'id') : typeof resource.id !== 'string' || !resource.id.trim()) return false;
  if (actionId === 'advanceCalendar' && ![1, 7].includes(days)) return false;
  return actionId !== 'replyToOwnOffer' || ['accept','decline'].includes(decision);
}

function controlledCharacter(state) {
  const {controlledCharacterId, characters} = state.characterStore;
  return characters.find(character => character.characterId === controlledCharacterId &&
    character.status === 'active' && character.createdAt <= state.asOf);
}

function visibleEvent(event, actor) {
  return event.visibility === 'public' || event.visibility === 'private' &&
    actor !== undefined && event.candidateId === actor.characterId;
}

function visibleHistory(state, actor) {
  return (state.organizationEvents ?? []).filter(event => visibleEvent(event, actor));
}

function resolveResource(state, request, actor) {
  const {type, id} = request.resource;
  if (SINGLETONS.has(type)) return {subject: null};
  if (type === 'offer') {
    const offer = (state.offers ?? []).find(o => o.offerId === id && o.candidateId === actor?.characterId);
    const position = offer && state.positions.find(p => p.positionId === offer.positionId && p.kind === 'regency');
    if (!position) return {error: denied('RESOURCE_INACCESSIBLE')};
    return {subject: offer};
  }
  if (type === 'event') {
    const event = (state.organizationEvents ?? []).find(e => e.eventId === id && visibleEvent(e, actor));
    return event ? {subject: event} : {error: denied('RESOURCE_INACCESSIBLE')};
  }
  const sources = {character: [state.characterStore.characters, 'characterId'], party: [state.parties, 'partyId'],
    position: [state.positions, 'positionId'], appointment: [state.appointments, 'appointmentId']};
  const [records, key] = sources[type];
  const subject = records.find(record => record[key] === id);
  return subject ? {subject} : {error: denied('PUBLIC_NOT_FOUND')};
}

function hasNationalFinanceSource(state, partyId, actor) {
  if (!actor) return false;
  const memberships = state.memberships.filter(m => m.characterId === actor.characterId && m.startDate <= state.asOf &&
    (m.endedAt === null || state.asOf < m.endedAt));
  if (memberships.length !== 1 || memberships[0].partyId !== partyId) return false;
  const statutes = state.statutes.filter(s => s.partyId === partyId);
  if (statutes.length !== 1) return false;
  const [statute] = statutes;
  return activeAppointments(state, actor.characterId, state.asOf).some(appointment => {
    if (appointment.statuteVersionId !== statute.versionId) return false;
    const positions = state.positions.filter(p => p.positionId === appointment.positionId);
    if (positions.length !== 1) return false;
    const [position] = positions;
    if (position.kind !== 'ordinary' || position.status !== 'active' ||
      !['secretary','treasurer'].includes(position.roleTypeId) || !statute.levels.national.includes(position.roleTypeId)) return false;
    const units = state.units.filter(u => u.unitId === position.unitId);
    if (units.length !== 1 || units[0].level !== 'national' || units[0].partyId !== partyId) return false;
    try {
      return positionVacancy(state, position.positionId, state.asOf).holder?.appointmentId === appointment.appointmentId;
    } catch (error) {
      if (!(error instanceof Error) || error.message !== 'Conflicting holders') throw error;
      return false;
    }
  });
}

function evaluate(state, request) {
  if (!validRequest(request) || !state?.characterStore) return {assessment: invalid()};
  const actor = controlledCharacter(state);
  const {subject, error} = resolveResource(state, request, actor);
  if (error) return {assessment: error};
  const {actionId} = request;
  if (UNAVAILABLE.has(actionId)) return {assessment: result('unavailable','NOT_AVAILABLE')};
  if (actionId === 'privateCharacter' || actionId === 'ownCharacter' && subject.characterId !== actor?.characterId ||
    actionId === 'nationalFinances' && !hasNationalFinanceSource(state, subject.partyId, actor) ||
    actionId === 'advanceCalendar' && !actor) return {assessment: denied('ACCESS_DENIED')};
  if (actionId === 'replyToOwnOffer' && !canRespondToOwnRegencyOffer(state, subject.offerId)) {
    return {assessment: denied('PRECONDITION_FAILED')};
  }
  return {assessment: result('allowed'), subject, actor};
}

export function evaluatePreviewCapability(state, request) {
  return evaluate(state, request).assessment;
}

function financeView(state, party) {
  const {partyId, cash, arrears, income, expenses} = party;
  return {partyId, cash, arrears, income, expenses, unit: 'EUR', quality: 'illustrative', asOf: state.asOf,
    periodStart: state.startedAt ?? state.asOf};
}

function view(state, request, subject, actor) {
  switch (request.actionId) {
    case 'organization': return projectOrganization(state, subject.partyId);
    case 'coverage': return projectOrganization(state, subject.partyId).statistics;
    case 'publicStatute': return projectPublicStatute(state, subject.partyId);
    case 'nationalFinances': return financeView(state, subject);
    case 'publicCharacter': return projectPublicCharacter(state, subject);
    case 'skillEstimates': return projectSkillEstimates(state, subject);
    case 'ownCharacter': return projectOwnCharacter(state, subject);
    case 'ownOffer': return projectOwnOffer(subject);
    case 'ownOffers': return actor ? (state.offers ?? []).filter(offer => offer.candidateId === actor.characterId &&
      state.positions.some(p => p.positionId === offer.positionId && p.kind === 'regency')).map(projectOwnOffer) : [];
    case 'eventDetails':
      return projectVisibleEvent(subject, visibleHistory(state, actor).indexOf(subject) + 1, true);
    case 'visibleEvents':
      return visibleHistory(state, actor).map((event, index) => projectVisibleEvent(event, index + 1));
    case 'macroIndicators': return {quality: 'demonstration', period: null,
      indicators: {gdp: {value: 2140, unit: 'EUR billion'}, inflation: {value: 2.8, unit: 'percent'},
        unemployment: {value: 7.4, unit: 'percent'}, debtToGdp: {value: 136, unit: 'percent'}}};
    default: return null;
  }
}

export function projectPreviewResource(state, request) {
  const {assessment, subject, actor} = evaluate(state, request);
  if (assessment.status !== 'allowed') return assessment;
  if (COMMANDS.has(request.actionId)) return invalid();
  return {...assessment, value: view(state, request, subject, actor)};
}

function advancePreviewCalendar(state, days) {
  let next = state;
  for (let index = 0; index < days; index++) {
    const date = addDays(next.asOf, 1);
    const economic = advanceWorld({day: next.day ?? 0, parties: next.parties}, 1);
    const activeMembers = new Map();
    for (const membership of next.memberships) {
      if (membership.startDate <= date && (membership.endedAt === null || date < membership.endedAt)) {
        activeMembers.set(membership.partyId, (activeMembers.get(membership.partyId) ?? 0) + 1);
      }
    }
    const parties = economic.parties.map(party => ({...party,
      members: Math.max(party.members, activeMembers.get(party.partyId) ?? 0)}));
    next = tickOrganization({...next, parties, day: economic.day, startedAt: next.startedAt ?? next.asOf}, date);
  }
  return next;
}

export function executePreviewCommand(state, request) {
  const {assessment, actor} = evaluate(state, request);
  if (assessment.status !== 'allowed') return {...assessment, state};
  if (!COMMANDS.has(request.actionId)) return {...invalid(), state};
  let next;
  if (request.actionId === 'advanceCalendar') {
    try {
      next = advancePreviewCalendar(state, request.days);
    } catch (error) {
      if (!(error instanceof Error) || error.message !== 'Date out of range') throw error;
      return {...denied('PRECONDITION_FAILED'), state};
    }
  } else {
    const reply = respondToOwnRegencyOffer(state, request.resource.id, request.decision);
    if (!reply.ok) return {...denied(reply.code), state};
    next = reply.state;
  }
  const oldCount = visibleHistory(state, actor).length;
  const events = visibleHistory(next, actor).slice(oldCount);
  return {...assessment, state: next, events: events.map((event, index) => projectVisibleEvent(event, oldCount + index + 1)),
    ...(request.actionId === 'replyToOwnOffer' && {offerId: request.resource.id})};
}

// Presentation can throw away a previously projected payload and keep only a
// still-discoverable request. The draft carries neither capability nor cached data.
export function refreshPreviewDraft(state, request) {
  const evaluation = evaluate(state, request);
  if (evaluation.assessment.status === 'allowed') return {request, assessment: evaluation.assessment, cache: null};
  const keepResource = !['INVALID_INPUT','RESOURCE_INACCESSIBLE','PUBLIC_NOT_FOUND'].includes(evaluation.assessment.reasonCode);
  return {request: keepResource ? request : null, assessment: evaluation.assessment, cache: null};
}
