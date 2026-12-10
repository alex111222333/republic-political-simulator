import React, {useEffect, useRef, useState} from 'react';
import {AccessibilityInfo, BackHandler, findNodeHandle, KeyboardAvoidingView, Platform, ScrollView, Text, View} from 'react-native';
import {Action, Body, Choices, Disclosure, euro, Field, Heading, Picker, presetLabel, traitLabels, ui} from './ui';
import {CharacterSummary, PeriodList} from './profile';
import {CreatorSlider, DateField} from './creatorControls';
import {birthBounds, euroCents, ideologyAxes, isSelectableDate, italianDate, numeric, personalInput, positionDescription, rebuildCreatorSchool, traitPoles} from './creatorInput.mjs';
import {diagnosticMessage, diagnosticStep} from './creatorFeedback.mjs';
import {ageOn} from '../simulation/dates.mjs';

const STEPS = ['Identità','Biografia','Personalità','Ideologia','Riepilogo','Ingresso in politica'];
const HOUSING = [{id:'family',label:'In famiglia'},{id:'shared',label:'Condivisa'},{id:'independent',label:'Indipendente'}];
const SUPPORT = [{id:'family',label:'Sostegno familiare'},{id:'scholarship',label:'Borsa di studio'},{id:'unemployment',label:'Sussidio'}];
const CATEGORIES = [{id:'work',label:'Lavoro'},{id:'education',label:'Formazione'},{id:'preparation',label:'Preparazione'},
  {id:'political',label:'Attivismo'},{id:'inactivity',label:'Inattività'}];
const STAGES = {core:'Titolo',mastersDegree:'Magistrale',master:'Master',doctorate:'Dottorato',
  course:'Corso',selfStudy:'Studio autonomo',qualification:'Abilitazione'};
const errorText = 'Il motore non ha potuto convalidare i dati inseriti. Controlla la bozza e riprova.';
const technicalError = 'Non è stato possibile completare il controllo. Riprova: la bozza è ancora disponibile.';
const options = entries => Object.entries(entries).map(([id,label]) => ({id,label}));
const yesNo = [{id:true,label:'Sì'},{id:false,label:'No'}];

function newDraft(places) {
  const id = places.find(place => place.level === 'national')?.id ?? places[0].id;
  return {identity:{name:'',birthDate:'',birthplaceId:id,residenceId:id}, periods:[],
    financeInputs:{housing:[],support:[],loans:[]},
    personality:Object.fromEntries(Object.keys(traitLabels).map(key => [key,'50'])),
    ideology:{positions:Array(7).fill('0'),priorities:Array(7).fill('0')}};
}

function Dates({value, update, bounds, context, single = false, error}) {
  return single ? <DateField label={context + " · Data"} value={value.date} onChange={date => update({date})} bounds={bounds} error={error}/> : <>
    <DateField label={context + " · Inizio"} value={value.startDate} onChange={startDate => update({startDate})} bounds={bounds} error={error}/>
    <DateField label={context + " · Fine"} value={value.endDate} onChange={endDate => update({endDate})} bounds={bounds}/>
  </>;
}

function InlineErrors({errors}) {
  return errors.map((message,index) => <Body key={index} style={ui.error}>{message}</Body>);
}

