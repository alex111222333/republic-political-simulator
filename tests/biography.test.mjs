import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {CATALOG_VERSION, initialSkills} from '../src/simulation/characters.mjs';
import {CHARACTER_CATALOG,EDUCATION,PROFESSIONS,POLITICAL_PRACTICE,QUALIFICATIONS} from '../src/simulation/character-catalogs.mjs';
import {baseEducationBiography,validateBiography,biographyPractice,biographyMonthAnniversary} from '../src/simulation/character-biography.mjs';
import {addDays,durationYears} from '../src/simulation/dates.mjs';

const character = {characterId:'biography:character:1',birthDate:'1980-01-01',createdAt:'2027-01-01',seed:42,catalogVersion:CATALOG_VERSION};
const copy = v => JSON.parse(JSON.stringify(v));
function freeze(v) { if(v && typeof v === 'object') {Object.values(v).forEach(freeze);Object.freeze(v);} return v; }
const base = (c = character,diploma = 'academicDiploma') => baseEducationBiography(c,diploma);
const study = (id,start,end,stage='core',extra={}) => ({periodId:`${id}:${stage}:${start}`,category:'education',educationId:id,stage,startDate:start,endDate:end,completed:true,...extra});
const job = (id,start='2006-01-01',end='2027-01-01',extra={}) => ({periodId:`job:${id}:${start}`,category:'work',professionId:id,startDate:start,endDate:end,...extra});
const politics = (start,end,extra={}) => ({periodId:`politics:${start}`,category:'political',practiceId:'activist',organizationId:null,historicalRoleId:null,activityType:'general',startDate:start,endDate:end,...extra});
function good(b,c=character,options) {const r=validateBiography(c,b,options);assert.equal(r.ok,true,JSON.stringify(r.errors));return r.biography;}
function bad(b,code,c=character,options) {const r=validateBiography(c,b,options);assert.equal(r.ok,false);assert(r.errors.some(e=>e.code===code),JSON.stringify(r.errors));assert.equal('biography' in r,false);}

test('all catalog rows match approved r10 matrices, durations, salaries and hours',()=>{
  const spec=readFileSync('docs/mechanics/MEC-002-characters.md','utf8');
  const rows=spec.split('\n').filter(l=>l.startsWith('| ')).map(l=>l.split('|').slice(1,-1).map(s=>s.trim()));
  assert.equal(CHARACTER_CATALOG.version,CATALOG_VERSION);
  assert.equal(Object.keys(EDUCATION).length,16);assert.equal(Object.keys(PROFESSIONS).length,30);
  for(const e of Object.values(EDUCATION)) {
    const row=rows.find(r=>r[0]===e.label);assert(row,e.label);
    assert.equal(e.years,Number(row[1]));assert.deepEqual(e.relevance,row.slice(2).map(Number));
  }
  for(const p of Object.values(PROFESSIONS)) {
    const row=rows.find(r=>r[0]===p.label);assert(row,p.label);
    assert.equal(p.monthlyBaseCents,Number(row[1])*100);assert.equal(p.fullTimeHours,Number(row[2]));
    assert.deepEqual(p.relevance,row.slice(3).map(Number));
  }
  assert.deepEqual(Object.values(POLITICAL_PRACTICE).map(p=>p.hours),[2,8,12,20,40]);
  assert(Object.isFrozen(EDUCATION.economics.relevance));
  assert.throws(()=>{PROFESSIONS.worker.monthlyBaseCents=999;},TypeError);
});

test('base school is rebuilt explicitly once, clips ongoing diploma at age 18, no future title',()=>{
  const c={...character,birthDate:'2009-01-01'};
  const b=base(c);good(b,c);
  assert.equal(b.periods[0].startDate,'2020-01-01');assert.equal(b.periods[0].endDate,'2023-01-01');
  assert.equal(b.periods[1].endDate,c.createdAt);assert.equal(b.periods[1].completed,false);
  const future=copy(b);future.periods[1].endDate='2028-01-01';future.periods[1].completed=true;
  bad(future,'INVALID_INTERVAL',c);
  const fake=copy(b);fake.periods[1].completed=true;bad(fake,'INCOMPLETE_TITLE',c);
  assert.equal(baseEducationBiography(character,null).periods.length,1);
  assert.deepEqual(base(c),b);
  assert.throws(()=>baseEducationBiography(character,'economics'));
  assert.throws(()=>baseEducationBiography({...character,birthDate:'2010-01-01'}));
});

