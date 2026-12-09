import React, {useCallback, useRef, useState} from 'react';
import {Platform, SafeAreaView, ScrollView, StatusBar, Text, View} from 'react-native';
import {createPreviewCoordinator} from './src/simulation/preview-coordinator.mjs';
import Setup from './src/preview/Setup';
import Session from './src/preview/Session';
import {Action, Body, Heading, palette, ui} from './src/preview/ui';

export default function App() {
  const coordinator = useRef(null);
  const [phase,setPhase] = useState('intro');
  const [setup,setSetup] = useState(null);
  const [revision,setRevision] = useState(0);

  const begin = useCallback(() => {
    const current = createPreviewCoordinator(Math.floor(Math.random() * 0x100000000));
    coordinator.current = current;
    setSetup(current.setup().value);
    setPhase('setup');
  },[]);
  const exit = useCallback(() => {
    coordinator.current = null;
    setSetup(null);
    setPhase('intro');
  },[]);
  const confirm = useCallback(draft => {
    const result = coordinator.current.confirm(draft);
    if (result.status === 'allowed') setPhase('session');
    return result;
  },[]);
  const command = useCallback(request => {
    const result = coordinator.current.command(request);
    setRevision(previous => previous + 1);
    return result;
  },[]);
  const readViews = useCallback(selection => coordinator.current.views(selection),[]);

  const androidInsets = Platform.OS === 'android' ? {paddingTop:StatusBar.currentHeight ?? 0,paddingBottom:16} : null;
  return <SafeAreaView style={[ui.root,androidInsets]}>
    <StatusBar barStyle="light-content" backgroundColor={palette.background}/>
    <View style={ui.frame}>
      {phase === 'intro' && <ScrollView contentContainerStyle={ui.page}>
        <Text style={ui.brand}>REPUBLIC</Text>
        <Heading>Preview giocabile</Heading>
        <Body>Sandbox politica · Preview v0.0.3</Body>
        <View style={ui.card}>
          <Heading small>Sessione in memoria</Heading>
          <Body>La partita corrente andrà persa se chiudi l’app o abbandoni la sessione.</Body>
        </View>
        <Action label="Nuova partita" onPress={begin}/>
      </ScrollView>}
      {phase === 'setup' && <Setup setup={setup} exit={exit} confirm={confirm}
        readSchool={coordinator.current.school} readSummary={coordinator.current.summary}/>}
      {phase === 'session' && <Session catalogs={setup.catalogs} readViews={readViews} command={command} exit={exit} revision={revision}/>}
    </View>
  </SafeAreaView>;
}
