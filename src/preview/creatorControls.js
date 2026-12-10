import React, {useMemo,useRef,useState} from 'react';
import {Modal,PanResponder,SafeAreaView,ScrollView,View} from 'react-native';
import {Action,Body,Field,Heading,Picker,palette,ui} from './ui';
import {dateChoices,italianDate,months,numeric} from './creatorInput.mjs';

export function DateField({label,value,onChange,bounds,error}) {
  const [open,setOpen] = useState(false);
  return <View style={ui.column}>
    <Body>{label}</Body>
    <Action label={italianDate(value)} accessibilityLabel={label + ', ' + italianDate(value)} onPress={() => setOpen(true)}/>
    {error && <Body style={ui.error}>{error}</Body>}
    {open && <DateDialog label={label} value={value} bounds={bounds} cancel={() => setOpen(false)}
      confirm={iso => {onChange(iso);setOpen(false);}}/>}
  </View>;
}

function DateDialog({label,value,bounds,cancel,confirm}) {
  const years = useMemo(() => dateChoices(bounds),[bounds]);
  const [yearText,monthText,dayText] = (value || '').split('-').map(Number);
  const [parts,setParts] = useState({year:yearText,month:monthText,day:dayText});
  const year = years.find(item => item.year === parts.year);
  const month = year?.months.find(item => item.month === parts.month);
  const selected = month?.days.find(item => item.day === parts.day);
  return <Modal visible animationType="none" onRequestClose={cancel}>
    <SafeAreaView style={ui.root}>
      <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={ui.page}>
        <Heading>{label}</Heading>
        <Picker label="Anno" options={years.map(item => ({id:item.year,label:String(item.year)}))}
          value={parts.year} onChange={next => setParts({...parts,year:next})}/>
        {year && <Picker label="Mese" options={year.months.map(item => ({id:item.month,label:months[item.month-1]}))}
          value={month?.month} onChange={next => setParts({...parts,month:next})}/>}
        {month && <Picker label="Giorno" options={month.days.map(item => ({id:item.day,label:String(item.day)}))}
          value={selected?.day} onChange={next => setParts({...parts,day:next})}/>}
        {!years.length && <Body muted>Nessuna data disponibile per questo periodo.</Body>}
        <View style={ui.row}>
          <Action label="Annulla" onPress={cancel}/>
          <Action label="Conferma data" disabled={!selected} onPress={() => confirm(selected.iso)}/>
        </View>
      </ScrollView>
    </SafeAreaView>
  </Modal>;
}

export function CreatorSlider({label,value,minimum=0,maximum=100,onChange,description,poles,error}) {
  const width = useRef(0);
  const origin = useRef(0);
  const handlers = useRef({});
  handlers.current = {onChange,minimum,maximum};
  function point(x) {
    if (!width.current) return;
    const {minimum:min,maximum:max,onChange:change} = handlers.current;
    const fraction = Math.max(0,Math.min(1,x/width.current));
    change(String(Math.round(min+fraction*(max-min))));
  }
  const responder = useMemo(() => PanResponder.create({
    onStartShouldSetPanResponder:() => true,
    onPanResponderGrant:event => {
      origin.current = event.nativeEvent.locationX;
      point(origin.current);
    },
    onPanResponderMove:(_event,gesture) => point(origin.current+gesture.dx),
    onPanResponderTerminationRequest:() => true,
  }),[]);
  const actual = numeric(value);
  const bounded = Number.isFinite(actual) ? Math.min(maximum,Math.max(minimum,actual)) : minimum;
  const percent = (bounded-minimum)/(maximum-minimum)*100;
  return <View style={ui.card}>
    <Body>{label} · {value}</Body>
    {description && <Body muted>{description}</Body>}
    {poles && <View style={[ui.row,ui.spread]}><Body muted>{poles[0]}</Body><Body muted>{poles[1]}</Body></View>}
    <View {...responder.panHandlers} accessible focusable accessibilityRole="adjustable" accessibilityLabel={label}
      accessibilityValue={{min:minimum,max:maximum,now:Math.round(bounded),text:String(value) + (description ? ' · ' + description : '')}}
      accessibilityActions={[{name:'increment',label:'Aumenta'},{name:'decrement',label:'Diminuisci'}]}
      onAccessibilityAction={event => {
        const name = event.nativeEvent.actionName;
        if (name === 'increment' || name === 'decrement') {
          onChange(String(Math.min(maximum,Math.max(minimum,bounded+(name === 'increment' ? 1 : -1)))));
        }
      }}
      onLayout={event => {width.current=event.nativeEvent.layout.width;}}
      style={{minHeight:48,justifyContent:'center',borderRadius:8,borderWidth:1,borderColor:palette.border}}>
      <View pointerEvents="none" style={ui.bar}>
        <View style={[ui.barFill,{width:percent+'%'}]}/>
        <View style={{position:'absolute',top:-5,left:percent+'%',width:15,height:15,borderRadius:8,
          backgroundColor:palette.accent,transform:[{translateX:-7}]}}/>
      </View>
    </View>
    <Field label={label + ' · valore esatto'} value={value} onChangeText={onChange} inputMode={minimum < 0 ? 'text' : 'decimal'} numeric/>
    {error && <Body style={ui.error}>{error}</Body>}
  </View>;
}
