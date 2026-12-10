import {baseEducationBiography, biographyPractice, validateBiography} from './character-biography.mjs';
import {CHARACTER_CATALOG} from './character-catalogs.mjs';
import {reconstructInitialEconomy} from './character-economy.mjs';
import {appendCharacterIdentity, createCharacterStore, TRAITS, validatePersonality} from './characters.mjs';
import {ageOn, addCalendarYears, dateDay} from './dates.mjs';
import {createInitialOrganization, initialOrganizationCatalog} from './organization-scenario.mjs';
import {projectPersonalDetails} from './preview-projections.mjs';
import {projectDraftDiagnostics} from './preview-diagnostics.mjs';
import {createInitialStatute} from './statutes.mjs';
import {createWorld} from './world.mjs';

const INVALID = {status: 'invalid', reasonCode: 'INVALID_INPUT'};
const INACTIVE = {status: 'unavailable', reasonCode: 'NOT_AVAILABLE'};
const fields = (value, names) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).every(key => names.includes(key));
const PERSONAL_FIELDS = ['identity','periods','financeInputs','personality','ideology'];
const IDENTITY_FIELDS = ['name','birthDate','birthplaceId','residenceId'];

export function previewCreationCatalogs(activeWorld) {
  return activeWorld ? INACTIVE : {status: 'allowed', value: CHARACTER_CATALOG};
}

class DraftInvalid extends Error {
  constructor(diagnostics) {
    super('Invalid character draft');
    this.diagnostics = diagnostics;
  }
}

function invalid(field, code) {
  throw new DraftInvalid([{code,field}]);
}

function validateScale(value, min, field) {
  if (!Number.isFinite(value) || value < min || value > 100) invalid(field, 'OUT_OF_RANGE');
}

function ideologyFromDraft(draft) {
  if (!fields(draft, ['positions', 'priorities'])) invalid('ideology','INVALID_IDEOLOGY');
  for (const [key,min] of [['positions',-100],['priorities',0]]) {
    const values = draft[key];
    if (!Array.isArray(values) || values.length !== 7) invalid('ideology.' + key,'INVALID_IDEOLOGY');
    for (let i=0;i<7;i++) validateScale(values[i],min,'ideology.' + key + '.' + i);
  }
  return {privatePositions: [...draft.positions], priorities: [...draft.priorities]};
}

function personalityFromDraft(input) {
  try {
    return validatePersonality(input);
  } catch (error) {
    if (!['Invalid personality','Value out of range'].includes(error.message)) throw error;
    if (input && Object.keys(input).length === TRAITS.length) {
      for (const trait of TRAITS) validateScale(input[trait],0,'personality.' + trait);
    }
    invalid('personality','INVALID_PERSONALITY');
  }
}

function buildPlayer(config, draft) {
  const {identity, periods, financeInputs, personality, ideology} = draft;
  const store = draftIdentity(config, identity);
  if (!Array.isArray(periods)) invalid('periods','INVALID_BIOGRAPHY');
  const character = store.characters[0];
  const biography = {characterId: character.characterId, catalogVersion: character.catalogVersion, periods};
  const verified = validateBiography(character, biography);
  if (!verified.ok) throw new DraftInvalid(projectDraftDiagnostics('period',verified.errors,draft));
  const practice = biographyPractice(character, biography);
  const finances = reconstructInitialEconomy(character, biography, financeInputs);
  if (!practice.ok) throw new DraftInvalid(projectDraftDiagnostics('period',practice.errors,draft));
  if (!finances.ok) throw new DraftInvalid(projectDraftDiagnostics('economy',finances.errors,draft));
  const employments = verified.biography.periods.filter(period => period.category === 'work' && period.endDate === config.createdAt)
    .map(({professionId,startDate,hoursPerWeek}) => ({professionId,since:startDate,hoursPerWeek}));
  return {store, profile: {characterId: character.characterId, biography: verified.biography, skills: practice.skills,
    skillContributions: practice.contributions, personality: personalityFromDraft(personality), ideology: ideologyFromDraft(ideology),
    publishedHoursPeriodIds: periods.filter(period => Number.isFinite(period.hoursPerWeek)).map(period => period.periodId),
    finances, employment: employments}};
}

function draftIdentity(config, identity) {
  if (!fields(identity, IDENTITY_FIELDS)) invalid('draft','INVALID_DRAFT');
  const {places} = initialOrganizationCatalog();
  for (const key of ['birthplaceId','residenceId']) {
    if (!places.some(place => place.id === identity[key])) invalid('identity.' + key,'INVALID_PLACE');
  }
  const store = createCharacterStore(config.worldId, config.worldSeed);
  try {
    return appendCharacterIdentity(store, {...identity, createdAt: config.createdAt}, {controlled: true});
  } catch (error) {
    if (error.message === 'Missing identifier or name') invalid('identity.name','INVALID_NAME');
    if (error.message === 'Invalid initial age' || error.message === 'Date before birth') invalid('identity.birthDate','INVALID_AGE');
    if (error.message === 'Invalid ISO date') {
      try { dateDay(identity.birthDate); } catch { invalid('identity.birthDate','INVALID_BIRTH_DATE'); }
    }
    throw error;
  }
}

