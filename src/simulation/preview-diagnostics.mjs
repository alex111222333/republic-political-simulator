import {dateDay} from './dates.mjs';

const PERIODS = {
  INVALID_INTERVAL:'dates', PERIOD_BEFORE_MINIMUM_AGE:'dates', INVALID_HOURS:'hoursPerWeek',
  WEEKLY_HOURS_EXCEEDED:'hoursPerWeek', OVERLAPPING_FULL_TIME_JOBS:'hoursPerWeek', DUPLICATE_PRACTICE:'hoursPerWeek',
  MISSING_PREPARATION_HOURS:'hoursPerWeek', INACTIVE_PRACTICE:'hoursPerWeek', INVALID_VISIBILITY:'published',
  PREREQUISITE_NOT_MET:'educationId', INCOMPLETE_TITLE:'educationId', MISSING_BASIC_EDUCATION:'educationId', INVALID_EDUCATION:'educationId',
  INVALID_TRAINING_SUBJECT:'educationId', INVALID_TRAINING_DURATION:'plannedMonths', UNEXPECTED_TRAINING_DURATION:'plannedMonths',
  COURSE_TOO_LONG:'plannedMonths', INVALID_QUALIFICATION:'qualificationFor', UNEXPECTED_QUALIFICATION:'qualificationFor',
  INVALID_PROFESSION:'professionId', INVALID_PREPARATION:'category', INVALID_POLITICAL_PRACTICE:'practiceId',
  INVALID_HISTORY_REFERENCE:'organizationId', UNDOCUMENTED_POLITICAL_HISTORY:'organizationId',
  INVALID_PERIOD:'dates', DUPLICATE_PERIOD_ID:null, UNKNOWN_PERIOD_FIELD:null, INVALID_BIOGRAPHY:null,
};
const ECONOMY = {
  INVALID_ECONOMIC_INPUT:'housing', INVALID_ECONOMIC_ENTRY:null, INVALID_ECONOMIC_PERIOD:null, INVALID_ECONOMIC_DATE:null,
  HOUSING_COVERAGE:'housing', INVALID_LOAN:'loans', LOAN_NOT_AFFORDABLE:'loans', UNCOVERED_REPAYMENT:'loans',
  SUPPORT_INELIGIBLE:'support', UNEMPLOYMENT_SUPPORT_LIMIT:'support', UNCOVERED_LIVING_COST:null, MONEY_OUT_OF_RANGE:null,
};
const validDate = value => {
  try { dateDay(value); return true; } catch { return false; }
};

export function projectDraftDiagnostics(kind, errors, draft) {
  const groups = [
    ...(Array.isArray(draft.periods) ? draft.periods.map(item => ['periods',item?.periodId,item]) : []),
    ...['housing','support','loans'].flatMap(group => {
      const entries = draft.financeInputs?.[group];
      return Array.isArray(entries) ? entries.map(item => [group,item?.id,item]) : [];
    }),
  ];
  function lookup(id) {
    if (typeof id !== 'string' || !id.trim()) return null;
    const matches = groups.filter(([,key]) => key === id);
    return matches.length === 1 ? matches[0] : null;
  }
  return errors.map(error => {
    const mapping = kind === 'period' ? PERIODS : ECONOMY;
    if (!Object.hasOwn(mapping,error.code)) return {code:'INVALID_DRAFT',field:'draft'};
    const own = lookup(kind === 'period' ? error.periodId : error.id);
    const related = kind === 'period' ? lookup(error.relatedPeriodId) : null;
    const diagnostic = {code:error.code,field:kind === 'period' ? 'periods' : 'financeInputs'};
    let group;
    if (kind === 'period') {
      const key = error.code === 'PREREQUISITE_NOT_MET'
        ? own?.[2].category === 'work' ? 'professionId' : 'educationId'
        : PERIODS[error.code];
      if (key) diagnostic.field += '.' + key;
    } else {
      group = ECONOMY[error.code] ?? (own?.[0] !== 'periods' ? own?.[0] : undefined);
      if (group) diagnostic.field += '.' + group;
    }
    if (own && (kind === 'period' ? own[0] === 'periods' : own[0] === group)) diagnostic.entryId = own[1];
    if (related?.[0] === 'periods') diagnostic.relatedEntryId = related[1];
    for (const key of ['startDate','endDate','date']) {
      const value = error[key];
      if (validDate(value)) diagnostic[key] = value;
    }
    if (['UNCOVERED_LIVING_COST','UNCOVERED_REPAYMENT'].includes(error.code) &&
      Number.isSafeInteger(error.shortfallCents) && error.shortfallCents >= 0) diagnostic.shortfallCents = error.shortfallCents;
    return diagnostic;
  });
}
