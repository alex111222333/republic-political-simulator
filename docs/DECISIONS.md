# Registro decisioni

Implementazione MEC-007 r7: la UI converte gli euro in centesimi esatti e usa le date civili del dominio. La diagnostica proietta soltanto dati della bozza. La ricostruzione scolastica dopo una modifica anagrafica conserva le voci personalizzate. [Copertura](implementation/MEC-007-character-creator-r7.md).

MEC-007 r6, implementazione issue #17. Riepilogo e conferma riusano lo stesso calcolo del personaggio. Cataloghi di setup e disponibilità condividono le definizioni della configurazione iniziale. Il coordinatore Expo mantiene il mondo in memoria e restituisce viste autorizzate. [Copertura e limiti](implementation/MEC-007-preview-app.md).

## MEC-007 — approvazione formale revisione 6 — 9 dicembre 2026
Autore: Alessandro Attanasio, responsabile del progetto.
Fonte recuperabile: codex://threads/01a25802-761f-7e11-b21f-f120e0d9918a (turn 01a25aff-9e28-7780-9654-c495c9d08a12, messaggio utente 01a25aff-9e75-7bb3-bc34-5de96203763b; trascrizione in docs/DECISIONS.md, approvazione formale MEC-007 revisione 6 del 2026-12-09).
Trascrizione integrale del messaggio del responsabile:
> Approvo formalmente MEC-007 revisione 6, commit cbb99ecc3c911c9da4efa447d26ac5b769a7c535, con il perimetro della prima preview e i contratti descritti. Registra l’approvazione secondo il Design Approval Gate.

Snapshot approvato: commit cbb99ecc3c911c9da4efa447d26ac5b769a7c535,
docs/mechanics/MEC-007-navigation.md. SHA-256 UTF-8 con CRLF normalizzati LF:
a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2.
Hash verificato prima della registrazione. Nessuna modifica alla scheda approvata:
le diciture proposed/candidata interne fotografano la candidatura e non prevalgono
sul registro. Approvati perimetro P1 e contratti della r6: riepilogo espandibile,
sole viste già esposte, sessione senza persistenza, G01/G02, criteri e piano test.
Non è approvazione di nuovi sistemi fuori perimetro, implementazione o playtest.
Registro MEC-007 approved; PR #9 di solo design da integrare dopo controlli,
verificando poi lo stesso hash sul base prima della distinta PR di codice.


## MEC-007 r6 — contratti G01/G02 candidati — 9 dicembre 2026
Il responsabile chiede «ok procediamo» dopo la conferma 1A/2A/3A. Richiesta di
proseguire la progettazione, non approvazione formale. G01: riepilogo della sola bozza
personale al passo 5, prima del partito, senza mondo/roster/ID definitivi, stessi
validatori e seed del coordinatore; conferma atomica al passo 6. G02: opzioni di setup
e contesto minimo di sessione separati, con ID/label pubblici, data e riferimento
controllato effettivi; niente aggregati aggiuntivi o stato grezzo. Invalidazione,
coerenza post-comando e whitelist incluse con piano dei casi limite. Nessuna nuova
regola politica o finanziaria, nessuna modifica a snapshot approvati. Scheda integrale
r6 proposed/approval null; contratti specificati, implementazione ancora mancante.
[Documento di lettura](design/MEC-007-preview-contracts.md).


## MEC-007 r5 — scelte C01/C02/C03 confermate — 9 dicembre 2026
Fonte: continuazione della chat 03 — UI / UX; alla proposta esplicita
«1A · 2A · 3A» il responsabile risponde «confermo».
La conferma riguarda le tre preferenze seguenti, non l'approvazione formale della
specifica completa, dei contratti ancora aperti o dell'implementazione.

| ID | Scelta confermata | Conseguenza per il design |
|---|---|---|
| C01 / 1A | Riepilogo sintetico con dettagli espandibili | Prima della conferma mostrare identità, percorso, dieci competenze e condizioni economiche iniziali calcolate dal motore; dettagli di origine accessibili e ritorno ai passi di modifica |
| C02 / 2A | Dati già esposti dal motore | Card adattate a posti occupati, vacanze, copertura e finanze autorizzate; niente ampliamento degli aggregati pubblici solo per imitare i numeri degli screenshot |
| C03 / 3A | Preview di sessione in memoria | Nessun salvataggio/caricamento o ripristino promesso; avviso prima di iniziare e conferma prima di abbandonare la sessione |

Per C01 resta da definire il payload G01 senza confermare un mondo in anticipo.
C02 chiude la scelta sulle statistiche; G02 resta limitato a riferimenti ed etichette
minime per orchestrare le viste esistenti, senza aggregati o permessi nuovi.
C03 rinvia la persistenza a MEC-006 senza ridurre lo scope finale della v0.0.3.
Prossimo lavoro: chiusura progettuale G01/G02, poi revisione completa per approvazione.


## MEC-007 r4 — candidato prima preview — 9 dicembre 2026 — Proposta
Richiesta del responsabile: confrontare PR #9 con il motore attuale e fissare il
perimetro prima della revisione formale. Audit sul main 05b1d1816ab461fc310084b3cabbd405def290c0:
MEC-004 r12 è ora implementing, nuove proiezioni/comandi esistono ma App.js non li usa.
Proposto P1: sessione volatile, sei passi di creazione, cinque tab e consultazione
autorizzata, +1/+7, eventi e risposta alla propria offerta di reggenza; niente sedi,
ledger, nomine manuali o dati statistici non esposti. Nessuna riduzione della roadmap
v0.0.3 completa. Stile r3 preservato, fixture storiche non trasferite alla sessione.
G01 riepilogo pre-conferma e G02 contesto minimo UI vanno chiusi come contratti prima
del collegamento; G03 errori generali non inventati, G04 ledger escluso. Scelta
persistenza/rimozione dati assenti da confermare insieme al candidato completo.
Alternative: attendere MEC-005/006 oppure mantenere P1 in memoria con limiti espliciti.
Specifica r4 proposed/approval null; nessun consenso dedotto, codice o approvazione
MEC-002/003/004 modificati. Confronto in docs/design/MEC-007-preview-scope.md.


