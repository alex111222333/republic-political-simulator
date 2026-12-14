import assert from 'node:assert/strict';
import test from 'node:test';
import {TRAITS} from '../src/simulation/characters.mjs';
import {createPreviewCoordinator} from '../src/simulation/preview-coordinator.mjs';
import {confirmPreviewSetup,evaluatePreviewDraft,readCharacterDraftSummary,readDraftSchoolPeriods} from '../src/simulation/preview-setup.mjs';
import {projectDraftDiagnostics} from '../src/simulation/preview-diagnostics.mjs';
import {birthBounds,euroCents,ideologyAxes,isSelectableDate,italianDate,personalInput,positionDescription,rebuildCreatorSchool,traitPoles}
  from '../src/preview/creatorInput.mjs';
import {datePickerDocument} from '../src/preview/datePickerDocument.mjs';
import {runInNewContext} from 'node:vm';
import {diagnosticStep} from '../src/preview/creatorFeedback.mjs';

const place = 'scenario-national';
const config = {worldId:'creator',worldSeed:53,createdAt:'2027-01-01',names:['NPC'],birthplaceIds:[place],residenceIds:[place]};
const identity = {name:'Test',birthDate:'1998-04-10',birthplaceId:place,residenceId:place};
const school = readDraftSchoolPeriods(null,config,identity).value;
const explicit = {periodId:'work:1',category:'work',professionId:'worker',hoursPerWeek:'40',
  startDate:school.adulthood,endDate:config.createdAt};
const initial = rebuildCreatorSchool({identity,periods:[explicit],financeInputs:{housing:[],support:[],loans:[]},
  personality:Object.fromEntries(TRAITS.map(key => [key,'50'])),
  ideology:{positions:Array(7).fill('0'),priorities:Array(7).fill('0')}},
null,school,config.createdAt,false).draft;
const summary = draft => readCharacterDraftSummary(null,config,personalInput(draft));
const check = (result, code, field) => {
  assert.equal(result.status,'invalid');
  assert.equal(result.reasonCode,'INVALID_INPUT');
  assert.equal(result.value,undefined);
  const match = result.diagnostics?.find(item => item.code === code && (!field || item.field === field));
  assert.ok(match, JSON.stringify(result));
  return match;
};

test('QA-001 selectors use civil dates, exact age bounds and no impossible days', () => {
  const bounds = birthBounds(config.createdAt);
  assert.deepEqual(bounds,{minimum:'1961-01-02',maximum:'2009-01-01'});
  for (const iso of ['1998-04-10','2009-01-01','1962-01-01','1961-12-31','2000-02-29']) assert.ok(isSelectableDate(iso,bounds),iso);
  for (const iso of ['2009-01-02','1961-01-01','1998-04-31','2001-02-29','']) assert.ok(!isSelectableDate(iso,bounds),iso);
  assert.equal(italianDate('1998-04-10'),'10/04/1998');
  for (const birthDate of ['2009-01-01','1962-01-01']) assert.equal(readDraftSchoolPeriods(null,config,{...identity,birthDate}).status,'allowed');
  for (const birthDate of ['2010-01-01','1961-01-01']) check(readDraftSchoolPeriods(null,config,{...identity,birthDate}),'INVALID_AGE','identity.birthDate');
  check(readDraftSchoolPeriods(null,config,{...identity,birthDate:'10/4/1998'}),'INVALID_BIRTH_DATE','identity.birthDate');
  const leap = {...identity,birthDate:'2008-02-29'};
  check(readDraftSchoolPeriods(null,{...config,createdAt:'2026-02-28'},leap),'INVALID_AGE');
  assert.equal(readDraftSchoolPeriods(null,{...config,createdAt:'2026-03-01'},leap).value.adulthood,'2026-03-01');
});

test('QA-001-A leap-day scenarios preserve engine birthdays and civil ISO dates', () => {
  assert.deepEqual(birthBounds('2028-02-29'),{minimum:'1962-03-01',maximum:'2010-02-28'});
  assert.deepEqual(birthBounds('2026-02-28'),{minimum:'1960-02-29',maximum:'2008-02-28'});
  assert.deepEqual(birthBounds('2026-03-01'),{minimum:'1960-03-02',maximum:'2008-03-01'});
  assert.ok(isSelectableDate('2000-02-29',{minimum:'2000-02-29',maximum:'2000-02-29'}));
  assert.ok(!isSelectableDate('2000-02-29',{minimum:'2000-03-01',maximum:'2000-02-29'}));
});

