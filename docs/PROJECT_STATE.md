# Stato del progetto — 9 dicembre 2026

MEC-007 r7 / QA-001-A: riferimento approvato del Date Picker integrato con PR #23. Correzione del selettore condiviso e visualizzazione immediata dell'età in PR separata. [Controlli e rapporto D13](implementation/MEC-007-date-picker-fidelity.md). Review UI/UX, verifica del runtime mobile e playtest pendenti.

D13/F01 — MEC-007 r7 Date Picker: riferimento interattivo confermato dal responsabile e archiviato in [date-picker-r7.md](design/references/MEC-007/date-picker-r7.md) (commit 420b14c375c021c9035d0ebf06ee7eabb0002f50). Riferimento comportamentale approvato; trasposizione HTML non equivale al popup originale pixel-perfect. Correzione runtime e verifica di fedeltà pendenti; nessuna modifica alle regole o agli hash MEC.

D13: standard permanente [UI/UX Fidelity Gate](UI_UX_FIDELITY_GATE.md) approvato dal responsabile dopo riscontro di difformità nel selettore date MEC-007 r7. Obbligatorio riferimento archiviato e confronto runtime prima del merge UI. Caso date da verificare separatamente; nessun PASS retroattivo, nessuna modifica runtime. Integrazione documentale soggetta ai controlli PR.

MEC-007 r7: Character Creator implementato sulla base della PR design #20. Coperti selettori data, biografia guidata e avanzata, euro, slider, orientamenti descrittivi, riepilogo modificabile e diagnostica della bozza. QA-001, QA-002 e QA-002-A verificati automaticamente nei casi descritti, regressione Android fisica pendente. 89 test automatici e bundle JS Android esportato. [Copertura](implementation/MEC-007-character-creator-r7.md).

MEC-007 r7: approvazione formale registrata il 10 dicembre 2026 per lo snapshot `197cc7bcdf871bb6aa582d995cd11c75cfc7069c`, SHA-256 `4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8`. Registro approved sul branch della PR #20; merge e verifica sul base pendenti. QA-001/002/002-A aperti. R6 già implementata nella preview precedente; nessun runtime, test o playtest r7 attestato. Le diciture candidate nella scheda sono storiche e non vanno riscritte.


