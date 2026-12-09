import React, {useEffect, useRef, useState} from 'react';
import {BackHandler, KeyboardAvoidingView, Platform, ScrollView, View} from 'react-native';
import {Action, axes, Body, Choices, Disclosure, euro, Field, Heading, Picker, presetLabel, traitLabels, ui} from './ui';
import {CharacterSummary, PeriodList} from './profile';

const STEPS = ['Identità','Biografia','Personalità','Ideologia','Riepilogo','Ingresso in politica'];
const HOUSING = [{id:'family',label:'In famiglia'},{id:'shared',label:'Condivisa'},{id:'independent',label:'Indipendente'}];
const SUPPORT = [{id:'family',label:'Sostegno familiare'},{id:'scholarship',label:'Borsa di studio'},{id:'unemployment',label:'Sussidio'}];
const CATEGORIES = [{id:'work',label:'Lavoro'},{id:'education',label:'Formazione'},{id:'preparation',label:'Preparazione'},
  {id:'political',label:'Attivismo'},{id:'inactivity',label:'Inattività'}];
const STAGES = {core:'Titolo',mastersDegree:'Magistrale',master:'Master',doctorate:'Dottorato',
  course:'Corso',selfStudy:'Studio autonomo',qualification:'Abilitazione'};
const errorText = 'Il motore non ha potuto convalidare i dati inseriti. Controlla la bozza e riprova.';
const numeric = value => String(value ?? '').trim() === '' ? NaN : Number(String(value).replace(',','.'));
const options = entries => Object.entries(entries).map(([id,label]) => ({id,label}));
const yesNo = [{id:true,label:'Sì'},{id:false,label:'No'}];

function newDraft(places) {
  const id = places.find(place => place.level === 'national')?.id ?? places[0].id;
  return {identity:{name:'',birthDate:'',birthplaceId:id,residenceId:id}, periods:[],
    financeInputs:{housing:[],support:[],loans:[]},
    personality:Object.fromEntries(Object.keys(traitLabels).map(key => [key,'50'])),
    ideology:{positions:Array(7).fill('0'),priorities:Array(7).fill('0')}};
}

function personalInput(draft) {
  const convert = (entry, keys) => Object.fromEntries(Object.entries(entry).flatMap(([key,value]) =>
    keys.includes(key) ? value === '' && key === 'hoursPerWeek' ? [] : [[key,numeric(value)]] : [[key,value]]));
  return {...draft,
    periods:draft.periods.map(period => convert(period,['hoursPerWeek','plannedMonths'])),
    financeInputs:{
      housing:draft.financeInputs.housing,
      support:draft.financeInputs.support.map(entry => convert(entry,['monthlyCents'])),
      loans:draft.financeInputs.loans.map(entry => convert(entry,['principalCents','installmentCents','termMonths'])),
    },
    personality:Object.fromEntries(Object.entries(draft.personality).map(([id,value]) => [id,numeric(value)])),
    ideology:{positions:draft.ideology.positions.map(numeric),priorities:draft.ideology.priorities.map(numeric)},
  };
}

function Dates({value, update, single = false}) {
  return single ? <Field label="Data (AAAA-MM-GG)" value={value.date} onChangeText={date => update({date})}/> : <>
    <Field label="Inizio (AAAA-MM-GG)" value={value.startDate} onChangeText={startDate => update({startDate})}/>
    <Field label="Fine (AAAA-MM-GG)" value={value.endDate} onChangeText={endDate => update({endDate})}/>
  </>;
}

function PeriodEditor({period, update, remove, catalogs}) {
  const {category,stage} = period;
  const education = category === 'education' || category === 'preparation';
  const formationOptions = Object.values(catalogs.education).filter(item =>
    category === 'education' && stage === 'core' || item.level === 'degree');
  return <View style={ui.card}>
    <Heading small>{CATEGORIES.find(type => type.id === category)?.label}</Heading>
    <Dates value={period} update={update}/>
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
    {category !== 'inactivity' && <Field label="Ore settimanali" numeric value={period.hoursPerWeek}
      hint={category === 'preparation' ? 'Inserisci le ore effettive.' : 'Lascia vuoto per il valore previsto dal catalogo.'}
      onChangeText={hoursPerWeek => update({hoursPerWeek})}/>}
    {['work','education'].includes(category) && <Choices label="Pubblica questo periodo quando ammesso" options={yesNo}
      value={Boolean(period.published)} onChange={published => update({published})}/>}
    <Action label="Rimuovi periodo" onPress={remove}/>
  </View>;
}