## MEC-007 — riferimento visivo r3 — 2026-12-09
Il responsabile fornisce cinque screenshot delle schermate Home, Partito, Carriera,
Finanze e Stato nella continuazione UI/UX, con richiesta reale: «voglio che sia così
la ui come nel protitipo che abbiamo fatto insieme».
Scelta esplicita di riferimento grafico: riprodurre questi screenshot, non reinterpretare
ulteriormente lo stile delle r1/r2. Provenienza e impronte nel manifest
docs/design/references/MEC-007/manifest.json. La scelta del riferimento non costituisce
approvazione formale dell'intera specifica né delle meccaniche illustrate. Registry
MEC-007 proposed / approval null, nessun effetto sul motore. Specifica r3 e mockup
navigabile aggiornati; r1/r2 conservati per storia. Differenza necessaria di contenuto:
preset collegiale usa Direzione, secondo MEC-003, invece del Congresso del vecchio esempio.
Consenso, notorietà, relazioni, agenda e attività rimangono soltanto demo visive.


## MEC-007 — revisione estetica 2 — 2026-12-09 — Proposta
Feedback del responsabile nella continuazione UI/UX: «il flusso mi può anche andare
bene ora ma miglioriamo un po l'estetica». Richiesta di rifinitura, nessuna approvazione
formale. Recuperati i riferimenti testuali del concept in 00_Project_Management
(chat 6b11895e-8d88-83ea-8f7e-20466a8e45d1, messaggi bbb21db5-b640-4e77-b6a6-ca5417a1394b
ed e502ab17-ddb5-48f0-8d89-cfd27543da4a). Sorgente grafico integrale non recuperato.
Proposta: identità visiva più marcata, card compatte, tipografia e sezioni gerarchiche,
calendario e barra tab rifiniti, mantenendo palette e flusso. Alternativa r1 conservata
per storia; nessun consenso definitivo dedotto. Scope esclusivamente estetico, stato proposed.


## MEC-007 — revisione grafica 1 — 2026-12-09 — Proposta
Fonte recuperabile della richiesta di progettazione: chat 03 — UI / UX,
chatgpt-conversation://6b18477d-c0d4-83eb-9e53-fb0794068784, continuazione dedicata a MEC-007.
Richiesta: sviluppare proposta grafica e mockup progressivi iniziando dalla shell;
non è approvazione formale. Base main 5c433be674beebe5d8a0bee3030f47a93c2db30a,
branch design/MEC-007-navigation. Direzione D05 e palette preservate.
Proposte: calendario superiore, cinque tab inferiori, stack dettagli contestuali,
token/densità/accessibilità, ordine contenuti e contratti di presentazione in MEC-007 r1.
Alternative di composizione: una colonna smartphone / due blocchi indipendenti su largo;
non aggiungere tab o controlli gestionali fittizi. Nessuna modifica alle regole MEC-002/003.
Impatto solo documentazione e mockup locale, registry MEC-007 proposed / approval null.
Decisioni R1-A/B/C/D da revisionare; nessun consenso dedotto dalla richiesta di lavoro.

## Note tecniche di implementazione — 2026-12-09

MEC-004 incremento 1: setup atomico con seed del coordinatore, valutazione dal contesto corrente e viste con campi espliciti. Eventi pubblici e mandati usano identificativi indipendenti dalle offerte private. [Implementazione e convenzioni](implementation/MEC-004-preview-permissions.md). Perimetro r12 immutato.

MEC-003 incremento 3: episodi di successione con candidati effettivi e ordine stabile, scadenze e consenso esplicito, eventi con visibilità privata/pubblica. Il tick organizzativo indipendente dall'app è documentato in [MEC-003-regency-calendar](implementation/MEC-003-regency-calendar.md).

MEC-003 incremento 2: la fixture territoriale sintetica è versionata e riusa i valori iniziali dei partiti dal motore esistente. Mandati, appartenenze e persone restano registri distinti. Query e limiti in [MEC-003-initial-organization](implementation/MEC-003-initial-organization.md).

MEC-002 incremento 4: generazione di biografia, finanze e altre caratteristiche NPC con sottosequenze riproducibili. Associazioni del roster separate dalle nomine MEC-003. Convenzioni dei percorsi formativi e dei sostegni in [MEC-002-npc-generation](implementation/MEC-002-npc-generation.md).

MEC-002 incremento 3: economia personale iniziale ricostruita in centesimi e separata dal mondo giocabile. Convenzioni per segmenti, arrotondamento del movimento di consumo, date delle rate e massimo cumulativo dei sussidi in [MEC-002-initial-economy](implementation/MEC-002-initial-economy.md). Snapshot e approvazione invariati.