function PeriodEditor({period, update, remove, catalogs, bounds, errors, guided}) {
  const {category,stage} = period;
  const title = CATEGORIES.find(type => type.id === category)?.label;
  const education = category === 'education' || category === 'preparation';
  const formationOptions = Object.values(catalogs.education).filter(item =>
    category === 'education' && stage === 'core' || item.level === 'degree');
  return <View style={ui.card}>
    <Heading small>{title}</Heading>
    <Dates value={period} update={update} bounds={bounds} context={title} error={errors.find(item => item.field === 'periods.dates')?.message}/>
    <InlineErrors errors={errors.filter(item => item.field !== 'periods.dates').map(item => item.message)}/>
    {category === 'work' && <Picker label="Professione" options={Object.values(catalogs.professions)} value={period.professionId}
      onChange={professionId => update({professionId})}/>}
    {education && <Picker label="Percorso o materia" options={formationOptions} value={period.educationId}
      onChange={educationId => update({educationId})}/>}
    {category === 'preparation' && <Choices label="Attività documentata" options={options({selfPractice:'Pratica autonoma',research:'Ricerca'})}
      value={period.practiceType} onChange={practiceType => update({practiceType})}/>}
    {category === 'education' && <>
      <Picker label="Tipo di formazione" options={options(STAGES)} value={stage} onChange={next => {
        const {plannedMonths,qualificationFor,...rest} = period;
        update({...rest,stage:next,...(['course','selfStudy'].includes(next) && {plannedMonths:'6'}),
          ...(next === 'qualification' && {qualificationFor:'lawyer'})},true);
      }}/>
      <Choices label="Titolo completato" options={yesNo} value={period.completed} onChange={completed => update({completed})}/>
      {['course','selfStudy'].includes(stage) && <Field label="Durata prevista in mesi" numeric value={period.plannedMonths}
        onChangeText={plannedMonths => update({plannedMonths})}/>}
      {stage === 'qualification' && <Picker label="Professione abilitata"
        options={Object.keys(catalogs.qualifications).filter(id => !catalogs.qualifications[id].course && catalogs.qualifications[id].months > 0)
          .map(id => catalogs.professions[id])}
        value={period.qualificationFor} onChange={qualificationFor => update({qualificationFor})}/>}
    </>}
    {category === 'political' && <Choices label="Attività" options={options({general:'Attivismo generico',union:'Attività sindacale'})}
      value={period.activityType} onChange={activityType => update({activityType})}/>}
    {category !== 'inactivity' && (guided && !errors.length ?
      <Disclosure label="Ore e visibilità"><WorkDetails period={period} update={update}/></Disclosure> :
      <WorkDetails period={period} update={update}/>)}
    <Action label="Rimuovi periodo" accessibilityLabel={"Rimuovi periodo di " + title.toLowerCase()} onPress={remove}/>
  </View>;
}

function WorkDetails({period,update}) {
  return <>
    <Field label="Ore settimanali" numeric value={period.hoursPerWeek}
      hint={period.category === 'preparation' ? 'Inserisci le ore effettive.' : 'Lascia vuoto per il valore previsto dal catalogo.'}
      onChangeText={hoursPerWeek => update({hoursPerWeek})}/>
    {['work','education'].includes(period.category) && <Choices label="Pubblica questo periodo quando ammesso" options={yesNo}
      value={Boolean(period.published)} onChange={published => update({published})}/>}
  </>;
}

function EuroField({label,value,onChangeText}) {
  const formatError = value !== '' && !Number.isSafeInteger(euroCents(value));
  return <>
    <Field label={label} numeric inputMode="decimal" value={value} onChangeText={onChangeText}/>
    {formatError && <Body style={ui.error}>Inserisci un importo in euro con al massimo due decimali, per esempio 125,50.</Body>}
  </>;
}

function FinanceInput({name, entry, update, remove, bounds, errors}) {
  const loan = name === 'loans';
  const title = {housing:'Abitazione',support:'Sostegno',loans:'Prestito biografico'}[name];
  return <View style={ui.card}>
    <Heading small>{title}</Heading>
    {!loan && <Choices label="Tipo" options={name === 'housing' ? HOUSING : SUPPORT} value={entry.type}
      onChange={type => update({type})}/>}
    <Dates value={entry} update={update} single={loan} bounds={bounds} context={title}/>
    <InlineErrors errors={errors.map(item => item.message)}/>
    {name === 'support' && <EuroField label="Importo mensile (€)" value={entry.monthlyCents}
      onChangeText={monthlyCents => update({monthlyCents})}/>}
    {loan && <>
      <Field label="Creditore sintetico" value={entry.creditor} onChangeText={creditor => update({creditor})}/>
      <EuroField label="Capitale (€)" value={entry.principalCents} onChangeText={principalCents => update({principalCents})}/>
      <EuroField label="Rata mensile (€)" value={entry.installmentCents} onChangeText={installmentCents => update({installmentCents})}/>
      <Field label="Durata in mesi" numeric inputMode="numeric" value={entry.termMonths} onChangeText={termMonths => update({termMonths})}/>
    </>}
    <Action label="Rimuovi voce" accessibilityLabel={"Rimuovi " + title.toLowerCase()} onPress={remove}/>
  </View>;
}

