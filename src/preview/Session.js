import React, {useEffect, useRef, useState} from 'react';
import {Alert, BackHandler, ScrollView, Text, View} from 'react-native';
import {previewRequest} from '../simulation/preview-coordinator.mjs';
import {Action, Body, Choices, Disclosure, euro, Heading, integer, levelLabel, Metric, percentage, Picker,
  presetLabel, roleLabel, skillLabels, ui} from './ui';
import {OwnTraits, PeriodList, PersonalFinances, Skills} from './profile';

const TABS = [
  {id:'home',label:'Home',icon:'⌂'}, {id:'party',label:'Partito',icon:'▤'}, {id:'career',label:'Carriera',icon:'♙'},
  {id:'finance',label:'Finanze',icon:'€'}, {id:'state',label:'Stato',icon:'▥'},
];
const events = {offerCreated:'Offerta statutaria ricevuta',offerResolved:'Offerta statutaria risolta',
  appointmentStarted:'Mandato iniziato',appointmentEnded:'Mandato terminato'};
const results = {pending:'In attesa',accepted:'Accettata',declined:'Rifiutata',expired:'Scaduta',invalidated:'Invalidata',
  requirementsChanged:'Requisiti cambiati',termExpired:'Termine raggiunto',secretaryRestored:'Segreteria ordinaria ripristinata',
  originMandateEnded:'Mandato di origine cessato'};
const bodyNames = {secretariat:'Segreteria',nationalDirection:'Direzione nazionale',nationalAssembly:'Assemblea nazionale',
  territorialAssembly:'Assemblea territoriale',congress:'Congresso',federalCongress:'Congresso federale',federalDirection:'Direzione federale'};
const authority = id => bodyNames[id] ?? ({secretary:'Segretario nazionale',localSecretary:'Segretario locale',
  nationalSecretary:'Segretario nazionale',localElectorate:'Elettorato locale',membership:'Iscritti'})[id] ?? id;
const displayRole = position => position.kind === 'regency' ? 'Reggente' : roleLabel(position.roleTypeId);
const MESSAGES = {ACCESS_DENIED:'Accesso riservato. La carica attuale non consente questa consultazione.',
  RESOURCE_INACCESSIBLE:'Risorsa non accessibile.',PUBLIC_NOT_FOUND:'Risorsa pubblica non disponibile.',
  NOT_AVAILABLE:'Funzione non disponibile in questa preview.',PRECONDITION_FAILED:'La richiesta non è più applicabile.',
  INVALID_INPUT:'La richiesta non è valida.',CONTEXT_CHANGED:'Il contesto è cambiato. Controlla la vista aggiornata.'};
const message = result => MESSAGES[result?.reasonCode] ?? 'La richiesta non è stata applicata.';

function Coverage({data}) {
  if (!data) return <Body muted>Nessun organigramma associato.</Body>;
  return <View style={ui.grid}>
    <Metric label="Posti occupati" value={integer(data.occupied)}/>
    <Metric label="Posti vacanti" value={integer(data.vacant)}/>
    <Metric label="Copertura ordinaria" value={percentage(data.coveragePercent)}/>
    <Metric label="Reggenti attivi" value={integer(data.regents)}/>
  </View>;
}

function LinkRow({label, note, onPress}) {
  return <Action label={label} onPress={onPress} style={ui.linkRow}>
    <Body>{label}</Body>{note && <Body muted>{note}</Body>}
  </Action>;
}

