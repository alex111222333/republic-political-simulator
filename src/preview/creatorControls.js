import React, {useEffect,useMemo,useRef} from 'react';
import {PanResponder,View,useWindowDimensions} from 'react-native';
import {WebView} from 'react-native-webview';
import {Body,Field,palette,ui} from './ui';
import {isSelectableDate,italianDate,numeric} from './creatorInput.mjs';
import {datePickerDocument} from './datePickerDocument.mjs';

const pickerSource = {html:datePickerDocument,baseUrl:'about:blank'};

export function DateField({label,value,onChange,bounds,error}) {
  const {fontScale} = useWindowDimensions();
  const field = useRef(null);
  const {minimum,maximum} = bounds;
  const available = minimum <= maximum;
  const valid = isSelectableDate(value,bounds);
  const script = `window.updateDateField?.(${JSON.stringify({label,minimum,maximum,
    value:valid ? value : '',display:italianDate(value),fontSize:16*fontScale})}); true;`;
  useEffect(() => {field.current?.injectJavaScript(script);},[script]);
  return <View style={ui.column}>
    <Body>{label}</Body>
    {available ? <WebView ref={field} source={pickerSource} originWhitelist={['about:blank']}
      onLoadEnd={() => field.current?.injectJavaScript(script)}
      onMessage={event => {
        const selected = event.nativeEvent.data;
        if (selected !== value && isSelectableDate(selected,bounds)) onChange(selected);
      }}
      scrollEnabled={false} setBuiltInZoomControls={false} textZoom={100}
      containerStyle={{flex:0,backgroundColor:palette.background,height:Math.max(48,32*fontScale)}}
      style={{backgroundColor:'transparent'}}/>
      : <Body style={ui.input}>{italianDate(value)}</Body>}
    {!available && <Body muted>Nessuna data disponibile per questo periodo.</Body>}
    {(error || value && !valid) && <Body style={ui.error}>
      {error || 'La data selezionata è fuori dall’intervallo disponibile.'}
    </Body>}
  </View>;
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