function FinanceInput({name, entry, update, remove}) {
  const loan = name === 'loans';
  return <View style={ui.card}>
    <Heading small>{{housing:'Abitazione',support:'Sostegno',loans:'Prestito biografico'}[name]}</Heading>
    {!loan && <Choices label="Tipo" options={name === 'housing' ? HOUSING : SUPPORT} value={entry.type}
      onChange={type => update({type})}/>}
    <Dates value={entry} update={update} single={loan}/>
    {name === 'support' && <Field label="Importo mensile in centesimi" numeric value={entry.monthlyCents}
      onChangeText={monthlyCents => update({monthlyCents})}/>}
    {loan && <>
      <Field label="Creditore sintetico" value={entry.creditor} onChangeText={creditor => update({creditor})}/>
      {Object.entries({principalCents:'Capitale in centesimi',installmentCents:'Rata mensile in centesimi',termMonths:'Durata in mesi'})
        .map(([key,label]) => <Field key={key} label={label} numeric value={entry[key]} onChangeText={value => update({[key]:value})}/>)}
    </>}
    <Action label="Rimuovi voce" onPress={remove}/>
  </View>;
}

function Biography({draft, update, school, rebuildSchool, catalogs, referenceDate, nextId}) {
  const [category,setCategory] = useState('work');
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
    update({...draft,financeInputs:{...draft.financeInputs,[name]:entries}});
  }
  function addFinancial(name) {
    const defaults = {
      housing:{type:'family',...defaultDates},
      support:{type:'family',...defaultDates,monthlyCents:'60000'},
      loans:{date:school.adulthood,creditor:'',principalCents:'',installmentCents:'',termMonths:''},
    };
    setFinancial(name,[...draft.financeInputs[name],{id:nextId(),...defaults[name]}]);
  }
  const diploma = schoolPeriods.find(period => period.periodId === 'base:diploma')?.educationId ?? 'none';
  return <>
    <Body muted>Le date e i requisiti professionali vengono verificati dal motore. I periodi economici iniziano dal diciottesimo compleanno.</Body>
    <Picker label="Percorso scolastico" options={[{id:'none',label:'Licenza media'},...Object.values(catalogs.education).filter(e => e.level === 'diploma')]}
      value={diploma} onChange={id => rebuildSchool(id === 'none' ? null : id)}/>
    <Disclosure label="Periodi scolastici ricostruiti"><PeriodList periods={schoolPeriods} catalogs={catalogs}/></Disclosure>
    <Action label="Aggiungi un impiego" onPress={() => addPeriod('work')}/>
    {editablePeriods.map(period => <PeriodEditor key={period.periodId} period={period} catalogs={catalogs}
      update={(changes,replace) => changePeriod(period.periodId,changes,replace)}
      remove={() => update({...draft,periods:draft.periods.filter(p => p.periodId !== period.periodId)})}/>)}
    <Disclosure label="Altri periodi biografici">
      <Choices label="Categoria" options={CATEGORIES} value={category} onChange={setCategory}/>
      <Action label="Aggiungi periodo" onPress={() => addPeriod(category)}/>
    </Disclosure>
    <Heading small>Abitazione e copertura delle spese</Heading>
    <Body muted>Inserisci sostegni o prestiti solo se fanno parte della tua biografia di scenario.</Body>
    {['housing','support','loans'].map(name => <View key={name} style={ui.column}>
      {draft.financeInputs[name].map(entry => <FinanceInput key={entry.id} name={name} entry={entry}
        update={changes => setFinancial(name,draft.financeInputs[name].map(item => item.id === entry.id ? {...item,...changes} : item))}
        remove={() => setFinancial(name,draft.financeInputs[name].filter(item => item.id !== entry.id))}/>)}
      <Action label={{housing:'Aggiungi abitazione',support:'Aggiungi sostegno',loans:'Aggiungi prestito'}[name]} onPress={() => addFinancial(name)}/>
    </View>)}
  </>;
}

