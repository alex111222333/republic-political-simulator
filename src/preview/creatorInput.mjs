import {ageOn, addCalendarYears, addDays, dateDay} from '../simulation/dates.mjs';

export const ideologyAxes = [
  ['Intervento pubblico','Libero mercato','Ruolo attivo dello Stato nell’economia','Concorrenza e iniziativa privata'],
  ['Redistribuzione','Bassa imposizione','Ridurre le disuguaglianze tramite redistribuzione','Ridurre la pressione fiscale'],
  ['Progressismo','Conservatorismo','Promuovere il cambiamento sociale','Preservare consuetudini e istituzioni'],
  ['Libertà individuali','Autorità','Dare precedenza all’autonomia individuale','Dare più peso all’ordine e all’autorità'],
  ['Centralismo','Autonomia','Concentrare le decisioni a livello centrale','Affidare più decisioni ai territori'],
  ['Sovranismo','Integrazione internazionale','Privilegiare la sovranità nazionale','Sostenere l’integrazione fra Paesi'],
  ['Tutela ambientale','Priorità produttiva','Dare precedenza alla tutela ambientale','Dare precedenza alla produzione'],
];

export const traitPoles = {
  ambition:['Soddisfatto del proprio ruolo','Orientato a nuovi traguardi'],
  integrity:['Pragmatico nelle scelte','Coerente con i propri principi'],
  riskTolerance:['Prudente','Propenso a rischiare'],
  flexibility:['Costante nelle proprie scelte','Incline ad adattarsi'],
  sociability:['Riservato','Socievole'],
  competitiveness:['Poco incline alla competizione','Molto competitivo'],
  discipline:['Spontaneo','Metodico'],
  empathy:['Distaccato','Attento agli stati d’animo altrui'],
  assertiveness:['Accomodante','Diretto nell’esprimersi'],
  patience:['Impaziente','Paziente'],
};

export function positionDescription(index, value) {
  const axis = ideologyAxes[index];
  if (!Number.isFinite(value) || Math.abs(value) > 100) return 'Valore da correggere';
  if (!value) return 'Posizione intermedia';
  const intensity = Math.abs(value) >= 70 ? 'Forte preferenza' : Math.abs(value) >= 35 ? 'Preferenza' : 'Lieve preferenza';
  return intensity + ' · ' + axis[value < 0 ? 2 : 3];
}

export function italianDate(iso) {
  if (!iso) return 'Seleziona data';
  const [year,month,day] = iso.split('-');
  return day + '/' + month + '/' + year;
}

export function isSelectableDate(value, {minimum,maximum}) {
  try {
    dateDay(value);
    return value >= minimum && value <= maximum;
  } catch {
    return false;
  }
}

export function birthBounds(reference) {
  const year = Number(reference.slice(0,4));
  function lastBirthDateAtLeast(age) {
    const candidate = addCalendarYears(reference,-age);
    // On February 29 an anniversary on March 1 still lies ahead.
    return ageOn(candidate,reference) < age ? addDays(candidate,-1) : candidate;
  }
  return {
    minimum:year > 66 ? addDays(lastBirthDateAtLeast(66),1) : '0001-01-01',
    maximum:year > 18 ? lastBirthDateAtLeast(18) : '',
  };
}

export const numeric = value => String(value ?? '').trim() === '' ? NaN : Number(String(value).replace(',','.'));

export function euroCents(value) {
  const match = /^(\d+)(?:[,.](\d{1,2}))?$/.exec(String(value ?? '').trim());
  if (!match) return NaN;
  const cents = Number(match[1] + (match[2] ?? '').padEnd(2,'0'));
  return Number.isSafeInteger(cents) ? cents : NaN;
}

export function personalInput(draft) {
  const convert = (entry, keys, parse = numeric) => Object.fromEntries(Object.entries(entry).flatMap(([key,value]) =>
    keys.includes(key) ? value === '' && key === 'hoursPerWeek' ? [] : [[key,parse(value)]] : [[key,value]]));
  return {...draft,
    periods:draft.periods.map(period => convert(period,['hoursPerWeek','plannedMonths'])),
    financeInputs:{
      housing:draft.financeInputs.housing,
      support:draft.financeInputs.support.map(entry => convert(entry,['monthlyCents'],euroCents)),
      loans:draft.financeInputs.loans.map(entry => convert(convert(entry,['principalCents','installmentCents'],euroCents),['termMonths'])),
    },
    personality:Object.fromEntries(Object.entries(draft.personality).map(([id,value]) => [id,numeric(value)])),
    ideology:{positions:draft.ideology.positions.map(numeric),priorities:draft.ideology.priorities.map(numeric)},
  };
}

export function rebuildCreatorSchool(draft, previous, school, referenceDate, homeEdited, originalHomeStart = previous?.adulthood) {
  const {housing} = draft.financeInputs;
  const firstHome = {id:'home:initial',type:'family',startDate:school.adulthood,endDate:referenceDate};
  const pristine = !homeEdited && housing.length === 1 && housing[0].id === firstHome.id &&
    housing[0].type === firstHome.type && housing[0].startDate === originalHomeStart && housing[0].endDate === referenceDate;
  return {draft:{...draft,periods:[...school.periods,...draft.periods.filter(period => !period.periodId.startsWith('base:'))],
    financeInputs:{...draft.financeInputs,housing:!previous && !housing.length ? [firstHome] : housing}},
  proposedHome:pristine && originalHomeStart !== school.adulthood ? firstHome : null};
}
