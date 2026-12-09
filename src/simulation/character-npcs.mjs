import {baseEducationBiography, biographyMonthAnniversary, biographyPractice} from './character-biography.mjs';
import {EDUCATION, PROFESSIONS, QUALIFICATIONS} from './character-catalogs.mjs';
import {reconstructInitialEconomy} from './character-economy.mjs';
import {characterSeed, characterStream} from './character-random.mjs';
import {appendCharacterIdentity, initialNpcIdeology, initialNpcPersonality} from './characters.mjs';
import {addCalendarYears, addDays, ageOn, dateDay, durationYears} from './dates.mjs';

const AGE_BANDS = [[18,24], [25,34], [35,44], [45,54], [55,65]];
const AGE_WEIGHTS = {member: [15,25,25,20,15], leader: [2,12,28,33,25]};
const EDUCATION_WEIGHTS = {member: [20,45,30,5], leader: [5,30,50,15]};
const SECTOR_WEIGHTS = {
  member: [20,10,10,4,7,5,12,7,8,7,10],
  leader: [10,15,20,15,12,8,8,4,3,4,1],
};
const SECTORS = [
  ['worker','technician','engineer','industrialExecutive'],
  ['merchant','entrepreneur','manager'],
  ['administrativeClerk','publicOfficial','publicExecutive'],
  ['lawyer','legalConsultant'],
  ['economist','accountant','bankClerk','financialAdvisor'],
  ['journalist','pressOfficer','communicationSpecialist'],
  ['student','teacher','professor'],
  ['doctor','nurse'],
  ['itSpecialist','designer'],
  ['unionOfficial','socialWorker'],
  ['farmer','unemployed'],
];

function pick(list, random) {
  return list[Math.floor(random() * list.length)];
}

function weighted(list, weights, random) {
  let draw = random() * weights.reduce((sum, weight) => sum + weight, 0);
  return list.find((_, index) => (draw -= weights[index]) < 0);
}

function sampleBirthDate(date, kind, seed) {
  const random = characterStream(seed, 'npcIdentity', 'birthDate');
  const [minimum, maximum] = weighted(AGE_BANDS, AGE_WEIGHTS[kind], random);
  const years = minimum + Math.floor(random() * (maximum - minimum + 1));
  // Widen the candidate window for leap anniversaries, then keep the exact age.
  const from = addDays(addCalendarYears(date, -years - 1), -1);
  const to = addDays(addCalendarYears(date, -years), 1);
  const days = Array.from({length: dateDay(to) - dateDay(from) + 1}, (_, index) => addDays(from, index));
  return pick(days.filter(candidate => ageOn(candidate, date) === years), random);
}

function educationPeriod(id, educationId, stage, startDate, endDate, fields = {}) {
  return {periodId: id, category: 'education', educationId, stage, startDate, endDate, completed: true, ...fields};
}

function workPeriod(id, professionId, startDate, endDate) {
  return {periodId: id, category: 'work', professionId, startDate, endDate};
}

function educationPath(character, path) {
  const biography = baseEducationBiography(character, path.diploma);
  if (!path.degree) return biography;
  const start = addCalendarYears(character.birthDate, 19);
  const degree = EDUCATION[path.degree];
  let end = addCalendarYears(start, degree.years);
  biography.periods.push(educationPeriod('npc:degree', degree.id, 'core', start, end));
  for (const [stage, months] of path.stages) {
    const next = biographyMonthAnniversary(end, months);
    biography.periods.push(educationPeriod('npc:' + stage, degree.id, stage, end, next));
    end = next;
  }
  return biography;
}

function compatibleEducation(character) {
  const groups = [[{diploma: null}], [], [], []];
  for (const diploma of Object.values(EDUCATION).filter(entry => entry.level === 'diploma')) {
    groups[1].push({diploma: diploma.id});
    for (const degree of Object.values(EDUCATION).filter(entry => entry.level === 'degree')) {
      const start = addCalendarYears(character.birthDate, 19);
      const graduation = addCalendarYears(start, degree.years);
      if (graduation > character.createdAt) continue;
      const path = {diploma: diploma.id, degree: degree.id, stages: []};
      groups[2].push(path);
      for (const stages of [
        [['master', 12]], [['mastersDegree', 24]],
        degree.years >= 5 ? [['doctorate', 36]] : [['mastersDegree', 24], ['doctorate', 36]],
      ]) {
        const finish = stages.reduce((date, [, months]) => biographyMonthAnniversary(date, months), graduation);
        if (finish <= character.createdAt) groups[3].push({...path, stages});
      }
    }
  }
  return groups;
}