function Home({view, open}) {
  const {ownCharacter,ownAppointments,ownCoverage,offers,events:history,finances,context} = view;
  const roles = ownAppointments.filter(item => item.active && item.position).map(item => displayRole(item.position));
  return <>
    <Heading>{ownCharacter ? 'Bentornato, ' + ownCharacter.name : 'Home'}</Heading>
    <Body muted>{[context.ownPartyRef?.label,roles.join(' · ') || 'Senza mandato'].filter(Boolean).join(' · ')}</Body>
    {finances.status === 'allowed'
      ? <Metric label="Tesoreria del partito" value={euro(finances.value.cash)} large note="Cassa illustrativa in EUR"/>
      : <View style={ui.card}><Body>Tesoreria · Riservato</Body></View>}
    <Coverage data={ownCoverage}/>
    <Heading small>Offerte di reggenza</Heading>
    {offers.length ? offers.map(offer => <LinkRow key={offer.offerId} label={'Offerta · ' + (results[offer.status] ?? offer.status)}
      note={'Scadenza ' + offer.expiresAt} onPress={() => open({type:'offer',id:offer.offerId})}/>) :
      <Body muted>Nessuna offerta personale.</Body>}
    <Heading small>Eventi visibili</Heading>
    {history.length ? [...history].reverse().map(event => <LinkRow key={event.eventId} label={events[event.type] ?? event.type}
      note={event.gameDate} onPress={() => open({type:'event',id:event.eventId})}/>) : <Body muted>Nessun evento da inizio sessione.</Body>}
  </>;
}

function Statute({statute}) {
  if (!statute) return <Body muted>Statuto non disponibile.</Body>;
  return <>
    <View style={ui.card}>
      <Heading small>{presetLabel(statute.presetId)}</Heading><Body muted>Versione {statute.versionId}</Body>
      <Body>Mandati elettivi · {statute.electiveYears} anni</Body>
      <Body>Mandati fiduciari · {statute.fiduciaryYears === null ? 'Senza scadenza prevista' : statute.fiduciaryYears + ' anni'}</Body>
      <Body>Autorità per l’elezione nazionale · {authority(statute.nationalElector)}</Body>
      <Body>Tesoriere nazionale · {authority(statute.nationalTreasurer)}</Body>
      <Body>Responsabile organizzativo nazionale · {authority(statute.nationalOrganizer)}</Body>
      <Body>Segreteria territoriale · {authority(statute.territorialSecretary)}</Body>
      <Body>Fiduciari territoriali · {authority(statute.territorialFiduciary)}</Body>
      <Body>Reggenza · {statute.regency.enabled ? statute.regency.days + ' giorni' : 'Disabilitata'}</Body>
      {statute.regency.enabled && <Body muted>Ordine di successione · {statute.regency.order.map(roleLabel).join(' → ')}</Body>}
    </View>
    <Disclosure label="Organi statutari">
      {statute.bodies.map(body => <View key={body.bodyId} style={ui.card}>
        <Body>{bodyNames[body.bodyType] ?? body.bodyType}</Body>
        <Body muted>{body.state === 'notConstituted' ? 'Da costituire' : 'Costituito'} · {body.unitId}</Body>
      </View>)}
    </Disclosure>
  </>;
}

function Party({view, chooseParty, chooseUnit, open}) {
  const [section,setSection] = useState('holders');
  const {knownParties,selectedParty,organization,unit,holders,statute} = view;
  const title = selectedParty.label;
  const initials = title.trim().split(/\s+/).slice(0,2).map(word => word[0]).join('');
  return <>
    <View style={ui.row}><View style={ui.legend}><Body>{initials}</Body></View><Heading>{title}</Heading></View>
    <Picker label="Consulta partito" options={knownParties.map(p => ({id:p.partyId,label:p.label}))}
      value={selectedParty.partyId} onChange={chooseParty}/>
    <Coverage data={organization?.statistics}/>
    <Choices label="Organizzazione" options={[{id:'holders',label:'Dirigenti'},{id:'statute',label:'Statuto'}]}
      value={section} onChange={setSection}/>
    {section === 'statute' ? <Statute statute={statute}/> : <>
      <Picker label="Unità organizzativa" options={(organization?.units ?? []).map(item => ({id:item.unitId,
        label:item.level === 'national' ? 'Nazionale' : item.territoryId}))} value={unit?.unitId} onChange={chooseUnit}/>
      <Body muted>Le unità territoriali sono sintetiche. La gestione delle sedi è fuori dalla preview.</Body>
      {holders.map(({position,appointment,character}) => <View key={position.positionId} style={ui.card}>
        <Body>{displayRole(position)}</Body>
        {appointment && character ? <LinkRow label={character.name} note={'Mandato dal ' + appointment.startDate +
          (appointment.plannedEndDate ? ' al ' + appointment.plannedEndDate : '')}
          onPress={() => open({type:'character',id:character.characterId})}/> :
          <Body muted>{position.status === 'active' ? 'Vacante' : 'Inattivo'}</Body>}
      </View>)}
    </>}
  </>;
}

