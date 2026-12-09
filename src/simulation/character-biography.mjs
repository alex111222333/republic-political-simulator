import {ageOn, dateDay, addDays, addCalendarYears, durationYears} from './dates.mjs';
import {CATALOG_VERSION, initialSkills, SKILLS} from './characters.mjs';
import {EDUCATION, PROFESSIONS, POLITICAL_PRACTICE, TRAINING, QUALIFICATIONS} from './character-catalogs.mjs';
import {uint32} from './character-random.mjs';

const own = (map, key) => typeof key === 'string' && Object.hasOwn(map, key) ? map[key] : null;
const text = v => typeof v === 'string' && v.trim().length > 0;
const before = (a, b) => a < b ? -1 : a > b ? 1 : 0;
const overlaps = (a,b) => a.startDate < b.endDate && b.startDate < a.endDate;
const FIELDS = {
  education:['educationId','stage','completed','plannedMonths','qualificationFor'],
  work:['professionId'],
  political:['practiceId','organizationId','historicalRoleId','activityType'],
  preparation:['educationId','practiceType'],
  inactivity:[],
};
const COMMON = ['periodId','category','startDate','endDate','hoursPerWeek','published'];

// Whole years use the approved March-1 leap anniversary. Other month durations
// use the corresponding calendar day, clipped to the target month's last day.
export function biographyMonthAnniversary(date, months) {
  dateDay(date);
  if (!Number.isSafeInteger(months) || months < 0 || months > 119987) throw new Error('Invalid month duration');
  if (months % 12 === 0) return addCalendarYears(date, months / 12);
  const ordinal = Number(date.slice(0,4)) * 12 + Number(date.slice(5,7)) - 1 + months;
  const year = Math.floor(ordinal / 12), month = ordinal % 12 + 1;
  if (year < 1 || year > 9999) throw new Error('Date out of range');
  const first = `${String(year).padStart(4,'0')}-${String(month).padStart(2,'0')}-01`;
  let end = addDays(first, Number(date.slice(8)) - 1);
  while (end.slice(0,7) !== first.slice(0,7)) end = addDays(end, -1);
  return end;
}

// Pure initial school reconstruction. The caller chooses a diploma or null.
// Reusing this result is required; this function never alters existing periods.
export function baseEducationBiography(character, diplomaId = null) {
  if (!text(character?.characterId)) throw new Error('Invalid character');
  const age = ageOn(character.birthDate, character.createdAt);
  if (age < 18) throw new Error('Initial biography requires adulthood');
  if (diplomaId !== null && own(EDUCATION,diplomaId)?.level !== 'diploma') throw new Error('Invalid diploma');
  const periods = [{periodId:'base:lowerSecondary', category:'education', educationId:'lowerSecondary', stage:'core',
    startDate:addCalendarYears(character.birthDate,11), endDate:addCalendarYears(character.birthDate,14), hoursPerWeek:30, completed:true, published:false}];
  if (diplomaId !== null) {
    const graduation = addCalendarYears(character.birthDate,19);
    periods.push({periodId:'base:diploma', category:'education', educationId:diplomaId, stage:'core',
      startDate:addCalendarYears(character.birthDate,14), endDate:graduation < character.createdAt ? graduation : character.createdAt,
      hoursPerWeek:30, completed:graduation <= character.createdAt, published:false});
  }
  return {characterId:character.characterId, catalogVersion:CATALOG_VERSION, periods};
}

function degree(history, date, subject = null, stages = ['core']) {
  return history.some(p => p.category === 'education' && p.completed && p.endDate <= date && own(EDUCATION,p.educationId)?.level === 'degree' && stages.includes(p.stage) && (subject === null || p.educationId === subject));
}
function diploma(history, date, specific = null) {
  return history.some(p => p.category === 'education' && p.completed && p.endDate <= date && p.stage === 'core' && own(EDUCATION,p.educationId)?.level === 'diploma' && (specific === null || p.educationId === specific));
}
function basic(history,date) {
  return history.some(p => p.category === 'education' && p.stage === 'core' && p.educationId === 'lowerSecondary' && p.completed && p.endDate <= date);
}
function course(history,date,subjects,minMonths = 3) {
  return history.some(p => p.category === 'education' && p.stage === 'course' && p.completed && p.endDate <= date && subjects.includes(p.educationId) && p.endDate >= biographyMonthAnniversary(p.startDate,minMonths));
}
function qualified(history,date,professionId) {
  const q = own(QUALIFICATIONS,professionId);
  if (!q) return false;
  if (q.months === 0) return degree(history,date,q.educationId);
  if (q.course) return course(history,date,[q.educationId],q.months);
  return history.some(p => p.category === 'education' && p.stage === 'qualification' && p.qualificationFor === professionId && p.completed && p.endDate <= date);
}

