# MEC-004 — verbale di avvio r1 — 9 dicembre 2026

Stato: proposta di design, non approvazione o implementazione.
Base ufficiale main: 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Verificati tutti i branch remoti (due pagine): main e design/MEC-007-navigation.
PR #9 unica aperta, draft MEC-007; nessuna PR o branch MEC-004 preesistente.
Creato design/MEC-004-permissions dal commit esatto sopra, senza riutilizzare rami estranei.

## Fonti e codice
Letti su GitHub AGENTS, DESIGN_PRINCIPLES, PROJECT_STATE, ROADMAP,
DEVELOPMENT_WORKFLOW, DECISIONS, mechanics/README e registry, MEC-002/003/004/007,
GAMEPLAY_SYSTEMS e UI_UX_GUIDELINES. Consultati anche proposta MEC-007 e verbale r2
nel branch della PR #9: solo interfaccia candidata, non autorità normativa.
Recuperata chat 01 Game_Design: il risultato disponibile contiene il solo avvio,
nessuna decisione MEC-004 recuperata. Non ricostruite approvazioni mancanti.

Codice reale: world.mjs usa ancora role e canViewFinances(role), senza autorizzatore
centralizzato. organization.mjs contiene validatore strutturale, activeAppointments,
positionVacancy e organizationStatistics; mancano risoluzione statuti/procedure,
idoneità completa e membri organi. Non scambiare contratti approvati per API presenti.
MEC-002/003 implementing nel registro; MEC-004/007 proposed con approval null.

## Vincoli e conflitti
- Skill, ruolo UI o gerarchia non attribuiscono autorità; statuto e mandato sono fonti.
- Cumulo compatibile sì; non sommare permesso di un mandato e territorio di un altro.
- Quattro preset: elezione e decisione collegiale non eseguibili nella v0.0.3,
  non trasferibili automaticamente a segretario o membro dell'organo.
- Reggenza non eredita segreteria ordinaria; conserva poteri indipendenti originari.
- Dati pubblici MEC-003 e biografia divulgata MEC-002 non rendono pubblici offerte,
  patrimonio, convinzioni, tratti, seed o punteggi NPC.
- Preservare lettura finanze nazionale v0.0.2 senza dedurne spesa o fondi territoriali.
- Deleghe dinamiche richieste fra temi di studio: roadmap v0.0.4 e fuori scope MEC-003.
  Proposto rinvio operativo, non modifica tacita della pianificazione.
- Preview APK intermedia più ristretta della milestone completa; non cancellare
  sedi, contabilità, procedure o salvataggi dalla roadmap. Se la preview deve anche
  salvare/caricare su dispositivo, serve MEC-006 approvata e implementata.
- Nuova UI MEC-007 non conferisce diritti; payload già filtrati, capacità con motivo,
  invalidazione cache e rivalidazione al commit da coordinare fra le due specifiche.

## Gruppi proposti
A — origine/cumulo/territorio: alternative e raccomandazioni nella scheda r1.
B — visibilità pubblico/interno/riservato per risorsa; matrice campi e destinatari.
C — nomine/revoche/offerte/reggenza e confine lettura/spesa/sedi.
D — cessazione/scadenze, caricamento, audit e futuro modello deleghe.
Dopo i quattro gruppi: matrice esaustiva, criteri, casi limite e revisione formale
completa con hash. Nessuna approvazione viene richiesta per una bozza incompleta.

## Scope preview candidato
Creazione e ingresso iniziale; identità/NPC persistenti; consultazione organigramma,
statuto e profili autorizzati; UI in cinque sezioni secondo futura approvazione MEC-007;
calendario e consultazione finanziaria esistente preservati. La persistenza delle
identità nello stato non equivale al salvataggio su dispositivo MEC-006.
Nessuna nuova gestione finanziaria, sede o delega per rendere apparentemente attiva la UI.
Comandi di carriera MEC-003 restano previsti nella v0.0.3 completa; eventuale inclusione
nella preview richiede matrice C completa, dipendenze e realizzazione verificata.

