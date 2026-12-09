import assert from 'node:assert/strict';
import test from 'node:test';
import {baseEducationBiography} from '../src/simulation/character-biography.mjs';
import {reconstructInitialEconomy} from '../src/simulation/character-economy.mjs';
import {appendCharacterIdentity, createCharacterStore, monthlyProfessionalIncomeCents} from '../src/simulation/characters.mjs';

function fixture(end = '2024-05-01', start = '2024-01-01', diploma = null) {
  const birthDate = String(Number(start.slice(0, 4)) - 18) + start.slice(4);
  const character = appendCharacterIdentity(createCharacterStore('test', 7), {
    name: 'Test', birthDate, createdAt: end, residenceId: 'res', birthplaceId: 'birth',
  }).characters[0];
  const biography = baseEducationBiography(character, diploma);
  const input = {housing: [{id: 'home', type: 'family', startDate: start, endDate: end}]};
  const addJob = (professionId, startDate = start, endDate = end, hoursPerWeek) => {
    biography.periods.push({periodId: 'job' + biography.periods.length, category: 'work', professionId, startDate, endDate,
      ...(hoursPerWeek === undefined ? {} : {hoursPerWeek})});
  };
  return {character, biography, input, addJob, run: () => reconstructInitialEconomy(character, biography, input)};
}
const support = (startDate, endDate, type = 'family', monthlyCents = 60000) =>
  ({id: 'support', type, startDate, endDate, monthlyCents});
const loan = (date = '2024-01-01', principalCents = 120000, installmentCents = 10000, termMonths = 12) =>
  ({id: 'loan', creditor: 'scenario-creditor', date, principalCents, installmentCents, termMonths});
const errorCode = result => {
  assert.equal(result.ok, false);
  assert.deepEqual(Object.keys(result), ['ok', 'errors']);
  return result.errors[0].code;
};

test('explicit family support covers a student through partial and leap months', () => {
  const {input, addJob, run} = fixture('2024-03-16', '2024-01-12', 'academicDiploma');
  addJob('student');
  input.support = [support('2024-01-12', '2024-03-16')];
  const result = run();
  assert.equal(result.ok, true);
  assert.equal(result.source, 'syntheticBiography');
  assert.equal(result.cashCents, 0);
  assert.equal(result.debtCents, 0);
  assert.equal(result.segments[0].supportCents, Math.round(60000 * 20 / 31));
  assert.equal(result.segments[1].supportCents, 60000);
  assert.equal(result.segments[2].supportCents, Math.round(60000 * 15 / 31));
  assert.deepEqual(result.forecast, {incomeCents: 0, supportCents: 60000, expenseCents: 60000});
});

test('missing support or housing fails atomically and never creates implicit borrowing', () => {
  const {input, run} = fixture();
  assert.equal(errorCode(run()), 'UNCOVERED_LIVING_COST');
  input.housing[0].startDate = '2024-01-02';
  assert.equal(errorCode(run()), 'HOUSING_COVERAGE');
});

test('earnings are calculated at each month start and prorated at job and house changes', () => {
  const {input, addJob, run} = fixture('2024-03-01');
  addJob('worker', undefined, '2024-02-15', 40);
  addJob('worker', '2024-02-15', '2024-03-01', 20);
  input.housing = [
    {id: 'home', type: 'family', startDate: '2024-01-01', endDate: '2024-02-15'},
    {id: 'shared', type: 'shared', startDate: '2024-02-15', endDate: '2024-03-01'},
  ];
  const result = run();
  assert.equal(result.ok, true);
  const [january, earlyFebruary, lateFebruary] = result.segments;
  const febRate = 130000 * (1 + 0.6 * (1 - Math.exp(-0.08 * 31 / 365.2425)));
  assert.equal(january.incomeCents, 130000);
  assert.equal(earlyFebruary.incomeCents, Math.round(febRate * 14 / 29));
  assert.equal(lateFebruary.incomeCents, Math.round(febRate * 0.5 * 15 / 29));
  assert.equal(lateFebruary.essentialCents, Math.round(85000 * 15 / 29));
  assert.equal(result.forecast.incomeCents, monthlyProfessionalIncomeCents(1300, (45 + 15 / 2) / 365.2425, 0.5));
});