// Union of relevant intervals, clipped before the prerequisite date. Concurrent
// part-time periods add fractions, capped at one equivalent full-time year/year.
function equivalentYears(history,date,predicate,fullTime) {
  const periods = history.filter(p => p.startDate < date && predicate(p));
  const boundaries = [...new Set(periods.flatMap(p => [p.startDate, p.endDate < date ? p.endDate : date]))].sort();
  let years = 0;
  for (let i=0;i<boundaries.length-1;i++) {
    const start = boundaries[i], end = boundaries[i+1];
    const fraction = Math.min(1, periods.filter(p => p.startDate <= start && end <= p.endDate).reduce((sum,p) => sum + Math.min(1,p.hoursPerWeek/fullTime(p)),0));
    years += durationYears(start,end) * fraction;
  }
  return years;
}
export function workYears(history,date,ids) {
  return equivalentYears(history,date,p => p.category === 'work' && ids.includes(p.professionId),p => PROFESSIONS[p.professionId].fullTimeHours);
}
function autonomousYears(history,date,subjects) {
  return equivalentYears(history,date,p => (p.category === 'education' && p.stage === 'selfStudy' || p.category === 'preparation' && p.practiceType === 'selfPractice') && subjects.includes(p.educationId),() => TRAINING.selfStudy.hours);
}
function coveredByEducation(history,period) {
  const boundaries = [...new Set([period.startDate,period.endDate,...history.filter(p => p.category === 'education' && overlaps(p,period)).flatMap(p=>[p.startDate,p.endDate])])].sort();
  return boundaries.slice(0,-1).every((start,i) => start < period.startDate || start >= period.endDate || history.some(p => p.category === 'education' && p.startDate <= start && p.endDate >= boundaries[i+1]));
}
function jobEligible(p,history) {
  const at = p.startDate;
  switch(p.professionId) {
    case 'student': return coveredByEducation(history,p);
    case 'unemployed': return true;
    case 'worker': case 'merchant': case 'entrepreneur': case 'farmer': return basic(history,at);
    case 'technician': return diploma(history,at,'technicalDiploma') || qualified(history,at,'technician');
    case 'engineer': return degree(history,at,'engineering');
    case 'industrialExecutive': return workYears(history,at,['worker','technician','engineer']) >= 5;
    case 'manager': return workYears(history,at,['worker','technician','engineer','industrialExecutive','merchant','entrepreneur','administrativeClerk','publicOfficial','publicExecutive']) >= 3;
    case 'administrativeClerk': case 'bankClerk': return diploma(history,at);
    case 'publicOfficial': return degree(history,at);
    case 'publicExecutive': return degree(history,at) && workYears(history,at,['administrativeClerk','publicOfficial']) >= 5;
    case 'lawyer': return degree(history,at,'law') && qualified(history,at,'lawyer');
    case 'legalConsultant': return degree(history,at,'law');
    case 'economist': return degree(history,at,'economics');
    case 'accountant': case 'financialAdvisor': return degree(history,at,'economics') && qualified(history,at,p.professionId);
    case 'journalist': return degree(history,at,'communication') || equivalentYears(history,at,
      q => q.category === 'work' && q.professionId === 'pressOfficer' || q.category === 'education' && q.stage === 'course' && q.educationId === 'communication',
      q => q.category === 'work' ? PROFESSIONS.pressOfficer.fullTimeHours : TRAINING.course.hours) >= 1;
    case 'pressOfficer': return diploma(history,at) && qualified(history,at,'pressOfficer');
    case 'communicationSpecialist': return degree(history,at,'communication') || workYears(history,at,['journalist','pressOfficer','designer']) >= 2;
    case 'teacher': return degree(history,at) && qualified(history,at,'teacher');
    case 'professor': return degree(history,at,null,['doctorate']) && equivalentYears(history,at,
      q => q.category === 'work' && q.professionId === 'teacher' || q.category === 'preparation' && q.practiceType === 'research',
      q => q.category === 'work' ? PROFESSIONS.teacher.fullTimeHours : 40) >= 3;
    case 'doctor': return qualified(history,at,'doctor');
    case 'nurse': return qualified(history,at,'nurse');
    case 'itSpecialist': return degree(history,at,'computerScience') || degree(history,at,'engineering') || course(history,at,['computerScience','engineering']) && autonomousYears(history,at,['computerScience','engineering']) >= 1;
    case 'designer': return degree(history,at,'communication') || course(history,at,['communication']) && autonomousYears(history,at,['communication']) >= 1;
    case 'unionOfficial': return equivalentYears(history,at,q => q.category === 'political' && q.activityType === 'union',() => 40) >= 1;
    case 'socialWorker': return qualified(history,at,'socialWorker');
    default: return false;
  }
}

