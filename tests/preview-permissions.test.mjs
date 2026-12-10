import assert from 'node:assert/strict';
import test from 'node:test';
import {baseEducationBiography} from '../src/simulation/character-biography.mjs';
import {TRAITS} from '../src/simulation/characters.mjs';
import {addDays} from '../src/simulation/dates.mjs';
import {evaluatePreviewCapability, executePreviewCommand, projectPreviewResource, refreshPreviewDraft}
  from '../src/simulation/preview-permissions.mjs';
import {confirmPreviewSetup, evaluatePreviewDraft, previewCreationCatalogs} from '../src/simulation/preview-setup.mjs';
import {createInitialStatute} from '../src/simulation/statutes.mjs';
import {advanceWorld} from '../src/simulation/world.mjs';

const config = {worldId:'preview', worldSeed:555, createdAt:'2027-01-01', names:['A'],
  birthplaceIds:['scenario-national'], residenceIds:['scenario-national']};
const identity = {name:'P',birthDate:'2000-01-01',birthplaceId:'scenario-national',residenceId:'scenario-national'};
const draft = {identity, ...{periods:baseEducationBiography({...identity,characterId:'temp',createdAt:config.createdAt}).periods},
  financeInputs:{housing:[{id:'home',type:'family',startDate:'2018-01-01',endDate:config.createdAt}]},
  personality:Object.fromEntries(TRAITS.map(key => [key,50])),
  ideology:{positions:Array(7).fill(0),priorities:Array(7).fill(0)},
  player:{partyId:'rc',role:'treasurer'}};
draft.periods.push({periodId:'career',category:'work',professionId:'worker',hoursPerWeek:40,
  startDate:'2018-01-01',endDate:config.createdAt,published:true});

const created = confirmPreviewSetup(null, config, draft);
assert.equal(created.status,'allowed');
const {state} = created;
const playerId = state.characterStore.controlledCharacterId;
const request = (actionId, type, id, fields = {}) => ({actionId, resource:{type,...(id && {id})}, ...fields});
const calendar = days => request('advanceCalendar','calendar',undefined,{days});
const own = request('ownCharacter','character',playerId);
const rcFinances = request('nationalFinances','party','rc');
const advance = (current, days = 1) => {
  const result = executePreviewCommand(current,calendar(days));
  assert.equal(result.status,'allowed');
  return result.state;
};

test('setup validates explicit fields and creates a new world atomically, once', () => {
  assert.equal(previewCreationCatalogs(null).status,'allowed');
  assert.equal(previewCreationCatalogs(state).reasonCode,'NOT_AVAILABLE');
  assert.equal(evaluatePreviewDraft(null,config,draft).status,'allowed');
  assert.equal(state.characterStore.worldSeed,config.worldSeed);
  assert.equal(projectPreviewResource(state,own).value.finances.unit,'EUR cent');
  assert.equal(projectPreviewResource(state,own).value.employment[0].professionId,'worker');
  assert.equal(confirmPreviewSetup(state,config,draft).state,state);
  assert.equal(confirmPreviewSetup(null,config,{...draft,worldSeed:2}).reasonCode,'INVALID_INPUT');
  const malformed = {...draft, financeInputs:{housing:[]}};
  assert.deepEqual(confirmPreviewSetup(null,config,malformed), {state:null,status:'invalid',reasonCode:'INVALID_INPUT',
    diagnostics:[{code:'INVALID_ECONOMIC_INPUT',field:'financeInputs.housing'}]});
  assert.equal(confirmPreviewSetup(null,config,{...draft, player:{partyId:'uc',role:'secretary'}}).state,null);
});

test('public organization and statute exclude private registries; public profiles never emit real skills or finances', () => {
  const publicOrg = projectPreviewResource(state,request('organization','party','uc')).value;
  assert.equal(publicOrg.statistics.positions,163);
  assert.equal(publicOrg.statistics.regents,0);
  assert.equal('memberships' in publicOrg,false);
  assert.equal('offers' in publicOrg,false);
  assert.ok(projectPreviewResource(state,request('publicStatute','party','al')).value.bodies.length > 0);
  const targetId = state.npcProfiles[0].characterId;
  const profile = projectPreviewResource(state,request('publicCharacter','character',targetId)).value;
  assert.deepEqual(Object.keys(profile), ['characterId','name','age','appointments','biography']);
  assert.deepEqual(profile.biography, []);
  assert.equal(projectPreviewResource(state,request('ownCharacter','character',targetId)).reasonCode,'ACCESS_DENIED');
  assert.equal(state.characterStore.controlledCharacterId,playerId);
  assert.equal(projectPreviewResource(state,request('macroIndicators','macro')).value.quality,'demonstration');
});

test('skill estimates depend only on published evidence and carry unknown without evidence', () => {
  const observe = request('skillEstimates','character',playerId);
  const a = projectPreviewResource(state,observe).value;
  assert.equal(a.organization.status,'estimated');
  const p = state.playerProfile;
  const changed = {...state, playerProfile:{...p,skills:{organization:0},finances:{cashCents:999999}},
    characterStore:{...state.characterStore,characters:state.characterStore.characters.map(person =>
      person.characterId === playerId ? {...person,seed:1} : person)}};
  assert.deepEqual(projectPreviewResource(changed,observe).value,a);
  const masked = {...state,playerProfile:{...p,publishedHoursPeriodIds:[]}};
  assert.equal(projectPreviewResource(masked,observe).value.organization.status,'unknown');
  assert.equal('hoursPerWeek' in projectPreviewResource(masked,request('publicCharacter','character',playerId)).value.biography[0],false);
});

