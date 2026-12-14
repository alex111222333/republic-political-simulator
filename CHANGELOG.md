# Changelog

## In revisione - Date Picker MEC-007 r7
- Campo data compatto, selettore nativo e aggiornamento immediato di data ed età. Componente condiviso con biografia, abitazioni, sostegni e prestiti. QA-001-A resta aperto per verifica su app mobile e review UI/UX.

## In sviluppo — Character Creator MEC-007 r7
- Selettori delle date, editor biografico guidato e avanzato, importi in euro, slider e orientamenti descrittivi, riepilogo modificabile.
- Diagnostica della bozza e riallineamento confermato dell’abitazione predefinita. 89 test superati e bundle JS Android esportato. Verifica Android fisica pendente per QA-001 e QA-002 (incluso QA-002-A).

## In sviluppo — prima preview MEC-007 r6
- Collegati riepilogo G01, contesti G02, creazione in sei passi e cinque sezioni della preview Expo.
- Calendario +1/+7, viste correnti, offerte proprie e sessione in memoria. 81 test locali superati. Playtest su dispositivo pendente.

## Approvazione design MEC-007 r6 — 2026-12-09
- Approvazione esplicita di Alessandro Attanasio del commit cbb99ec registrata con
  fonte chat/turn/messaggio recuperabile, citazione reale e SHA-256 della specifica.
- Registro approved; snapshot invariato. Nessuna implementazione, APK o playtest
  della nuova UI. Integrazione PR design #9 dopo controlli, codice in PR separata.


## MEC-007 r6 — contratti preview candidati — 2026-12-09
- Specificati G01 riepilogo personale prima della scelta partito e G02 contesti
  minimi setup/sessione, con whitelist, invalidazione e piano dei casi limite.
- Contratti inclusi integralmente nella scheda per la revisione formale; proposed,
  nessuna API nuova implementata, modifica di snapshot approvati o APK.


## MEC-007 r5 — scelte confermate — 2026-12-09
- Confermate 1A/2A/3A: riepilogo sintetico espandibile, dati già esposti dal motore,
  preview in memoria. Specifica ancora proposed; contratti G01/G02 da chiudere.
- Nessuna modifica a codice, meccaniche approvate, mockup o versione giocabile.


## MEC-007 r4 — candidato prima preview — 2026-12-09
- Audit del motore main 05b1d18 e confronto con PR #9; perimetro P1 e criteri
  candidati, distinzione fra API disponibili, lacune di integrazione e dati demo.
- Aggiornata la dipendenza MEC-004 preview già implementing; r3 resta riferimento
  estetico, non dataset di sessione. Nessuna approvazione, codice UI o motore nuovo.
- 74/74 test del motore eseguiti localmente; nessun APK/playtest attestato.


## Riferimento visivo MEC-007 r3 — 2026-12-09
- Recuperato il riferimento effettivo tramite cinque screenshot forniti dal responsabile,
  identificati con hash senza pubblicare gli originali; ricostruite le cinque sezioni navigabili.
- Serie grafiche sintetiche e contenuti demo dichiarati, comandi gestionali disabilitati.
  Mantenute le regole MEC-002/003, inclusa la Direzione nel preset collegiale.
- Stato proposed; nessuna integrazione nel motore o nuova approvazione meccanica.


## Proposta estetica MEC-007 r2 — 2026-12-09
- Shell rifinita dopo feedback: marchio, gerarchia, card statistiche e profilo,
  calendario compatto, separatori e selezione tab; palette e flusso preservati.
- Mockup r1 conservato. R2 proposta senza nuove meccaniche o approvazione formale.


## Proposta grafica MEC-007 — 2026-12-09
- Revisione 1 proposed: design system, componenti, cinque tab, layout, statistiche,
  editor/profili MEC-002, riservatezza e smartphone. Shell interattiva di design separata dal runtime.
- Fixture dichiarate e comandi di gioco disabilitati con motivo. Nessuna nuova regola,
  dipendenza, modifica app/motore o approvazione; revisione progressiva da svolgere.


## Unreleased — fondazioni v0.0.3
- MEC-004 incremento 1: setup e permessi della preview nel motore puro, viste autorizzate, calendario +1/+7 e risposte proprie. 74 test locali superati.
- MEC-003 incremento 3: scadenze, successione statutaria, consenso e reggenza nel motore puro. 68 test locali superati.
- MEC-003 incremento 2: scenario organizzativo iniziale, quattro preset statutari, composizione degli organi e query d'idoneità. 64 test locali superati.
- MEC-002 incremento 4: generazione dei profili NPC e del roster con validatori condivisi, 59 test locali superati. Roster ancora da collegare allo scenario organizzativo.
- MEC-002 incremento 3: ricostruzione di redditi, abitazione, sostegni, prestiti e saldi personali iniziali nel motore puro. 55 test locali superati. Generatore NPC e integrazione applicativa ancora da sviluppare.
- MEC-002 incremento 2: cataloghi approvati di 16 percorsi e 30 professioni, scuola di base, validazione cronologica/professionale e competenze da periodi validi. 47 test locali superati; finanze biografiche, generatore NPC e UI ancora mancanti. Specifiche/hash e runtime v0.0.2 invariati.
- MEC-003 incremento 1: validazione strutturale di territori, unità, posti, membership e mandati; query attività, vacanze e copertura con reggenza distinta. 34 test locali superati. Non collegato all'app; statuti, procedure e scenario completo ancora mancanti.
- MEC-002 incremento 1: identità serializzabili con ID monotoni, seed e substream riproducibili, date UTC, primitive di skill, tratti, ideologia e reddito previsto. Moduli puri non collegati all'app; nessuna meccanica completa o playtest attestato.
- 27 test automatici locali superati, inclusi i 20 precedenti; specifiche approvate e runtime v0.0.2 invariati. Dettagli in docs/implementation/MEC-002-increments.md.