function Career({view,catalogs}) {
  const [section,setSection] = useState('skills');
  const profile = view.ownCharacter;
  if (!profile?.skills) return <Body muted>Profilo personale non disponibile.</Body>;
  return <>
    <View style={ui.row}><View style={ui.legend}><Body>♙</Body></View><Heading>{profile.name}</Heading></View>
    <Body muted>{profile.age} anni · {view.context.ownPartyRef?.label ?? 'Nessuna appartenenza attiva'}</Body>
    <Choices label="Profilo personale" options={[{id:'skills',label:'Competenze'},{id:'biography',label:'Biografia'},
      {id:'appointments',label:'Incarichi'},{id:'finances',label:'Condizioni iniziali'}]} value={section} onChange={setSection}/>
    {section === 'skills' && <><Skills skills={profile.skills} contributions={profile.skillContributions}/>
      <OwnTraits personality={profile.personality} ideology={profile.ideology}/></>}
    {section === 'biography' && <PeriodList periods={profile.biography} catalogs={catalogs}/>}
    {section === 'appointments' && (view.ownAppointments.length ? view.ownAppointments.map(({appointment,position,scope,active}) =>
      <View style={ui.card} key={appointment.appointmentId}>
        <Body>{position ? displayRole(position) : 'Mandato'} · {active ? 'Attivo' : 'Storico'}</Body>
        <Body muted>{scope ? levelLabel(scope.level) : 'Ambito non disponibile'} · dal {appointment.startDate}</Body>
        {(appointment.endedAt ?? appointment.plannedEndDate) && <Body muted>Termine {appointment.endedAt ?? appointment.plannedEndDate}</Body>}
      </View>) : <Body muted>Nessun incarico pubblico.</Body>)}
    {section === 'finances' && <PersonalFinances finances={profile.finances}/>}
  </>;
}

function Finance({view}) {
  const {finances,context} = view;
  return <>
    <Heading>Finanze</Heading>
    <Body muted>{context.ownPartyRef?.label ?? 'Nessun partito attivo'} · ambito nazionale</Body>
    {finances.status !== 'allowed' ? <View style={ui.card}><Heading small>Riservato</Heading><Body>{message(finances)}</Body></View> : <>
      <Metric large label="Saldo di tesoreria" value={euro(finances.value.cash)} note="Valori illustrativi · EUR"/>
      <Body muted>Cumulativi dal {finances.value.periodStart} al {finances.value.asOf}</Body>
      <View style={ui.grid}>
        <Metric label="Entrate cumulative" value={euro(finances.value.income)}/>
        <Metric label="Uscite cumulative" value={euro(finances.value.expenses)}/>
        <Metric label="Arretrati" value={euro(finances.value.arrears)}/>
      </View>
    </>}
  </>;
}

function StateTab({macro}) {
  const {indicators} = macro;
  return <>
    <Heading>Stato</Heading><Body muted>Italia · Dati dimostrativi · Periodo N/D</Body>
    <View style={ui.grid}>
      <Metric label="PIL" value={integer(indicators.gdp.value)} note="Miliardi di EUR"/>
      <Metric label="Inflazione" value={percentage(indicators.inflation.value)}/>
      <Metric label="Disoccupazione" value={percentage(indicators.unemployment.value)}/>
      <Metric label="Debito / PIL" value={percentage(indicators.debtToGdp.value)}/>
    </View>
    <Body muted>Società e Parlamento sono previsti in incrementi futuri.</Body>
  </>;
}

