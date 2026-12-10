import assert from 'node:assert/strict';
import test from 'node:test';
import {TRAITS} from '../src/simulation/characters.mjs';
import {addDays} from '../src/simulation/dates.mjs';
import {createPreviewCoordinator, previewRequest, readPreviewSessionViews, readSessionContext} from '../src/simulation/preview-coordinator.mjs';
import {evaluatePreviewCapability, executePreviewCommand} from '../src/simulation/preview-permissions.mjs';
import {confirmPreviewSetup, readCharacterDraftSummary, readDraftSchoolPeriods, readSetupContext} from '../src/simulation/preview-setup.mjs';
import {createInitialStatute} from '../src/simulation/statutes.mjs';
import {availableRoles} from '../src/simulation/world.mjs';

const config = Object.freeze({worldId:'preview-ui',worldSeed:85,createdAt:'2027-01-01',names:['Test NPC'],
  birthplaceIds:['scenario-national'],residenceIds:['scenario-national']});
const identity = {name:'Test player',birthDate:'2000-01-01',birthplaceId:'scenario-national',residenceId:'scenario-national'};
const school = readDraftSchoolPeriods(null,config,identity).value;
const personal = {
  identity,
  periods:[...school.periods,{periodId:'paid',category:'work',professionId:'worker',hoursPerWeek:40,
    startDate:school.adulthood,endDate:config.createdAt}],
  financeInputs:{housing:[{id:'home',type:'family',startDate:school.adulthood,endDate:config.createdAt}]},
  personality:Object.fromEntries(TRAITS.map(key => [key,50])),
  ideology:{positions:Array(7).fill(0),priorities:Array(7).fill(50)},
};
const draft = {...personal,player:{partyId:'rc',role:'treasurer'}};
const summary = readCharacterDraftSummary(null,config,personal);
const first = confirmPreviewSetup(null,config,draft);
assert.equal(summary.status,'allowed');
assert.equal(first.status,'allowed');
const {state} = first;
const calendar = days => previewRequest('advanceCalendar','calendar',undefined,{days});

test('G01 is deterministic, uses the own-profile whitelist and has no political entry fields', () => {
  const snapshot = JSON.stringify(personal);
  assert.deepEqual(readCharacterDraftSummary(null,config,personal),summary);
  assert.equal(JSON.stringify(personal),snapshot);
  const own = readPreviewSessionViews(state).value.ownCharacter;
  const {characterId,name,birthDate,birthplaceId,residenceId,age,...ownDetails} = own;
  assert.equal(typeof characterId,'string');
  assert.deepEqual(summary.value,{
    referenceDate:config.createdAt,catalogVersion:state.characterStore.catalogVersion,
    identity:{name,birthDate,birthplaceId,residenceId,age},...ownDetails,
  });
  const serialized = JSON.stringify(summary);
  for (const hidden of ['worldSeed','characterId','controlledCharacterId','npcProfiles','memberships','loanMovements','segments']) {
    assert.equal(serialized.includes('"' + hidden + '"'),false,hidden);
  }
  assert.equal(readCharacterDraftSummary(null,config,draft).reasonCode,'INVALID_INPUT');
  assert.equal(readCharacterDraftSummary(null,config,{...personal,seed:1}).reasonCode,'INVALID_INPUT');
  assert.equal(readCharacterDraftSummary(state,config,personal).reasonCode,'NOT_AVAILABLE');
  const detached = readCharacterDraftSummary(null,config,personal);
  detached.value.biography[0].hoursPerWeek = 0;
  assert.deepEqual(readCharacterDraftSummary(null,config,personal),summary);
});

test('an edit returns a fresh summary, and invalid confirmation leaves the session empty', () => {
  const edited = {...personal,periods:personal.periods.map(p => p.periodId === 'paid' ? {...p,hoursPerWeek:30} : p)};
  const recalculated = readCharacterDraftSummary(null,config,edited);
  assert.equal(recalculated.status,'allowed');
  assert.notDeepEqual(recalculated.value.finances,summary.value.finances);
  const wrongRole = {...draft,player:{partyId:'uc',role:'secretary'}};
  const wrongStatute = {...draft,player:{partyId:'founding',role:'member'},
    founding:{name:'Example',budget:15000,presetId:'invalid'}};
  const uncovered = {...draft,financeInputs:{housing:[]}};
  for (const invalid of [wrongRole,wrongStatute,uncovered]) {
    const {diagnostics,...result} = confirmPreviewSetup(null,config,invalid);
    assert.deepEqual(result,{status:'invalid',reasonCode:'INVALID_INPUT',state:null});
    assert.equal(diagnostics.length,1);
  }
  assert.equal(readCharacterDraftSummary(null,config,{...personal,financeInputs:{housing:[]}}).value,undefined);
});

