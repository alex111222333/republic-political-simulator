import React, { useState } from 'react';
import { View, Text, TouchableOpacity, TextInput, StyleSheet, ScrollView, StatusBar } from 'react-native';
export default function App() {
  const [screen,setScreen]=useState('menu');
  const [party,setParty]=useState('');
  const [role,setRole]=useState('');
  const [custom,setCustom]=useState(false);
  const [day,setDay]=useState(0);
  const parties=['Unione Conservatrice','Partito Socialdemocratico','Alleanza Liberale','Rinascita Civica'];
  const roles=['Segretario nazionale','Tesoriere','Responsabile organizzativo','Iscritto'];
  const date=new Date(2027,0,1+day);
  const Button=({label,action})=><TouchableOpacity style={s.button} onPress={action}><Text style={s.buttonText}>{label}</Text></TouchableOpacity>;
  const Stat=({label,value})=><View style={s.stat}><Text style={s.caption}>{label}</Text><Text style={s.value}>{value}</Text></View>;
  return <View style={s.container}><StatusBar barStyle="light-content"/><ScrollView contentContainerStyle={s.content}>
  <Text style={s.brand}>REPUBLIC</Text><Text style={s.caption}>POLITICAL SIMULATOR</Text>
  {screen==='menu'&&<View style={s.section}><Text style={s.title}>Il potere si conquista.</Text><Text style={s.caption}>Costruisci la tua carriera politica.</Text><Button label="Nuova partita" action={()=>setScreen('setup')}/><Text style={s.footer}>Development build 0.0.1</Text></View>}
  {screen==='setup'&&<View style={s.section}><Text style={s.title}>Nuova carriera</Text><Button label="Crea un partito" action={()=>{setCustom(true);setParty('');setScreen('party');}}/><Button label="Entra in un partito" action={()=>{setCustom(false);setParty('');setScreen('party');}}/></View>}
  {screen==='party'&&<View style={s.section}><Text style={s.title}>{custom?'Fonda il tuo partito':'Scegli il partito'}</Text>{custom?<><TextInput style={s.input} placeholder="Nome del partito" placeholderTextColor="#666" value={party} onChangeText={setParty}/><Stat label="Capitale iniziale" value="15.000 €"/><Stat label="Iscritti fondatori" value="100"/><Button label="Continua" action={()=>{if(party.trim())setScreen('role');}}/></>:parties.map(p=><Button key={p} label={p} action={()=>{setParty(p);setScreen('role');}}/>)}</View>}
  {screen==='role'&&<View style={s.section}><Text style={s.title}>Scegli il tuo incarico</Text><Text style={s.caption}>{party}</Text>{roles.filter(r=>custom||r!=='Segretario nazionale').map(r=><Button key={r} label={r} action={()=>{setRole(r);setDay(0);setScreen('game');}}/>)}</View>}
  {screen==='game'&&<View style={s.section}><Text style={s.caption}>{date.toLocaleDateString('it-IT')}</Text><Text style={s.title}>{party}</Text><Text style={s.caption}>{role}</Text><Text style={s.heading}>ITALIA — ECONOMIA</Text><View style={s.grid}><Stat label="PIL" value="2.140 mld €"/><Stat label="Inflazione" value="2,8%"/><Stat label="Disoccupazione" value="7,4%"/><Stat label="Debito / PIL" value="136%"/></View><Text style={s.heading}>CARRIERA POLITICA</Text><View style={s.grid}><Stat label="Esperienza" value="0 anni"/><Stat label="Leadership" value="25 / 100"/><Stat label="Organizzazione" value="40 / 100"/><Stat label="Notorietà" value="0,1%"/></View>{custom&&role==='Segretario nazionale'&&<><Text style={s.heading}>GESTIONE PARTITO</Text><View style={s.grid}><Stat label="Tesoreria" value="15.000 €"/><Stat label="Iscritti" value="100"/><Stat label="Sedi" value="0"/><Stat label="Deputati" value="0"/></View></>}<Button label="Avanza di 1 giorno" action={()=>setDay(d=>d+1)}/><Button label="Avanza di 7 giorni" action={()=>setDay(d=>d+7)}/></View>}
  {screen!=='menu'&&<TouchableOpacity onPress={()=>setScreen('menu')}><Text style={s.footer}>Torna al menu</Text></TouchableOpacity>}
  </ScrollView></View>;
}
const s=StyleSheet.create({container:{flex:1,backgroundColor:'#0D1117'},content:{padding:24,paddingTop:65,paddingBottom:40},brand:{color:'#E8EDF2',fontSize:36,fontWeight:'900',letterSpacing:4},caption:{color:'#8793A1',fontSize:12,marginVertical:5},section:{marginTop:32,gap:12},title:{color:'#FFFFFF',fontSize:26,fontWeight:'bold'},heading:{color:'#8793A1',fontSize:12,letterSpacing:2,marginTop:15},button:{backgroundColor:'#1C2938',borderColor:'#34475C',borderWidth:1,padding:17,borderRadius:8},buttonText:{color:'#E8EDF2',fontSize:15,fontWeight:'600',textAlign:'center'},input:{backgroundColor:'#161D26',borderWidth:1,borderColor:'#34475C',color:'#FFFFFF',padding:16,borderRadius:8},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',gap:8},stat:{backgroundColor:'#161D26',borderColor:'#293544',borderWidth:1,padding:14,borderRadius:8,width:'48%',flexGrow:1},value:{color:'#E8EDF2',fontSize:20,fontWeight:'bold'},footer:{color:'#667788',textAlign:'center',marginTop:25,fontSize:12}});
