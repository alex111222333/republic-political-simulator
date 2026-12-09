import assert from 'node:assert/strict';
import test from 'node:test';
import {appendCharacterIdentity, createCharacterStore} from '../src/simulation/characters.mjs';
import {addDays} from '../src/simulation/dates.mjs';
import {createInitialOrganization} from '../src/simulation/organization-scenario.mjs';
import {regencyAcceptanceScore, respondToOwnRegencyOffer, tickOrganization} from '../src/simulation/organization-timeline.mjs';
import {organizationStatistics, positionVacancy, validateOrganization} from '../src/simulation/organization.mjs';
import {createInitialStatute} from '../src/simulation/statutes.mjs';

const date = '2027-01-01';
const player = appendCharacterIdentity(createCharacterStore('regency', 898), {
  name: 'F', createdAt: date, birthDate: '2000-01-01', residenceId: 'scenario-national', birthplaceId: 'scenario-national',
}, {controlled: true});
const {state: initial} = createInitialOrganization(player, {
  createdAt: date, names: ['Ada'], residenceIds: ['scenario-national'], birthplaceIds: ['scenario-national'],
  player: {partyId:'rc', role:'treasurer'},
});
const position = role => 'rc:unit:scenario-national:position:' + role;
const organizer = positionVacancy(initial, position('organizer'), date).holder.characterId;
const byCandidate = (state, candidateId) => state.offers.find(offer => offer.candidateId === candidateId);
const tick = state => tickOrganization(state, addDays(state.asOf, 1));
function setScore(state, number) {
  return {...state, npcProfiles: state.npcProfiles.map(p => p.characterId === organizer ? {...p,
    skills: Object.fromEntries(Object.keys(p.skills).map(key => [key, number])),
    personality: {...p.personality, ambition:number, riskTolerance:number}} : p)};
}
const withPlayerFirst = {...initial, statutes: initial.statutes.map(s => s.partyId === 'rc'
  ? createInitialStatute('rc','assembly',{regencyOrder:['treasurer','organizer']}) : s)};

test('regency score matches the approved full-time and unavailable examples', () => {
  const values = {ambition:70,roleSkill:65,ideologicalFit:75,riskTolerance:50};
  assert.equal(regencyAcceptanceScore({...values, availableHours:8}), 72.25);
  assert.equal(regencyAcceptanceScore({...values, availableHours:0}), 57.25);
});

test('first tick creates pending NPC offer; next tick may accept without filling ordinary secretary', () => {
  const first = tick(setScore(initial, 100));
  const pending = byCandidate(first, organizer);
  assert.equal(pending.status, 'pending');
  assert.equal(positionVacancy(first, position('regency'), first.asOf).status, 'vacant');
  const next = tick(first);
  assert.equal(byCandidate(next, organizer).status, 'accepted');
  const regent = positionVacancy(next, position('regency'), next.asOf).holder;
  assert.equal(regent.characterId, organizer);
  assert.equal(regent.plannedEndDate, addDays(next.asOf, 90));
  assert.equal(positionVacancy(next, position('secretary'), next.asOf).status, 'vacant');
  assert.equal(organizationStatistics(next, 'rc', next.asOf).regents, 1);
  assert.equal(validateOrganization(next, next.characterStore.characters, next.asOf), true);
  assert.equal(next.organizationEvents.filter(event => event.visibility === 'public').length, 1);
});

test('NPC refusal advances the same finite episode to controlled candidate; expiry is not a refusal', () => {
  const first = tick(setScore(initial, 0));
  const second = tick(first);
  assert.equal(byCandidate(second, organizer).status, 'declined');
  assert.equal(byCandidate(second, player.controlledCharacterId), undefined);
  const third = tick(second);
  const playerOffer = byCandidate(third, player.controlledCharacterId);
  assert.equal(playerOffer.status, 'pending');
  let next = third;
  while (next.asOf < addDays(playerOffer.expiresAt,-1)) next = tick(next);
  assert.equal(byCandidate(next, player.controlledCharacterId).status, 'pending');
  const expired = tick(next);
  assert.equal(byCandidate(expired, player.controlledCharacterId).status, 'expired');
  assert.equal(expired.regencyEpisodes.find(e => e.partyId === 'rc').status, 'exhausted');
  assert.equal(respondToOwnRegencyOffer(expired, playerOffer.offerId, 'accept').state, expired);
});

test('only controlled candidate can reply; acceptance is atomic and never restarts after origin expires', () => {
  const dayOne = tick(withPlayerFirst);
  const offer = byCandidate(dayOne, player.controlledCharacterId);
  assert.equal(offer.status, 'pending');
  const other = tick(initial);
  assert.equal(respondToOwnRegencyOffer(other, byCandidate(other,organizer).offerId, 'accept').state, other);
  const accepted = respondToOwnRegencyOffer(dayOne, offer.offerId, 'accept');
  assert.equal(accepted.ok, true);
  assert.equal(byCandidate(dayOne, player.controlledCharacterId).status, 'pending');
  assert.equal(respondToOwnRegencyOffer(accepted.state, offer.offerId,'accept').state, accepted.state);
  const originEnds = {...accepted.state, appointments: accepted.state.appointments.map(appointment =>
    appointment.appointmentId === offer.originAppointmentId ? {...appointment, plannedEndDate: addDays(accepted.state.asOf, 1)} : appointment)};
  const next = tick(originEnds);
  assert.equal(positionVacancy(next, position('regency'), next.asOf).status, 'vacant');
  assert.equal(next.appointments.find(a => a.originAppointmentId === offer.originAppointmentId).endReason, 'originMandateEnded');
  assert.equal(next.regencyEpisodes.find(e => e.partyId === 'rc').status, 'accepted');
  assert.equal(next.offers.filter(o => o.episodeId === offer.episodeId).length, 1);
  assert.deepEqual(tick(next), tick(JSON.parse(JSON.stringify(next))));
});
