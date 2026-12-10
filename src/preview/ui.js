import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native';

export const palette = {background:'#0D1117', surface:'#161D26', border:'#34475C', accent:'#7797BA',
  muted:'#A8A9AE', text:'#E8EDF2', selected:'#243647', positive:'#66B99A', negative:'#CF8075'};

export const ui = StyleSheet.create({
  root:{flex:1, backgroundColor:palette.background}, frame:{flex:1,width:'100%',maxWidth:736,alignSelf:'center'},
  page:{padding:16,gap:12,paddingBottom:24}, header:{paddingHorizontal:16,paddingTop:10,paddingBottom:8},
  brand:{fontSize:28,fontWeight:'600',color:palette.text}, heading:{fontSize:28,fontWeight:'600',color:palette.text},
  subheading:{fontSize:17,fontWeight:'600',color:palette.text}, body:{fontSize:14,color:palette.text,lineHeight:21},
  muted:{fontSize:13,color:palette.muted,lineHeight:18}, error:{fontSize:14,color:palette.negative,lineHeight:20},
  card:{backgroundColor:palette.surface,borderRadius:8,padding:12,gap:6}, column:{gap:8},
  row:{flexDirection:'row',flexWrap:'wrap',alignItems:'center',gap:8}, spread:{justifyContent:'space-between'},
  grid:{flexDirection:'row',flexWrap:'wrap',gap:8}, metric:{flexBasis:'45%',flexGrow:1,paddingVertical:14},
  number:{color:palette.text,fontSize:28,fontWeight:'600',fontVariant:['tabular-nums']},
  balance:{color:palette.text,fontSize:36,fontWeight:'600',fontVariant:['tabular-nums']},
  button:{minHeight:48,minWidth:48,paddingHorizontal:12,paddingVertical:8,justifyContent:'center',alignItems:'center',
    borderColor:palette.border,borderWidth:1,borderRadius:8},
  selected:{backgroundColor:palette.selected,borderColor:palette.accent}, pressed:{backgroundColor:palette.selected},
  disabled:{opacity:.45}, focus:{borderColor:palette.accent,borderWidth:2}, buttonText:{color:palette.text,fontSize:13,fontWeight:'600',textAlign:'center'},
  input:{minHeight:48,color:palette.text,backgroundColor:palette.surface,borderColor:palette.border,borderWidth:1,
    borderRadius:8,paddingHorizontal:12,paddingVertical:8,fontSize:16},
  linkRow:{alignItems:'flex-start',backgroundColor:palette.surface}, bar:{height:5,borderRadius:4,backgroundColor:palette.border},
  barFill:{height:5,borderRadius:4,backgroundColor:palette.accent}, hidden:{display:'none'}, flex:{flex:1},
  calendar:{marginHorizontal:16,padding:8,backgroundColor:palette.surface,borderRadius:8},
  tabbar:{flexDirection:'row',borderTopWidth:1,borderColor:palette.surface,paddingHorizontal:8,paddingVertical:6,gap:3},
  tab:{flex:1,minWidth:0,minHeight:52,borderWidth:0,paddingHorizontal:2,paddingVertical:6,gap:1},
  tabIcon:{fontSize:18,color:palette.text,textAlign:'center'}, tabLabel:{fontSize:11,color:palette.text,textAlign:'center'},
  legend:{backgroundColor:'#304E43',borderRadius:8,padding:10,minWidth:48,alignItems:'center'},
});

export function Body({children, muted, style}) {
  return <Text style={[muted ? ui.muted : ui.body, style]}>{children}</Text>;
}

export function Heading({children, small}) {
  return <Text accessibilityRole="header" style={small ? ui.subheading : ui.heading}>{children}</Text>;
}

export function Action({label, onPress, selected, disabled, style, children, tab, accessibilityLabel}) {
  const [focused, setFocused] = React.useState(false);
  return <Pressable accessibilityRole={tab ? 'tab' : 'button'} accessibilityLabel={accessibilityLabel ?? label}
    accessibilityState={{disabled: Boolean(disabled), ...(selected !== undefined && {selected})}}
    onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onPress={onPress} disabled={disabled}
    style={({pressed}) => [ui.button,style,selected && ui.selected,pressed && ui.pressed,focused && ui.focus,disabled && ui.disabled]}>
    {children ?? <Text style={ui.buttonText}>{label}</Text>}
  </Pressable>;
}