MEC-002 incremento 2: schema interno esplicito di periodi, validazione condivisa senza correzioni silenziose, cataloghi immutabili con ID testuali, prerequisiti valutati alla data di inizio, contributi causali alla pratica. Scelte di rappresentazione, associazioni materie/professioni e aritmetica civile dei mesi documentate in [MEC-002-biography](implementation/MEC-002-biography.md). Non si aggiungono professioni, titoli, parametri finanziari, poteri o sistemi futuri; snapshot/hash approvati invariati. Finanze e autorizzazioni sono contratti separati ancora da completare. Nessuna nuova approvazione o validazione umana attribuita.


Nessuna nuova regola di gameplay o approvazione di design. Incremento MEC-002 nella PR #6: ID con namespace mondo e contatore append-only, chiavi seed JSON non ambigue e substream stabili, catalogVersion mec002-r10; dettagli in [copertura MEC-002](implementation/MEC-002-increments.md). Incremento MEC-003 dal main dopo #6: registri espliciti e query pure separati dal runtime v0.0.2, validazione strutturale distinta da idoneità/autorizzazione, kind ordinary/regency per distinguere posto temporaneo da vacanza elettiva; [limiti MEC-003](implementation/MEC-003-increments.md). Motivazione: incrementi verificabili senza anticipare MEC-004/006/007 proposed. Alternativa di collegare subito la UI ai registri parziali rinviata finché il contratto operativo non è completo. Specifiche e hash approvati invariati; stati implementing, nessuna validazione umana dichiarata.

Stato: approvato = concordato nella conversazione; proposta = da definire; provvisorio = scelta di prototipo modificabile con motivazione.

| ID | Stato | Decisione e motivazione |
|---|---|---|
| D01 | Approvato | Sandbox sistemico, non gioco a carte/barre; mondo autonomo e statistiche approfondite. |
| D02 | Approvato | Nuovo partito con budget limitato o esistente; selezione ruolo iniziale in base a disponibilità. |
| D03 | Approvato | Personaggio persistente, carriera tramite incarichi e procedure, non livelli; perdita del potere non termina partita. |
| D04 | Approvato | Dati pubblici da subito; poteri e accessi riservati per cariche, cumulabilità compatibile. |
| D05 | Approvato | UI dark, cinque tab e calendario persistente, controlli non decorativi, storico e cause statistiche. |
| D06 | Approvato | Priorità vita interna partito prima di economia e governo avanzati. |
| D07 | Approvato | Expo/React Native, GitHub come fonte di verità, APK Android via workflow manuale, niente copia/incolla. |
| D08 | Provvisorio | Budget 5–25k, 100 fondatori, formule base e scenario 2027 con partiti fittizi. |
| D09 | Proposta | Statuti multipli, sandbox libera per test, modello demografico aggregato, CSV, diplomazia e multiplayer futuro. |
| D10 | Approvato | Documentazione persistente, Definition of Done e tracciabilità delle decisioni. |

Aggiungere nuove decisioni con data, motivazione, alternative, stato e impatto. Non modificare retroattivamente decisioni approvate senza registrare la sostituzione.

## D11 — Design Approval Gate — 2026-12-08 — Approvato (processo)
Fonte: richiesta esplicita di implementazione nella chat di sviluppo, a seguito di
00_Project_Management (6b11895e-8d88-83ea-8f7e-20466a8e45d1, messaggio utente:
«ok ho aggiunto le istruzioni, direi anche di aggiungere il workflow github action e tutto quello che hai proposto per le meccaniche»).
Motivazione: registrazione persistente e controllo prima dell'implementazione, indipendenti dalla memoria delle chat.
Scelta: registro MEC, specifiche con evidenza di approvazione esplicita e hash, approvazione già sul base,
PR separate di design/codice, manifest di tracciabilità e CI con test. Alternativa solo istruzioni comportamentali
insufficiente a rilevare automaticamente mancanze. Impatto: processo e documentazione; gameplay v0.0.2 invariato.
Questo consenso approva il processo, non le specifiche proposte di MEC-001–MEC-007.
L'utente ha inoltre autorizzato la pubblicazione della repository per configurare protezione gratuita;
stato amministrativo effettivo e limiti in DESIGN_GATE_STATUS.md.

## MEC-002 — 2026-12-08 — Direzione condivisa, specifica proposed
Nella chat 05 — Political Simulation il responsabile ha espresso «direi che per il momento approvo tutto» sulla revisione 4 e ha poi selezionato 12 preferenze relative a cataloghi e formule, esplicitamente prima dell'approvazione formale. Le 32 preferenze e i parametri candidati sono raccolti in docs/mechanics/MEC-002-characters.md. Alternative scartate: livelli/XP, distribuzione manuale punti skill, rigenerazione seed, personaggi usa e getta, biografie equivalenti artificialmente. Impatto: definizione del modello persistente e preparazione v0.0.3; nessun gameplay modificato. La scheda non è ancora completa: mantenere registry.status proposed e approval null; l'approvazione formale richiederà revisione precisa e hash secondo D11.

### MEC-002 — revisione 7, 2026-12-08
Il responsabile: «consolido i parametri finali però vorrei capire cosa potrebbe accadere se il personaggio è in bancarotta o non riesce a pagare le spese?». Confermate le dieci preferenze del modulo precedente (42 complessive), riportate nella scheda MEC-002. Resta aperto il design di disavanzi e insolvenza; nessuna approvazione formale o ampliamento di scope. La contabilità dinamica e l'insolvenza operativa saranno oggetto di specifica futura. Nessun gameplay modificato.

### MEC-002 — revisione 8, 2026-12-08
Il responsabile: «consolido l'economia personale e volevo chiederti se effettivamente stiamo lavorando su un branch temporaneo adesso». Confermate le sei preferenze selezionate sul futuro sistema economico personale, riportate nella scheda (48 complessive). Nessuna approvazione formale o ampliamento di scope v0.0.3; regole operative future da specificare separatamente. Nessun gameplay modificato.

