import React from 'react';
import {View} from 'react-native';
import {axes, Body, Disclosure, euro, Heading, Metric, skillLabels, traitLabels, ui} from './ui';

export function PeriodList({periods, catalogs}) {
  if (!periods.length) return <Body muted>Nessun periodo disponibile.</Body>;
  return periods.map(period => {
    const title = catalogs.education[period.educationId]?.label ?? catalogs.professions[period.professionId]?.label ??
      ({political:'Attività politica', preparation:'Pratica documentata', inactivity:'Inattività'})[period.category] ?? period.category;
    return <View style={ui.card} key={period.periodId}>
      <Body>{title}</Body><Body muted>{period.startDate} → {period.endDate}</Body>
      {period.hoursPerWeek !== undefined && <Body muted>{period.hoursPerWeek} ore a settimana</Body>}
    </View>;
  });
}

export function Skills({skills, contributions}) {
  return <View style={ui.card}>
    {Object.entries(skills).map(([skill, value]) => <View key={skill} style={{gap:4,marginBottom:6}}>
      <View style={[ui.row,ui.spread]}><Body>{skillLabels[skill]}</Body><Body>{Math.round(value)} / 100</Body></View>
      <View importantForAccessibility="no" style={ui.bar}><View style={[ui.barFill,{width:value + '%'}]}/></View>
    </View>)}
    <Disclosure label="Origine delle competenze">
      {contributions.map(row => <View key={row.periodId} style={ui.card}>
        <Body>{row.periodId}</Body>
        <Body muted>{row.years.toFixed(2)} anni · {row.hoursPerWeek} ore/settimana</Body>
        {row.exposures.map((value,index) => value > 0
          ? <Body key={index} muted>{Object.values(skillLabels)[index]} · esperienza ponderata {value.toFixed(2)}</Body> : null)}
      </View>)}
      {!contributions.length && <Body muted>Nessuna esperienza contributiva.</Body>}
    </Disclosure>
  </View>;
}

export function PersonalFinances({finances}) {
  return <>
    <Heading small>Condizioni economiche iniziali</Heading>
    <Body muted>Ricostruzione dalla biografia al {finances.asOf}. I valori previsti sono mensili.</Body>
    <View style={ui.grid}>
      <Metric label="Liquidità" value={euro(finances.cashCents,true)}/>
      <Metric label="Patrimonio netto" value={euro(finances.netWorthCents,true)}/>
      <Metric label="Debiti" value={euro(finances.debtCents,true)}/>
      <Metric label="Reddito professionale previsto" value={euro(finances.forecast.incomeCents,true)}/>
      <Metric label="Sostegno previsto" value={euro(finances.forecast.supportCents,true)}/>
      <Metric label="Spese previste" value={euro(finances.forecast.expenseCents,true)}/>
    </View>
    <Disclosure label="Ricostruzione per anno">
      {finances.annualTotals.map(year => <View style={ui.card} key={year.year}>
        <Body>{year.year}</Body>
        <Body muted>Redditi {euro(year.incomeCents,true)} · sostegni {euro(year.supportCents,true)}</Body>
        <Body muted>Spese essenziali {euro(year.essentialCents,true)} · variabili {euro(year.variableCents,true)}</Body>
        <Body muted>Prestiti {euro(year.loanProceedsCents,true)} · rimborsi {euro(year.repaymentsCents,true)}</Body>
      </View>)}
      {!finances.annualTotals.length && <Body muted>Nessuna annualità ricostruita.</Body>}
    </Disclosure>
  </>;
}

export function OwnTraits({personality, ideology}) {
  return <>
    <Disclosure label="Personalità">
      {Object.entries(personality).map(([id,value]) => <Body key={id}>{traitLabels[id]} · {value} / 100</Body>)}
    </Disclosure>
    <Disclosure label="Ideologia personale">
      {ideology.privatePositions.map((value,index) => <Body key={axes[index]}>{axes[index]} · {value} · priorità {ideology.priorities[index]}</Body>)}
    </Disclosure>
  </>;
}

export function CharacterSummary({summary, catalogs}) {
  const {identity} = summary;
  return <>
    <View style={ui.card}>
      <Heading small>{identity.name}</Heading><Body>{identity.age} anni · {identity.birthDate}</Body>
      <Body muted>Nascita {identity.birthplaceId} · residenza {identity.residenceId}</Body>
      {summary.employment.map((job,index) => <Body key={job.professionId + index}>
        {catalogs.professions[job.professionId]?.label} · {job.hoursPerWeek} ore/settimana
      </Body>)}
    </View>
    <Disclosure label="Biografia"><PeriodList periods={summary.biography} catalogs={catalogs}/></Disclosure>
    <Heading small>Competenze</Heading>
    <Skills skills={summary.skills} contributions={summary.skillContributions}/>
    <PersonalFinances finances={summary.finances}/>
    <OwnTraits personality={summary.personality} ideology={summary.ideology}/>
  </>;
}