export function Field({label, value, onChangeText, numeric = false, hint, ...input}) {
  const [focused, setFocused] = React.useState(false);
  return <View style={ui.column}>
    <Body>{label}</Body>
    <TextInput value={String(value ?? '')} onChangeText={onChangeText} accessibilityLabel={label}
      autoCorrect={false} keyboardType={numeric ? 'numbers-and-punctuation' : 'default'}
      onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
      style={[ui.input,focused && ui.focus]} {...input}/>
    {hint ? <Body muted>{hint}</Body> : null}
  </View>;
}

export function Choices({label, options, value, onChange}) {
  return <View style={ui.column}>
    <Body>{label}</Body>
    <View style={ui.row}>
      {options.map(option => <Action key={option.id} label={option.label} selected={option.id === value}
        onPress={() => onChange(option.id)}/>)}
    </View>
  </View>;
}

export function Picker({label, options, value, onChange}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const chosen = options.find(option => option.id === value);
  const shown = options.filter(option => option.label.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()));
  function pick(id) {
    onChange(id);
    setOpen(false);
    setQuery('');
  }
  return <View style={ui.column}>
    <Body>{label}</Body>
    <Action label={chosen?.label ?? 'Seleziona'} accessibilityLabel={label + ', ' + (chosen?.label ?? 'seleziona')}
      onPress={() => setOpen(previous => !previous)} selected={open}/>
    {open && <View style={ui.card}>
      {options.length > 10 && <Field label="Cerca opzione" value={query} onChangeText={setQuery}/>}
      {shown.length === 0 && <Body muted>Nessuna opzione corrispondente.</Body>}
      <ScrollView nestedScrollEnabled keyboardShouldPersistTaps="handled" style={{maxHeight:224}} contentContainerStyle={ui.column}>
        {shown.map(option => <Action key={option.id} label={option.label} selected={option.id === value} onPress={() => pick(option.id)}/>)}
      </ScrollView>
    </View>}
  </View>;
}

export function Metric({label, value, note, large}) {
  return <View style={[ui.card,!large && ui.metric]}>
    <Body muted>{label}</Body><Text style={large ? ui.balance : ui.number}>{value}</Text>
    {note ? <Body muted>{note}</Body> : null}
  </View>;
}

export function Disclosure({label, children}) {
  const [expanded, setExpanded] = React.useState(false);
  return <View style={ui.column}>
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{expanded}} style={[ui.button,ui.linkRow]}
      onPress={() => setExpanded(value => !value)}>
      <Body>{label} {expanded ? '−' : '+'}</Body>
    </Pressable>
    {expanded && children}
  </View>;
}

export const euro = (value, cents = false) => Number.isFinite(value)
  ? new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR',maximumFractionDigits:cents ? 2 : 0})
    .format(cents ? value / 100 : value)
  : 'N/D';
export const integer = value => Number.isFinite(value) ? new Intl.NumberFormat('it-IT').format(value) : 'N/D';
export const percentage = value => Number.isFinite(value)
  ? new Intl.NumberFormat('it-IT',{maximumFractionDigits:2}).format(value) + '%' : 'N/D';

export const skillLabels = {leadership:'Leadership',publicSpeaking:'Oratoria',negotiation:'Negoziazione',
  organization:'Organizzazione',economics:'Economia',legislation:'Legislazione',communication:'Comunicazione',
  administration:'Amministrazione',diplomacy:'Diplomazia',strategicAnalysis:'Analisi strategica'};
export const traitLabels = {ambition:'Ambizione',integrity:'Integrità',riskTolerance:'Propensione al rischio',flexibility:'Flessibilità',
  sociability:'Socialità',competitiveness:'Competitività',discipline:'Disciplina',empathy:'Empatia',assertiveness:'Assertività',patience:'Pazienza'};
export const axes = ['Intervento pubblico / libero mercato','Redistribuzione / bassa imposizione',
  'Progressismo / conservatorismo','Libertà individuali / autorità','Centralismo / autonomia',
  'Sovranismo / integrazione internazionale','Tutela ambientale / priorità produttiva'];
export const roleLabel = value => ({member:'Iscritto',secretary:'Segretario',treasurer:'Tesoriere',organizer:'Responsabile organizzativo'})[value] ?? value;
export const presetLabel = value => ({leaderistic:'Leaderistico',collegial:'Collegiale',assembly:'Assembleare',federal:'Federale'})[value] ?? value;
export const levelLabel = value => ({national:'Nazionale',region:'Regione',province:'Provincia',municipality:'Comune'})[value] ?? value;