test('period IDs, fields, dates, finite hours and catalog versions are validated atomically',()=>{
  const b=base();freeze(b);freeze(character);
  for(const [mutate,code] of [
    [v=>{v.catalogVersion='future';},'INVALID_BIOGRAPHY'],
    [v=>{v.characterId='other';},'INVALID_BIOGRAPHY'],
    [v=>v.periods.push(copy(v.periods[0])),'DUPLICATE_PERIOD_ID'],
    [v=>{v.periods[0].endDate='1994-02-30';},'INVALID_PERIOD'],
    [v=>{v.periods[0].quality=1;},'UNKNOWN_PERIOD_FIELD'],
    [v=>{v.periods[0].hoursPerWeek=null;},'INVALID_HOURS'],
    [v=>{v.periods[0].published='yes';},'INVALID_VISIBILITY'],
    [v=>{v.periods[0].educationId='__proto__';},'INVALID_EDUCATION'],
  ]) {const invalid=copy(b);mutate(invalid);bad(invalid,code);}
  for(const hoursPerWeek of [NaN,Infinity,-1,71,'40']) {
    const invalid=copy(b);invalid.periods.push(job('worker','2000-01-01','2001-01-01',{hoursPerWeek}));bad(invalid,'INVALID_HOURS');
  }
  assert.equal(b.periods.length,2);good(b);
});

test('70-hour segment boundary, half-open transitions and overlapping full-time jobs',()=>{
  const b=base();b.periods.push(job('worker','2000-01-01','2001-01-01',{hoursPerWeek:40}),politics('2000-01-01','2001-01-01',{hoursPerWeek:30}));good(b);
  const over=copy(b);over.periods.at(-1).hoursPerWeek=30.01;bad(over,'WEEKLY_HOURS_EXCEEDED');
  const two=base();two.periods.push(job('worker','2000-01-01','2001-01-01',{hoursPerWeek:40}),job('merchant','2000-06-01','2001-01-01',{hoursPerWeek:45}));bad(two,'OVERLAPPING_FULL_TIME_JOBS');
  // Two teachers at 36h also exceed 70; worker+politics remains valid at 60.
  const sixty=copy(b);sixty.periods.at(-1).hoursPerWeek=20;good(sixty);
  const touching=base();touching.periods.push(job('worker','2000-01-01','2001-01-01'),job('merchant','2001-01-01','2002-01-01'));good(touching);
  const duplicate=copy(touching);duplicate.periods.push({...duplicate.periods.at(-1),periodId:'duplicate-job'});bad(duplicate,'DUPLICATE_PRACTICE');
  const early=base();early.periods.push(job('worker','1997-01-01','1998-01-01'));bad(early,'PERIOD_BEFORE_MINIMUM_AGE');
});

test('future or incomplete degrees cannot qualify earlier employment; same-day completion works',()=>{
  const b=base();b.periods.push(study('engineering','1999-01-01','2002-01-01'),job('engineer','2002-01-01'));good(b);
  const early=copy(b);early.periods.at(-1).startDate='2001-12-31';bad(early,'PREREQUISITE_NOT_MET');
  const incomplete=copy(b);incomplete.periods[2].completed=false;bad(incomplete,'PREREQUISITE_NOT_MET');
  const noDiploma=base(character,null);noDiploma.periods.push(study('engineering','1999-01-01','2002-01-01'));bad(noDiploma,'PREREQUISITE_NOT_MET');
  const result=biographyPractice(character,{...b,periods:b.periods.slice(0,3).map(p=>p.educationId==='engineering'?{...p,completed:false}:p)});
  assert.equal(result.ok,true);assert(result.contributions.find(p=>p.periodId.startsWith('engineering')).exposures[9]>0);
});

test('specializations and qualifications require their prior subject and elapsed duration',()=>{
  const b=base();b.periods.push(study('economics','1999-01-01','2002-01-01'),study('economics','2002-01-01','2004-01-01','mastersDegree'),study('economics','2004-01-01','2007-01-01','doctorate'));good(b);
  const mismatch=copy(b);mismatch.periods[3].educationId='engineering';bad(mismatch,'PREREQUISITE_NOT_MET');
  const bachelorOnly=copy(b);bachelorOnly.periods.splice(3,1);bad(bachelorOnly,'PREREQUISITE_NOT_MET');
  const qualification=base();qualification.periods.push(study('law','1999-01-01','2004-01-01'),study('law','2004-01-01','2005-07-01','qualification',{qualificationFor:'lawyer'}),job('lawyer','2005-07-01'));good(qualification);
  const short=copy(qualification);short.periods[3].endDate='2005-06-30';bad(short,'INCOMPLETE_TITLE');
  const physician=base();physician.periods.push(study('medicine','1999-01-01','2005-01-01'),job('doctor','2005-01-01'));good(physician);
  assert.equal(QUALIFICATIONS.doctor.months,0);
});

