import {baseEducationBiography, biographyPractice, validateBiography} from './character-biography.mjs';
import {CHARACTER_CATALOG} from './character-catalogs.mjs';
import {reconstructInitialEconomy} from './character-economy.mjs';
import {appendCharacterIdentity, createCharacterStore, validatePersonality} from './characters.mjs';
import {ageOn, addCalendarYears} from './dates.mjs';
import {createInitialOrganization, initialOrganizationCatalog} from './organization-scenario.mjs';
import {projectPersonalDetails} from './preview-projections.mjs';

const INVALID = {status: 'invalid', reasonCode: 'INVALID_INPUT'};
const INACTIVE = {status: 'unavailable', reasonCode: 'NOT_AVAILABLE'};
const fields = (value, names) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).every(key => names.includes(key));
const PERSONAL_FIELDS = ['identity','periods','financeInputs','personality','ideology'];
const IDENTITY_FIELDS = ['name','birthDate','birthplaceId','residenceId'];

export function previewCreationCatalogs(activeWorld) {
  return activeWorld ? INACTIVE : {status: 'allowed', value: CHARACTER_CATALOG};
}

function ideologyFromDraft(draft) {
  if (!fields(draft, ['positions', 'priorities'])) throw new Error('Invalid ideology');
  const valid = (values, min) => Array.isArray(values) && values.length === 7 &&
    Array.from(values).every(value => Number.isFinite(value) && value >= min && value <= 100);
  if (!valid(draft.positions, -100) || !valid(draft.priorities, 0)) throw new Error('Invalid ideology');
  return {privatePositions: [...draft.positions], priorities: [...draft.priorities]};
}

function buildPlayer(config, draft) {
  const {identity, periods, financeInputs, personality, ideology} = draft;
  const store = draftIdentity(config, identity);
  if (!store || !Array.isArray(periods)) return null;
  const character = store.characters[0];
  const biography = {characterId: character.characterId, catalogVersion: character.catalogVersion, periods};
  const verified = validateBiography(character, biography);
  if (!verified.ok) return null;
  const practice = biographyPractice(character, biography);
  const finances = reconstructInitialEconomy(character, biography, financeInputs);
  if (!practice.ok || !finances.ok) return null;
  const employments = verified.biography.periods.filter(period => period.category === 'work' && period.endDate === config.createdAt)
    .map(({professionId,startDate,hoursPerWeek}) => ({professionId,since:startDate,hoursPerWeek}));
  return {store, profile: {characterId: character.characterId, biography: verified.biography, skills: practice.skills,
    skillContributions: practice.contributions, personality: validatePersonality(personality), ideology: ideologyFromDraft(ideology),
    publishedHoursPeriodIds: periods.filter(period => Number.isFinite(period.hoursPerWeek)).map(period => period.periodId),
    finances, employment: employments}};
}

function draftIdentity(config, identity) {
  if (!fields(identity, IDENTITY_FIELDS)) return null;
  const {places} = initialOrganizationCatalog();
  if (![identity.birthplaceId, identity.residenceId].every(id => places.some(place => place.id === id))) return null;
  return appendCharacterIdentity(createCharacterStore(config.worldId, config.worldSeed),
    {...identity, createdAt: config.createdAt}, {controlled: true});
}

function evaluateSetup(callback) {
  try {
    return callback();
  } catch (error) {
    if (!(error instanceof Error) || !/^(Invalid|Missing|Value out of range|Date before birth|Date out of range)/.test(error.message)) throw error;
    return INVALID;
  }
}

// School reconstruction uses the same dates/catalogue as the final validator.
export function readDraftSchoolPeriods(activeWorld, config, identity, diplomaId = null) {
  if (activeWorld) return INACTIVE;
  return evaluateSetup(() => {
    const store = draftIdentity(config, identity);
    if (!store) return INVALID;
    const {birthDate} = store.characters[0];
    return {status: 'allowed', value: {periods: baseEducationBiography(store.characters[0], diplomaId).periods,
      adulthood: addCalendarYears(birthDate, 18)}};
  });
}

export function readCharacterDraftSummary(activeWorld, config, draft) {
  if (activeWorld) return INACTIVE;
  if (!fields(draft, PERSONAL_FIELDS)) return INVALID;
  return evaluateSetup(() => {
    const player = buildPlayer(config, draft);
    if (!player) return INVALID;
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

function assessFullDraft(activeWorld, config, draft) {
  if (!fields(draft, [...PERSONAL_FIELDS,'player','founding']) ||
    !fields(draft.player, ['role','partyId']) || (draft.founding && !fields(draft.founding, ['name','budget','presetId','statute']))) return INVALID;
  if (activeWorld) return INACTIVE;
  return evaluateSetup(() => {
    const player = buildPlayer(config, draft);
    return player ? {status: 'allowed', player} : INVALID;
  });
}

export function evaluatePreviewDraft(activeWorld, config, draft) {
  const {status, reasonCode} = assessFullDraft(activeWorld, config, draft);
  return reasonCode ? {status, reasonCode} : {status};
}

export function confirmPreviewSetup(activeWorld, config, draft) {
  const {status, reasonCode, player} = assessFullDraft(activeWorld, config, draft);
  if (status !== 'allowed') return {status, reasonCode, state: activeWorld};
  const result = createInitialOrganization(player.store, {createdAt: config.createdAt, names: config.names,
    birthplaceIds: config.birthplaceIds, residenceIds: config.residenceIds, programs: config.programs,
    player: draft.player, founding: draft.founding});
  if (!result.ok) return {...INVALID, state: activeWorld};
  return {status: 'allowed',
    state: {...result.state, day: 0, startedAt: config.createdAt, playerProfile: player.profile}};
}