function educationEligible(p,history,birthDate) {
  const e = EDUCATION[p.educationId], at = p.startDate;
  if (p.stage === 'core') {
    if (e.level === 'basic') return at === addCalendarYears(birthDate,11) && p.endDate <= addCalendarYears(birthDate,14);
    if (e.level === 'diploma') return basic(history,at) && at === addCalendarYears(birthDate,14) && p.endDate <= addCalendarYears(birthDate,19);
    return diploma(history,at);
  }
  if (p.stage === 'course' || p.stage === 'selfStudy') return true;
  if (p.stage === 'mastersDegree' || p.stage === 'master') return degree(history,at,p.educationId);
  if (p.stage === 'doctorate') return degree(history,at,p.educationId,['mastersDegree']) || e.years >= 5 && degree(history,at,p.educationId);
  if (p.stage === 'qualification') {
    const q = QUALIFICATIONS[p.qualificationFor];
    return degree(history,at,q.educationId ?? p.educationId);
  }
  return false;
}

function normalizePeriod(input,character) {
  if (!input || !text(input.periodId) || !own(FIELDS,input.category)) throw new Error('INVALID_PERIOD');
  if (Object.keys(input).some(k => !COMMON.includes(k) && !FIELDS[input.category].includes(k))) throw new Error('UNKNOWN_PERIOD_FIELD');
  dateDay(input.startDate); dateDay(input.endDate);
  if (input.startDate >= input.endDate || input.endDate > character.createdAt) throw new Error('INVALID_INTERVAL');
  if (input.startDate < addCalendarYears(character.birthDate,input.category === 'education' ? 11 : 18)) throw new Error('PERIOD_BEFORE_MINIMUM_AGE');
  if (input.published !== undefined && typeof input.published !== 'boolean') throw new Error('INVALID_VISIBILITY');
  const p = {...input, published:input.published ?? false};
  let defaultHours = 0;
  if (p.category === 'education') {
    const e = own(EDUCATION,p.educationId), stage = own(TRAINING,p.stage);
    if (!e || !stage || typeof p.completed !== 'boolean') throw new Error('INVALID_EDUCATION');
    if (p.stage !== 'core' && e.level !== 'degree') throw new Error('INVALID_TRAINING_SUBJECT');
    defaultHours = p.stage === 'core' && e.level !== 'degree' ? 30 : stage.hours;
    let months;
    if (['course','selfStudy'].includes(p.stage)) {
      if (!Number.isSafeInteger(p.plannedMonths) || p.plannedMonths < (p.stage === 'course' ? 3 : 1) || p.plannedMonths > (p.stage === 'course' ? 12 : 119987)) throw new Error('INVALID_TRAINING_DURATION');
      months = p.plannedMonths;
    } else {
      if (p.plannedMonths !== undefined) throw new Error('UNEXPECTED_TRAINING_DURATION');
      months = p.stage === 'core' ? e.years * 12 : stage.months;
    }
    if (p.stage === 'qualification') {
      const q = own(QUALIFICATIONS,p.qualificationFor);
      if (!q || q.course || q.months === 0 || q.educationId !== null && q.educationId !== p.educationId) throw new Error('INVALID_QUALIFICATION');
      months = q.months;
    } else if (p.qualificationFor !== undefined) throw new Error('UNEXPECTED_QUALIFICATION');
    if (p.completed && p.endDate < biographyMonthAnniversary(p.startDate,months)) throw new Error('INCOMPLETE_TITLE');
    if (p.stage === 'course' && p.endDate > biographyMonthAnniversary(p.startDate,12)) throw new Error('COURSE_TOO_LONG');
  } else if (p.category === 'work') {
    const job = own(PROFESSIONS,p.professionId);
    if (!job) throw new Error('INVALID_PROFESSION');
    defaultHours = job.producesPractice ? job.fullTimeHours : 0;
  } else if (p.category === 'political') {
    if (!own(POLITICAL_PRACTICE,p.practiceId) || !['general','union'].includes(p.activityType)) throw new Error('INVALID_POLITICAL_PRACTICE');
    if (p.organizationId !== null && !text(p.organizationId) || p.historicalRoleId !== null && !text(p.historicalRoleId)) throw new Error('INVALID_HISTORY_REFERENCE');
    if (p.organizationId === null && (p.historicalRoleId !== null || p.practiceId !== 'activist')) throw new Error('UNDOCUMENTED_POLITICAL_HISTORY');
    defaultHours = POLITICAL_PRACTICE[p.practiceId].hours;
  } else if (p.category === 'preparation') {
    if (!own(EDUCATION,p.educationId) || EDUCATION[p.educationId].level !== 'degree' || !['selfPractice','research'].includes(p.practiceType)) throw new Error('INVALID_PREPARATION');
    // Preparatory work is unpaid and always has explicitly documented hours.
    if (p.hoursPerWeek === undefined) throw new Error('MISSING_PREPARATION_HOURS');
  }
  p.hoursPerWeek = p.hoursPerWeek === undefined ? defaultHours : p.hoursPerWeek;
  if (!Number.isFinite(p.hoursPerWeek) || p.hoursPerWeek < 0 || p.hoursPerWeek > 70) throw new Error('INVALID_HOURS');
  if ((p.category === 'inactivity' || p.category === 'work' && !PROFESSIONS[p.professionId].producesPractice) && p.hoursPerWeek !== 0) throw new Error('INACTIVE_PRACTICE');
  return p;
}