test('explicit interest-free loan proceeds and three installments reconcile separately from living costs', () => {
  const {input, addJob, run} = fixture('2024-04-15');
  addJob('worker');
  input.loans = [loan()];
  const withLoan = run();
  assert.equal(withLoan.ok, true);
  assert.equal(withLoan.debtCents, 90000);
  assert.equal(withLoan.annualTotals[0].repaymentsCents, 30000);
  assert.equal(withLoan.annualTotals[0].loanProceedsCents, 120000);
  input.loans = [];
  const withoutLoan = run();
  assert.equal(withLoan.cashCents - withoutLoan.cashCents, 90000);
  assert.equal(withLoan.netWorthCents, withoutLoan.cashCents);
  assert.deepEqual(withLoan.forecast, withoutLoan.forecast);
});

test('last installment is limited to residual and due dates clip to month end', () => {
  const {input, addJob, run} = fixture('2024-04-01', '2024-01-31');
  addJob('worker');
  input.loans = [loan('2024-01-31', 15000, 10000, 2)];
  const result = run();
  assert.equal(result.ok, true);
  assert.equal(result.debtCents, 0);
  assert.deepEqual(result.loanMovements.slice(1).map(m => [m.date, m.amountCents]),
    [['2024-02-29', 10000], ['2024-03-31', 5000]]);
});

test('credit rejects unsupported commitments and installment coverage is checked when due', () => {
  const {input, addJob, run} = fixture();
  input.support = [support('2024-01-01', '2024-05-01')];
  input.loans = [loan()];
  assert.equal(errorCode(run()), 'LOAN_NOT_AFFORDABLE');
  addJob('worker', undefined, '2024-01-02');
  input.loans = [loan(undefined, 10000, 10000, 1)];
  input.housing = [
    {id: 'home', type: 'family', startDate: '2024-01-01', endDate: '2024-01-02'},
    {id: 'shared', type: 'shared', startDate: '2024-01-02', endDate: '2024-01-09'},
    {id: 'home2', type: 'family', startDate: '2024-01-09', endDate: '2024-05-01'},
  ];
  assert.equal(errorCode(run()), 'UNCOVERED_REPAYMENT');
  input.loans = [loan(undefined, 100000, 10000, 2)];
  assert.equal(errorCode(run()), 'INVALID_LOAN');
});

test('support checks explicit status, cumulative unemployment limit and overlapping caps', () => {
  const {input, addJob, run} = fixture('2025-01-02');
  input.support = [support('2024-01-01', '2025-01-02', 'unemployment')];
  assert.equal(errorCode(run()), 'SUPPORT_INELIGIBLE');
  addJob('unemployed');
  assert.equal(errorCode(run()), 'UNEMPLOYMENT_SUPPORT_LIMIT');
  input.support = [
    support('2024-01-01', '2025-01-02', 'family'),
    {...support('2024-06-02', '2024-06-03', 'family', 1), id: 'extra'},
  ];
  assert.equal(errorCode(run()), 'SUPPORT_INELIGIBLE');
  input.support = [support('2024-01-01', '2025-01-02', 'scholarship', 50000)];
  assert.equal(errorCode(run()), 'SUPPORT_INELIGIBLE');
});

test('same-day eighteenth birthday starts at zero and projections are JSON stable', () => {
  const {input, run} = fixture('2024-01-01');
  input.housing.forEach(Object.freeze);
  Object.freeze(input.housing);
  Object.freeze(input);
  const result = run();
  assert.equal(result.ok, true);
  assert.equal(result.cashCents, 0);
  assert.equal(result.debtCents, 0);
  assert.deepEqual(result.annualTotals, []);
  assert.deepEqual(result, JSON.parse(JSON.stringify(result)));
  assert.deepEqual(run(), result);
});