function Biography({draft, update, school, rebuildSchool, catalogs, referenceDate, nextId, errors, proposedHome, handleHome, homeEdited}) {
  const [category,setCategory] = useState('work');
  const [advanced,setAdvanced] = useState(false);
  const hasAdvancedError = errors.some(item => item.field.startsWith('financeInputs.loans') || item.field.startsWith('financeInputs.support') ||
    item.entryId && draft.periods.some(p => p.periodId === item.entryId && p.category !== 'work'));
  useEffect(() => {
    if (hasAdvancedError) setAdvanced(true);
  },[hasAdvancedError]);
  const showAdvanced = advanced;
  const editablePeriods = draft.periods.filter(period => !period.periodId.startsWith('base:'));
  const schoolPeriods = draft.periods.filter(period => period.periodId.startsWith('base:'));
  const defaultDates = {startDate:school.adulthood,endDate:referenceDate};
  function addPeriod(type) {
    const defaults = {
      work:{professionId:'worker',hoursPerWeek:''},
      education:{educationId:'economics',stage:'core',completed:true,hoursPerWeek:''},
      preparation:{educationId:'economics',practiceType:'selfPractice',hoursPerWeek:'5'},
      political:{practiceId:'activist',activityType:'general',organizationId:null,historicalRoleId:null,hoursPerWeek:''},
      inactivity:{},
    };
    update({...draft,periods:[...draft.periods,{periodId:nextId(),category:type,...defaultDates,...defaults[type]}]});
  }
  function changePeriod(periodId, changes, replace) {
    update({...draft,periods:draft.periods.map(period => period.periodId === periodId ? replace ? changes : {...period,...changes} : period)});
  }
  function setFinancial(name, entries) {
    if (name === 'housing') homeEdited();
    update({...draft,financeInputs:{...draft.financeInputs,[name]:entries}});
  }
  function addFinancial(name) {
    const defaults = {
      housing:{type:'family',...defaultDates},
      support:{type:'family',...defaultDates,monthlyCents:'600'},
      loans:{date:school.adulthood,creditor:'',principalCents:'',installmentCents:'',termMonths:''},
    };
    setFinancial(name,[...draft.financeInputs[name],{id:nextId(),...defaults[name]}]);
  }
  const diploma = schoolPeriods.find(period => period.periodId === 'base:diploma')?.educationId ?? 'none';
  const firstWork = editablePeriods.find(p => p.category === 'work');
  const renderPeriod = period => <PeriodEditor key={period.periodId} period={period} catalogs={catalogs}
    guided={period === firstWork}
    bounds={{minimum:period.category === 'education' ? school.schoolingAge : school.adulthood,maximum:referenceDate}}
    errors={errors.filter(item => item.entryId === period.periodId || item.relatedEntryId === period.periodId)}
    update={(changes,replace) => changePeriod(period.periodId,changes,replace)}
    remove={() => update({...draft,periods:draft.periods.filter(p => p.periodId !== period.periodId)})}/>;
  const renderFinance = name => <>
    {draft.financeInputs[name].map(entry => <FinanceInput key={entry.id} name={name} entry={entry}
      bounds={{minimum:school.adulthood,maximum:referenceDate}} errors={errors.filter(item => item.entryId === entry.id)}
      update={changes => setFinancial(name,draft.financeInputs[name].map(item => item.id === entry.id ? {...item,...changes} : item))}
      remove={() => setFinancial(name,draft.financeInputs[name].filter(item => item.id !== entry.id))}/>)}
    <Action label={{housing:'Aggiungi abitazione',support:'Aggiungi sostegno',loans:'Aggiungi prestito'}[name]} onPress={() => addFinancial(name)}/>
  </>;
  return <>
    <Heading small>Istruzione</Heading>
    <Picker label="Percorso scolastico" options={[{id:'none',label:'Licenza media'},...Object.values(catalogs.education).filter(e => e.level === 'diploma')]}
      value={diploma} onChange={id => rebuildSchool(id === 'none' ? null : id)}/>
    <Disclosure label="Periodi scolastici ricostruiti"><PeriodList periods={schoolPeriods} catalogs={catalogs} dateLabel={italianDate}/></Disclosure>
    <Heading small>Impiego</Heading>
    {firstWork ? renderPeriod(firstWork) : <>
      <Body muted>Se non hai un impiego, controlla comunque come copri le spese di abitazione.</Body>
      {school.adulthood === referenceDate ? <Body muted>Alla data dello scenario hai appena compiuto 18 anni.</Body> :
        <Action label="Aggiungi un impiego" onPress={() => addPeriod('work')}/>}
    </>}
    <Heading small>Abitazione</Heading>
    {proposedHome && <View style={ui.card}>
      <Body>La data di nascita è cambiata. Vuoi riallineare l’abitazione predefinita al diciottesimo compleanno ({italianDate(proposedHome.startDate)})?</Body>
      <View style={ui.row}><Action label="Riallinea" onPress={() => handleHome(true)}/>
        <Action label="Mantieni le date" onPress={() => handleHome(false)}/></View>
    </View>}
    {renderFinance('housing')}
    <Action label={showAdvanced ? 'Chiudi biografia avanzata' : 'Apri biografia avanzata'}
      onPress={() => setAdvanced(!showAdvanced)}/>
    {showAdvanced && <>
      {editablePeriods.filter(period => period !== firstWork).map(renderPeriod)}
      <Choices label="Tipo di periodo aggiuntivo" options={CATEGORIES} value={category} onChange={setCategory}/>
      {category === 'education' || school.adulthood < referenceDate
        ? <Action label="Aggiungi periodo" onPress={() => addPeriod(category)}/>
        : <Body muted>Non è ancora trascorso un periodo dopo il diciottesimo compleanno.</Body>}
      <Heading small>Sostegni e prestiti</Heading>
      <Body muted>Aggiungili se fanno parte della biografia. Usa importi in euro con al massimo due decimali.</Body>
      {renderFinance('support')}
      {renderFinance('loans')}
    </>}
  </>;
}