test('all 30 professions have reachable, validated biographical prerequisites',()=>{
  for(const id of Object.keys(PROFESSIONS)) {
    const b=base();let start='2006-01-01';
    const degreeFor={engineer:'engineering',publicOfficial:'economics',legalConsultant:'law',economist:'economics',journalist:'communication',communicationSpecialist:'communication',doctor:'medicine',nurse:'nursing',itSpecialist:'computerScience',designer:'communication'}[id];
    if(degreeFor) b.periods.push(study(degreeFor,'1999-01-01',`${1999+EDUCATION[degreeFor].years}-01-01`));
    if(['lawyer','accountant','financialAdvisor','teacher'].includes(id)) {
      const subject=id==='lawyer'?'law':'economics',end=id==='lawyer'?'2004-01-01':'2002-01-01';
      b.periods.push(study(subject,'1999-01-01',end),study(subject,end,biographyMonthAnniversary(end,QUALIFICATIONS[id].months),'qualification',{qualificationFor:id}));
    }
    if(['technician','pressOfficer','socialWorker'].includes(id)) b.periods.push(study(QUALIFICATIONS[id].educationId,'1999-01-01','1999-07-01','course',{plannedMonths:6}));
    if(id==='industrialExecutive'||id==='manager') b.periods.push(job('worker','1999-01-01','2006-01-01'));
    if(id==='publicExecutive') b.periods.push(study('economics','1999-01-01','2002-01-01'),job('publicOfficial','2002-01-01','2008-01-01')),start='2008-01-01';
    if(id==='professor') {
      b.periods.push(study('economics','1999-01-01','2002-01-01'),study('economics','2002-01-01','2004-01-01','mastersDegree'),study('economics','2004-01-01','2007-01-01','doctorate'),{periodId:'research',category:'preparation',practiceType:'research',educationId:'economics',startDate:'2007-01-01',endDate:'2011-01-01',hoursPerWeek:40});start='2011-01-01';
    }
    if(id==='unionOfficial') b.periods.push(politics('1999-01-01','2001-01-01',{hoursPerWeek:40,activityType:'union'}));
    if(id==='student') {b.periods.push(study('economics','2006-01-01','2007-01-01','core',{completed:false}));start='2006-01-01';}
    b.periods.push(job(id,start,id==='student'?'2007-01-01':character.createdAt));
    assert.equal(validateBiography(character,b).ok,true,`${id}: ${JSON.stringify(validateBiography(character,b).errors)}`);
  }
});

test('professional experience is prior, prorated and capped across concurrent work',()=>{
  const partial=base();partial.periods.push(job('worker','1999-01-01','2004-01-01',{hoursPerWeek:20}),job('industrialExecutive','2004-01-01'));bad(partial,'PREREQUISITE_NOT_MET');
  const long=base();long.periods.push(job('worker','1999-01-01','2010-01-01',{hoursPerWeek:20}),job('industrialExecutive','2010-01-01'));good(long);
  // 3 calendar years may be slightly less than 3 equivalent years: use days/365.2425 exactly.
  const start='1999-01-01',duration=Math.ceil(3*365.2425);
  const boundary=base();boundary.periods.push(job('worker',start,addDays(start,duration)),job('manager',addDays(start,duration)));good(boundary);
  const tooShort=copy(boundary);tooShort.periods[2].endDate=addDays(start,duration-1);tooShort.periods[3].startDate=tooShort.periods[2].endDate;bad(tooShort,'PREREQUISITE_NOT_MET');
  // Relevant overlapping part-time industry jobs cannot produce more than 1 year/year.
  const capped=base(character,'technicalDiploma');capped.periods.push(job('worker','1999-01-01','2003-01-01',{hoursPerWeek:35}),job('technician','1999-01-01','2003-01-01',{hoursPerWeek:35}),job('industrialExecutive','2003-01-01'));bad(capped,'PREREQUISITE_NOT_MET');
  const selfGrant=base();selfGrant.periods.push(job('industrialExecutive','2000-01-01'));bad(selfGrant,'PREREQUISITE_NOT_MET');
});

