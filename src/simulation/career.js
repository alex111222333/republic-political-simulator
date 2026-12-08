export const parties = [
  'Unione Conservatrice',
  'Partito Socialdemocratico',
  'Alleanza Liberale',
  'Rinascita Civica',
];

const nationalSecretary = 'Segretario nazionale';
const roles = ['Tesoriere', 'Responsabile organizzativo', 'Iscritto'];

export function getStartingRoles(foundedParty) {
  return foundedParty ? [nationalSecretary, ...roles] : roles;
}

export function canManageParty(foundedParty, role) {
  return foundedParty && role === nationalSecretary;
}

export function getGameDate(elapsedDays) {
  return new Date(2027, 0, 1 + elapsedDays);
}