## Verifiche effettive
Cartella principale locale senza Git. Checkout annidato republic: main pulito,
HEAD identico al main remoto. Nessuna modifica al checkout; review isolata con
git archive del medesimo commit in republic-mec004-review (non worktree).
npm test: 47/47 superati, zero fallimenti. Verificano codice esistente e gate,
non il risolutore MEC-004 ancora assente.
Controllo strutturale checkDesign programmatico sui sei file documentali: nessun
Errore. Snapshot approvati e registro verificati dal controllo; non è una prova CI.
Hash LF della proposta r1: 9cb52e9881da2fb5d0bd250802f811c7a631b3dab473b19ced44f2d9305182e2.
Questo hash identifica una proposta, non costituisce approvazione.
Nessun APK, test UI, playtest Android o nuova verifica amministrativa della protezione.
Registry, snapshot approvati, runtime, manifest e checker invariati.
PR di solo design in bozza; nessun merge o implementazione autorizzati.

## Avanzamento r2 — 9 dicembre 2026
Messaggio del responsabile: «confermo le 3 raccomandazioni».
Registrate A1b/A2a/A3a come preferenze confermate, senza approvazione completa.
Raccomandazioni e alternative originali conservate; gruppi B/C/D aperti.
Aggiunte proposte B1 etichette e permessi per risorsa, B2 accesso dell'iscritto,
B3 sezioni note riservate senza esporre risorse private.
Passaggio di consegne e visibilità storica offerte restano da progettare.
Branch/PR #11 riutilizzati, main invariato a 6d707a1 durante la verifica.
Nessun runtime, registro, snapshot approvato o manifest modificato.

Verifica locale r2: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo documentale senza errori. Nessun test motore MEC-004 o playtest.
Hash LF proposta r2: 45ea857e9d69bebfed0616e9a95614684e4bfa403d3bc524078df240f8a0d80e.

## Avanzamento r3 — 9 dicembre 2026
Confermate B1a/B2a/B3a dal responsabile, citazione reale in DECISIONS.
Richiesto e chiarito il raccordo profili/permessi MEC-002, senza avvio implementazione.
Rilette su main specifica MEC-002 e note degli incrementi: identità/primitive e
cataloghi/validazione biografica presenti; economia iniziale, generatore NPC,
proiezioni/stime e integrazione nell'app ancora mancanti. Il flag published non è
un'autorizzazione e gli output biographyPractice sono interni.
Matrice nella scheda distingue vincoli approvati e completamenti candidati.
Nessuno snapshot MEC-002/003, registro, runtime o checker modificato.

Verifica locale r3: npm test 47/47 superati; controllo strutturale checkDesign
programmatico sui sei file documentali senza errori. Nessun test motore MEC-004,
nuova UI, APK o playtest. Hash LF proposta r3:
63aa2e325ab024fcd471db471fb0df6d1c4da6bbfdedb6dc0c95d2c67ed7be78.

## Avanzamento r4 — 9 dicembre 2026
Confermate B4/B5/B6 con «ok confermo» dopo riepilogo esplicito dei tre punti.
Registrati storico personale offerte, passaggio di consegne autorizzato e
informazioni limitate del reggente. Matrice concreta ancora da completare.
Caso incarichi incompatibili separato come proposta non confermata;
nessuna approvazione estesa o modifica allo snapshot MEC-003.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r4: npm test 47/47 superati; controllo strutturale checkDesign
programmatico sui sei file documentali senza errori. Nessun test motore MEC-004,
nuova UI, APK o playtest. Hash LF proposta r4:
d481aecc55a1742d94f319bd2e87be5db95f09344d6777564adbac4c82f9412e.