function career(character, biography, path, profession) {
  const adult = addCalendarYears(character.birthDate, 18);
  const end = character.createdAt;
  const periods = [...biography.periods];
  const last = periods.at(-1);
  let at = last.endDate < adult ? adult : last.endDate;
  const diploma = path.diploma !== null && periods.some(p => p.periodId === 'base:diploma' && p.completed);
  const degree = path.degree;
  const incompleteSchool = last.endDate === end && !last.completed;
  if (profession === 'student') {
    const start = last.startDate < adult ? adult : last.startDate;
    return incompleteSchool && start < end ? [...periods, workPeriod('npc:current', profession, start, end)] : null;
  }
  if (incompleteSchool && profession === 'unemployed') at = adult;
  if (incompleteSchool && profession !== 'unemployed') return null;

  function course(subject, months) {
    const next = biographyMonthAnniversary(at, months);
    periods.push(educationPeriod('npc:course', subject, 'course', at, next, {plannedMonths: months}));
    at = next;
  }
  function qualify(job) {
    const {months} = QUALIFICATIONS[job];
    const next = biographyMonthAnniversary(at, months);
    periods.push(educationPeriod('npc:qualification', degree, 'qualification', at, next, {qualificationFor: job}));
    at = next;
  }
  function experience(years, create) {
    let next = addCalendarYears(at, years);
    if (durationYears(at, next) < years) next = addDays(next, 1);
    periods.push(create(at, next));
    at = next;
  }
  function precedingWork(job, years) {
    experience(years, (from, to) => workPeriod('npc:previous', job, from, to));
  }
  function preparation(subject, practiceType, hoursPerWeek, years) {
    experience(years, (startDate, endDate) => ({periodId: 'npc:practice', category: 'preparation', educationId: subject,
      practiceType, hoursPerWeek, startDate, endDate}));
  }

  switch (profession) {
    case 'technician':
      if (path.diploma !== 'technicalDiploma') course('engineering', 6);
      break;
    case 'engineer': if (degree !== 'engineering') return null; break;
    case 'industrialExecutive': precedingWork(degree === 'engineering' ? 'engineer' : 'worker', 5); break;
    case 'manager': precedingWork('merchant', 3); break;
    case 'administrativeClerk': case 'bankClerk': if (!diploma) return null; break;
    case 'publicOfficial': if (!degree) return null; break;
    case 'publicExecutive': if (!degree) return null; precedingWork('publicOfficial', 5); break;
    case 'lawyer': if (degree !== 'law') return null; qualify(profession); break;
    case 'legalConsultant': if (degree !== 'law') return null; break;
    case 'economist': if (degree !== 'economics') return null; break;
    case 'accountant': case 'financialAdvisor':
      if (degree !== 'economics') return null;
      qualify(profession);
      break;
    case 'journalist': case 'communicationSpecialist':
      if (degree !== 'communication') {
        if (!diploma) return null;
        course('communication', 6);
        precedingWork('pressOfficer', profession === 'journalist' ? 1 : 2);
      }
      break;
    case 'pressOfficer': if (!diploma) return null; course('communication', 6); break;
    case 'teacher': if (!degree) return null; qualify(profession); break;
    case 'professor':
      if (!periods.some(p => p.stage === 'doctorate')) return null;
      preparation(degree, 'research', 40, 3);
      break;
    case 'doctor': if (degree !== 'medicine') return null; break;
    case 'nurse': if (degree !== 'nursing') return null; break;
    case 'itSpecialist': case 'designer': {
      const subjects = profession === 'itSpecialist' ? ['computerScience', 'engineering'] : ['communication'];
      if (!subjects.includes(degree)) {
        course(subjects[0], 6);
        preparation(subjects[0], 'selfPractice', 5, 1);
      }
      break;
    }
    case 'unionOfficial':
      experience(1, (startDate, endDate) => ({periodId: 'npc:union', category: 'political', practiceId: 'activist',
        activityType: 'union', hoursPerWeek: 40, organizationId: null, historicalRoleId: null, startDate, endDate}));
      break;
    case 'socialWorker': course('sociology', 6); break;
  }
  if (at >= end) return null;
  periods.push(workPeriod('npc:current', profession, at, end));
  return periods;
}

