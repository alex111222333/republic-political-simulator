import {ageOn, dateDay} from './dates.mjs';
import {characterSeed, characterStream, truncatedNormal, uint32} from './character-random.mjs';

export const CATALOG_VERSION = 'mec002-r10';
export const SKILLS = Object.freeze(['leadership', 'publicSpeaking', 'negotiation', 'organization', 'economics', 'legislation', 'communication', 'administration', 'diplomacy', 'strategicAnalysis']);
export const TRAITS = Object.freeze(['ambition', 'integrity', 'riskTolerance', 'flexibility', 'sociability', 'competitiveness', 'discipline', 'empathy', 'assertiveness', 'patience']);
const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
function bounded(value, min, max) {
  if (!Number.isFinite(value) || value < min || value > max) throw new Error('Value out of range');
  return value;
}
function vector(values, size, min, max) {
  if (!Array.isArray(values) || values.length !== size) throw new Error('Invalid vector');
  return Array.from(values, v => bounded(v, min, max));
}
function nonempty(value) {
  if (typeof value !== 'string' || !value.trim()) throw new Error('Missing identifier or name');
  return value;
}

// Identity store only. Biography, Membership and Appointment remain separate records.
// It is not a game-save format, a full character generator, or a public projection.
export function createCharacterStore(worldId, worldSeed) {
  return {worldId: nonempty(worldId), worldSeed: uint32(worldSeed), catalogVersion: CATALOG_VERSION,
    nextCharacterNumber: 1, controlledCharacterId: null, characters: []};
}
export function appendCharacterIdentity(store, input, {controlled = false} = {}) {
  nonempty(store.worldId); uint32(store.worldSeed);
  if (store.catalogVersion !== CATALOG_VERSION || !Number.isSafeInteger(store.nextCharacterNumber) || store.nextCharacterNumber < 1 || store.nextCharacterNumber >= Number.MAX_SAFE_INTEGER || !Array.isArray(store.characters) || typeof controlled !== 'boolean') throw new Error('Invalid character store');
  // No deletion API: every issued ID remains in this append-only identity registry.
  if (store.characters.length !== store.nextCharacterNumber - 1 || store.characters.some((c, i) => c.characterId !== `${store.worldId}:character:${i + 1}`) || (store.controlledCharacterId !== null && !store.characters.some(c => c.characterId === store.controlledCharacterId))) throw new Error('Invalid identity sequence');
  if (controlled && store.controlledCharacterId !== null) throw new Error('Controlled identity already selected');
  const {name, birthDate, residenceId, birthplaceId, createdAt} = input;
  [name, residenceId, birthplaceId].forEach(nonempty);
  dateDay(createdAt);
  const age = ageOn(birthDate, createdAt);
  if (age < 18 || (controlled && age > 65)) throw new Error('Invalid initial age');
  const characterId = `${store.worldId}:character:${store.nextCharacterNumber}`;
  const identity = {characterId, name, birthDate, residenceId, birthplaceId, createdAt, status: 'active',
    seed: characterSeed(store.worldSeed, characterId), catalogVersion: store.catalogVersion};
  return {...store, nextCharacterNumber: store.nextCharacterNumber + 1,
    controlledCharacterId: controlled ? characterId : store.controlledCharacterId,
    characters: [...store.characters, identity]};
}

export function skillFromExposure(exposure, delta = 0) {
  bounded(exposure, 0, Number.MAX_SAFE_INTEGER); bounded(delta, -5, 5);
  return round2(Math.max(0, Math.min(100, 100 - 85 * Math.exp(-0.12 * exposure) + delta)));
}
// Input is already validated relevant practice E_s, NOT raw biography or UI data.
export function initialSkills(exposures, seed) {
  const values = vector(exposures, SKILLS.length, 0, Number.MAX_SAFE_INTEGER);
  uint32(seed);
  return Object.fromEntries(SKILLS.map((key, i) => [key, skillFromExposure(values[i], -5 + 10 * characterStream(seed, 'skill', key)())]));
}
export function validatePersonality(personality) {
  if (!personality || Object.keys(personality).length !== TRAITS.length) throw new Error('Invalid personality');
  return Object.fromEntries(TRAITS.map(key => [key, bounded(personality[key], 0, 100)]));
}
export function initialNpcPersonality(seed) {
  uint32(seed);
  return Object.fromEntries(TRAITS.map(key => [key, round2(truncatedNormal(characterStream(seed, 'personality', key), 50, 20, 0, 100))]));
}
export function initialNpcIdeology(seed, partyPositions = null) {
  uint32(seed);
  const program = partyPositions === null ? null : vector(partyPositions, 7, -100, 100);
  return {
    privatePositions: Array.from({length: 7}, (_, i) => round2(truncatedNormal(characterStream(seed, 'ideology', String(i)), program ? program[i] : 0, program ? 25 : 45, -100, 100))),
    priorities: Array.from({length: 7}, (_, i) => Math.floor(characterStream(seed, 'priority', String(i))() * 101)),
  };
}
export function ideologicalCompatibility(positions, priorities, partyPositions) {
  const own = vector(positions, 7, -100, 100), weights = vector(priorities, 7, 0, 100), party = vector(partyPositions, 7, -100, 100);
  const total = weights.reduce((sum, p) => sum + p, 0);
  return total === 0 ? null : 100 * (1 - own.reduce((sum, p, i) => sum + weights[i] * Math.abs(p - party[i]) / 200, 0) / total);
}
// Initial forecast primitive only; no transactions, balances, or retroactive salary.
export function monthlyProfessionalIncomeCents(baseEuros, experienceYears, hoursFraction = 1) {
  return Math.floor(monthlyProfessionalIncomeBeforeRounding(baseEuros, experienceYears, hoursFraction) + 0.5);
}
export function monthlyProfessionalIncomeBeforeRounding(baseEuros, experienceYears, hoursFraction = 1) {
  bounded(baseEuros, 0, Number.MAX_SAFE_INTEGER / 100);
  bounded(experienceYears, 0, Number.MAX_SAFE_INTEGER); bounded(hoursFraction, 0, 1);
  const cents = baseEuros * 100 * (1 + 0.6 * (1 - Math.exp(-0.08 * experienceYears))) * hoursFraction;
  if (cents > Number.MAX_SAFE_INTEGER) throw new Error('Income exceeds safe integer');
  return cents;
}