## Avanzamento r5 — 9 dicembre 2026
Confermate le tre raccomandazioni C1/C2/C3 con «confermo».
C1 seleziona ora la direzione del cambio atomico fra incarichi incompatibili,
non più proposta non selezionata: richiede revisione separata MEC-003 e policy NPC.
Snapshot approvato MEC-003 invariato, nessuna autorizzazione di implementazione.
C2 consolida preview consultabile e rinvio dei comandi manuali di carriera a
incremento successivo v0.0.3; C3 nominabili per primi con esclusi consultabili
senza motivi privati. Gruppo C su finanze/sedi e D ancora aperti.
Branch e PR #11 riutilizzati, main 6d707a1 invariato alla verifica.

Verifica locale r5: npm test 47/47 superati; controllo strutturale checkDesign
programmatico sui sei file documentali senza errori. Nessun test motore MEC-004,
nuova UI, APK o playtest. Hash LF proposta r5:
45ecffc5a1dcdff1593fe7c3a1fba1ce31acc7a686e4286dc48afd02d4687521.

## Avanzamento r6 — 9 dicembre 2026
Confermate C4 A/C5 A/C6 A con «confermo consigliate».
Riquadri non visibili al responsabile: valide le alternative A/B riproposte
direttamente in chat, non una selezione automatica delle opzioni.
Registrate autorizzazioni finanziarie ordinarie, catena proposta/approvazione
politica/autorizzazione finanziaria per sedi e assenza di supplenza automatica.
MEC-001/005 lette sul main: entrambe ancora proposte iniziali incomplete.
Costi, soglie, budget territoriali, lifecycle approvazioni e matrice concreta aperti.
Nessun vincolo di tre persone distinte inventato; cumuli e vincoli procedurali
saranno resi espliciti nella matrice. Gruppo D aperto.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r6: npm test 47/47 superati; controllo strutturale checkDesign
programmatico sui sei file documentali senza errori. Nessun test motore MEC-004,
nuova UI, APK o playtest. Hash LF proposta r6:
bd87b6099f1bdfa1edd8aa57e4e16e0c63598b91d9ec19383051eaa8da988d0b.

## Avanzamento r7 — 9 dicembre 2026
Confermate D1 A/D2 A/D3 A con «tutte scelte consigliati».
Riconferma autorizzazioni pendenti dipendenti dal mandato cessato; nessuna
deroga alle offerte MEC-003 o cancellazione di obblighi già assunti.
Deleghe senza subdelega, a scadenza e revocabili: solo direzioni future v0.0.4.
Nessuna durata massima o funzionalità delega v0.0.3 approvata implicitamente.
Preparato elenco dei punti aperti: matrice concreta, reasonCode, eventuale audit
dei tentativi negati, eventi/cache/load, test/fixture, revisione MEC-003 e MEC-001/005.
I gruppi di preferenze non costituiscono ancora specifica completa approvabile.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r7: npm test 47/47 superati; controllo strutturale checkDesign
programmatico sui sei file documentali senza errori. Nessun test motore MEC-004,
nuova UI, APK o playtest. Hash LF proposta r7:
ba3c91f9e774cc0c37c4f5630130ceb7a31961a33b926e0a8e766c6e404e4e12.