test('QA-001-A native input sends a valid change once and retains the draft on cancel or clear', () => {
  const events = {};
  const changes = [];
  const field = {validity:{valid:true},addEventListener:(name,fn) => {events[name] = fn;},setAttribute() {}};
  const display = {style:{}};
  const window = {ReactNativeWebView:{postMessage:value => changes.push(value)}};
  runInNewContext(datePickerDocument.match(/<script>([\s\S]+)<\/script>/)[1],{
    window,document:{querySelector:selector => selector === 'input' ? field : display},
  });
  const initialDate = {label:'Data di nascita',display:'10/04/1998',value:'1998-04-10',fontSize:16,
    ...birthBounds(config.createdAt)};
  window.updateDateField(initialDate);
  events.click();
  assert.deepEqual(changes,[]);
  assert.equal(display.textContent,'10/04/1998');
  field.value = '2000-02-29';
  events.change();
  assert.deepEqual(changes,['2000-02-29']);
  window.updateDateField({...initialDate,display:'29/02/2000',value:'2000-02-29'});
  field.value = '';
  field.validity.valid = false;
  events.change();
  assert.equal(field.value,'2000-02-29');
  assert.equal(display.textContent,'29/02/2000');
  assert.deepEqual(changes,['2000-02-29']);
});

test('scenario on the 18th birthday allows an empty economic window and pre-18 education', () => {
  const person = {...identity,birthDate:'2009-01-01'};
  const schooling = readDraftSchoolPeriods(null,config,person).value;
  const draft = rebuildCreatorSchool({...initial,identity:person,periods:[],financeInputs:{housing:[],support:[],loans:[]}},
    null,schooling,config.createdAt,false).draft;
  assert.equal(draft.financeInputs.housing[0].startDate,config.createdAt);
  assert.equal(draft.financeInputs.housing[0].endDate,config.createdAt);
  assert.equal(summary(draft).status,'allowed');
  assert.equal(schooling.schoolingAge,'2020-01-01');
  assert.ok(isSelectableDate(config.createdAt,{minimum:schooling.adulthood,maximum:config.createdAt}));
});

test('QA-002 controlled draft passes and invalid periods receive contextual diagnostics', () => {
  const valid = summary(initial);
  assert.equal(valid.status,'allowed');
  const period = changes => summary({...initial,periods:[...school.periods,{...explicit,...changes}]});
  assert.equal(check(period({startDate:'2016-04-09'}),'PERIOD_BEFORE_MINIMUM_AGE','periods.dates').entryId,'work:1');
  check(period({endDate:'2027-01-02'}),'INVALID_INTERVAL','periods.dates');
  check(period({professionId:'doctor'}),'PREREQUISITE_NOT_MET','periods.professionId');
  check(period({hoursPerWeek:'71'}),'INVALID_HOURS','periods.hoursPerWeek');
  check(summary({...initial,periods:[...initial.periods,{...explicit,periodId:'second',startDate:'2017-01-01'}]}),
    'OVERLAPPING_FULL_TIME_JOBS');
  check(summary({...initial,periods:[...initial.periods,{...explicit,periodId:'second'}]}),'DUPLICATE_PRACTICE');
  check(summary({...initial,periods:[...school.periods,{...explicit,hoursPerWeek:'36'},
    {...explicit,periodId:'second',professionId:'merchant',hoursPerWeek:'36'}]}),'WEEKLY_HOURS_EXCEEDED');
  check(summary({...initial,periods:school.periods}),'UNCOVERED_LIVING_COST','financeInputs');
});

