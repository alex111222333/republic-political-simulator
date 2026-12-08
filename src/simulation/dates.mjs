// Gregorian civil dates only: no local timezone or clock reads.
const DAY = 86400000;
export function dateDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value < '0001-01-01') throw new Error('Invalid ISO date');
  const ms = Date.parse(`${value}T00:00:00.000Z`);
  if (!Number.isFinite(ms) || new Date(ms).toISOString().slice(0, 10) !== value) throw new Error('Invalid ISO date');
  return ms / DAY;
}
export function addDays(date, days) {
  if (!Number.isSafeInteger(days)) throw new Error('Invalid day count');
  const ms = (dateDay(date) + days) * DAY;
  if (!Number.isFinite(ms) || ms < Date.parse('0001-01-01T00:00:00Z') || ms > Date.parse('9999-12-31T00:00:00Z')) throw new Error('Date out of range');
  return new Date(ms).toISOString().slice(0, 10);
}
export function addCalendarYears(date, years) {
  dateDay(date);
  if (!Number.isSafeInteger(years)) throw new Error('Invalid year count');
  const year = Number(date.slice(0, 4)) + years;
  if (year < 1 || year > 9999) throw new Error('Date out of range');
  const prefix = String(year).padStart(4, '0');
  const candidate = prefix + date.slice(4);
  if (date.endsWith('-02-29') && !(year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0))) return `${prefix}-03-01`;
  dateDay(candidate);
  return candidate;
}
export function ageOn(birthDate, date) {
  if (dateDay(date) < dateDay(birthDate)) throw new Error('Date before birth');
  const years = Number(date.slice(0, 4)) - Number(birthDate.slice(0, 4));
  return years - (date < addCalendarYears(birthDate, years) ? 1 : 0);
}
export function durationYears(start, end) {
  const days = dateDay(end) - dateDay(start);
  if (days < 0) throw new Error('Reversed interval');
  return days / 365.2425;
}