## Avanzamento r8 — matrice dei permessi, 9 dicembre 2026
Richiesta: «ok allora procediamo preparando la matrice dei permessi».
Aggiunto docs/design/MEC-004-permission-matrix.md: 39 righe operative
(P 17, O 11, R 8, F 3), quattro ambiti temporali di lettura del documento
(preview, incrementi carriera e risorse v0.0.3, futuro v0.0.4),
matrice nazionale dei quattro preset, proiezioni, fixture di progetto e 10 lacune.
Le fixture non sono test del risolutore: non implementato.
V vincoli, C preferenze, P precisazioni candidate e Aperto distinti.
Rilette MEC-002/003 e codice world/organization su main invariato 6d707a1.
MEC-007 sul suo branch consultata allo stato attuale; nessun permesso derivato
da quella proposta e nessuna modifica al suo branch.
Punti preview da chiudere: setup, classificazione statuto, risorse reggenza,
processi automatici di carriera, schema/proiezioni, errori, gate dell'allegato.
Nessun elenco privato di iscritti, fondo territoriale o evento inventato.
Q5 non consente conservazione di poteri scaduti: valutare sempre la data corrente.
Branch/PR #11 riutilizzati, aggiornati rispetto al main. Solo documentazione,
nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r8: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo di sette file documentali senza errori. Controllo matrice: 39 ID unici,
sequenze P01–P17/O01–O11/R01–R08/F01–F03 complete, MEC-004 proposed/approval null.
Hash LF scheda r8: be64be10e1832a5e38176d233b96c852f0e74b8bcfd26c394ea8e4b25d18178b.
Hash LF matrice r1: 9d3ad51431bd91ce8434d5c85fd7aa058f40ad0978d1c201874b3f3125bb26d5.
Hash di proposte, non evidenze di approvazione. Nessun test motore MEC-004,
nuova UI, APK o playtest effettuati.

## Avanzamento r9 — 9 dicembre 2026
Confermate E1 A/E2 A/E3 A con «tutte A». Aggiornata matrice r2:
statuto pubblico, whitelist reggente limitata alle viste pubbliche nella preview,
processi automatici MEC-003 compresi scadenze e successione/reggenza inclusi.
Chiusura delle direzioni Q2/Q3/Q5, non attestazione di realizzazione o test.
P18/P19 aggiunte per conservare il consenso obbligatorio alle offerte di reggenza
del personaggio controllato e la policy NPC; non riaprono nomine manuali ordinarie.
O06 esplicitamente nella preview, altri comandi manuali secondo C2 rinviati.
41 righe (P 19/O 11/R 8/F 3); casi di controllo aggiuntivi di progetto.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r9: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo documentale senza errori, 41 ID unici/sequenze complete. Continuità
della tabella preview verificata dopo correzione di una riga vuota.
Hash LF scheda r9: ce19ff73fbfc2c81a6c35011fc25f00527250ef83c9d05e79ac05c716615cb37.
Hash LF matrice r2: 85429a3865eb3e60f670f4c632db747b6354a36e33d0aee9672732668c3f26a3.
Hash di proposte, non evidenze di approvazione. Nessun test motore MEC-004,
nuova UI, APK o playtest effettuati.

## Avanzamento r10 — 9 dicembre 2026
Confermate F1 A/F2 A/F3 A con «tutte A». Azione negata senza conseguenze o storico
personale; storico riuscito con riepilogo/dettaglio filtrato; bozza ripulita
conservata all'interruzione e nuova conferma. Nessuna promessa di save su riavvio.
Matrice r3 mantiene 41 righe operative e aggiunge contratto tecnico candidato
di errori/storico/bozza, otto codici proposti e casi di controllo pertinenti.
Q6: comportamento visibile chiuso, schema/codici ancora da congelare.
Richiesta di esempi semplici per ogni decisione conservata come preferenza di metodo.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r10: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo documentale senza errori, 41 ID unici/sequenze complete.
Allineato il precedente testo audit aperto alla preferenza F1 confermata.
Hash LF scheda r10: 0d1e363b769533710c93c90666de802213565f27214acfd5ca02263ed04a2f18.
Hash LF matrice r3: c7a9678110cd50bdb2fd72c13727f7bf7cb03f66ca3e4cd517fdaf8c9c760338.
Hash di proposte, non evidenze di approvazione. Nessun test motore MEC-004,
nuova UI, APK o playtest effettuati.

