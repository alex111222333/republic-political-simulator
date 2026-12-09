import {biographyPractice, validateBiography} from './character-biography.mjs';
import {CHARACTER_CATALOG} from './character-catalogs.mjs';
import {reconstructInitialEconomy} from './character-economy.mjs';
import {appendCharacterIdentity, createCharacterStore, validatePersonality} from './characters.mjs';
import {createInitialOrganization} from './organization-scenario.mjs';

const INVALID = {status: 'invalid', reasonCode: 'INVALID_INPUT'};
const INACTIVE = {status: 'unavailable', reasonCode: 'NOT_AVAILABLE'};
const fields = (value, names) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).every(key => names.includes(key));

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
  if (!fields(identity, ['name','birthDate','birthplaceId','residenceId']) || !Array.isArray(periods)) return null;
  const store = appendCharacterIdentity(createCharacterStore(config.worldId, config.worldSeed),
    {...identity, createdAt: config.createdAt}, {controlled: true});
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

// The session supplies the scenario, creation date and world seed outside the draft.
// Evaluating a draft never publishes identities or generates the scenario roster.
export function evaluatePreviewDraft(activeWorld, config, draft) {
  if (!fields(draft, ['identity','periods','financeInputs','personality','ideology','player','founding']) ||
    !fields(draft.player, ['role','partyId']) || (draft.founding && !fields(draft.founding, ['name','budget','presetId','statute']))) return INVALID;
  if (activeWorld) return INACTIVE;
  try {
    return buildPlayer(config, draft) ? {status: 'allowed'} : INVALID;
  } catch (error) {
    if (!(error instanceof Error) || !/^(Invalid|Missing|Value out of range|Date before birth|Date out of range)/.test(error.message)) throw error;
    return INVALID;
  }
}

export function confirmPreviewSetup(activeWorld, config, draft) {
  const assessment = evaluatePreviewDraft(activeWorld, config, draft);
  if (assessment.status !== 'allowed') return {...assessment, state: activeWorld};
  const player = buildPlayer(config, draft);
  const result = createInitialOrganization(player.store, {createdAt: config.createdAt, names: config.names,
    birthplaceIds: config.birthplaceIds, residenceIds: config.residenceIds, programs: config.programs,
    player: draft.player, founding: draft.founding});
  if (!result.ok) return {...INVALID, state: activeWorld};
  return {status: 'allowed',
    state: {...result.state, day: 0, startedAt: config.createdAt, playerProfile: player.profile}};
}
