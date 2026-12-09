import {initialOrganizationCatalog} from './organization-scenario.mjs';
import {evaluatePreviewCapability, executePreviewCommand, projectPreviewResource, refreshPreviewDraft} from './preview-permissions.mjs';
import {confirmPreviewSetup, readCharacterDraftSummary, readDraftSchoolPeriods, readSetupContext} from './preview-setup.mjs';

export const previewRequest = (actionId, type, id, fields) => ({
  actionId, resource: {type, ...(id === undefined ? {} : {id})}, ...fields,
});

export function readSessionContext(state) {
  if (!state) return {status: 'unavailable', reasonCode: 'NOT_AVAILABLE'};
  const characterId = state.characterStore.controlledCharacterId;
  const controlled = state.characterStore.characters.find(person => person.characterId === characterId &&
    person.status === 'active' && person.createdAt <= state.asOf);
  const memberships = controlled ? state.memberships.filter(membership =>
    membership.characterId === characterId && membership.startDate <= state.asOf &&
    (membership.endedAt === null || state.asOf < membership.endedAt)) : [];
  const party = memberships.length === 1 ? state.parties.find(item => item.partyId === memberships[0].partyId) : null;
  return {status: 'allowed', value: {gameDate: state.asOf, day: state.day,
    controlledCharacterRef: controlled ? {characterId} : null,
    ownPartyRef: party ? {partyId: party.partyId, label: party.name} : null}};
}

function readDetail(state, detail) {
  if (!detail) return null;
  const action = {character: 'publicCharacter', offer: 'ownOffer', event: 'eventDetails'}[detail.type];
  if (!action) return null;
  const request = previewRequest(action, detail.type, detail.id);
  const checked = refreshPreviewDraft(state, request);
  if (!checked.request) return checked.assessment;
  const view = projectPreviewResource(state, checked.request);
  if (view.status !== 'allowed') return view;
  if (detail.type === 'character') return {...view,
    estimates: projectPreviewResource(state, previewRequest('skillEstimates', 'character', detail.id)).value};
  if (detail.type === 'offer') return {...view, canReply: evaluatePreviewCapability(state,
    previewRequest('replyToOwnOffer', 'offer', detail.id, {decision: 'accept'})).status === 'allowed'};
  return view;
}

const allowedValue = view => view.status === 'allowed' ? view.value : null;

export function readPreviewSessionViews(state, {partyId, unitId, details = {}} = {}) {
  const session = readSessionContext(state);
  if (session.status !== 'allowed') return session;
  const context = session.value;
  const ownPartyId = context.ownPartyRef?.partyId;
  const characterId = context.controlledCharacterRef?.characterId;
  const knownParties = initialOrganizationCatalog().parties.map(({partyId: id, label}) => ({partyId: id, label}));
  if (context.ownPartyRef && !knownParties.some(p => p.partyId === ownPartyId)) knownParties.push(context.ownPartyRef);
  const selectedParty = knownParties.find(p => p.partyId === partyId) ?? context.ownPartyRef ?? knownParties[0];
  const view = (action, type, id) => projectPreviewResource(state, previewRequest(action, type, id));
  const ownOrganization = ownPartyId ? allowedValue(view('organization', 'party', ownPartyId)) : null;
  const organization = selectedParty.partyId === ownPartyId ? ownOrganization :
    allowedValue(view('organization', 'party', selectedParty.partyId));
  const unit = organization?.units.find(item => item.unitId === unitId) ?? organization?.units[0] ?? null;
  const asOf = context.gameDate;
  const active = appointment => appointment.startDate <= asOf &&
    (appointment.plannedEndDate === null || asOf < appointment.plannedEndDate) &&
    (appointment.endedAt === null || asOf < appointment.endedAt);
  const positions = organization?.positions.filter(position => position.unitId === unit?.unitId) ?? [];
  const holders = positions.map(position => {
    const appointment = position.status === 'active' ? organization.appointments.find(a => a.positionId === position.positionId && active(a)) : null;
    const profile = appointment && allowedValue(view('publicCharacter', 'character', appointment.characterId));
    return {position, appointment: appointment ?? null, character: profile ? {characterId: profile.characterId, name: profile.name} : null};
  });
  const ownAppointments = ownOrganization?.appointments.filter(a => a.characterId === characterId)
    .map(appointment => {
      const position = ownOrganization.positions.find(p => p.positionId === appointment.positionId);
      const scope = ownOrganization.units.find(u => u.unitId === position?.unitId);
      return {appointment, position, scope, active: position?.status === 'active' && active(appointment)};
    }) ?? [];
  return {status:'allowed', value:{context, knownParties, selectedParty, unit, holders, ownAppointments,
    organization, ownCoverage: ownOrganization?.statistics ?? null,
    statute: allowedValue(view('publicStatute', 'party', selectedParty.partyId)),
    ownCharacter: characterId ? allowedValue(view('ownCharacter', 'character', characterId)) : null,
    finances: ownPartyId ? view('nationalFinances', 'party', ownPartyId) : {status:'denied', reasonCode:'ACCESS_DENIED'},
    macro: allowedValue(view('macroIndicators', 'macro')),
    events: allowedValue(view('visibleEvents', 'history')), offers: allowedValue(view('ownOffers', 'history')),
    details: Object.fromEntries(Object.entries(details).map(([tab, ref]) => [tab, readDetail(state, ref)])),
  }};
}

function createConfig(worldSeed) {
  const places = initialOrganizationCatalog().places.map(place => place.id);
  return {worldId: 'republic-' + worldSeed.toString(16), worldSeed, createdAt: '2027-01-01',
    names: ['Elena Ricci', 'Marco Ferri', 'Giulia Conti', 'Luca Moretti', 'Anna Serra', 'Paolo Martini'],
    birthplaceIds: places, residenceIds: places};
}

// Only this coordinator retains the world. The UI can keep its own inputs and request references.
export function createPreviewCoordinator(worldSeed) {
  const config = createConfig(worldSeed);
  let state = null;
  return {
    setup: () => readSetupContext(state, config),
    school: (identity, diploma) => readDraftSchoolPeriods(state, config, identity, diploma),
    summary: draft => readCharacterDraftSummary(state, config, draft),
    confirm(draft) {
      const {state: next, ...result} = confirmPreviewSetup(state, config, draft);
      state = next;
      return result;
    },
    views: selection => readPreviewSessionViews(state, selection),
    command(request) {
      const {state: next, ...result} = executePreviewCommand(state, request);
      state = next;
      return result;
    },
  };
}