## Avanzamento r11 — contratti e casi limite candidati, 9 dicembre 2026
Preparato docs/design/MEC-004-contracts-preview.md, T01–T06 e 30 casi K01–K30.
Rilette MEC-002/003 e codice world/organization su main invariato 6d707a1.
Risultati attesi da regole/fonti distinti da proposte tecniche; nessun test
del futuro risolutore, servizio o dipendenza aggiunto.
Q1/Q6/Q9/Q10 hanno ora contratto candidato; Q11/G1 sul perimetro ancora da scegliere.
Proposta preview-first e alternativa completa con esempio semplice di gioco.
Matrice conserva r3 (stesse 41 righe operative), aggiornati riferimenti alle lacune.
Normativa da includere integralmente nello snapshot della futura approvazione;
nessuna modifica checker o approvazione basata su allegati modificabili.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r11: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo di otto file documentali senza errori. Controllo strutturale: 41 ID
matrice unici, 30 casi K unici e completi, sei contratti T presenti, MEC-004 proposed.
Non sono esecuzioni dei 30 casi sul futuro autorizzatore.
Hash LF scheda r11: ed04af5c68b0c0ef4d2e0618e849780a070f03ddc010af1e1ed226737cda6d53.
Hash LF matrice r3 aggiornata: 7f1d82f39687c0b11ae72163b20800d927d25e93b9e1564d992e74e76ee4c338.
Hash LF contratti r1: 5471a7ee3a01c3a6c5369805ac4f579d661e23e9cba2932bc9b515fd2cb6dd44.
Hash di proposte, non evidenze di approvazione. Nessun test motore MEC-004,
nuova UI, APK o playtest effettuati.

## Avanzamento r12 — candidata alla revisione formale preview, 9 dicembre 2026
G1 A selezionata con la citazione reale in DECISIONS.
Riscritta scheda come snapshot unico completo del solo incremento preview,
senza regole normative aggiuntive in allegati fuori hash. Allegati marcati storici.
Incluse 20 righe P01–P19/O06, sei contratti, otto reasonCode, 14 criteri e 30 casi.
Parametri/score/statuti MEC-002/003 approvati riferiti a revisioni/digest immutabili.
Rilette specifiche e codice characters/organization/world sul main 6d707a1.
Nessun handler futuro per sedi/spesa/carriera manuale/deleghe; C1 rimane separato.
Chiarito limite dimissioni manuali della preview anche per il reggente e avviso
prima dell'accettazione; consenso obbligatorio e cause automatiche preservati.
Riepilogo umano in docs/design/MEC-004-formal-review.md; candidata non approvata.
Branch e PR #11 riutilizzati, aggiornati rispetto al main 6d707a1.
Nessun runtime, registro, manifest, checker o snapshot approvato modificato.

Verifica locale r12: npm test 47/47 superati; checkDesign programmatico sul diff
complessivo di nove documenti senza errori. Snapshot: 20 righe P01–P19/O06,
14 criteri AC e 30 casi K con ID unici/sequenze complete; sei contratti presenti,
nessun marcatore normativo irrisolto, registry proposed/approval null invariato.
Hash LF candidata r12: adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
Non sono esecuzioni dei 30 casi sul futuro autorizzatore. Nessun test motore
MEC-004, nuova UI, APK o playtest effettuati. Hash non costituisce approvazione.

## Approvazione formale revisione 12 — 9 dicembre 2026
Messaggio reale del responsabile: «approvo formalmente mec 004 rev 12».
Fonte recuperata: chat 01a25823-5d42-7e43-951a-491ddce0b335, turn 01a25a6c-0a09-7510-9330-d740c34299c3,
messaggio 01a25a6c-0a71-7c20-85dd-753dd869b596; contesto della revisione esatta verificato.
Registry approved per preview, digest adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
Snapshot 410dc423414732b8177f855535f51231edeaf903 immutato.
Main prima della registrazione 6d707a1; PR #11 ancora aperta e draft alla verifica.
Registrazione di approvazione separata da implementazione, nessun runtime modificato.
Integrazione sul base soltanto dopo nuova CI sul commit che registra l'approvazione;
esito merge da verificare prima di dichiarare approvazione presente su main.

Verifica locale della registrazione: npm test 47/47 superati; checkDesign
programmatico sul diff documentale senza errori, status approved e digest
identico allo snapshot sottoposto al responsabile. Non sono test del risolutore.
