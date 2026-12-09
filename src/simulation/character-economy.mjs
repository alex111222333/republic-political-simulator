import {biographyMonthAnniversary, validateBiography, workYears} from './character-biography.mjs';
import {PROFESSIONS} from './character-catalogs.mjs';
import {monthlyProfessionalIncomeBeforeRounding} from './characters.mjs';
import {addCalendarYears, dateDay} from './dates.mjs';

const HOUSING_COST = Object.freeze({family: 45000, shared: 85000, independent: 125000});
const SUPPORT_CAP = Object.freeze({family: 60000, scholarship: 50000, unemployment: 60000});
const monthStart = date => date.slice(0, 7) + '-01';
const activeOn = (period, date) => period.startDate <= date && date < period.endDate;
const label = value => typeof value === 'string' && value.trim().length > 0;
const positiveCents = value => Number.isSafeInteger(value) && value > 0;
const byId = (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;

function fail(code, details = {}) {
  throw {code, ...details};
}

function cents(value) {
  const rounded = Math.round(value);
  if (!Number.isSafeInteger(rounded)) fail('MONEY_OUT_OF_RANGE');
  return rounded;
}

function readInputs(input, startDate, endDate) {
  if (!input || Object.keys(input).some(key => !['housing', 'support', 'loans'].includes(key))) fail('INVALID_ECONOMIC_INPUT');
  const {housing, support = [], loans = []} = input;
  if (![housing, support, loans].every(Array.isArray) || housing.length === 0) fail('INVALID_ECONOMIC_INPUT');
  const ids = new Set();
  for (const [entries, fields] of [
    [housing, ['id', 'type', 'startDate', 'endDate']],
    [support, ['id', 'type', 'startDate', 'endDate', 'monthlyCents']],
    [loans, ['id', 'creditor', 'date', 'principalCents', 'installmentCents', 'termMonths']],
  ]) {
    for (const entry of entries) {
      if (!entry || !label(entry.id) || ids.has(entry.id) ||
        Object.keys(entry).some(key => !fields.includes(key))) fail('INVALID_ECONOMIC_ENTRY', {id: entry?.id});
      ids.add(entry.id);
    }
  }
  for (const [entries, types] of [[housing, HOUSING_COST], [support, SUPPORT_CAP]]) {
    for (const entry of entries) {
      if (typeof entry.type !== 'string' || !Object.hasOwn(types, entry.type) ||
        (types === SUPPORT_CAP && (!positiveCents(entry.monthlyCents) || entry.monthlyCents > types[entry.type])) ||
        dateDay(entry.startDate) < dateDay(startDate) || dateDay(entry.endDate) > dateDay(endDate) ||
        entry.startDate > entry.endDate || (entry.startDate === entry.endDate && startDate !== endDate)) {
        fail('INVALID_ECONOMIC_PERIOD', {id: entry.id});
      }
    }
  }
  for (const loan of loans) {
    if (!label(loan.creditor) || dateDay(loan.date) < dateDay(startDate) || loan.date > endDate ||
      !positiveCents(loan.principalCents) || !positiveCents(loan.installmentCents) ||
      !Number.isInteger(loan.termMonths) || loan.termMonths < 1 || loan.termMonths > 120 ||
      Math.ceil(loan.principalCents / loan.installmentCents) > loan.termMonths) fail('INVALID_LOAN', {id: loan.id});
  }
  return {housing, support: [...support].sort(byId), loans: [...loans].sort(byId)};
}

function ratesAt(periods, housing, support, date, isForecast = false) {
  const includes = period => activeOn(period, date) || (isForecast && period.endDate === date);
  const homes = housing.filter(includes);
  if (homes.length !== 1) fail('HOUSING_COVERAGE', {date});
  const jobs = periods.filter(p => p.category === 'work' && includes(p));
  const income = jobs.filter(p => PROFESSIONS[p.professionId].producesPractice).map(job => {
    const {monthlyBaseCents, fullTimeHours} = PROFESSIONS[job.professionId];
    const years = workYears(periods, monthStart(date), [job.professionId]);
    return [job.periodId, monthlyProfessionalIncomeBeforeRounding(monthlyBaseCents / 100, years, Math.min(1, job.hoursPerWeek / fullTimeHours))];
  });
  const activeSupport = support.filter(includes);
  const totals = new Map();
  for (const entry of activeSupport) {
    const {type, monthlyCents, id} = entry;
    totals.set(type, (totals.get(type) ?? 0) + monthlyCents);
    const studying = type !== 'scholarship' || periods.some(p => p.category === 'education' && includes(p));
    const unemployed = type !== 'unemployment' || (income.length === 0 && jobs.some(p => p.professionId === 'unemployed'));
    if (!studying || !unemployed || totals.get(type) > SUPPORT_CAP[type]) fail('SUPPORT_INELIGIBLE', {id, date});
  }
  return {
    income,
    support: activeSupport.map(entry => [entry.id, entry.monthlyCents]),
    housing: [homes[0].id, HOUSING_COST[homes[0].type]],
    unemployment: totals.has('unemployment'),
  };
}

function costs(rates, fraction) {
  const prorate = entries => entries.map(([id, rate]) => ({id, amountCents: cents(rate * fraction)}));
  const income = prorate(rates.income);
  const support = prorate(rates.support);
  const sum = entries => cents(entries.reduce((result, entry) => result + entry.amountCents, 0));
  const incomeCents = sum(income);
  const supportCents = sum(support);
  const essentialCents = cents(rates.housing[1] * fraction);
  const exactReceipts = [...rates.income, ...rates.support].reduce((result, [, rate]) => result + rate, 0);
  const expenseCents = cents((rates.housing[1] + exactReceipts / 4) * fraction);
  const variableCents = expenseCents - essentialCents;
  return {income, support, incomeCents, supportCents, essentialCents, variableCents};
}

function summarize(segments, loanMovements) {
  const years = new Map();
  function add(date, fields) {
    const year = Number(date.slice(0, 4));
    if (!years.has(year)) years.set(year, {year, incomeCents: 0, supportCents: 0, essentialCents: 0,
      variableCents: 0, loanProceedsCents: 0, repaymentsCents: 0});
    const row = years.get(year);
    for (const [key, value] of Object.entries(fields)) row[key] = cents(row[key] + value);
  }
  for (const {startDate, incomeCents, supportCents, essentialCents, variableCents} of segments) {
    add(startDate, {incomeCents, supportCents, essentialCents, variableCents});
  }
  for (const {date, kind, amountCents} of loanMovements) {
    add(date, {[kind === 'proceeds' ? 'loanProceedsCents' : 'repaymentsCents']: amountCents});
  }
  return [...years.values()].sort((a, b) => a.year - b.year);
}

function reconstruct(character, periods, input) {
  const start = addCalendarYears(character.birthDate, 18);
  const end = character.createdAt;
  const {housing, support, loans} = readInputs(input, start, end);
  const events = new Map();
  const addEvent = (date, loan, kind) => {
    if (!events.has(date)) events.set(date, []);
    events.get(date).push({loan, kind});
  };
  for (const loan of loans) {
    addEvent(loan.date, loan, 'proceeds');
    const paymentCount = Math.ceil(loan.principalCents / loan.installmentCents);
    for (let month = 1; month <= paymentCount; month++) {
      const due = biographyMonthAnniversary(loan.date, month);
      if (due > end) break;
      addEvent(due, loan, 'repayment');
    }
  }
  const boundaryPeriods = [...housing, ...support, ...periods.filter(p => p.category === 'work' ||
    (p.category === 'education' && support.some(s => s.type === 'scholarship' && s.startDate < p.endDate && p.startDate < s.endDate)))];
  const boundaries = [start, end, ...events.keys(), ...boundaryPeriods.flatMap(p => [p.startDate, p.endDate])];
  for (let month = monthStart(start); month < monthStart(end);) {
    month = biographyMonthAnniversary(month, 1);
    if (month < end) boundaries.push(month);
  }
  const dates = [...new Set(boundaries.filter(date => start <= date && date <= end))].sort();
  const segments = [], balances = new Map(), loanMovements = [];
  let cashCents = 0, unemploymentDays = 0, unemploymentLimit, forecast;
  for (const [index, date] of dates.entries()) {
    const rates = ratesAt(periods, housing, support, date, date === end);
    const dayEvents = events.get(date) ?? [];
    // A due payment must be covered before same-day new borrowing.
    for (const {loan} of dayEvents.filter(event => event.kind === 'repayment')) {
      const amountCents = Math.min(loan.installmentCents, balances.get(loan.id));
      if (cashCents < amountCents) fail('UNCOVERED_REPAYMENT', {id: loan.id, date, shortfallCents: amountCents - cashCents});
      cashCents -= amountCents;
      balances.set(loan.id, balances.get(loan.id) - amountCents);
      loanMovements.push({id: loan.id, kind: 'repayment', date, amountCents});
    }
    const monthly = dayEvents.length || date === end ? costs(rates, 1) : null;
    for (const {loan} of dayEvents.filter(event => event.kind === 'proceeds')) {
      const surplus = monthly.incomeCents + monthly.supportCents - monthly.essentialCents - monthly.variableCents;
      if (monthly.incomeCents <= 0 || loan.principalCents > 12 * monthly.incomeCents ||
        loan.installmentCents * 5 > monthly.incomeCents || loan.installmentCents > surplus) {
        fail('LOAN_NOT_AFFORDABLE', {id: loan.id, date});
      }
      balances.set(loan.id, loan.principalCents);
      cashCents = cents(cashCents + loan.principalCents);
      loanMovements.push({id: loan.id, kind: 'proceeds', date, amountCents: loan.principalCents});
    }
    if (date === end) {
      forecast = {incomeCents: monthly.incomeCents, supportCents: monthly.supportCents,
        expenseCents: cents(monthly.essentialCents + monthly.variableCents)};
      break;
    }
    const next = dates[index + 1];
    const days = dateDay(next) - dateDay(date);
    if (rates.unemployment) {
      unemploymentLimit ??= date.startsWith('9999') ? 365 : dateDay(addCalendarYears(date, 1)) - dateDay(date);
      unemploymentDays += days;
      if (unemploymentDays > unemploymentLimit) fail('UNEMPLOYMENT_SUPPORT_LIMIT', {date});
    }
    const first = monthStart(date);
    const daysInMonth = first === '9999-12-01' ? 31 : dateDay(biographyMonthAnniversary(first, 1)) - dateDay(first);
    const movement = costs(rates, days / daysInMonth);
    cashCents = cents(cashCents + movement.incomeCents + movement.supportCents - movement.essentialCents - movement.variableCents);
    if (cashCents < 0) fail('UNCOVERED_LIVING_COST', {startDate: date, endDate: next, shortfallCents: -cashCents});
    segments.push({startDate: date, endDate: next, housingId: rates.housing[0], ...movement, closingCashCents: cashCents});
  }
  const debtCents = [...balances.values()].reduce((total, balance) => cents(total + balance), 0);
  return {ok: true, source: 'syntheticBiography', asOf: end,
    cashCents, debtCents, netWorthCents: cashCents - debtCents, forecast,
    annualTotals: summarize(segments, loanMovements), segments, loanMovements,
    loanBalances: loans.map(({id}) => ({id, balanceCents: balances.get(id)}))};
}

export function reconstructInitialEconomy(character, biography, input, options) {
  const validated = validateBiography(character, biography, options);
  if (!validated.ok) return validated;
  try {
    return reconstruct(character, validated.biography.periods, input);
  } catch (error) {
    if (error?.code) return {ok: false, errors: [error]};
    if (error instanceof Error && ['Invalid ISO date', 'Date out of range'].includes(error.message)) {
      return {ok: false, errors: [{code: 'INVALID_ECONOMIC_DATE'}]};
    }
    throw error;
  }
}