function evaluateSetup(callback) {
  try {
    return callback();
  } catch (error) {
    if (error instanceof DraftInvalid) return {...INVALID, diagnostics:error.diagnostics};
    throw error;
  }
}

// School reconstruction uses the same dates/catalogue as the final validator.
export function readDraftSchoolPeriods(activeWorld, config, identity, diplomaId = null) {
  if (activeWorld) return INACTIVE;
  return evaluateSetup(() => {
    const store = draftIdentity(config, identity);
    const {birthDate} = store.characters[0];
    let school;
    try {
      school = baseEducationBiography(store.characters[0], diplomaId);
    } catch (error) {
      if (error.message === 'Invalid diploma') invalid('periods.educationId','INVALID_EDUCATION');
      throw error;
    }
    return {status: 'allowed', value: {periods: school.periods,
      schoolingAge: addCalendarYears(birthDate, 11), adulthood: addCalendarYears(birthDate, 18)}};
  });
}

export function readCharacterDraftSummary(activeWorld, config, draft) {
  if (activeWorld) return INACTIVE;
  if (!fields(draft, PERSONAL_FIELDS)) return INVALID;
  return evaluateSetup(() => {
    const player = buildPlayer(config, draft);
    const {name, birthDate, birthplaceId, residenceId, catalogVersion, createdAt} = player.store.characters[0];
    return {status: 'allowed', value: {referenceDate: createdAt, catalogVersion,
      identity: {name, birthDate, birthplaceId, residenceId, age: ageOn(birthDate, createdAt)},
      ...projectPersonalDetails(player.profile)}};
  });
}

export function readSetupContext(activeWorld, config) {
  if (activeWorld) return INACTIVE;
  return {status: 'allowed', value: {referenceDate: config.createdAt, catalogVersion: CHARACTER_CATALOG.version,
    catalogs: CHARACTER_CATALOG, ...initialOrganizationCatalog()}};
}

function validateEntry({player,founding}) {
  const catalog = initialOrganizationCatalog();
  const foundingParty = player.partyId === catalog.founding.partyId;
  const party = foundingParty ? catalog.founding : catalog.parties.find(entry => entry.partyId === player.partyId);
  if (!party || foundingParty !== Boolean(founding)) invalid('player.partyId','INVALID_PARTY');
  const role = party.roles.find(entry => entry.id === player.role);
  if (!role) invalid('player.role','UNAVAILABLE_ROLE');
  if (!foundingParty) return;
  if (typeof founding.name !== 'string' || !founding.name.trim()) invalid('founding.name','INVALID_PARTY_NAME');
  // Delegate budget and statute rules to the same functions used by organization creation.
  try {
    createWorld({custom:true,name:founding.name,budget:founding.budget,role:role.label});
  } catch (error) {
    if (error.message === 'Invalid budget') invalid('founding.budget','INVALID_BUDGET');
    throw error;
  }
  if (!catalog.founding.presets.includes(founding.presetId)) invalid('founding.presetId','INVALID_PRESET');
  try {
    createInitialStatute(party.partyId,founding.presetId,founding.statute);
  } catch (error) {
    if (['Invalid statute','Invalid statute settings'].includes(error.message)) invalid('founding.statute','INVALID_STATUTE');
    throw error;
  }
}

function assessFullDraft(activeWorld, config, draft) {
  if (activeWorld) return INACTIVE;
  if (!fields(draft, [...PERSONAL_FIELDS,'player','founding']) ||
    !fields(draft.player, ['role','partyId']) || (draft.founding && !fields(draft.founding, ['name','budget','presetId','statute']))) return INVALID;
  return evaluateSetup(() => {
    const player = buildPlayer(config, draft);
    validateEntry(draft);
    return {status:'allowed', player};
  });
}

export function evaluatePreviewDraft(activeWorld, config, draft) {
  const {player, ...assessment} = assessFullDraft(activeWorld, config, draft);
  return assessment;
}

export function confirmPreviewSetup(activeWorld, config, draft) {
  const {player,...assessment} = assessFullDraft(activeWorld, config, draft);
  if (assessment.status !== 'allowed') return {...assessment, state:activeWorld};
  const result = createInitialOrganization(player.store, {createdAt: config.createdAt, names: config.names,
    birthplaceIds: config.birthplaceIds, residenceIds: config.residenceIds, programs: config.programs,
    player: draft.player, founding: draft.founding});
  if (!result.ok) return {...INVALID, state:activeWorld};
  return {status:'allowed',
    state:{...result.state, day:0, startedAt:config.createdAt, playerProfile:player.profile}};
}