### MEC-002 — revisioni 9–10, 2026-12-08
Il responsabile ha consolidato le nove decisioni tecniche della revisione 9 (formazione incompleta, Infermieristica, specializzazioni, distribuzioni, redditi base, patrimonio zero a 18 anni, correzione biografie incompatibili, stime da biografia nota, intensità da ore e qualità) e richiesto «Prepariamo la specifica completa per la revisione formale.» Totale 57 preferenze condivise. La revisione 10 raccoglie tali decisioni e propone le chiusure tecniche residue; non è ancora approvata formalmente. Stato proposed, approval null. Nessuna modifica al gameplay.

### MEC-002 — approvazione formale, 2026-12-08
Autore: Alessandro Attanasio, responsabile del progetto. Fonte: chat 05 — Political Simulation, 2026-12-08 ore 22:52 CET, trascrizione del messaggio del responsabile:
> Approvo formalmente la specifica MEC-002 revisione 10, commit e13e65e9cf3cd5c954bc08946d10f5e5197f3b4b, inclusi i parametri tecnici e i criteri di accettazione. Registra l'approvazione su GitHub secondo il Design Approval Gate.

Revisione esatta: e13e65e9cf3cd5c954bc08946d10f5e5197f3b4b; SHA-256 normalizzato: 04fc30b9a3eaf72528520114f14e56c4af59c1f23374d251afc63e1bb0280630. Approvazione umana della revisione 10 e dei relativi parametri e criteri, non implementazione o validazione. Nessuna modifica alle regole. Blocco strutturale rilevato nel checker: mancano le intestazioni separate Acceptance criteria, Test plan (presenti in forma combinata). Conservare esattamente il testo approvato; correzione formale richiede approvazione del nuovo hash. Non integrare in main finché design-check non passa.

### MEC-002 — revisione 10, rettifica formale — 2026-12-08
Responsabile: Alessandro Attanasio. Fonte: chat 05 — Political Simulation, messaggio successivo all'approvazione formale della revisione 10.
> Autorizzo la correzione esclusivamente formale delle intestazioni Acceptance criteria e Test plan di MEC-002, senza modificare le regole approvate. Verifica la nuova revisione e procedi secondo il Design Approval Gate.

Specifica rettificata nel commit 228c131fa8dfaef1a7e83595067f6b9f3e90e2a9; SHA-256 1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982. Hash precedente 04fc30b9a3eaf72528520114f14e56c4af59c1f23374d251afc63e1bb0280630. Verificato confronto reversibile: unicamente separazione delle intestazioni Acceptance criteria e Test plan e relativo ritorno a capo; nessun testo sostanziale modificato. L'approvazione originaria e questa autorizzazione esplicita costituiscono l'evidenza per la revisione rettificata. Nessun gameplay modificato. Il registro è autorevole per lo stato; le diciture storiche nella scheda rimangono inalterate per rispettare il vincolo di sola rettifica formale.

## D12 — Workflow dei branch temporanei — 2026-12-08 — Approvato (processo)
Fonte: strategia approvata dal responsabile nella conversazione di progetto dell'8 dicembre 2026; richiesta di formalizzazione nella chat 02 — Development dello stesso giorno. Motivazione: mantenere main stabile e integrare incrementi verificabili evitando duplicazioni e rami permanenti divergenti. Scelta: main protetto, nessun develop permanente, branch temporanei per meccanica/intervento (design/, feature/, fix/, refactor/, docs/, chore/, release/), PR distinte per design e implementazione, test e Design Approval Gate obbligatori, merge in main e cancellazione del branch dopo verifica, tag per versioni. Alternativa scartata: develop permanente. Dettagli in DEVELOPMENT_WORKFLOW.md. Impatto esclusivamente organizzativo.

### MEC-002 — chiarimento documentale dello stato — 2026-12-08
Il responsabile richiede di risolvere la discrepanza tra registro approved e diciture proposed preservando approvazione e hash. La scheda revisione 10 rettificata è uno snapshot storico integrale: le diciture precedenti all'approvazione non rappresentano lo stato corrente. Registro autorevole: approved; SHA-256 invariato 1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982. Nessuna modifica alla scheda, alle evidenze o al checker; consultare la nota di stato in mechanics/README.md. Non implementata né validata.

## MEC-003 — revisione 2, 2026-12-08 — direzione condivisa, proposed
Fonte: chat 05 — Political Simulation, «Consolidiamo la direzione progettuale di MEC-003, senza approvazione definitiva, con queste preferenze:» e 14 scelte esplicite riportate nella scheda MEC-003. Struttura territoriale sparsa, quattro modelli statutari personalizzabili, mandati, vacanze reali, nomine/revoche dirette e dimissioni, incompatibilità statutarie, cariche non retribuite, dati organizzativi pubblici. Alternative scartate: organigramma generato ovunque, sede obbligatoria, sostituzione automatica indiscriminata, limite universale di cariche. Le procedure dirette anticipano limitatamente la roadmap su consenso di direzione; formalizzare solo con approvazione della specifica. Nessuna approvazione formale, registry proposed/approval null. Nessuna modifica gameplay.