export default function Setup({setup, readSchool, readSummary, confirm, exit}) {
  const [step,setStep] = useState(0);
  const [draft,setDraft] = useState(() => newDraft(setup.places));
  const [school,setSchool] = useState(null);
  const [entry,setEntry] = useState({partyId:'',role:'',name:'',budget:String(setup.founding.budget.defaultValue),presetId:'leaderistic'});
  const [summary,setSummary] = useState(null);
  const [error,setError] = useState('');
  const [pending,setPending] = useState(false);
  const editingRevision = useRef(0);
  const nextId = useRef(1);
  const confirming = useRef(false);
  const scroll = useRef(null);
  const {catalogs, referenceDate} = setup;

  function update(next) {
    editingRevision.current++;
    setDraft(next);
    setSummary(null);
    setError('');
  }
  function move(next) {
    setError('');
    setStep(next);
    scroll.current?.scrollTo({y:0,animated:false});
  }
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
    const response = readSchool(draft.identity,diploma);
    if (response.status !== 'allowed') {
      setError('Verifica nome, data di nascita e luoghi. L’età iniziale deve essere tra 18 e 65 anni.');
      return false;
    }
    const value = response.value;
    setSchool(value);
    const housing = draft.financeInputs.housing.length ? draft.financeInputs.housing :
      [{id:'home:initial',type:'family',startDate:value.adulthood,endDate:referenceDate}];
    update({...draft,periods:[...value.periods,...draft.periods.filter(period => !period.periodId.startsWith('base:'))],
      financeInputs:{...draft.financeInputs,housing}});
    return true;
  }
  function continueSetup() {
    if (step === 0) {
      const currentDiploma = draft.periods.find(p => p.periodId === 'base:diploma')?.educationId;
      if (!rebuildSchool(currentDiploma ?? null)) return;
    }
    if (step === 3) {
      const revision = editingRevision.current;
      const response = readSummary(personalInput(draft));
      if (revision !== editingRevision.current) return;
      setSummary(response.status === 'allowed' ? {revision,value:response.value} : null);
      move(4);
      if (response.status !== 'allowed') setError(errorText);
      return;
    }
    move(step + 1);
  }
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
      if (confirm(fullDraft).status !== 'allowed') setError(errorText);
    } finally {
      confirming.current = false;
      setPending(false);
    }
  }

  return <KeyboardAvoidingView style={ui.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
    <View style={ui.header}><Body muted>Passaggio {step + 1} di 6</Body><Heading>{STEPS[step]}</Heading></View>
    <ScrollView ref={scroll} keyboardShouldPersistTaps="handled" contentContainerStyle={ui.page}>
      {step === 0 && <>
        <Field label="Nome" value={draft.identity.name} onChangeText={name => update({...draft,identity:{...draft.identity,name}})}/>
        <Field label="Data di nascita (AAAA-MM-GG)" hint={'Data scenario ' + referenceDate} value={draft.identity.birthDate}
          onChangeText={birthDate => update({...draft,identity:{...draft.identity,birthDate}})}/>
        {Object.entries({birthplaceId:'Luogo di nascita',residenceId:'Residenza'}).map(([key,label]) =>
          <Picker key={key} label={label} options={setup.places} value={draft.identity[key]}
            onChange={value => update({...draft,identity:{...draft.identity,[key]:value}})}/>)}
        <Body muted>I luoghi appartengono allo scenario sintetico.</Body>
      </>}
      {step === 1 && <Biography draft={draft} update={update} school={school} rebuildSchool={rebuildSchool}
        catalogs={catalogs} referenceDate={referenceDate} nextId={() => 'draft:' + nextId.current++}/>}
      {step === 2 && Object.entries(traitLabels).map(([id,label]) =>
        <Field key={id} label={label + ' (0–100)'} numeric value={draft.personality[id]}
          onChangeText={value => update({...draft,personality:{...draft.personality,[id]:value}})}/>)}
      {step === 3 && axes.map((axis,index) => <View key={axis} style={ui.card}>
        <Heading small>{axis}</Heading>
        {Object.entries({positions:'Posizione (−100 a 100)',priorities:'Priorità (0–100)'}).map(([key,label]) =>
          <Field key={key} label={label} numeric value={draft.ideology[key][index]} onChangeText={value =>
            update({...draft,ideology:{...draft.ideology,[key]:draft.ideology[key].map((current,i) => i === index ? value : current)}})}/>)}
      </View>)}
      {step === 4 && (validSummary ? <CharacterSummary summary={validSummary} catalogs={catalogs}/> :
        <Action label="Torna alla biografia" onPress={() => move(1)}/>)}
      {step === 5 && <>
        <Picker label="Ingresso in politica" value={entry.partyId} onChange={partyId => {
          setEntry({...entry,partyId,role:''});setError('');
        }} options={[...setup.parties.map(({partyId:id,label}) => ({id,label})),{id:setup.founding.partyId,label:'Fonda un partito'}]}/>
        {founding && <>
          <Field label="Nome del partito" value={entry.name} onChangeText={name => setEntry({...entry,name})}/>
          <Field label="Capitale del partito in EUR" value={entry.budget} numeric onChangeText={budget => setEntry({...entry,budget})}
            hint={euro(setup.founding.budget.minimum) + ' – ' + euro(setup.founding.budget.maximum)}/>
          <Picker label="Statuto" options={setup.founding.presets.map(id => ({id,label:presetLabel(id)}))}
            value={entry.presetId} onChange={presetId => setEntry({...entry,presetId})}/>
        </>}
        {roles.length > 0 && <Choices label="Ruolo iniziale" options={roles} value={entry.role} onChange={role => setEntry({...entry,role})}/>}
      </>}
      {error ? <Body style={ui.error}>{error}</Body> : null}
      <View style={ui.row}>
        <Action label="Indietro" onPress={() => step === 0 ? exit() : move(step - 1)} disabled={pending}/>
        {step < 5
          ? <Action label="Continua" onPress={continueSetup} disabled={step === 4 && !validSummary}/>
          : <Action label={pending ? 'Creazione…' : 'Inizia la sessione'} onPress={start} disabled={pending || !entry.role || !validSummary}/>}
      </View>
    </ScrollView>
  </KeyboardAvoidingView>;
}