// Temporal/professional validation shared by manual/player and NPC biographies.
// This does not validate financial coverage, housing or loans (next increment).
// An invalid result never includes a partially accepted biography.
export function validateBiography(character,biography,{organizations = []} = {}) {
  const errors = [], fail = (code,periodId = null, details = {}) => errors.push({code,periodId,...details});
  try {
    if (!text(character?.characterId) || ageOn(character.birthDate,character.createdAt) < 18) throw new Error();
    uint32(character.seed);
    if (character.catalogVersion !== CATALOG_VERSION) throw new Error();
    if (biography?.characterId !== character.characterId || biography.catalogVersion !== CATALOG_VERSION || !Array.isArray(biography.periods)) throw new Error();
    if (Object.keys(biography).some(k => !['characterId','catalogVersion','periods'].includes(k))) throw new Error();
  } catch { return {ok:false,errors:[{code:'INVALID_BIOGRAPHY',periodId:null}]}; }
  const periods = [], ids = new Set();
  for (const raw of biography.periods) {
    try {
      const p = normalizePeriod(raw,character);
      if (ids.has(p.periodId)) { fail('DUPLICATE_PERIOD_ID',p.periodId); continue; }
      ids.add(p.periodId); periods.push(p);
    } catch (e) { fail(/^[A-Z_]+$/.test(e.message) ? e.message : 'INVALID_PERIOD',text(raw?.periodId) ? raw.periodId : null); }
  }
  if (errors.length) return {ok:false,errors};
  periods.sort((a,b) => before(a.startDate,b.startDate) || before(a.endDate,b.endDate) || before(a.periodId,b.periodId));
  for (let i=0;i<periods.length;i++) for (let j=i+1;j<periods.length;j++) {
    const a=periods[i], b=periods[j];
    if (!overlaps(a,b)) continue;
    const signature = p => JSON.stringify([p.category,p.educationId,p.stage,p.professionId,p.practiceId,p.organizationId,p.historicalRoleId,p.activityType,p.practiceType,p.qualificationFor]);
    if (signature(a) === signature(b) && a.startDate === b.startDate && a.endDate === b.endDate && a.hoursPerWeek === b.hoursPerWeek) fail('DUPLICATE_PRACTICE',b.periodId,{relatedPeriodId:a.periodId});
    if (a.category === 'work' && b.category === 'work' && PROFESSIONS[a.professionId].producesPractice && PROFESSIONS[b.professionId].producesPractice && a.hoursPerWeek >= PROFESSIONS[a.professionId].fullTimeHours && b.hoursPerWeek >= PROFESSIONS[b.professionId].fullTimeHours) fail('OVERLAPPING_FULL_TIME_JOBS',b.periodId,{relatedPeriodId:a.periodId});
  }
  const boundaries = [...new Set(periods.flatMap(p => [p.startDate,p.endDate]))].sort();
  for (let i=0;i<boundaries.length-1;i++) {
    const startDate=boundaries[i], endDate=boundaries[i+1];
    const hours = periods.filter(p => p.startDate <= startDate && endDate <= p.endDate).reduce((sum,p) => sum+p.hoursPerWeek,0);
    if (hours > 70) fail('WEEKLY_HOURS_EXCEEDED',null,{startDate,endDate,hours});
  }
  const accepted = [];
  // Validate education first chronologically. All title checks still require end
  // <= prerequisite date; student status can span consecutive education periods.
  const ordered = [...periods].sort((a,b) => (a.category === 'education' ? 0 : 1) - (b.category === 'education' ? 0 : 1) || before(a.startDate,b.startDate) || before(a.periodId,b.periodId));
  for (const p of ordered) {
    let valid = true;
    if (p.category === 'education') valid = educationEligible(p,accepted,character.birthDate);
    if (p.category === 'work') valid = jobEligible(p,accepted);
    if (p.category === 'political' && p.organizationId !== null) {
      const organization = Array.isArray(organizations) && organizations.find(o => o.organizationId === p.organizationId);
      try {
        valid = Boolean(organization && dateDay(organization.startDate) <= dateDay(p.startDate) && (organization.endDate === null || dateDay(organization.endDate) >= dateDay(p.endDate)) && Array.isArray(organization.roleTypes) && (p.historicalRoleId === null || organization.roleTypes.includes(p.historicalRoleId)));
      } catch { valid=false; }
    }
    if (!valid) fail('PREREQUISITE_NOT_MET',p.periodId);
    else accepted.push(p);
  }
  if (!basic(accepted,character.createdAt)) fail('MISSING_BASIC_EDUCATION');
  return errors.length ? {ok:false,errors} : {ok:true,errors:[],biography:{characterId:character.characterId,catalogVersion:CATALOG_VERSION,periods}};
}