function Ideology({draft,update,errors}) {
  const [active,setActive] = useState(0);
  const index = errors.find(item => /ideology\.(positions|priorities)\.[0-6]$/.test(item.field))?.field.at(-1);
  useEffect(() => {
    if (index !== undefined) setActive(Number(index));
  },[index]);
  const selected = active;
  const [negative,positive] = ideologyAxes[selected];
  const edit = (key,value) => update({...draft,ideology:{...draft.ideology,
    [key]:draft.ideology[key].map((current,i) => i === selected ? value : current)}});
  return <>
    <Picker label="Orientamento" options={ideologyAxes.map(([a,b],id) => ({id,label:a+' / '+b}))}
      value={selected} onChange={setActive}/>
    <CreatorSlider label="Posizione" minimum={-100} value={draft.ideology.positions[selected]}
      poles={[negative,positive]} description={positionDescription(selected,numeric(draft.ideology.positions[selected]))}
      onChange={value => {setActive(selected);edit('positions',value);}}
      error={errors.find(item => item.field === 'ideology.positions.'+selected)?.message}/>
    <CreatorSlider label="Priorità" value={draft.ideology.priorities[selected]}
      poles={['Nessuna priorità','Priorità massima']} onChange={value => {setActive(selected);edit('priorities',value);}}
      error={errors.find(item => item.field === 'ideology.priorities.'+selected)?.message}/>
  </>;
}