function Detail({reference,detail,catalogs,reply,close,pending}) {
  const ownOffer = reference.type === 'offer';
  const character = reference.type === 'character';
  const back = <Action label="Torna alla sezione" onPress={close}/>;
  if (detail?.status !== 'allowed') return <>{back}<Body>{message(detail)}</Body></>;
  const value = detail.value;
  return <>
    {back}
    {ownOffer && <>
      <Heading>Offerta di reggenza</Heading>
      <View style={ui.card}><Body>{results[value.status] ?? value.status}</Body>
        <Body muted>Procedura statutaria · {value.positionId}</Body>
        <Body>Ricevuta {value.createdAt} · scade il {value.expiresAt}</Body>
        {value.resolvedAt && <Body muted>Risolta il {value.resolvedAt}{value.reasonCode ? ' · ' + (results[value.reasonCode] ?? value.reasonCode) : ''}</Body>}
      </View>
      {detail.canReply && <>
        <Body>Puoi rifiutare o lasciare scadere l’offerta. Dopo l’accettazione valgono le cessazioni automatiche previste dallo statuto. Le dimissioni manuali non sono disponibili nella preview.</Body>
        <View style={ui.row}>
          <Action label="Accetta" disabled={pending} onPress={() => Alert.alert('Accettare la reggenza?',
            'L’uscita manuale non è disponibile nella preview.',[{text:'Indietro',style:'cancel'},
              {text:'Conferma',onPress:() => reply(value.offerId,'accept')}])}/>
          <Action label="Rifiuta" disabled={pending} onPress={() => reply(value.offerId,'decline')}/>
        </View>
      </>}
    </>}
    {character && <>
      <Heading>{value.name}</Heading><Body muted>{value.age} anni</Body>
      <Heading small>Mandati pubblici</Heading>
      {value.appointments.length ? value.appointments.map(item => <View key={item.appointmentId} style={ui.card}>
        <Body>{item.positionId}</Body><Body muted>{item.startDate} → {item.endedAt ?? item.plannedEndDate ?? 'Senza scadenza prevista'}</Body>
      </View>) : <Body muted>Nessun mandato pubblico.</Body>}
      <Disclosure label="Biografia pubblicata"><PeriodList periods={value.biography} catalogs={catalogs}/></Disclosure>
      <Heading small>Stime delle competenze · /100</Heading>
      <View style={ui.card}>{Object.entries(detail.estimates).map(([skill,estimate]) => estimate.status === 'estimated'
        ? <Disclosure key={skill} label={skillLabels[skill] + ' · stima ' + estimate.lower + '–' + estimate.upper}>
          <Body muted>Riferimento {estimate.referenceDate}</Body><PeriodList periods={estimate.evidence} catalogs={catalogs}/>
        </Disclosure> : <Body key={skill}>{skillLabels[skill]} · Sconosciuta</Body>)}</View>
    </>}
    {!ownOffer && !character && <>
      <Heading>{events[value.type] ?? value.type}</Heading>
      <Body muted>{value.gameDate} · Evento {value.sequence}</Body>
      {value.positionId && <Body>{value.positionId}</Body>}
      {value.causeCode && <Body>{results[value.causeCode] ?? events[value.causeCode] ?? value.causeCode}</Body>}
    </>}
  </>;
}