test('G02 setup derives available roles without exposing roster or game data', () => {
  const {value} = readSetupContext(null,config);
  assert.equal(value.referenceDate,config.createdAt);
  assert.equal(value.places.every(place => place.synthetic),true);
  assert.equal(value.places.find(place => place.id === 'scenario-region-01').label,'scenario-region-01');
  for (const party of value.parties) {
    assert.deepEqual(Object.keys(party),['partyId','label','roles']);
    assert.deepEqual(party.roles.map(role => role.label),availableRoles(false,party.label));
  }
  assert.deepEqual(value.founding.roles.map(role => role.label),availableRoles(true));
  for (const hidden of ['worldSeed','state','npcProfiles','memberships','offices','cash']) assert.equal(Object.hasOwn(value,hidden),false);
  assert.equal(readSetupContext(state,config).reasonCode,'NOT_AVAILABLE');
  assert.equal(readSessionContext(null).reasonCode,'NOT_AVAILABLE');
});

test('G02 viewing an adversary and NPC never changes session context or reveals private data', () => {
  const main = readPreviewSessionViews(state).value;
  const adversary = readPreviewSessionViews(state,{partyId:'uc'}).value;
  const actor = adversary.holders.find(holder => holder.character)?.character.characterId;
  assert.equal(adversary.selectedParty.partyId,'uc');
  const result = readPreviewSessionViews(state,{partyId:'uc',details:{party:{type:'character',id:actor}}}).value;
  assert.deepEqual(result.context,main.context);
  assert.deepEqual(Object.keys(result.context),['gameDate','day','controlledCharacterRef','ownPartyRef']);
  assert.deepEqual(result.context.controlledCharacterRef,{characterId:state.characterStore.controlledCharacterId});
  assert.equal(result.finances.value.partyId,'rc');
  assert.deepEqual(Object.keys(result.details.party.value),['characterId','name','age','appointments','biography']);
  assert.equal(Object.values(result.details.party.estimates).every(skill => skill.status === 'unknown'),true);
  const m = state.memberships.find(membership => membership.characterId === state.characterStore.controlledCharacterId);
  assert.equal(readSessionContext({...state,memberships:[...state.memberships,{...m,partyId:'uc'}]}).value.ownPartyRef,null);
});

test('calendar advances session context and clears finance on expiry in the same projection', () => {
  const current = {...state,appointments:state.appointments.map(item => item.characterId === state.characterStore.controlledCharacterId
    ? {...item,plannedEndDate:addDays(state.asOf,1)} : item)};
  assert.equal(readPreviewSessionViews(current).value.finances.status,'allowed');
  const firstDay = executePreviewCommand(current,calendar(1));
  assert.equal(firstDay.status,'allowed');
  const next = readPreviewSessionViews(firstDay.state).value;
  assert.equal(next.context.gameDate,addDays(current.asOf,1));
  assert.equal(next.context.day,1);
  assert.deepEqual(next.finances,{status:'denied',reasonCode:'ACCESS_DENIED'});
  assert.equal(next.ownAppointments[0].active,false);
  const week = executePreviewCommand(current,calendar(7)).state;
  let sequential = current;
  for (let count=0;count<7;count++) sequential = executePreviewCommand(sequential,calendar(1)).state;
  assert.deepEqual(readPreviewSessionViews(week),readPreviewSessionViews(sequential));
});

test('own-offer detail refreshes after consent and other private offer IDs carry no data', () => {
  const prioritizePlayer = {...state,statutes:state.statutes.map(s => s.partyId === 'rc'
    ? createInitialStatute('rc','assembly',{regencyOrder:['treasurer','organizer']}) : s)};
  const dayOne = executePreviewCommand(prioritizePlayer,calendar(1)).state;
  const offer = readPreviewSessionViews(dayOne).value.offers[0];
  const selection = {details:{home:{type:'offer',id:offer.offerId}}};
  assert.equal(readPreviewSessionViews(dayOne,selection).value.details.home.canReply,true);
  const command = previewRequest('replyToOwnOffer','offer',offer.offerId,{decision:'accept'});
  const settled = executePreviewCommand(dayOne,command);
  const updated = readPreviewSessionViews(settled.state,selection).value;
  assert.equal(updated.details.home.canReply,false);
  assert.equal(updated.details.home.value.status,'accepted');
  assert.equal(updated.ownCoverage.regents,1);
  assert.equal(evaluatePreviewCapability(settled.state,command).reasonCode,'PRECONDITION_FAILED');
  const alternate = executePreviewCommand(state,calendar(1)).state;
  const other = alternate.offers[0];
  const invisible = readPreviewSessionViews(alternate,{details:{home:{type:'offer',id:other.offerId}}}).value;
  assert.deepEqual(invisible.details.home,{status:'denied',reasonCode:'RESOURCE_INACCESSIBLE'});
});

test('Expo coordinator keeps simulation state private across failed setup and later commands', () => {
  const coordinator = createPreviewCoordinator(config.worldSeed);
  assert.equal(coordinator.confirm({...draft,player:{partyId:'psd',role:'secretary'}}).status,'invalid');
  assert.equal(coordinator.views().status,'unavailable');
  assert.equal(coordinator.summary(personal).status,'allowed');
  assert.deepEqual(coordinator.confirm(draft),{status:'allowed'});
  assert.equal(coordinator.setup().status,'unavailable');
  assert.equal(coordinator.summary(personal).status,'unavailable');
  assert.equal(Object.hasOwn(coordinator.command(calendar(1)),'state'),false);
  assert.equal(coordinator.views().value.context.day,1);
});