export default function Setup({setup, readSchool, readSummary, confirm, exit}) {
  const [step,setStep] = useState(0);
  const [draft,setDraft] = useState(() => newDraft(setup.places));
  const [school,setSchool] = useState(null);
  const [entry,setEntry] = useState({partyId:'',role:'',name:'',budget:String(setup.founding.budget.defaultValue),presetId:'leaderistic'});
  const [summary,setSummary] = useState(null);
  const [error,setError] = useState('');
  const [diagnostics,setDiagnostics] = useState([]);
  const [pending,setPending] = useState(false);
  const [returnToSummary,setReturnToSummary] = useState(false);
  const [proposedHome,setProposedHome] = useState(null);
  const editingRevision = useRef(0);
  const nextId = useRef(1);
  const confirming = useRef(false);
  const scroll = useRef(null);
  const errorHeader = useRef(null);
  const initialHomeStart = useRef(null);
  const homeChanged = useRef(false);
  const {catalogs, referenceDate} = setup;
  const birthRange = birthBounds(referenceDate);
  const birthDate = draft.identity.birthDate;
  const age = isSelectableDate(birthDate,birthRange) ? ageOn(birthDate,referenceDate) : null;

  function clearFeedback() {setError('');setDiagnostics([]);}
  function update(next) {
    editingRevision.current++;
    setDraft(next);
    setSummary(null);
    clearFeedback();
  }
  function move(next) {
    clearFeedback();
    setStep(next);
    scroll.current?.scrollTo({y:0,animated:false});
  }
  function failure(response,target) {
    const details = response?.diagnostics ?? [];
    const relevant = details.map(diagnosticStep).find(value => value !== null);
    move(relevant ?? target);
    setDiagnostics(details);
    if (!details.length) setError(response ? errorText : technicalError);
  }
  useEffect(() => {
    if (!error && !diagnostics.length) return undefined;
    const frame = requestAnimationFrame(() => {
      const tag = findNodeHandle(errorHeader.current);
      if (tag) AccessibilityInfo.setAccessibilityFocus(tag);
    });
    return () => cancelAnimationFrame(frame);
  },[error,diagnostics]);
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress',() => {
      if (confirming.current) return true;
      if (step === 0) exit();
      else move(step - 1);
      return true;
    });
    return () => listener.remove();
  },[step,exit]);

  function rebuildSchool(diploma) {
    let response;
    try { response = readSchool(draft.identity,diploma); } catch { failure(null,step);return null; }
    if (response.status !== 'allowed') {failure(response,step);return null;}
    const value = response.value;
    const result = rebuildCreatorSchool(draft,school,value,referenceDate,homeChanged.current,initialHomeStart.current);
    if (!school && !draft.financeInputs.housing.length) initialHomeStart.current = value.adulthood;
    setSchool(value);
    if (school?.adulthood !== value.adulthood) setProposedHome(result.proposedHome);
    update(result.draft);
    return {draft:result.draft,birthChanged:Boolean(school && school.adulthood !== value.adulthood)};
  }
  function handleHome(accept) {
    if (accept) {
      initialHomeStart.current = proposedHome.startDate;
      update({...draft,financeInputs:{...draft.financeInputs,housing:draft.financeInputs.housing.map(item =>
        item.id === proposedHome.id ? proposedHome : item)}});
    }
    setProposedHome(null);
  }
  function calculateSummary(next) {
    const revision = editingRevision.current;
    let response;
    try { response = readSummary(personalInput(next)); } catch {
      setSummary(null);failure(null,step);return;
    }
    if (revision !== editingRevision.current) return;
    if (response.status !== 'allowed') {setSummary(null);failure(response,step);return;}
    setSummary({revision,value:response.value});
    setReturnToSummary(false);
    move(4);
  }
  function continueSetup() {
    let next = draft;
    let birthChanged = false;
    if (step === 0) {
      const diploma = draft.periods.find(p => p.periodId === 'base:diploma')?.educationId;
      const result = rebuildSchool(diploma ?? null);
      if (!result) return;
      ({draft:next,birthChanged} = result);
    }
    if (step === 3 || (returnToSummary && step < 4)) return calculateSummary(next);
    if (birthChanged) {
      // Work and housing are revalidated together after an identity edit.
      try {
        const response = readSummary(personalInput(next));
        if (response.diagnostics?.some(issue => diagnosticStep(issue) === 1)) return failure(response,1);
      } catch {return failure(null,1);}
    }
    move(step + 1);
  }
  const errors = diagnostics.map(item => ({...item,message:diagnosticMessage(item,italianDate,euro)}));
  const fieldError = field => errors.find(item => item.field === field)?.message;
  const atStep = errors.filter(item => diagnosticStep(item) === step || diagnosticStep(item) === null);
  const founding = entry.partyId === setup.founding.partyId;
  const roles = founding ? setup.founding.roles : setup.parties.find(party => party.partyId === entry.partyId)?.roles ?? [];
  const validSummary = summary?.revision === editingRevision.current ? summary.value : null;
  function start() {
    if (confirming.current || !validSummary || !entry.role) return;
    confirming.current = true;
    setPending(true);
    const fullDraft = {...personalInput(draft),player:{partyId:entry.partyId,role:entry.role},
      ...(founding && {founding:{name:entry.name,budget:numeric(entry.budget),presetId:entry.presetId}})};
    try {
      const response = confirm(fullDraft);
      if (response.status !== 'allowed') failure(response,5);
    } catch {
      failure(null,5);
    } finally {
      confirming.current = false;
      setPending(false);
    }
  }

  return <KeyboardAvoidingView style={ui.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
    <View style={ui.header}><Body muted>Passaggio {step + 1} di 6</Body><Heading>{STEPS[step]}</Heading></View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={ui.page}>
      {(error || atStep.length > 0) && <Text ref={errorHeader} accessible accessibilityRole="alert"
        accessibilityLiveRegion="polite" style={ui.error}>{error || atStep.map(item => item.message).join('\n')}</Text>}
      {step === 0 && <>
        <Field label="Nome" value={draft.identity.name} onChangeText={name => update({...draft,identity:{...draft.identity,name}})}/>
        {fieldError('identity.name') && <Body style={ui.error}>{fieldError('identity.name')}</Body>}
        <DateField label="Data di nascita" value={birthDate} bounds={birthRange}
          error={fieldError('identity.birthDate')} onChange={date => update({...draft,identity:{...draft.identity,birthDate:date}})}/>
        <View style={[ui.row,ui.spread]}>
          <Body muted>Età all’inizio della partita</Body>
          <Text accessibilityLiveRegion="polite" style={ui.body}>{age === null ? '—' : `${age} anni`}</Text>
        </View>
        <Body muted>Data scenario {italianDate(referenceDate)}</Body>
        {Object.entries({birthplaceId:'Luogo di nascita',residenceId:'Residenza'}).map(([key,label]) =>
          <View key={key} style={ui.column}><Picker label={label} options={setup.places} value={draft.identity[key]}
            onChange={value => update({...draft,identity:{...draft.identity,[key]:value}})}/>
            {fieldError('identity.'+key) && <Body style={ui.error}>{fieldError('identity.'+key)}</Body>}</View>)}
        <Body muted>I luoghi appartengono allo scenario sintetico.</Body>
      </>}
      {step === 1 && <Biography draft={draft} update={update} school={school} rebuildSchool={rebuildSchool}
        catalogs={catalogs} referenceDate={referenceDate} nextId={() => 'draft:' + nextId.current++}
        errors={atStep} proposedHome={proposedHome} handleHome={handleHome}
        homeEdited={() => {homeChanged.current=true;setProposedHome(null);}}/>}
      {step === 2 && Object.entries(traitLabels).map(([id,label]) =>
        <CreatorSlider key={id} label={label} value={draft.personality[id]} poles={traitPoles[id]}
          error={fieldError('personality.'+id)} onChange={value => update({...draft,personality:{...draft.personality,[id]:value}})}/>)}
      {step === 3 && <Ideology draft={draft} update={update} errors={atStep}/>}
      {step === 4 && validSummary && <CharacterSummary summary={validSummary} catalogs={catalogs} dateLabel={italianDate}
        edit={index => {setReturnToSummary(true);move(index);}}/>}
      {step === 4 && !validSummary && <Action label="Ricalcola riepilogo" onPress={() => calculateSummary(draft)}/>}
      {step === 5 && <>
        <Picker label="Ingresso in politica" value={entry.partyId} onChange={partyId => {
          setEntry({...entry,partyId,role:''});clearFeedback();
        }} options={[...setup.parties.map(({partyId:id,label}) => ({id,label})),{id:setup.founding.partyId,label:'Fonda un partito'}]}/>
        {founding && <>
          <Field label="Nome del partito" value={entry.name} onChangeText={name => {setEntry({...entry,name});clearFeedback();}}/>
          <Field label="Capitale del partito in EUR" value={entry.budget} numeric onChangeText={budget => {setEntry({...entry,budget});clearFeedback();}}
            hint={euro(setup.founding.budget.minimum) + ' – ' + euro(setup.founding.budget.maximum)}/>
          <Picker label="Statuto" options={setup.founding.presets.map(id => ({id,label:presetLabel(id)}))}
            value={entry.presetId} onChange={presetId => {setEntry({...entry,presetId});clearFeedback();}}/>
        </>}
        {roles.length > 0 && <Choices label="Ruolo iniziale" options={roles} value={entry.role} onChange={role => {setEntry({...entry,role});clearFeedback();}}/>}
      </>}
      <View style={ui.row}>
        <Action label="Indietro" onPress={() => step === 0 ? exit() : move(step - 1)} disabled={pending}/>
        {step < 5
          ? <Action label={returnToSummary && step < 4 ? "Torna al riepilogo" : "Continua"} onPress={continueSetup} disabled={step === 4 && !validSummary}/>
          : <Action label={pending ? 'Creazione…' : 'Inizia la sessione'} onPress={start} disabled={pending || !entry.role || !validSummary}/>}
      </View>
    </ScrollView>
  </KeyboardAvoidingView>;
}