### MEC-003 — revisione 3, 2026-12-08 — direzione condivisa, proposed
Fonte: chat 05 — Political Simulation, messaggio «Consolidiamo la revisione 2 di MEC-003, senza approvazione formale, con queste preferenze:» e 11 scelte esplicite (25 complessive). Preset e matrice di base, statuto non modificabile in partita, mandati 1–6 anni, organi individuali, accettazione obbligatoria, risposta minima NPC, iscrizione unica, unità iniziali, revoche elettive rinviate, vacanza senza proroga di default, storico e statistiche. Parametri procedurali e casi limite ancora aperti. Nessuna approvazione formale, nessuna modifica a gameplay o MEC-002.

### MEC-003 — revisione 4 — direzione condivisa, proposed
Fonte: chat 05 — Political Simulation, «Consolidiamo la revisione 3 di MEC-003, senza approvazione formale:» e nove scelte esplicite (34 complessive). Proposte 14 giorni, risposta NPC al tick successivo, una proposta per posto, valutazione deterministica, pesi skill e matrice base, reggenza limitata statutaria, abbinamenti dei quattro partiti, risposte senza leak privati. Parametri procedurali dettagliati ancora candidati; nessuna approvazione formale o implementazione. MEC-002 invariata.

### MEC-003 — revisione 5, 2026-12-09 — direzione condivisa, proposed
Fonte: chat 05 — Political Simulation, «Consolidiamo la revisione 4 di MEC-003, senza approvazione formale:» e nove scelte esplicite (43 complessive). Reggenza 90 giorni (30–180), successione e consenso, poteri limitati, cumulabilità, disponibilità biografica, ordine preferenze NPC, distribuzione territoriale, posti configurabili, validazione strutturale. Chiusure tecniche rev.5 candidate e distinte dalle scelte condivise; fixture territoriali e organi ancora da completare. Nessuna approvazione formale, nessun gameplay modificato, MEC-002 invariata.

### MEC-003 — revisione 6, 2026-12-09 — candidata alla revisione formale
Fonte: chat 05 — Political Simulation, richiesta «Consolido e preparo la specifica finale dei punti che ci siamo detti prima» riferita alle dieci scelte della revisione 5 (53 complessive). Richiesta di conservare anche il design delle conseguenze del rifiuto. Proposta roadmap: v0.0.3 esiti procedurali ed eventi persistenti; v0.0.4 MEC-008 memoria e reazioni contestuali; v0.0.5 integrazione carriera. Nuove precisazioni tecniche candidate esplicite nella scheda, non approvate. Entrambe MEC-003 e MEC-008 proposed, approval null. Nessuna modifica gameplay o MEC-002.

### MEC-003 — approvazione formale revisione 6 — 2026-12-09
Responsabile: Alessandro Attanasio. Fonte: chat 05 — Political Simulation, approvazione esplicita della revisione 6.
> Approvo formalmente MEC-003 revisione 6, commit c775a1b3755926b95e2f512e0443e68ec08a00e8, inclusi i parametri tecnici, i criteri di accettazione e la pianificazione proposta per MEC-008. Registra l'approvazione secondo il Design Approval Gate, mantenendo MEC-008 proposed.

Commit della specifica: c775a1b3755926b95e2f512e0443e68ec08a00e8; SHA-256 UTF-8 normalizzato LF: 61efd78ff1d228a154af766e58ecc0e296045904483277093d4baf0c699c9d3f. Approvati design, parametri, criteri e pianificazione MEC-008; MEC-008 resta proposed con approval null. Le diciture storiche nella scheda MEC-003 restano immutate per preservare il digest; registry.json è autorevole. Nessuna implementazione, test della meccanica o playtest attestati. Merge subordinato ai controlli obbligatori; dipendenze operative da approvare separatamente.

## MEC-004 — avvio revisione 1 — 2026-12-09 — Proposta
Fonte: richiesta del responsabile nella continuazione di 01 Game_Design (chat
6b18471c-8d98-83eb-a300-b424f633bdb5): progettare per gruppi, registrare proposte
come tali, non implementare né approvare autonomamente.
Nessuna scelta di dettaglio ancora selezionata. Proposte: catalogo tipizzato,
concessioni da mandati attivi e statuti, unione senza mescolare gli ambiti,
territorio esplicito, proiezioni filtrate e rivalidazione al commit.
Alternative e vincoli in [MEC-004 r1](mechanics/MEC-004-permissions.md);
[verbale](design/MEC-004-review.md). Quattro gruppi A/B/C/D da discutere.
Preview APK intermedia candidata, nessuna riduzione della milestone v0.0.3;
deleghe dinamiche proposte per v0.0.4 come roadmap. Registro proposed, approval null.
Nessuna modifica a snapshot MEC-002/003, gameplay o parametri già approvati.

## MEC-004 — revisione 2, gruppo A confermato — 2026-12-09
Fonte: continuazione di 01 Game_Design, messaggio del responsabile immediatamente
successivo alla presentazione di A1/A2/A3:
> confermo le 3 raccomandazioni

Preferenze confermate: A1b catalogo esplicito di operazioni con diritti derivati
da mandato e statuto; A2a unione dei diritti validi con fonti/ambiti separati,
senza combinare autorità parziali; A3a unità stessa per default, estensione ai
discendenti solo quando prevista per l'operazione.
Alternative conservate nella scheda. Nessuna approvazione formale della specifica
completa, nessun consenso esteso agli altri gruppi o allo scope preview.
Revisione 2 aggiunge alternative B1 classificazione, B2 iscritti, B3 presentazione
accessi negati, tutte proposed. Registry MEC-004 proposed e approval null invariati.
Nessun codice o modifica a MEC-002/003 approvate.