MEC-007 r6: flusso Expo della prima preview collegato in una PR di implementazione per la [issue #17](https://github.com/alex111222333/republic-political-simulator/issues/17). G01/G02, sei passaggi, cinque tab, calendario e risposta alla reggenza. 81/81 test locali. Stato implementing. Verifica UI e playtest su dispositivo pendenti. [Copertura](implementation/MEC-007-preview-app.md).

MEC-007 revisione 6 approvata formalmente il 9 dicembre 2026 da Alessandro
Attanasio, perimetro prima preview e contratti inclusi. [Registro](mechanics/registry.json)
e [citazione originale](DECISIONS.md). Snapshot cbb99ec e hash invariati; nessuna
implementazione o validazione della nuova UI. PR #9 design da integrare dopo i controlli;
verificare approvazione sul base prima della distinta PR codice.


MEC-007 r6 proposed: contratti G01/G02 specificati per riepilogo personale
pre-conferma e contesti minimi setup/sessione. C01/C02/C03 confermate; candidata
alla revisione completa del responsabile, non approvata. Nuove viste ancora da
implementare dopo il gate; nessuna integrazione nell'app.


MEC-007 r5 proposed: il responsabile conferma 1A/2A/3A — riepilogo sintetico
espandibile, dati già esposti, preview in memoria. G01/G02 da chiudere; nessuna
approvazione formale della specifica o implementazione. [Scelte e perimetro](design/MEC-007-preview-scope.md).

MEC-007 r4 proposed: confronto PR #9 con main 05b1d18, candidato prima preview di
sessione, dati/azioni mappati alle API effettive e lacune di integrazione esplicite.
MEC-004 preview già implementing; non tutte le proiezioni necessarie alla UI sono
ancora disponibili. [Perimetro e punti aperti](design/MEC-007-preview-scope.md).
74/74 test del motore rieseguiti localmente; nessuna nuova UI, APK o approvazione.

MEC-007 r3 proposed: cinque screenshot originari forniti dal responsabile diventano
il riferimento visivo della proposta. Ricostruzione navigabile in
docs/design/MEC-007-shell-r3.html; impronte dei riferimenti in docs/design/references/MEC-007/.
Nessuna approvazione formale completa, nuova meccanica o integrazione runtime.

Aggiornamento estetico MEC-007: r2 proposed, mockup corrente
docs/design/MEC-007-shell-r2.html; flusso conservato e veste gestionale rifinita
dopo feedback. Nessuna approvazione formale o integrazione nell'app.

Aggiornamento design 9 dicembre 2026: MEC-007 revisione grafica 1 proposed sul branch
design/MEC-007-navigation. [Specifica](mechanics/MEC-007-navigation.md),
[verbale e limiti](design/MEC-007-review.md), shell interattiva di sola presentazione
in docs/design/MEC-007-shell-r1.html. Nessuna integrazione nell'app, nuova meccanica,
approvazione o validazione UI. Revisione progressiva iniziata dalla navigazione.


Incremento 1 MEC-004 r12 preview: validazione d'avvio, capacità ed esecuzione nel motore puro, profili e organi proiettati, finanze nazionali autorizzate, calendario +1/+7 e propria offerta di reggenza. 74/74 test locali superati. Stato implementing. [Contratti, copertura e dipendenze](implementation/MEC-004-preview-permissions.md). La versione giocabile è ancora 0.0.2.

Incremento 3 MEC-003: scadenze organizzative e reggenza statutaria con consenso, risposta NPC e storico serializzabile nel motore puro. 68/68 test locali superati. [Copertura](implementation/MEC-003-regency-calendar.md). Prossimo incremento: confine dei permessi e calendario di sessione MEC-004 r12 preview.

Incremento 2 MEC-003: scenario organizzativo sintetico, quattro statuti e organi derivati dagli incarichi. Fixture pre-scelta verificata con 191 unità, 396 posti ordinari e 194 titolari. 64/64 test locali superati. Stato implementing. [Dettagli e limiti](implementation/MEC-003-initial-organization.md). Seguono procedure temporali e reggenza.

Incremento 4 MEC-002: generatore iniziale dei profili NPC e composizione atomica del roster. Tutte le 30 professioni raggiungibili nei test con biografia e copertura economica valide, 59/59 test locali superati. [Copertura](implementation/MEC-002-npc-generation.md). MEC-002 implementing. L'integrazione nello scenario organizzativo prosegue con MEC-003.

Incremento 3 MEC-002: ricostruzione economica iniziale nel motore puro, con saldi derivati da impieghi, spese, sostegni e prestiti espliciti. 55/55 test locali superati. Stato implementing. [Contratto e copertura](implementation/MEC-002-initial-economy.md). Segue il generatore NPC. La versione giocabile è ancora 0.0.2. La PR di design #11 è integrata e MEC-004 r12 è approvata per la sola preview.

Incremento 2 MEC-002: cataloghi completi (16 percorsi/30 professioni), scuola di base, validazione cronologica e professionale condivisa per giocatore/NPC e calcolo delle competenze da periodi validi. **47/47 test locali superati**, incluse le regressioni precedenti. [Contratto, prove e limiti](implementation/MEC-002-biography.md). MEC-002 resta implementing; non ancora presenti ricostruzione economica iniziale, generazione NPC completa o integrazione nell'app. Le note sui primi incrementi sottostanti descrivono lo stato precedente.

PR #6 e #7 integrate, rispettivamente commit 5c433be e f434b0d, dopo CI design-check riuscite (#30: 27 test; #32: 34 test). Push main #33 riuscito. [Prove MEC-002](implementation/MEC-002-increments.md) e [prove MEC-003](implementation/MEC-003-increments.md). La versione giocabile è ancora 0.0.2: nessun collegamento dei nuovi moduli all'app, nessun APK o playtest nuovo. Parti ancora da sviluppare: economia iniziale e generazione NPC MEC-002, preset/statuti/organi/fixture completa MEC-003. Restano inoltre bloccate dalle dipendenze proposed le relative autorizzazioni operative, persistenza su dispositivo e nuova navigazione.

Aggiornamento MEC-003 9 dicembre 2026: fondamenta dei registri organizzativi e query pure, dopo PR #6 MEC-002 integrata in main (commit 5c433be). 34/34 test locali passati. MEC-002 e MEC-003 restano implementing, non complete o validate; nessuna integrazione nell'app. [Copertura e limiti MEC-003](implementation/MEC-003-increments.md). La PR #5 di design risulta integrata nel main di partenza; la precedente nota che la indicava subordinata all'integrazione è storica.

Aggiornamento implementazione 9 dicembre 2026: primo incremento MEC-002 nel motore puro, ancora non collegato all'app. Identità e seed persistenti nello stato serializzabile, date UTC, primitive matematiche, tratti e ideologia; 27/27 test locali superati. Stato MEC-002 implementing, non completata né validata. Dettagli, prove e parti mancanti in [MEC-002-increments](implementation/MEC-002-increments.md). Le descrizioni precedenti seguono come fotografia della versione giocabile 0.0.2.

Versione 0.0.2, ramo main. Build Android #3 riuscita, test automatici superati, utente conferma funzionamento sul telefono. Build: https://github.com/alex111222333/republic-political-simulator/actions/runs/48113962552

## Implementato
Menu e configurazione, nuovo partito con 100 iscritti e capitale 5–25k, quattro partiti esistenti, incarichi disponibili predefiniti per partito, organigrammi con nomi semplici, calendario 1/7 giorni, tick giornalieri per tutti i partiti, entrate/uscite cumulative e arretrati, variazione iscritti ogni 30 giorni simulati. Visibilità finanze per segretario e tesoriere. APK autonomo, workflow manuale. Test vincoli iniziali, tick, immutabilità e calendario.

## Limiti e debito tecnico
Economia nazionale e competenze statiche; nessuna AI decisionale completa, attività, storico transazioni, sedi individuali, personaggi con ID, nomine dinamiche, elezioni, salvataggi o cinque tab. Disponibilità ruoli fissa. Formule finanziarie illustrative: quote annuali pro rata arrotondate, costi giornalieri, crescita iscritti semplificata; non rappresentano contabilità definitiva. Possibile ripetizione nomi NPC. Validare input e migrare verso comandi con permessi reali. Non scambiare organigrammi semplici per personaggi simulati. README contiene descrizioni storiche della v0.0.1.

## Prossimo passo
v0.0.3 secondo ROADMAP e UI_UX_GUIDELINES. Prima leggere AGENTS e principi. Nessuna modifica di gameplay prevista nello sprint documentazione. Build manuale soltanto quando utile; artefatti scadono dopo 7 giorni. Non promettere aggiornamenti automatici senza configurazione.

## Design Approval Gate
Registro docs/mechanics con otto meccaniche (due approvate, sei proposte al momento dell'allineamento MEC-003), template e processo di approvazione
esplicita per revisione. Prima della v0.0.3 completare e approvare le specifiche pertinenti sul base;
la roadmap non autorizza da sola implementazione. Workflow design-check e test del controllo aggiunti
allo sprint infrastruttura. Nessuna modifica a gameplay, versione o APK v0.0.2.
Repository pubblica e protezione main attiva: PR obbligatorie e design-check required per tutti, incluso amministratori; ramo aggiornato, force push e cancellazione non consentiti. Verifica UI salvata e API in DESIGN_GATE_STATUS.md. Test locali e CI 20/20 superati; implementazione nella PR #1.

## Design v0.0.3 — MEC-002
MEC-002 Personaggi persistenti: design approvato (revisione 10 con rettifica formale), PR #2 integrata in main, design-check superato. [Specifica](mechanics/MEC-002-characters.md) e [registro autorevole](mechanics/registry.json). Nessuna implementazione, test della meccanica o playtest ancora eseguiti. MEC-003 è ora approvata; le dipendenze operative restano da approvare; rispettare le dipendenze MEC-003/004/006/007 prima delle relative funzionalità. Versione giocabile invariata 0.0.2.

## Design MEC-003 — 9 dicembre 2026
Revisione 6 approvata esplicitamente; [specifica](mechanics/MEC-003-organization.md) e [registro](mechanics/registry.json). PR #5 di solo design, integrazione subordinata ai controlli obbligatori. 53 decisioni condivise, organigramma, statuti, mandati, nomine dirette, rifiuto e reggenza limitata. MEC-008 proposed per v0.0.4. Nessuna implementazione, test della meccanica o playtest attestati; versione 0.0.2 invariata.

## Design MEC-004 — 9 dicembre 2026
Avviata proposta r1 nel branch design/MEC-004-permissions dal main 6d707a1.
[Specifica aperta](mechanics/MEC-004-permissions.md) e [analisi](design/MEC-004-review.md).
Gruppi A poteri/ambiti, B dati, C procedure/risorse, D cessazione/audit/deleghe.
Nessuna preferenza di dettaglio o approvazione attribuita al responsabile.
MEC-004 resta proposed/approval null; preview APK intermedia candidata,
non completamento della v0.0.3. Nessun codice, APK o playtest nuovo.

MEC-004 r2: confermate le tre preferenze del gruppo A (fonti, cumulo, territorio).
Gruppo B presentato come alternative proposte; specifica ancora incompleta,
registry proposed/approval null invariato. Nessuna implementazione autorizzata.

MEC-004 r3: B1a/B2a/B3a confermate come preferenze; aggiunto raccordo con profili,
privacy e stime della MEC-002 approvata. Gruppi C/D e dettagli B residui aperti.
Nessuna implementazione o nuova approvazione completa. MEC-004 proposed, approval null.

MEC-004 r4: confermate B4/B5/B6 su storico personale offerte, archivi della carica
per il successore e informazioni del reggente. Matrice concreta e gruppi C/D aperti.
Passaggio fra incarichi incompatibili ancora proposta non confermata.
Registry proposed/approval null invariato; nessun codice o nuovo playtest.

MEC-004 r5: confermate C1 passaggio unico fra incarichi incompatibili (necessaria
revisione separata MEC-003), C2 preview consultabile con comandi manuali di carriera
nel successivo incremento v0.0.3, C3 nominabili per primi ed esclusi consultabili
con motivo consentito. C su risorse e D ancora aperti; proposed/approval null.
Nessuna implementazione, modifica snapshot approvati o nuova validazione.

MEC-004 r6: confermate C4/C5/C6 su spese ordinarie, sedi e vacanza dell'autorità.
Matrice concreta, specifiche pertinenti MEC-001/005 e gruppo D ancora aperti.
Operazioni successive alla prima preview; nessun costo/soglia/budget approvato qui.
Registry proposed/approval null invariato, nessuna implementazione o nuovo playtest.

MEC-004 r7: confermate D1/D2/D3 su autorizzazioni pendenti e deleghe future.
Preferenze A/B/C/D raccolte; matrice concreta, errori/audit, eventi, test e dipendenze
ancora da completare. Specifica non ancora approvabile; proposed/approval null.
D2/D3 non introducono deleghe operative v0.0.3. Nessun codice o nuova validazione.

MEC-004 r8: [matrice dei permessi proposta](design/MEC-004-permission-matrix.md)
con preview/incrementi/futuro distinti e dieci lacune esplicite; nessuna nuova
approvazione attribuita dalla richiesta di preparazione. Matrice da revisionare,
meccanica proposed/approval null invariata. Nessun codice, APK o playtest nuovo.

MEC-004 r9/matrice r2: E1/E2/E3 confermate; statuto pubblico, reggente senza
nuovi documenti interni nella preview, scadenze e successione/reggenza automatiche
MEC-003 incluse con consenso obbligatorio e policy NPC. Comandi manuali ordinari
rinviati come C2; Q2/Q3/Q5 chiusi come direzione, non implementati. Proposed/approval null.

MEC-004 r10/matrice r3: F1/F2/F3 confermate su errori senza conseguenze,
storico sintetico/dettagliato e bozza ripulita conservata in sessione. Q6 visibile
chiuso, codici e contratto tecnico proposti da revisionare. Nessuna approvazione
completa o implementazione; registry proposed/approval null invariato.

MEC-004 r11: [contratti e casi limite candidati](design/MEC-004-contracts-preview.md),
sei contratti T01–T06 e trenta casi K01–K30. Non test del risolutore eseguiti.
G1 sul perimetro della revisione formale ancora da scegliere; nessuna riduzione
tacita dello scope o nuova approvazione. Proposed/approval null invariato.

MEC-004 r12 candidata alla revisione formale della preview: G1 A confermata,
snapshot unico con matrice/contratti/criteri/test, allegati solo lettura/storico.
[Riepilogo](design/MEC-004-formal-review.md). Nessuna approvazione formale ancora
attribuita, proposed/approval null invariato. Incrementi futuri non operativi;
un eventuale stato successivo MEC-004 dovrà riferirsi al perimetro effettivamente
approvato e implementato, non all'intera futura v0.0.3. Nessun codice/APK nuovo.

## MEC-004 — approvazione formale preview, 9 dicembre 2026
Revisione 12 approvata dal responsabile: registry approved, evidenza in DECISIONS,
snapshot/hash immutati. Approvazione limitata alla preview, non agli incrementi
futuri o all'intera v0.0.3. Nessun codice autorizzativo ancora implementato/testato,
nessuna nuova UI, APK o playtest. PR #11 design da integrare dopo controlli;
verificare presenza sul base prima della distinta PR runtime.
