const messages = {
  INVALID_NAME:'Inserisci il nome del personaggio.',
  INVALID_BIRTH_DATE:'Seleziona giorno, mese e anno.',
  INVALID_AGE:'Alla data dello scenario il personaggio deve avere tra 18 e 65 anni.',
  INVALID_PLACE:'Scegli un luogo dal catalogo dello scenario.',
  INVALID_PERIOD:'Controlla date e tipo del periodo.',
  INVALID_INTERVAL:'La fine deve seguire l’inizio e non superare la data dello scenario.',
  PERIOD_BEFORE_MINIMUM_AGE:'Controlla l’età iniziale del periodo: formazione dagli 11 anni, altri periodi dai 18.',
  INVALID_HOURS:'Inserisci un orario valido tra 0 e 70 ore a settimana.',
  INACTIVE_PRACTICE:'Per questa voce l’orario deve essere zero.',
  MISSING_PREPARATION_HOURS:'Inserisci le ore effettive di preparazione.',
  WEEKLY_HOURS_EXCEEDED:'Riduci le ore o separa i periodi sovrapposti: il totale settimanale supera le 70 ore.',
  OVERLAPPING_FULL_TIME_JOBS:'Separa i due impieghi a tempo pieno o correggi gli orari.',
  DUPLICATE_PRACTICE:'Rimuovi il periodo duplicato o modifica le sue date.',
  PREREQUISITE_NOT_MET:'Completa i requisiti del periodo o scegli un percorso o una professione compatibile.',
  INCOMPLETE_TITLE:'Verifica la durata richiesta o indica che il titolo non è completato.',
  MISSING_BASIC_EDUCATION:'Ricostruisci l’istruzione di base nella sezione Istruzione.',
  INVALID_EDUCATION:'Scegli un percorso scolastico o formativo valido.',
  INVALID_TRAINING_SUBJECT:'Scegli una materia ammessa per il percorso selezionato.',
  INVALID_TRAINING_DURATION:'Verifica la durata del percorso in mesi.',
  COURSE_TOO_LONG:'Verifica la durata massima e le date del corso.',
  INVALID_QUALIFICATION:'Verifica professione abilitata e percorso formativo.',
  INVALID_PROFESSION:'Scegli una professione dal catalogo.',
  INVALID_VISIBILITY:'Verifica la scelta di pubblicazione del periodo.',
  INVALID_HISTORY_REFERENCE:'Controlla i riferimenti storici del periodo.',
  UNDOCUMENTED_POLITICAL_HISTORY:'Seleziona un’attività compatibile con le evidenze disponibili.',
  INVALID_ECONOMIC_INPUT:'Inserisci almeno un periodo abitativo e controlla le voci economiche.',
  INVALID_ECONOMIC_ENTRY:'Controlla le voci economiche duplicate o incomplete.',
  INVALID_ECONOMIC_PERIOD:'Verifica tipo, importo e date della voce economica. I periodi partono dai 18 anni.',
  INVALID_ECONOMIC_DATE:'Controlla le date delle voci economiche.',
  HOUSING_COVERAGE:'Serve esattamente un’abitazione per ogni data, senza lacune o sovrapposizioni.',
  INVALID_LOAN:'Controlla data, creditore, importo, rata e durata del prestito.',
  LOAN_NOT_AFFORDABLE:'Il prestito supera quanto sostenibile con il reddito del periodo. Verifica capitale e rata.',
  UNCOVERED_REPAYMENT:'Le risorse del periodo non coprono la rata. Rivedi il piano di rimborso.',
  SUPPORT_INELIGIBLE:'Verifica il tipo di sostegno, la sua durata e la situazione del periodo.',
  UNEMPLOYMENT_SUPPORT_LIMIT:'Verifica la durata del sussidio nel periodo indicato.',
  UNCOVERED_LIVING_COST:'Le entrate non coprono le spese del periodo. Rivedi impiego, abitazione e sostegni.',
  MONEY_OUT_OF_RANGE:'Controlla gli importi inseriti.',
  INVALID_PERSONALITY:'Verifica i dieci valori della personalità.',
  INVALID_IDEOLOGY:'Verifica posizione e priorità dei sette orientamenti.',
  OUT_OF_RANGE:'Inserisci un valore compreso nell’intervallo indicato.',
  INVALID_PARTY:'Scegli un partito dal catalogo iniziale.',
  UNAVAILABLE_ROLE:'Scegli uno dei ruoli iniziali disponibili.',
  INVALID_PARTY_NAME:'Inserisci il nome del partito.',
  INVALID_BUDGET:'Controlla l’intervallo previsto per il capitale iniziale.',
  INVALID_PRESET:'Scegli uno statuto dal catalogo.',
  INVALID_STATUTE:'Verifica le impostazioni dello statuto.',
};

export function diagnosticStep({field}) {
  if (field.startsWith('identity')) return 0;
  if (field.startsWith('periods') || field.startsWith('financeInputs')) return 1;
  if (field.startsWith('personality')) return 2;
  if (field.startsWith('ideology')) return 3;
  if (field.startsWith('player') || field.startsWith('founding')) return 5;
  return null;
}

export function diagnosticMessage(value,formatDate,formatMoney) {
  const {code,startDate,endDate,date,shortfallCents} = value;
  const period = date ? formatDate(date) : [startDate,endDate].filter(Boolean).map(formatDate).join(' → ');
  return (messages[code] ?? 'Controlla i dati di questa sezione e riprova.') +
    (period ? ' Periodo: ' + period + '.' : '') +
    (shortfallCents !== undefined ? ' Mancano ' + formatMoney(shortfallCents,true) + '.' : '');
}