## Design MEC-002 — 2026-12-08
- Approvata revisione 10 Personaggi persistenti, rettifica formale autorizzata, hash registrato e PR #2 integrata dopo design-check.
- 57 decisioni consolidate; allineamento della documentazione generale. Nessuna modifica a gameplay, versione o APK; test e playtest della meccanica non eseguiti.

## Design Approval Gate — 2026-12-08
- Registro MEC e sette proposte v0.0.3, template, prove di approvazione esplicita per revisione e manifest PR.
- Workflow design-check su PR/push main e test per specifiche mancanti, non approvate e tracciabilità incompleta.
- Documentazione delle verifiche reali e dei limiti amministrativi; nessuna modifica al gameplay v0.0.2.

## Documentazione — 2026-12-08
- Memoria permanente del progetto: AGENTS, principi, GDD, gameplay, UI, architettura, roadmap, stato, decisioni.
- Nessuna modifica intenzionale al gameplay o alla versione.

## 0.0.2
- Motore puro con tick giornalieri, partiti, budget, ruoli e organigrammi.
- Finanze e iscritti dinamici per tutti i partiti; visibilità finanziaria.
- Test Node e build APK manuale GitHub Actions; build #3 riuscita e playtest Android confermato.
- Limiti: dati macro e competenze statiche, nessuna persistenza o AI decisionale completa.

## 0.0.1
- Prototipo Expo con menu, scelta partito e ruolo, dashboard statica e calendario.
- Test manuale in Expo riuscito.

## Design MEC-004 — 2026-12-09 — proposta
- Revisione di lavoro 1: analisi vincoli MEC-002/003 e interfaccia candidata MEC-007,
  alternative per fonti/cumulo/territorio, quattro gruppi di revisione e scope preview.
- Registro proposed/approval null invariato. Nessun codice, approvazione o APK nuovo.

- MEC-004 r2: registrate le tre preferenze confermate del gruppo A; proposte B1/B2/B3
  sull'accesso alle informazioni. Nessuna approvazione formale o modifica runtime.

- MEC-004 r3: registrate le tre preferenze B confermate; raccordo documentale
  profili/permessi MEC-002, conservando specifica/hash e implementazione esistenti.

- MEC-004 r4: registrate le preferenze B4/B5/B6 confermate; proposta sul cambio
  fra incarichi incompatibili tenuta separata. Nessuna approvazione completa o codice.

- MEC-004 r5: confermate C1/C2/C3 su passaggio unico fra incarichi incompatibili,
  preview consultabile e lista candidati. C1 richiede revisione separata MEC-003;
  nessuno snapshot approvato modificato, nessun codice o nuova approvazione completa.

- MEC-004 r6: registrate C4/C5/C6 confermate su autorizzazioni finanziarie, sedi
  e assenza di supplenza automatica. Parametri economici e matrice concreta aperti;
  nessuna approvazione completa o modifica runtime.

- MEC-004 r7: registrate D1/D2/D3 confermate; elenco dei punti aperti prima della
  revisione formale. Deleghe soltanto direzione futura v0.0.4; nessun codice.

- MEC-004 r8: matrice documentale dei permessi, profili/ambiti/condizioni,
  quattro preset, fixture e punti aperti. Proposta, nessuna implementazione.

- MEC-004 r9/matrice r2: registrate E1/E2/E3 confermate, Q2/Q3/Q5 chiuse come
  direzione. Statuto pubblico, informazioni reggente e reggenza automatica preview;
  consenso conservato con P18/P19. Nessuna implementazione o nuova approvazione completa.

- MEC-004 r10/matrice r3: registrate F1/F2/F3 confermate, aggiunti esempi,
  codici tecnici candidati e casi limite. Nessuna implementazione o nuovo APK.

- MEC-004 r11: contratti preview candidati, trenta casi limite e percorso verso
  snapshot formale; G1 preview-first/completa ancora proposto. Nessun codice.

- MEC-004 r12 candidata: G1 A selezionata, specifica completa dell'incremento
  preview in un unico snapshot con 20 righe, sei contratti, 14 criteri e 30 casi.
  Allegati storici e riepilogo di revisione; nessuna approvazione formale o codice.

## MEC-004 — approvazione formale preview — 2026-12-09
- Approvata revisione 12 dal responsabile con citazione reale, fonte recuperabile
  e SHA-256 nel registro; snapshot immutato. Perimetro soltanto preview.
- Nessuna implementazione, nuovo test del risolutore, APK o playtest attestati.
