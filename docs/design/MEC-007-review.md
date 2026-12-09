# MEC-007 — verbale design r1 — 9 dicembre 2026

## Approvazione formale r6 — 9 dicembre 2026
Responsabile Alessandro Attanasio approva esplicitamente r6 al commit cbb99ec,
perimetro prima preview e contratti descritti. Fonte recuperata nel thread
01a25802-761f-7e11-b21f-f120e0d9918a, turn 01a25aff-9e28-7780-9654-c495c9d08a12,
user message 01a25aff-9e75-7bb3-bc34-5de96203763b; citazione integrale in DECISIONS.
Registro approved con SHA-256 LF a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2.
Specifica e mockup approvati lasciati invariati. Nessun test G01/G02 implementato,
nessuna nuova UI/APK/playtest attestati. PR #9 solo design da integrare dopo CI;
verificare poi hash/registro nel base prima di aprire il distinto lavoro di codice.


## R6 — contratti candidati completati — 9 dicembre 2026
G01/G02 definiti in [documento di lettura](MEC-007-preview-contracts.md) e inclusi
integralmente nella scheda. Specificati input/output e limiti, assenza di mondo
pre-creato, coerenza riepilogo/conferma e invalidazione di risultati vecchi;
contesti setup/sessione con sola whitelist. Riepilogo prima del partito: nessun
riordino dei sei passi MEC-002. Stile r3 e scelte C01/C02/C03 invariati.
La richiesta «ok procediamo» non approva la specifica. Contratti non implementati;
la tabella casi limite è piano futuro, non test già svolti delle nuove API.
Verifiche r6 eseguite: npm test 74/74 pass, checkDesign programmatico su otto
file documentali senza errori, inclusione integrale del contratto nella scheda
normativa verificata. Hash SHA-256 LF candidato r6:
a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2.
Hash identificativo della proposta, non prova di approvazione. Nessuna nuova
validazione delle API mancanti o su dispositivo dichiarata.


## R5 — conferma delle tre preferenze — 9 dicembre 2026
Il responsabile risponde «confermo» alla proposta 1A/2A/3A: C01 riepilogo sintetico
con dettagli, C02 viste già esposte, C03 sessione in memoria. Registrato il consenso
su queste scelte, senza attribuire approvazione formale all'intera MEC-007.
Specifica e documento di perimetro allineati; mockup r3 e snapshot approvati invariati.
Restano G01/G02 prima della revisione completa; nessun codice implementato.


## R4 — confronto e candidato P1 — 9 dicembre 2026
Richiesta di confronto prima dell'approvazione, non approvazione formale.
Fonti main 05b1d1816ab461fc310084b3cabbd405def290c0 e PR #9 head 78765bf.
La r3 resta estetica di riferimento; [analisi corrente](MEC-007-preview-scope.md)
e testo integrale candidato in MEC-007 r4. Nessuna nuova versione di mockup creata.
Il candidato P1 usa soltanto proiezioni autorizzate, esclude ledger e dati demo
non macro dalla sessione, include le proprie offerte e calendario MEC-004 r12.
G01/G02 e scelta della sessione volatile impediscono di presentare già chiusa la
revisione formale. Non aggirare le lacune leggendo lo stato interno da React Native.
Conservate tutte le aggiunte UI e gli aggiornamenti di main nei documenti condivisi.
Nessuna modifica agli snapshot approvati, al motore o alla versione giocabile.
Audit eseguito sulle API con fixture valida e npm test **74/74 pass**, zero fallimenti;
nessun test UI, build APK o playtest attestato. checkDesign programmatico sul diff
di undici file documentali verso main: nessun errore. Nessuna nuova CI remota attestata qui.