function economyInput(character, periods, seed, attempt) {
  const startDate = addCalendarYears(character.birthDate, 18);
  const {createdAt: endDate} = character;
  const housing = [{id: 'npc:familyHome', type: 'family', startDate, endDate}];
  const firstIncome = periods.find(p => p.category === 'work' && PROFESSIONS[p.professionId].producesPractice)?.startDate ?? endDate;
  const support = [];
  if (firstIncome > startDate) {
    const scholarships = periods.filter(p => p.category === 'education' && p.endDate > startDate && p.startDate < firstIncome);
    const random = characterStream(seed, 'npcEconomy', String(attempt));
    let cursor = startDate;
    function family(until) {
      if (cursor < until) support.push({id: 'npc:support:' + support.length, type: 'family', startDate: cursor,
        endDate: until, monthlyCents: 60000});
    }
    if (scholarships.length && random() < 0.5) {
      for (const study of scholarships) {
        const from = study.startDate < cursor ? cursor : study.startDate;
        const to = study.endDate < firstIncome ? study.endDate : firstIncome;
        family(from);
        if (from < to) {
          for (const [type, monthlyCents] of [['family', 40000], ['scholarship', 20000]]) {
            support.push({id: 'npc:support:' + support.length, type, startDate: from, endDate: to, monthlyCents});
          }
          cursor = to;
        }
      }
    }
    family(firstIncome);
  }
  return {housing, support, loans: []};
}

function profile(character, periods, partyProgram, attempt, fallback = false) {
  const biography = {characterId: character.characterId, catalogVersion: character.catalogVersion, periods};
  const practice = biographyPractice(character, biography);
  if (!practice.ok) return null;
  const initialInput = economyInput(character, periods, character.seed, attempt);
  let financeInputs = {housing: initialInput.housing, support: [], loans: []};
  let finances = reconstructInitialEconomy(character, biography, financeInputs);
  if (!finances.ok) {
    financeInputs = initialInput;
    finances = reconstructInitialEconomy(character, biography, financeInputs);
  }
  if (!finances.ok && financeInputs.support.some(s => s.type === 'scholarship')) {
    const startDate = addCalendarYears(character.birthDate, 18);
    const endDate = financeInputs.support.at(-1).endDate;
    financeInputs = {...financeInputs, support: [{id: 'npc:familySupport', type: 'family', startDate, endDate, monthlyCents: 60000}]};
    finances = reconstructInitialEconomy(character, biography, financeInputs);
  }
  if (!finances.ok) return null;
  const current = periods.find(p => p.periodId === 'npc:current');
  return {
    characterId: character.characterId, biography, skills: practice.skills, skillContributions: practice.contributions,
    personality: initialNpcPersonality(character.seed), ideology: initialNpcIdeology(character.seed, partyProgram),
    employment: {professionId: current?.professionId ?? 'unemployed', since: current?.startDate ?? character.createdAt},
    financeInputs, finances, generation: {attempts: fallback ? 64 : attempt, fallback},
  };
}

function generateProfile(character, kind, partyProgram) {
  const groups = compatibleEducation(character);
  const compatible = groups.map((group, index) => group.length ? EDUCATION_WEIGHTS[kind][index] : 0);
  for (let attempt = 1; attempt <= 64; attempt++) {
    const random = characterStream(character.seed, 'npcBiography', String(attempt));
    const path = pick(weighted(groups, compatible, random), random);
    const education = educationPath(character, path);
    const careers = SECTORS.map(sector => sector.map(profession => career(character, education, path, profession)).filter(Boolean));
    const weights = careers.map((candidates, index) => candidates.length ? SECTOR_WEIGHTS[kind][index] : 0);
    if (!weights.some(Boolean)) continue;
    const candidate = pick(weighted(careers, weights, random), random);
    const result = profile(character, candidate, partyProgram, attempt);
    if (result) return result;
  }
  const start = addCalendarYears(character.birthDate, 18);
  const end = character.createdAt;
  const diploma = ageOn(character.birthDate, end) === 18 ? 'academicDiploma' : null;
  const fallback = baseEducationBiography(character, diploma);
  if (start < end) fallback.periods.push(workPeriod('npc:current', 'unemployed', start, end));
  return profile(character, fallback.periods, partyProgram, 65, true);
}