test('QA-002-A birth changes preserve custom periods and offer only explicit pristine housing alignment', () => {
  for (const birthDate of ['2000-04-10','1996-04-10']) {
    const changed = {...identity,birthDate};
    const next = readDraftSchoolPeriods(null,config,changed).value;
    const edited = rebuildCreatorSchool({...initial,identity:changed},school,next,config.createdAt,false);
    assert.deepEqual(edited.draft.periods.slice(0,-1),next.periods);
    assert.deepEqual(edited.draft.periods.at(-1),explicit);
    assert.deepEqual(edited.draft.financeInputs,initial.financeInputs);
    assert.equal(edited.proposedHome.startDate,next.adulthood);
    if (birthDate.startsWith('2000')) check(summary(edited.draft),'PERIOD_BEFORE_MINIMUM_AGE');
    const workRealigned = {...edited.draft,periods:[...next.periods,{...explicit,startDate:next.adulthood}]};
    check(summary(workRealigned),birthDate.startsWith('2000') ? 'INVALID_ECONOMIC_PERIOD' : 'HOUSING_COVERAGE',
      'financeInputs.housing');
    const applied = {...workRealigned,financeInputs:{...workRealigned.financeInputs,housing:[edited.proposedHome]}};
    assert.equal(summary(applied).status,'allowed');
    assert.equal(rebuildCreatorSchool({...initial,identity:changed},school,next,config.createdAt,true).proposedHome,null);
  }
  const split = {...initial,financeInputs:{...initial.financeInputs,housing:[
    {...initial.financeInputs.housing[0],endDate:'2019-01-01'},
    {id:'custom',type:'shared',startDate:'2018-01-01',endDate:config.createdAt},
  ]}};
  check(summary(split),'HOUSING_COVERAGE');
});

test('EUR input round-trips exactly while fields and admitted fractional traits keep their values', () => {
  for (const [source,cents] of [['600',60000],['0,01',1],['12,3',1230],['6.25',625],['90071992547409,91',Number.MAX_SAFE_INTEGER]]) {
    assert.equal(euroCents(source),cents);
  }
  for (const text of ['1,001','3.141','1e3','1.234,56','90071992547409,92','-1','']) assert.ok(Number.isNaN(euroCents(text)));
  const support = {id:'b',type:'family',startDate:school.adulthood,endDate:config.createdAt,monthlyCents:'22,57'};
  const loan = {id:'p',date:'2020-01-01',creditor:'Test',principalCents:'100,10',installmentCents:'20,02',termMonths:'5'};
  const history = {periodId:'p:history',category:'political',practiceId:'activist',activityType:'general',organizationId:null,historicalRoleId:null,
    startDate:school.adulthood,endDate:'2018-01-01',hoursPerWeek:''};
  const source = {...initial,periods:[...initial.periods,history],personality:{...initial.personality,ambition:'50,25'},
    financeInputs:{...initial.financeInputs,support:[support],loans:[loan]}};
  const dto = personalInput(source);
  const {hoursPerWeek,...historyWithoutHours} = history;
  assert.deepEqual(dto.periods.at(-1),historyWithoutHours);
  assert.deepEqual(dto.financeInputs.loans[0],{...loan,principalCents:10010,installmentCents:2002,termMonths:5});
  assert.deepEqual(dto.financeInputs.support[0],{...support,monthlyCents:2257});
  assert.equal(dto.personality.ambition,50.25);
  assert.equal(source.financeInputs.loans[0].principalCents,'100,10');
  check(summary({...source,financeInputs:{...source.financeInputs,support:[{...support,type:'scholarship'}]}}),'SUPPORT_INELIGIBLE','financeInputs.support');
  check(summary({...source,financeInputs:{...source.financeInputs,loans:[{...loan,installmentCents:'20,021'}]}}),'INVALID_LOAN','financeInputs.loans');
  check(summary({...source,financeInputs:{...source.financeInputs,loans:[{...loan,principalCents:'200000',installmentCents:'200000'}]}}),
    'LOAN_NOT_AFFORDABLE','financeInputs.loans');
});

test('ten traits and all seven descriptive axes retain polarity, center, priority and exact values', () => {
  assert.deepEqual(Object.keys(traitPoles),TRAITS);
  assert.equal(ideologyAxes.length,7);
  for (const [index,axis] of ideologyAxes.entries()) {
    assert.ok(positionDescription(index,-100).includes(axis[2]));
    assert.equal(positionDescription(index,0),'Posizione intermedia');
    assert.ok(positionDescription(index,100).includes(axis[3]));
  }
  const values = [-100,-50.5,0,20.25,100,100,-100];
  const priorities = [0,100,12.5,0,100,0,100];
  const adjusted = {...initial,ideology:{positions:values,priorities}};
  const before = summary(adjusted).value;
  const coordinator = createPreviewCoordinator(config.worldSeed);
  const g01 = coordinator.summary(personalInput(adjusted)).value;
  const input = {...personalInput(adjusted),player:{partyId:'rc',role:'treasurer'}};
  assert.deepEqual(coordinator.confirm(input),{status:'allowed'});
  assert.equal(coordinator.confirm(input).reasonCode,'NOT_AVAILABLE');
  const own = coordinator.views().value.ownCharacter;
  assert.deepEqual(own.ideology,before.ideology);
  assert.deepEqual(own.skills,g01.skills);
  assert.deepEqual(own.finances,g01.finances);
  const changed = summary({...adjusted,personality:{...adjusted.personality,ambition:'10'}}).value;
  assert.equal(changed.personality.ambition,10);
  assert.equal(before.personality.ambition,50);
});