## MEC-004 — revisione 3, gruppo B confermato e raccordo MEC-002 — 2026-12-09
Fonte: continuazione di 01 Game_Design, messaggio del responsabile:
> confermo le 3 raccomandazioni e direi di occuparci anche di mec 002 no?

Confermate B1a etichette pubblico/interno/riservato con permessi per risorsa,
B2a iscritto con dati pubblici/propri e comunicazioni rivolte a lui senza accesso
interno generale, B3a sezioni note riservate con motivo senza enumerare risorse private.
Conferma di preferenze, non approvazione formale della specifica completa.
Alla domanda sull'ambito MEC-002 il responsabile ha selezionato:
> Coordinare profili e permessi (consigliato)

Aggiunta matrice di raccordo con i vincoli già approvati MEC-002: dati propri,
campi divulgati NPC, intervalli da evidenze consentite e nessun dato privato nel payload.
Le chiusure tecniche residue sono proposte da revisionare. Nessuna modifica alla
specifica/hash approvati MEC-002, nessuna nuova implementazione autorizzata.
MEC-004 resta proposed/approval null; gruppi C/D e dettagli residui B ancora aperti.

## MEC-004 — revisione 4, storico e continuità informativa — 2026-12-09
Fonte: continuazione di 01 Game_Design. Dopo «allora direi di chiudere prima i tre
punti sull'accesso alle informazioni», il responsabile risponde alla tabella
storico personale/passaggio di consegne/reggente:
> ok confermo

Confermate B4 accesso candidato/proponente ai contenuti ed esiti legittimamente
comunicati delle proprie offerte anche dopo cessazione, senza poteri residui;
B5 accesso del successore a documenti/storico pertinenti alla carica con permesso
esplicito, senza trasferire conoscenza personale o dati privati;
B6 accessi informativi limitati del reggente, senza finanze/nomine/revoche dalla
sola reggenza, conservando poteri indipendenti di altri incarichi.
Matrice campi/risorse/destinatari ancora da enumerare. Conferma di direzione,
non approvazione completa: registry proposed/approval null invariato.
La proposta sul passaggio fra incarichi incompatibili resta non confermata;
eventuale adozione richiede revisione tracciata della MEC pertinente.
Nessuna modifica agli snapshot MEC-002/003 approvati o al runtime.

## MEC-004 — revisione 5, prime tre scelte C confermate — 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile alle tre
raccomandazioni e al modulo C1/C2/C3:
> confermo

C1: passaggio unico da incarichi incompatibili al nuovo, con conservazione dei
precedenti se un controllo fallisce. Consenso alla direzione di una futura
revisione separata MEC-003, non approvazione completa né modifica del suo snapshot.
Policy equivalente NPC e dettagli di transizione ancora da definire.
C2: prima preview consultabile (creazione, profili, organigramma e nuova UI);
nomine/revoche/dimissioni manuali nell'incremento successivo della v0.0.3.
C3: nominabili per primi, opzione per consultare gli esclusi con motivo consentito,
senza dati privati. Alternative conservate nella scheda.
Gruppo C ancora aperto su risorse; gruppo D aperto. MEC-004 proposed/approval null.
Nessuna nuova approvazione completa, implementazione o modifica agli snapshot approvati.

## MEC-004 — revisione 6, finanze e sedi — 2026-12-09
Fonte: continuazione di 01 Game_Design. Dopo «non mi compaiono riquadri»,
le tre alternative sono state ripresentate in chat come C4/C5/C6 A/B.
Risposta del responsabile:
> confermo consigliate

Confermate C4 A tesoriere autorizza spese ordinarie entro finalità/limiti espliciti;
C5 A organizzatore propone sede, autorità politica competente approva,
tesoreria autorizza impegni finanziari; C6 A nuove operazioni bloccate in assenza
di titolare necessario salvo altra autorità già esplicitamente valida,
senza sostituto automatico; obblighi già assunti seguono regole contabili.
Alternative non selezionate conservate nella scheda.
Non è approvazione di costi, soglie, budget territoriali, nuove supplenze o
specifiche MEC-001/005 complete. Operazioni successive alla preview consultabile.
Matrice concreta e gruppo D ancora aperti. Registro proposed/approval null.
Nessuna modifica agli snapshot approvati, runtime o checker.

## MEC-004 — revisione 7, prime tre scelte D — 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile alle
alternative D1/D2/D3 A/B:
> tutte scelte consigliati

Confermate D1 A riconferma della nuova autorità competente per autorizzazioni
pendenti legate al mandato specifico cessato, senza annullare obblighi assunti
né derogare alle offerte MEC-003; D2 A nessuna subdelega nella prima versione
futura delle deleghe; D3 A scadenza esplicita, revocabilità, cessazione alla perdita
della fonte e nessun rinnovo automatico. D2/D3 direzioni v0.0.4, non operativo v0.0.3.
Alternative conservate nella scheda. Nessuna approvazione completa, costo o durata
massima delle deleghe attribuiti. Registro MEC-004 proposed/approval null invariato.
Aggiunto elenco dei completamenti necessari per matrice, errori/audit, eventi,
casi limite, dipendenze e revisione separata MEC-003. Nessun codice o nuovo playtest.

## MEC-004 — revisione 8, matrice proposta — 2026-12-09
Fonte: richiesta del responsabile:
> ok allora procediamo preparando la matrice dei permessi