## Allineamento del branch UI a main — 9 dicembre 2026
Richiesta esplicita del responsabile di allineare il branch UI. Main di riferimento:
6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d (PR #10, incremento biografie MEC-002).
Head UI precedente: 10e7929d40e7f4c5d798317c06df43e4e37362cb; base comune 0967de4.
Recuperati due commit main tramite merge conservativo con entrambi i genitori,
senza rebase, force push o modifica di main. Sovrapposizioni documentali risolte
conservando integralmente le aggiunte UI e il corpo aggiornato di main in CHANGELOG,
DECISIONS, PROJECT_STATE e ROADMAP. Mockup r1/r2/r3, specifica MEC-007 e manifest
dei riferimenti invariati. Codice, test, configurazione e specifiche approvate
ereditati da main senza modifiche aggiuntive della proposta.

Verifiche sulla copia isolata del risultato: npm test **47/47 pass**, zero fallimenti;
checkDesign programmatico sul diff documentale verso main senza errori.
MEC-007 resta proposed / approval null, PR di design in bozza, nessun merge in main
o nuova validazione su dispositivo. Aggiornamento remoto con controllo dell'head
atteso per evitare sovrascrittura di contributi concorrenti.


## Riferimento effettivo r3 — 9 dicembre 2026
Il responsabile fornisce le immagini originali e chiede esplicitamente di seguirle.
Le interpretazioni r1/r2 non sono più il riferimento visivo corrente. Provenienza e
impronte nel [manifest](references/MEC-007/manifest.json), [mockup r3](MEC-007-shell-r3.html).
Gli originali restano allegati alla chat. Il controllo automatico ha rifiutato il
caricamento sul repository pubblico perché manca autorizzazione esplicita a pubblicare
le immagini dell'utente. Nessun caricamento riuscito, nessun aggiramento: il salvataggio
di design procede con riferimenti testuali e hash, senza pubblicare i PNG.
Le immagini sono la fonte grafica, non approvazioni delle meccaniche o dati del motore.
La r3 riproduce header/calendario/card/tab, contenuti dimostrativi e struttura delle
cinque sezioni. Sottosezioni Partito, profilo NPC, sezioni Stato e filtri finanziari
sono interazioni di presentazione. Schermate prive di riferimento rimangono dichiarate
da progettare. Le serie dei grafici sono sintetiche, con tabella e unità: non sono
state estratte dal motore o recuperate dai pixel. La serie finanziaria pre-fondazione
è dichiarata soltanto illustrazione, non storico reale.

Adeguamento necessario ai contenuti approvati: Collegiale → elezione in Direzione
MEC-003 invece di Congresso nel vecchio esempio. Sette skill del riferimento sono
una selezione dimostrativa, il modello approvato rimane a dieci. Notorietà/consenso,
relazioni/attività/agenda non introdotti come meccaniche. Contesto demo segretario,
quindi finanze visibili solo come fixture; nessuna autenticazione simulata.

Verifiche locali r3: npm test **34/34 pass**; esecuzione con DOM ridotto delle cinque
destinazioni, sottosezioni Partito/Stato, profilo/ritorno, filtri di periodo: pass.
Verificati totale entrate 310+600=910, uscite 100+600+390=1090, saldo mensile -180,
variazione 15000→14820=-1.2%, ultimo incremento PIL sintetico +0.8%.
Geometria SVG finita nel controllo a larghezza 320 px; non equivale a verifica visiva.
Nessuna ispezione browser, validazione pixel-perfect, safe area o dispositivo dichiarata.
checkDesign programmatico sul diff documentale finale: nessun errore. Registry
MEC-007 sempre proposed / approval null; nessuna attestazione di nuova CI remota.


## Aggiornamento estetico r2 — 9 dicembre 2026
Feedback: r1 troppo lontana dal concept precedente, flusso accettabile per ora.
Richiesta di rifinitura, nessuna approvazione formale. [Shell r2 corrente](MEC-007-shell-r2.html),
r1 conservata come documento storico. Marchio e gerarchia più marcati, calendario compatto,
card con numeri tabulari, identità/monogrammi, pannello riservato e barra tab rifiniti.
Palette ufficiale e flusso invariati, nessuna nuova meccanica o controllo gestionale attivo.
Riferimenti testuali recuperati da 03 — UI / UX e 00_Project_Management; il sorgente
grafico completo delle vecchie anteprime non è stato restituito dalla lettura delle chat.
La r2 interpreta la direzione recuperata, non certifica identità pixel-perfect.

Verifiche r2: npm test **34/34 pass**, checkDesign programmatico senza errori;
cinque destinazioni, selezione unica, profilo/ritorno e assenza rete eseguiti con DOM ridotto: pass.
Icone dinamiche inizializzate dopo cambio vista. Nessuna ispezione browser, validazione
su smartphone, contrasto o playtest attestati. Stato MEC-007 proposed, approval null;
la frase «il flusso mi può anche andare bene ora» non è approvazione della specifica.


## Stato e fonti
Proposta, non implementazione o approvazione. Base remoto main
5c433be674beebe5d8a0bee3030f47a93c2db30a; branch remoto creato
design/MEC-007-navigation dopo verifica branch e PR (nessuna PR aperta alla lettura).
MEC-002 implementing con approvazione rev.10 rettificata; MEC-003 inizialmente approved, ora implementing;
MEC-007 proposed e approval null nel registro, invariato. Le etichette storiche nelle
schede approvate non prevalgono sul registro e non sono state modificate.

Letti AGENTS, DESIGN_PRINCIPLES, PROJECT_STATE, ROADMAP, UI_UX_GUIDELINES,
DECISIONS, DEVELOPMENT_WORKFLOW, mechanics/README e specifiche MEC-002/007;
consultati anche MEC-003, checker, App.js e src/simulation/world.mjs al base.
La cartella principale locale è snapshot senza Git; checkout annidato republic su
feature/MEC-003-organization-foundations con modifiche esistenti, lasciate intatte.
Review locale isolata estratta tramite git archive dal commit ufficiale disponibile.
Rete Git diretta non disponibile (DNS); salvataggio remoto attraverso connessione GitHub.
Il flag protected della lista branch non costituisce qui nuova verifica amministrativa.

## Materiale e revisione progressiva
[Specifica](../mechanics/MEC-007-navigation.md) include sistema visivo e criteri
per tutte le aree richieste. [Shell r1](MEC-007-shell-r1.html) è un frammento di
presentazione per la chat, non una schermata React Native o un sito pubblicato.
Interazioni locali: cinque destinazioni, origine dati, profilo da Partito e ritorno;
opzioni di revisione larghezza/densità dove il visualizzatore le supporta.
Calendario e nomina disabilitati con spiegazione; niente tick, salvataggi o permessi simulati.
Contesto demo iscritto; vista Finanze riservata senza saldo privato inserito.
Nome, partito, data e iscritti sono fixture. PIL è esempio statico v0.0.2 con periodo N/D.
I profili non contengono valori NPC segreti. Nessun grafico storico inventato.

Prima si revisiona R1-A shell e R1-B densità; poi mockup dettagliati delle schermate,
editor e grafici per discutere R1-C/D. Non chiedere ancora approvazione formale complessiva.
Il frammento non valida barre persistenti native, safe area, tastiera o accessibilità Android.

## Verifiche effettive
- npm test prima dell'allineamento: **27/27 pass**; rieseguito sul base 0967de4
  con documentazione r1 allineata: **34/34 pass**, zero fallimenti.
- Nessuna build APK o playtest dispositivo eseguiti; nessun test UI runtime dichiarato.
- checkDesign eseguito sui sette file documentali cambiati: nessun errore. È il
  controllo strutturale programmatico; non è una nuova attestazione CI remota.
- Interazioni del frammento eseguite con DOM ridotto: cinque destinazioni, selezione
  unica, apertura profilo/ritorno, nessuna chiamata di rete: pass. Nessuna ispezione
  visiva browser eseguita; responsive, focus reale, contrasto e dispositivo da validare.
- Hash SHA-256 LF specifica r1 allineata: ee141543b14ad20b97266b4383d4287d7f2f3697713ca23088433c97f8f0c00c.
  Hash identifica una proposta, non costituisce approvazione.

## Allineamento concorrente
Durante la preparazione main è avanzato a 0967de40380a27c52a3b2a68320de0ee396f6079
con PR #7/#8 (MEC-003 e prove CI). Il branch di design incorpora quel base, preservando
le modifiche altrui. La proposta non modifica runtime o registro rispetto al nuovo base.

## Gate e blocchi
La proposta può essere salvata; implementazione MEC-007 bloccata finché revisione
completa approvata con autore/data/fonte/citazione/hash non è integrata sul base.
MEC-001/004/005/006 ancora proposte bloccano rispettivamente sedi, autorizzazioni,
ledger e salvataggi. MEC-008 futura; nessuna operatività relazionale introdotta.
Diff soltanto documentale; .design/change.json non richiesto, nessuna modifica a
checker o runtime per eludere il gate. Futuro codice richiede PR separata e manifest.
Compatibilità v0.0.2 preservata dall'assenza di modifiche runtime, non validazione di nuova UI.
