# Registro decisioni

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