test('diagnostic projections whitelist own references, codes, values and valid dates', () => {
  const invalid = {...initial,periods:[...initial.periods,{...explicit}]};
  const unknown = projectDraftDiagnostics('period',[{code:'OTHER_SECRET',periodId:'hidden',stack:'private'}],invalid);
  assert.deepEqual(unknown,[{code:'INVALID_DRAFT',field:'draft'}]);
  const duplicate = projectDraftDiagnostics('period',[{code:'DUPLICATE_PRACTICE',periodId:'work:1',relatedPeriodId:'npc:secret',startDate:'2026-02-30'}],invalid);
  assert.deepEqual(duplicate,[{code:'DUPLICATE_PRACTICE',field:'periods.hoursPerWeek'}]);
  assert.deepEqual(projectDraftDiagnostics('economy',[{code:'UNCOVERED_LIVING_COST',id:'npc:secret',date:'2020-01-01',
    shortfallCents:50,raw:'private'}],initial),[{code:'UNCOVERED_LIVING_COST',field:'financeInputs',date:'2020-01-01',shortfallCents:50}]);
  check(readDraftSchoolPeriods(null,config,{...identity,name:''}),'INVALID_NAME','identity.name');
  check(readDraftSchoolPeriods(null,config,{...identity,residenceId:'x'}),'INVALID_PLACE','identity.residenceId');
  check(summary({...initial,personality:{...initial.personality,ambition:'Infinity'}}),'OUT_OF_RANGE','personality.ambition');
  check(summary({...initial,ideology:{...initial.ideology,positions:[101,0,0,0,0,0,0]}}),'OUT_OF_RANGE','ideology.positions.0');
  check(summary({...initial,ideology:{...initial.ideology,priorities:[0,0,101,0,0,0,0]}}),'OUT_OF_RANGE','ideology.priorities.2');
  const invalidRequest = readCharacterDraftSummary(null,config,{...personalInput(initial),worldSeed:3});
  assert.deepEqual(invalidRequest,{status:'invalid',reasonCode:'INVALID_INPUT'});
  assert.deepEqual(readCharacterDraftSummary({},config,personalInput(initial)),{status:'unavailable',reasonCode:'NOT_AVAILABLE'});
  for (const [field,step] of [['identity.name',0],['financeInputs.loans',1],['personality.ambition',2],
    ['ideology.priorities.2',3],['founding.budget',5]]) assert.equal(diagnosticStep({field}),step);
});

test('evaluate and confirm report the same admissibility diagnostics before creation', () => {
  const personal = personalInput(initial);
  const entry = {partyId:'founding',role:'member'};
  const founding = {name:'New party',budget:15000,presetId:'leaderistic'};
  for (const [request,code,field] of [
    [{player:{partyId:'uc',role:'secretary'}},'UNAVAILABLE_ROLE','player.role'],
    [{player:{partyId:'other',role:'member'}},'INVALID_PARTY','player.partyId'],
    [{player:entry,founding:{...founding,budget:4999}},'INVALID_BUDGET','founding.budget'],
    [{player:entry,founding:{...founding,presetId:'other'}},'INVALID_PRESET','founding.presetId'],
    [{player:entry,founding:{...founding,statute:{electiveYears:7}}},'INVALID_STATUTE','founding.statute'],
  ]) {
    const draft = {...personal,...request};
    const evaluated = evaluatePreviewDraft(null,config,draft);
    check(evaluated,code,field);
    assert.deepEqual(confirmPreviewSetup(null,config,draft),{...evaluated,state:null});
  }
});