// Complete the approved E_s -> skill connection using only validated periods.
// No dynamic learning/decay, wages, authorization or UI projections are added.
export function biographyPractice(character,biography,options) {
  const result = validateBiography(character,biography,options);
  if (!result.ok) return result;
  const exposures = SKILLS.map(() => 0), contributions = [];
  for (const p of result.biography.periods) {
    let relevance, quality;
    if (p.category === 'education') { relevance=EDUCATION[p.educationId].relevance; quality=TRAINING[p.stage].quality; }
    else if (p.category === 'work' && PROFESSIONS[p.professionId].producesPractice) { relevance=PROFESSIONS[p.professionId].relevance; quality=0.85; }
    else if (p.category === 'political') { relevance=POLITICAL_PRACTICE[p.practiceId].relevance; quality=0.85; }
    else if (p.category === 'preparation') { relevance=EDUCATION[p.educationId].relevance; quality=p.practiceType === 'selfPractice' ? 0.50 : 0.85; }
    else continue;
    const years=durationYears(p.startDate,p.endDate), intensity=quality*Math.min(1,p.hoursPerWeek/40);
    const values=relevance.map((r,i) => {const e=years*intensity*r/100; exposures[i]+=e; return e;});
    contributions.push({periodId:p.periodId,years,quality,hoursPerWeek:p.hoursPerWeek,intensity,exposures:values});
  }
  return {ok:true,errors:[],catalogVersion:CATALOG_VERSION,exposures,contributions,skills:initialSkills(exposures,character.seed)};
}