Preparata matrice P01–P17 preview, O01–O11 carriera successiva, R01–R08 risorse,
F01–F03 futuro deleghe, fixture e Q1–Q10 punti aperti.
Distinti vincoli MEC-002/003, preferenze già confermate e precisazioni candidate.
La richiesta autorizza la preparazione, non approva matrice, schema setup,
visibilità statuto, whitelist reggenza o processi automatici della preview.
Specifiche/hash approvati MEC-002/003 e registro invariati, MEC-004 proposed.
Nessuna nuova scelta attribuita al responsabile né implementazione o APK.
Prima della revisione formale congelare anche le regole della matrice nello
snapshot approvato, senza affidarsi a un allegato modificabile fuori hash.

## MEC-004 — revisione 9, E1/E2/E3 preview confermate — 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta alle alternative E1/E2/E3:
> tutte A

E1: statuto e regole organi pubblici anche agli altri partiti, senza archivi interni
o dati personali degli iscritti. E2: nella prima preview reggente con viste
organizzative pubbliche previste, senza documenti interni aggiuntivi inventati;
accessi futuri B6 insieme alle risorse definite. E3: scadenze mandati e
successione/reggenza automatiche MEC-003 già nella preview, comandi manuali
di nomina/revoca/dimissione nell'incremento successivo.
Consenso obbligatorio MEC-003 conservato: P18/P19 per consultare e rispondere
alla propria offerta statutaria, giocatore libero/NPC policy approvata.
Non è una nomina manuale libera né nuova regola di assegnazione senza consenso.
Matrice r2: Q2/Q3/Q5 direzioni chiuse, altre lacune ancora esplicite.
Nessuna approvazione formale completa; registro proposed/approval null invariato.
Nessun runtime, snapshot approvato, manifest o checker modificato.

## MEC-004 — revisione 10, F1/F2/F3 confermate — 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta alle alternative F1/F2/F3:
> tutte A

F1: azione non autorizzata bloccata con motivo consentito e senza conseguenze
nel mondo o storico personale del tentativo. F2: riepilogo breve e dettaglio
delle operazioni riuscite, nei limiti dell'accesso. F3: blocco al cambiamento
delle condizioni, bozza ripulita conservata e nuova conferma.
Il controllo finale era già obbligatorio. Nessuna persistenza dispositivo
o comando automatico introdotto. Alternative conservate nella scheda.
Matrice r3 propone codici/errori, ordine privacy e schema dettaglio/bozza:
precisazioni tecniche da revisionare, non approvate dalla conferma F.
Preferenza di collaborazione del responsabile: ogni decisione presentata con
breve esempio concreto di gioco e spiegazione semplice, senza eccessivi dettagli politici.
Nessuna approvazione completa o implementazione; registry proposed/approval null.

## MEC-004 — revisione 11, contratti e casi limite candidati — 2026-12-09
Fonte: richiesta del responsabile:
> ok allora andiamo avanti a capire come consolidare i contratti tecnici e i casi limite della revisione formale

Preparati T01–T06 per contesti/attore, valutazione-proiezione-comando,
whitelist, tempo/reggenza, errori/doppie conferme/bozze ed eventi/round-trip.
Trenta casi K01–K30 con risultati attesi e fonti; sono specifiche di test futuri,
non test motore eseguiti. Contratti tecnici ancora candidati.
Proposta G1 A: prima revisione formale completa limitata alla preview;
alternativa G1 B: prima completare tutte le dipendenze MEC-004 v0.0.3.
Nessuna scelta G1 attribuita alla richiesta. Non approvata un'implementazione
parziale o una riduzione tacita dello scope. Registro proposed/approval null.
Normativa matrice/contratti da integrare nello snapshot con hash prima del gate.

## MEC-004 — revisione 12 candidata, G1 A selezionata — 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile a G1:
> Direi assolutamente di completare comunque la parte A consigliata.

Confermato preparare prima la specifica completa limitata all'incremento preview.
Consolidati in MEC-004 r12 matrice P01–P19/O06, T01–T06, 14 acceptance criteria,
30 casi limite e piano test. Allegati precedenti marcati come materiale di
lettura/storico senza normativa oltre lo snapshot.
Preparato riepilogo di revisione formale con limiti, dipendenze e percorso gate.
G1 non è approvazione formale della revisione 12. Registry proposed/approval null.
Nessuna implementazione o promozione, nessuna modifica a snapshot MEC-002/003.
Le estensioni future rimangono pianificate, richiederanno approvazioni pertinenti.
Limite di preview reso esplicito: anche le dimissioni manuali del reggente sono
rinviate; prima dell'accettazione avviso, scelta libera e cessazioni automatiche
MEC-003 conservate. Nessun comando di dimissioni introdotto fuori dal catalogo.

## MEC-004 — approvazione formale revisione 12 — 2026-12-09
Responsabile: Alessandro Attanasio. Fonte recuperata con read_thread:
chat Codex «Progetta MEC-004 permessi», ID 01a25823-5d42-7e43-951a-491ddce0b335,
turn 01a25a6c-0a09-7510-9330-d740c34299c3, messaggio utente 01a25a6c-0a71-7c20-85dd-753dd869b596.
Risposta al messaggio finale della revisione candidata (ID
msg_02f1dec4ccefde02016b192d54ed0887d291ef9a15b0326257), che indicava
il commit esatto 410dc423414732b8177f855535f51231edeaf903, il perimetro preview
e i collegamenti alla specifica e al riepilogo.
Citazione reale del responsabile:
> approvo formalmente mec 004 rev 12

Snapshot approvato: docs/mechanics/MEC-004-permissions.md al commit
410dc423414732b8177f855535f51231edeaf903.
SHA-256 UTF-8 normalizzato LF:
adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
Approvazione formale della revisione completa limitata all'incremento preview:
matrice P01–P19/O06, contratti T01–T06, 14 criteri, 30 casi e piano test.
Registro MEC-004 approved. Nessuna riscrittura dello snapshot o rettifica formale:
le diciture proposed/candidata interne descrivono il momento della candidatura
e restano immutate per preservare integralmente il digest approvato.