export default function Session({readViews, command, catalogs, exit, revision}) {
  const [tab,setTab] = useState('home');
  const [partyId,setParty] = useState(undefined);
  const [unitId,setUnit] = useState(undefined);
  const [details,setDetails] = useState({});
  const [error,setError] = useState('');
  const [pending,setPending] = useState(false);
  const running = useRef(false);
  const projected = React.useMemo(() => readViews({partyId,unitId,details}),[readViews,partyId,unitId,details,revision]);
  useEffect(() => {
    if (projected.status !== 'allowed') return;
    const inaccessible = Object.entries(projected.value.details).filter(([,view]) =>
      view && ['RESOURCE_INACCESSIBLE','PUBLIC_NOT_FOUND'].includes(view.reasonCode));
    if (!inaccessible.length) return;
    const current = inaccessible.find(([name]) => name === tab);
    if (current) setError(message(current[1]));
    setDetails(previous => Object.fromEntries(Object.entries(previous)
      .filter(([name]) => !inaccessible.some(([hidden]) => hidden === name))));
  },[projected,tab]);
  function close() {setDetails(previous => ({...previous,[tab]:null}));setError('');}
  function leave() {
    Alert.alert('Abbandonare la sessione?', 'La partita corrente è in memoria e andrà persa.',
      [{text:'Continua a giocare',style:'cancel'},{text:'Abbandona',style:'destructive',onPress:exit}]);
  }
  useEffect(() => {
    const listener = BackHandler.addEventListener('hardwareBackPress',() => {
      if (details[tab]) close();
      else if (tab !== 'home') {setTab('home');setError('');}
      else leave();
      return true;
    });
    return () => listener.remove();
  },[tab,details,exit]);
  function run(request) {
    if (running.current) return;
    running.current = true;
    setPending(true);
    try {
      const outcome = command(request);
      setError(outcome.status === 'allowed' ? '' : message(outcome));
    } finally {
      running.current = false;
      setPending(false);
    }
  }
  function open(reference) {setDetails(previous => ({...previous,[tab]:reference}));setError('');}
  if (projected.status !== 'allowed') return <Body>{message(projected)}</Body>;
  const view = projected.value;
  const panels = {
    home:<Home view={view} open={open}/>,
    party:<Party view={view} chooseParty={id => {setParty(id);setUnit(undefined);}} chooseUnit={setUnit} open={open}/>,
    career:<Career view={view} catalogs={catalogs}/>,
    finance:<Finance view={view}/>,
    state:<StateTab macro={view.macro}/>,
  };
  return <>
    <View style={[ui.header,ui.row,ui.spread]}>
      <View style={{flexShrink:1}}><Text style={ui.brand}>REPUBLIC</Text>
        <Body muted>{[view.ownCharacter?.name,view.context.ownPartyRef?.label].filter(Boolean).join(' · ')}</Body></View>
      <Action label="Esci" onPress={leave}/>
    </View>
    <View style={[ui.calendar,ui.row,ui.spread]}>
      <View><Body>{view.context.gameDate}</Body><Body muted>Giorno {view.context.day}</Body></View>
      <View style={ui.row}>{[1,7].map(days => <Action key={days} label={'+' + days + 'G'} disabled={pending}
        accessibilityLabel={'Avanza di ' + days + (days === 1 ? ' giorno' : ' giorni')}
        onPress={() => run(previewRequest('advanceCalendar','calendar',undefined,{days}))}/>)}</View>
    </View>
    {error ? <Body style={[ui.error,{paddingHorizontal:16,paddingTop:6}]}>{error}</Body> : null}
    {TABS.map(item => <ScrollView key={item.id} importantForAccessibility={tab === item.id && !details[tab] ? 'auto' : 'no-hide-descendants'}
      style={tab === item.id && !details[tab] ? ui.flex : ui.hidden} contentContainerStyle={ui.page} keyboardShouldPersistTaps="handled">
      <Body muted>{String(TABS.indexOf(item)+1).padStart(2,'0')} · {item.label}</Body>
      {panels[item.id]}
    </ScrollView>)}
    {details[tab] && <ScrollView key={tab + details[tab].type + details[tab].id} style={ui.flex} contentContainerStyle={ui.page}>
      <Detail reference={details[tab]} detail={view.details[tab]} catalogs={catalogs} close={close} pending={pending}
        reply={(id,decision) => run(previewRequest('replyToOwnOffer','offer',id,{decision}))}/>
    </ScrollView>}
    <View style={ui.tabbar} accessibilityRole="tablist">
      {TABS.map(item => <Action key={item.id} style={ui.tab} tab selected={tab === item.id} label={item.label}
        onPress={() => {setTab(item.id);setError('');}}>
        <Text style={ui.tabIcon} importantForAccessibility="no">{item.icon}</Text><Text style={ui.tabLabel}>{item.label}</Text>
      </Action>)}
    </View>
  </>;
}