test('national finance follows valid ordinary mandate rather than UI claims, geography, or regency', () => {
  assert.equal(projectPreviewResource(state,rcFinances).value.unit,'EUR');
  assert.deepEqual(projectPreviewResource(state,request('nationalFinances','party','uc')), {status:'denied',reasonCode:'ACCESS_DENIED'});
  const roleSpoof = {...rcFinances, role:'secretary', actorCharacterId:state.npcProfiles[0].characterId};
  assert.equal(evaluatePreviewCapability(state,roleSpoof).reasonCode,'INVALID_INPUT');
  const world = {...state,role:'Segretario nazionale',appointments:state.appointments.filter(a => a.characterId !== playerId)};
  assert.equal(projectPreviewResource(world,rcFinances).reasonCode,'ACCESS_DENIED');
  const national = state.appointments.find(a => a.characterId === playerId);
  const territorial = state.positions.find(p => p.positionId.includes('rc:unit:scenario-region-01:position:treasurer'));
  const regency = state.positions.find(p => p.positionId.includes('rc:unit:scenario-national:position:regency'));
  for (const positionId of [territorial.positionId,regency.positionId]) {
    const changed = {...world,appointments:[...world.appointments,{...national,positionId}]};
    assert.equal(projectPreviewResource(changed,rcFinances).reasonCode,'ACCESS_DENIED');
  }
  const expired = {...state,appointments:state.appointments.map(a => a === national ? {...a,endedAt:state.asOf} : a)};
  const refreshed = refreshPreviewDraft(expired,rcFinances);
  assert.equal(refreshed.assessment.reasonCode,'ACCESS_DENIED');
  assert.equal(refreshed.cache,null);
});

test('calendar uses legacy party finances and +7 equals seven +1 steps and round-trip replay', () => {
  const seven = advance(state,7);
  let split = state;
  for (let n=0;n<7;n++) split = advance(split);
  assert.deepEqual(seven,split);
  assert.deepEqual(advance(seven),advance(JSON.parse(JSON.stringify(seven))));
  const prev = advanceWorld({day:0,parties:state.parties},7);
  assert.deepEqual(seven.parties.map(p => [p.cash,p.arrears,p.income,p.expenses]), prev.parties.map(p => [p.cash,p.arrears,p.income,p.expenses]));
  assert.equal(seven.asOf,addDays(state.asOf,7));
  const spaced = {...state,day:29,parties:state.parties.map(p => p.partyId === 'rc'
    ? {...p,members:state.memberships.filter(m => m.partyId === 'rc').length,cash:0,arrears:300}
    : p)};
  assert.equal(advance(spaced).parties.find(p => p.partyId === 'rc').members,spaced.parties.find(p => p.partyId === 'rc').members);
});

test('offers and event detail defend privacy; repeat and unavailable commands leave state unchanged', () => {
  const playerFirst = {...state,statutes:state.statutes.map(s => s.partyId === 'rc'
    ? createInitialStatute('rc','assembly',{regencyOrder:['treasurer','organizer']}) : s)};
  const next = advance(playerFirst);
  const offer = next.offers.find(o => o.candidateId === playerId);
  const otherWorld = advance(state);
  const otherOffer = otherWorld.offers.find(o => o.candidateId !== playerId);
  const absent = request('ownOffer','offer','unknown');
  assert.deepEqual(projectPreviewResource(otherWorld,request('ownOffer','offer',otherOffer.offerId)),projectPreviewResource(otherWorld,absent));
  assert.deepEqual(projectPreviewResource(otherWorld,request('eventDetails','event',otherWorld.organizationEvents[0].eventId)),
    {status:'denied',reasonCode:'RESOURCE_INACCESSIBLE'});
  assert.equal(projectPreviewResource(next,request('ownOffers','history')).value[0].canResignManually,false);
  const invalidDate = {...next,asOf:offer.expiresAt};
  const reply = request('replyToOwnOffer','offer',offer.offerId,{decision:'accept'});
  assert.equal(executePreviewCommand(invalidDate,reply).reasonCode,'PRECONDITION_FAILED');
  const accepted = executePreviewCommand(next,reply);
  assert.equal(accepted.status,'allowed');
  assert.equal(projectPreviewResource(accepted.state,rcFinances).status,'allowed');
  const after = executePreviewCommand(accepted.state,reply);
  assert.equal(after.status,'denied');
  assert.equal(after.state,accepted.state);
  const blocked = executePreviewCommand(accepted.state,request('spend','party','rc'));
  assert.equal(blocked.reasonCode,'NOT_AVAILABLE');
  assert.equal(blocked.state,accepted.state);
  assert.equal(executePreviewCommand(next,{...reply,system:true}).reasonCode,'INVALID_INPUT');

  const spectator = {...accepted.state,characterStore:{...accepted.state.characterStore,controlledCharacterId:null}};
  const history = projectPreviewResource(spectator,request('visibleEvents','history')).value;
  assert.equal(history.length,1);
  assert.equal(history[0].sequence,1);
  assert.equal(history[0].eventId.includes(offer.offerId),false);
  const publicDetail = projectPreviewResource(spectator,request('eventDetails','event',history[0].eventId)).value;
  assert.equal('offerId' in publicDetail,false);
});