Non approvati implicitamente moduli rinviati: sedi, nuove spese/ledger,
archivi successori, C1 incompatibili e deleghe, né MEC-007/MEC-006 ancora proposte.
Approvazione non equivale a implementazione, test del risolutore o playtest.
Versione giocabile ancora 0.0.2. Registrazione in PR #11 di solo design,
integrazione sul base subordinata a test/CI e controlli richiesti.
Implementazione solo in PR distinta dopo verifica dell'approvazione sul base.


## MEC-007 — Character Creator, approvazione mockup — 2026-12-10
Fonte: conversazione UI/UX di REPUBLIC, revisione del Character Creator dopo build Android #4 / issue #17. Citazione del responsabile: «ok ci piace il mockup e lo approviamo». Approvati i sei passi e la direzione UX (date, biografia guidata/avanzata, slider, descrizioni ideologiche, riepilogo modificabile ed errori contestuali). Il successivo «procedi» autorizza la preparazione documentale. [Proposta tecnica r7](design/MEC-007-character-creator-r7.md) ancora da approvare formalmente; r6 e registry invariati. Nessun codice, test o chiusura QA. Gli editor avanzati erano schematici nel mockup; contratto diagnostico e polarità da verificare prima del gate.


## MEC-007 r7 — consolidamento tecnico candidato — 2026-12-10
Fonte: chat UI/UX REPUBLIC, review PR #20, risposta del responsabile «approvo» durante il consolidamento prima della pubblicazione dello snapshot definitivo. Conferma delle conclusioni della review, non attribuita retroattivamente alla revisione completa ancora non presentata. Il sottocaso QA-002-A è registrato nella issue #17 su indicazione del responsabile («ok restiamo come dici, aggiorna»).
La scheda normativa incorpora R7-01–07a, AC1–12; convenzione ideologica negativo/primo polo, positivo/secondo; diagnostica propria whitelist, nessun nuovo status/reasonCode; preservazione periodi e riallineamento esplicito; casi limite calendario e importi. Le aggiunte tecniche sono candidate da approvare insieme allo snapshot identificato. Main conserva approvazione r6, sul branch r7 proposed/approval null. Nessuna modifica runtime, nessun test nuovo attestato, QA aperti.


## MEC-007 — approvazione formale revisione 7 — 2026-12-10
Responsabile: Alessandro Attanasio. Fonte: conversazione 03 — UI/UX REPUBLIC, risposta alla richiesta di approvazione dello snapshot identificato nella PR #20; trascrizione integrale:
> Approvo formalmente MEC-007 revisione 7, commit 197cc7bcdf871bb6aa582d995cd11c75cfc7069c, inclusi i contratti tecnici e i criteri di accettazione. Registra l'approvazione secondo il Design Approval Gate.

Snapshot: docs/mechanics/MEC-007-navigation.md al commit 197cc7bcdf871bb6aa582d995cd11c75cfc7069c.
SHA-256 UTF-8 normalizzato LF: 4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8.
Digest calcolato sul contenuto recuperato da GitHub; controllo di confronto r6 corrispondente al digest già registrato. Approvati R7-01–07a, AC1–12, con G01/G02 e perimetro preview invariati salvo estensione diagnostica della propria bozza. QA-001, QA-002 e QA-002-A restano aperti; nessun nuovo runtime, test o playtest attestato. Nessuna riscrittura dello snapshot approvato. Le diciture candidate/proposed interne fotografano la candidatura. Stato r7 approved sul branch documentale, integrazione main solo dopo CI e merge verificato; prima del codice verificare hash e approvazione sul base.


## D13 — UI/UX Fidelity Gate — 2026-12-10 — Approvato (processo)
Responsabile: Alessandro Attanasio. Fonte: conversazione 03 — UI/UX, proposta di standard permanente dopo difformità del selettore date del Character Creator. Citazione integrale:
> Sì, direi di renderlo standard permanente di Republic al momento. Quindi aggiorniamo tutto.

Approvati archiviazione del riferimento grafico/interattivo prima del codice, riproduzione fedele, confronto runtime obbligatorio prima del merge, evidenze e approvazione esplicita delle difformità, playtest fisico separato. Dettagli operativi F01–F05 in [UI_UX_FIDELITY_GATE.md](UI_UX_FIDELITY_GATE.md), complementari a D11/D12. Nessuna modifica alle meccaniche approvate, al registry o al checker. Enforcement manuale; automazione futura non attestata. Il caso selettore date va verificato, senza retroattivo PASS delle PR già integrate. Standard applicabile alle future PR UI dopo integrazione documentale.


## D13 — primo riferimento confermato: Date Picker MEC-007 r7 — 2026-12-10
Fonte: chat 03 — UI/UX, conferma del mockup interattivo Identità/Biografia: «Sì, il selettore è quello lì.»
D13/F01 — MEC-007 r7 Date Picker: riferimento interattivo confermato dal responsabile e archiviato in [date-picker-r7.md](design/references/MEC-007/date-picker-r7.md) (commit 420b14c375c021c9035d0ebf06ee7eabb0002f50). Riferimento comportamentale approvato; trasposizione HTML non equivale al popup originale pixel-perfect. Correzione runtime e verifica di fedeltà pendenti; nessuna modifica alle regole o agli hash MEC.