function placeList(list) {
  return Array.isArray(list) && list.length > 0 && list.every(entry => typeof entry === 'string' && entry.trim());
}

export function generateInitialNpc(store, input) {
  const {kind, createdAt, names, birthplaceIds, residenceIds, partyProgram = null} = input ?? {};
  if (!Object.hasOwn(AGE_WEIGHTS, kind) || ![names, birthplaceIds, residenceIds].every(placeList)) {
    return {ok: false, code: 'INVALID_NPC_SCENARIO'};
  }
  try {
    const seed = characterSeed(store.worldSeed, store.worldId + ':character:' + store.nextCharacterNumber);
    const choose = (list, key) => pick([...list].sort(), characterStream(seed, 'npcIdentity', key));
    const nextStore = appendCharacterIdentity(store, {
      createdAt, birthDate: sampleBirthDate(createdAt, kind, seed),
      name: choose(names, 'name'), birthplaceId: choose(birthplaceIds, 'birthplace'), residenceId: choose(residenceIds, 'residence'),
    });
    const character = nextStore.characters.at(-1);
    const record = generateProfile(character, kind, partyProgram);
    return record ? {ok: true, store: nextStore, record} : {ok: false, code: 'NPC_BIOGRAPHY_UNAVAILABLE'};
  } catch (error) {
    if (!(error instanceof Error) || !/^(Invalid|Missing|Date before birth|Date out of range|Value out of range)/.test(error.message)) throw error;
    return {ok: false, code: 'INVALID_NPC_SCENARIO'};
  }
}

// Scenario grants the occupied seats. A binding identifies a generated holder for
// MEC-003 without creating an Appointment or converting a vacancy into a seat.
export function generateInitialNpcRoster(store, {parties, ...scenario} = {}) {
  const invalid = {ok: false, code: 'INVALID_NPC_ROSTER'};
  if (!Array.isArray(parties) || !Array.isArray(store?.characters)) return invalid;
  const partyIds = new Set(), slotIds = new Set(), representedIds = new Set();
  const availableIds = new Set(store.characters.map(character => character.characterId));
  for (const party of parties) {
    if (!party || typeof party.partyId !== 'string' || !party.partyId.trim() || partyIds.has(party.partyId) ||
      !Number.isSafeInteger(party.totalMembers) || party.totalMembers < 0 ||
      !Array.isArray(party.existingMembers) || !(Array.isArray(party.occupiedNpcSlots) &&
      party.occupiedNpcSlots.every(id => typeof id === 'string' && id.trim())) ||
      party.existingMembers.length + party.occupiedNpcSlots.length > party.totalMembers) return invalid;
    partyIds.add(party.partyId);
    for (const member of party.existingMembers) {
      if (!member || !availableIds.has(member.characterId) || representedIds.has(member.characterId) ||
        !Object.hasOwn(AGE_WEIGHTS, member.kind)) return invalid;
      representedIds.add(member.characterId);
    }
    for (const id of party.occupiedNpcSlots) {
      if (slotIds.has(id)) return invalid;
      slotIds.add(id);
    }
  }
  let nextStore = store;
  const records = [], memberships = [], holderBindings = [];
  for (const party of [...parties].sort((a, b) => a.partyId < b.partyId ? -1 : 1)) {
    const planned = [...party.occupiedNpcSlots].sort().map(slotId => ({kind: 'leader', slotId}));
    const existingOrdinary = party.existingMembers.filter(member => member.kind === 'member').length;
    const ordinary = Math.min(10 - existingOrdinary, party.totalMembers - party.existingMembers.length - planned.length);
    for (let index = 0; index < ordinary; index++) planned.push({kind: 'member'});
    for (const {kind, slotId} of planned) {
      const result = generateInitialNpc(nextStore, {...scenario, kind, partyProgram: party.program ?? null});
      if (!result.ok) return {...result, partyId: party.partyId, ...(slotId && {slotId})};
      nextStore = result.store;
      records.push(result.record);
      const {characterId} = result.record;
      memberships.push({characterId, partyId: party.partyId, kind});
      if (slotId) holderBindings.push({slotId, characterId});
    }
  }
  return {ok: true, store: nextStore, records, memberships, holderBindings};
}