test('course and autonomous practice alternatives qualify without fictitious degrees',()=>{
  const b=base();b.periods.push(study('computerScience','1999-01-01','1999-07-01','course',{plannedMonths:6}),study('computerScience','2000-01-01','2002-01-01','selfStudy',{plannedMonths:24}),job('itSpecialist','2002-01-01'));good(b);
  const noPractice=copy(b);noPractice.periods.splice(3,1);bad(noPractice,'PREREQUISITE_NOT_MET');
  const wrongSubject=copy(b);wrongSubject.periods[3].educationId='law';bad(wrongSubject,'PREREQUISITE_NOT_MET');
  const tooShort=copy(b);tooShort.periods[2].plannedMonths=2;bad(tooShort,'INVALID_TRAINING_DURATION');
  const preparatory=copy(b);preparatory.periods[3]={periodId:'selfPractice',category:'preparation',practiceType:'selfPractice',educationId:'computerScience',startDate:'2000-01-01',endDate:'2002-01-01',hoursPerWeek:5};good(preparatory);
  delete preparatory.periods[3].hoursPerWeek;bad(preparatory,'MISSING_PREPARATION_HOURS');
});

test('student status adds no practice and requires study throughout the declared interval',()=>{
  const b=base();b.periods.push(study('economics','1999-01-01','2002-01-01'),job('student','1998-01-01','2002-01-01'));good(b);
  const withoutStatus=copy(b);withoutStatus.periods.pop();assert.deepEqual(biographyPractice(character,b).exposures,biographyPractice(character,withoutStatus).exposures);
  const duplicatePractice=copy(b);duplicatePractice.periods.at(-1).hoursPerWeek=30;bad(duplicatePractice,'INACTIVE_PRACTICE');
  const gap=copy(b);gap.periods[2].startDate='2000-01-01';gap.periods[2].endDate='2003-01-01';bad(gap,'PREREQUISITE_NOT_MET');
  const inactive=copy(withoutStatus);inactive.periods.push({periodId:'idle',category:'inactivity',startDate:'2002-01-01',endDate:'2027-01-01'},job('unemployed','2002-01-01'));
  assert.deepEqual(biographyPractice(character,inactive).exposures,biographyPractice(character,withoutStatus).exposures);
});

test('historical organization and role must exist; generic activism grants no office',()=>{
  const b=base();b.periods.push(politics('2000-01-01','2001-01-01',{practiceId:'organizer',organizationId:'scenario-party',historicalRoleId:'organizer'}));
  bad(b,'PREREQUISITE_NOT_MET');
  const organizations=[{organizationId:'scenario-party',startDate:'1999-01-01',endDate:null,roleTypes:['organizer']}];
  good(b,character,{organizations});
  bad(b,'PREREQUISITE_NOT_MET',character,{organizations:[{...organizations[0],startDate:'2000-06-01'}]});
  bad(b,'PREREQUISITE_NOT_MET',character,{organizations:[{...organizations[0],roleTypes:['secretary']}]});
  const generic=base();generic.periods.push(politics('2000-01-01','2001-01-01'));const result=good(generic);
  assert.equal(result.periods.at(-1).historicalRoleId,null);assert.equal('appointments' in result,false);
  generic.periods.at(-1).practiceId='organizer';bad(generic,'UNDOCUMENTED_POLITICAL_HISTORY');
});

test('practice formula is causal, deterministic, ordered and retains individual contributions',()=>{
  const b=base(character,null);b.periods.push(job('worker','2000-01-01','2001-01-01'),politics('2000-01-01','2001-01-01',{hoursPerWeek:20}));freeze(b);
  const result=biographyPractice(character,b);assert.equal(result.ok,true);
  const years=durationYears('2000-01-01','2001-01-01');
  const work=result.contributions.find(p=>p.periodId.startsWith('job:'));
  assert.equal(work.intensity,0.85);assert.equal(work.exposures[0],years*0.85*0.15);assert.equal(work.exposures[8],0);
  const political=result.contributions.find(p=>p.periodId.startsWith('politics:'));
  assert.equal(political.intensity,0.425);
  assert.deepEqual(result.skills,initialSkills(result.exposures,character.seed));
  assert.deepEqual(biographyPractice(character,{...b,periods:[...b.periods].reverse()}),result);
  assert.deepEqual(biographyPractice(copy(character),copy(b)),result);
  assert.equal(character.seed,42);assert.equal('finances' in result,false);assert.equal('reputation' in result,false);
});

test('month lengths and leap-day schooling use civil calendar dates',()=>{
  assert.equal(biographyMonthAnniversary('2027-01-31',1),'2027-02-28');
  assert.equal(biographyMonthAnniversary('2028-02-29',12),'2029-03-01');
  assert.equal(biographyMonthAnniversary('2028-08-31',6),'2029-02-28');
  const leap={...character,birthDate:'2000-02-29'};
  const b=base(leap);good(b,leap);
  assert.equal(b.periods[0].startDate,'2011-03-01');assert.equal(b.periods[0].endDate,'2014-03-01');
});
