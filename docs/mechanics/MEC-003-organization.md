# MEC-003 — Organigramma avanzato

Stato proposed, target v0.0.3, revisione di lavoro 4 — 2026-12-08. Nessuna autorizzazione a implementare. Registro autorevole registry.json.
Fonte: chat 05 — Political Simulation, messaggio del responsabile «Consolidiamo la direzione progettuale di MEC-003, senza approvazione definitiva, con queste preferenze:» seguito dalle 14 scelte riportate sotto.

## Decisioni di direzione condivise
1. Gerarchia nazionale, regionale, provinciale e comunale.
2. Unità territoriali solo dove effettivamente costituite.
3. Unità e sedi fisiche indipendenti; struttura possibile senza sede.
4. Tre cariche nazionali operative, catalogo estendibile e modello territoriale.
5. Quattro modelli statutari: leaderistico, collegiale, assembleare, federale.
6. Alla fondazione scelta modello con personalizzazione avanzata delle singole regole.
7. Mandati elettivi quattro anni come default, configurabili dallo statuto.
8. Fiduciari con durata statutaria anche senza termine prestabilito.
9. Vacanza reale, nessuna sostituzione automatica salvo regola statutaria.
10. Nomine e revoche dirette autorizzate in v0.0.3, elettive rinviate.
11. Dimissioni volontarie in v0.0.3.
12. Matrice statutaria di incompatibilità, nessun limite universale al numero delle cariche.
13. Incarichi inizialmente non retribuiti; economia personale dinamica futura.
14. Cariche, titolari e mandati pubblici, dati sensibili soggetti a permessi.

## Decisioni di direzione condivise — revisione 2
Fonte: chat 05 — Political Simulation, 2026-12-08, messaggio «Consolidiamo la revisione 2 di MEC-003, senza approvazione formale, con queste preferenze:» seguito dalle 11 scelte.
15. Quattro preset e matrice proposta come base.
16. Modifiche statutarie in partita rinviate alle procedure congressuali future.
17. Mandati elettivi 1–6 anni, default 4.
18. Organi reali con membri individuali e regole statutarie.
19. Accettazione obbligatoria di ogni nomina, anche NPC.
20. Regole decisionali minime NPC, senza Utility AI completa.
21. Al massimo un partito per personaggio nello stesso momento.
22. Solo unità territoriali iniziali in v0.0.3; costituzione dinamica futura.
23. Revoca elettivi solo tramite procedure statutarie future, nessuna revoca diretta.
24. Scadenza senza successore lascia posto vacante, nessuna proroga automatica di default.
25. Conteggi, copertura, distribuzione territoriale e storico effettivo.

## Decisioni di direzione condivise — revisione 3
Fonte: chat 05 — Political Simulation, messaggio «Consolidiamo la revisione 3 di MEC-003, senza approvazione formale:» seguito dalle nove scelte esplicite.
26. Proposte valide 14 giorni simulati.
27. Risposta NPC entro il tick giornaliero successivo.
28. Una sola proposta attiva per posto.
29. Valutazione NPC deterministica da personalità, competenze, ideologia e disponibilità.
30. Pesi delle competenze proposti come base.
31. Matrice incompatibilità proposta, personalizzabile e distinta per territorio.
32. Reggenza temporanea a poteri limitati, se prevista dallo statuto.
33. Abbinamenti dei quattro partiti esistenti ai quattro preset proposti.
34. Risposta e motivazioni comunicate senza mostrare calcolo interno NPC.

## Scope
v0.0.3: strutture e posti persistenti, titolari MEC-002, appartenenze, statuto consultabile e configurabile alla fondazione, modello territoriale sparso, organi previsti dallo statuto, vacanze reali, mandati, storico, assegnazioni di inizializzazione, dimissioni e scadenze, nomine/revoche dirette autorizzate, incompatibilità. Tre cariche operative nazionali (segretario, tesoriere, responsabile organizzativo). L'iscrizione ordinaria non è carica. Le operazioni dirette anticipano limitatamente la roadmap v0.0.5 secondo la preferenza 10; aggiornare roadmap solo dopo approvazione formale. Congressi, elezioni, votazioni collegiali, mozioni di sfiducia, correnti, deleghe dinamiche, retribuzioni, agenda e AI politica completa e costituzione dinamica di unità fuori scope; inclusa la risposta minima NPC alle proposte di nomina, da specificare. Nessuna simulazione fittizia di una procedura futura.

## Rules
Proposte tecniche da consolidare: Character e Membership separati da OrganizationUnit, Position e Appointment. ID stabili; OrganizationUnit partyId, territoryId, level, parentUnitId; Position unitId, roleTypeId, status; Appointment characterId, positionId, startDate, plannedEndDate nullable, assignmentMethod, appointedBy, endedAt, endReason, statuteVersionId. Un solo titolare attivo per posto, mandato terminato conservato, nuova nomina nuovo ID. Stesse date ISO e intervalli semiaperti di MEC-002. Organigramma derivato dai registri, non dal nome del personaggio. Non rigenerare su tick/load. Unità non coincide con sede MEC-001; nessuna generazione automatica di tutte le suddivisioni geografiche. Nuovo partito proposto con sola unità nazionale, capitale e 100 iscritti invariati; dirigenti contati nel totale; nessun NPC creato per coprire un posto vacante. Preservare disponibilità iniziali dei quattro partiti e scelta iniziale del giocatore della v0.0.2; scelta iniziale distinta da nomina in gioco. Definire nel dettaglio fixture territoriali e titolari iniziali prima di implementare.
Catalogo iniziale: secretary, treasurer, organizer; ruoli territoriali analoghi in unità effettive secondo statuto. Vicesegretario, presidente, comunicazione, programma, tesseramento, elettorale futuri. Organi candidati: congresso, assemblea nazionale, direzione nazionale, segreteria, collegio di garanzia, assemblea territoriale; esistenza/composizione secondo statuto, nessun organo fittizio operativo. Mandati elettivi default 4 anni; fiduciari a termine o senza scadenza secondo statuto; temporanei solo con scadenza esplicita, procedure di sostituzione da definire. Dimissioni del titolare, scadenza automatica al calendario, revoca solo da autorità prevista, nomina solo di candidato idoneo a posto vacante da autorità prevista, mai nominare al posto di un'elezione non implementata. Nessun trasferimento automatico di poteri per gerarchia. Incompatibilità simmetriche configurabili, ipotesi iniziali: segretario nazionale incompatibile con tesoriere e organizzatore nazionali, segretario nazionale e regionale incompatibili di default, tesoriere nazionale e territoriale incompatibili di default; altri casi da definire. Nessun vincolo skill/XP. Cariche istituzionali future distinte. Nessuna retribuzione dinamica.
Statute versionato, modello iniziale e override validati: definizioni posti e organi, metodo assegnazione, autorità di nomina/revoca, durata, incompatibilità, autonomia territoriale. I quattro modelli devono differire per procedure e poteri, non bonus astratti; regole avanzate modificabili alla fondazione entro schema da definire. Nessuna riforma statutaria in gioco finché non prevista da specifica approvata. Base dei preset condivisa sotto. Da chiudere: limiti editor, garanzie di coerenza, algoritmo minimo NPC, modalità e tempi di proposta/accettazione, stallo e sostituzioni, composizione esatta degli organi, fixture territoriali, conflitti e casi limite.

### Matrice statutaria di base condivisa
| Procedura | Leaderistico | Collegiale | Assembleare | Federale |
|---|---|---|---|---|
| Elezione segretario nazionale | Congresso | Direzione | Iscritti | Congresso federale |
| Nomina tesoriere nazionale | Segretario | Direzione | Assemblea | Direzione federale |
| Nomina organizzatore nazionale | Segretario | Segretario | Assemblea | Segretario |
| Leadership territoriale | Nomina centrale | Elezione locale | Elezione locale | Elezione locale |
| Revoca fiduciari | Autorità nominante | Autorità nominante | Autorità nominante | Autorità nominante |
| Autonomia territoriale | Limitata | Media | Ampia | Ampia |
| Modifica statuto | Congresso | Congresso | Assemblea | Congresso federale |

Le descrizioni di autonomia non sono coefficienti: specificare regole territoriali e capacità concrete con MEC-004. Le procedure collegiali ed elettive non sono implementate nella v0.0.3: non sostituirle con poteri diretti o voti fittizi. Organi rappresentati come GoverningBody con bodyId, unitId, bodyType, membershipRules, decisionRules, termRules; membri individuali da record o incarichi effettivi, non duplicare le persone. Statuto immutabile dopo fondazione nella v0.0.3. Un solo Membership attivo per personaggio, anche se ricopre più incarichi. Mandato elettivo 1–6 anni, default 4. Revoca diretta di elettivi vietata; dimissioni e scadenza ammesse. Posti vacanti non conferiscono poteri. Nessuna proroga automatica di default.

### Nomine e compatibilità — base condivisa, dettagli candidati
AppointmentOffer separata da Appointment; 14 giorni di gioco; NPC risponde entro tick successivo, giocatore manualmente; una proposta pendente per Position. Accettazione obbligatoria e nuova verifica di autorità, vacancy, Membership e compatibilità prima della creazione atomica dell'incarico. Ritiro da autorità proponente, nessun costo monetario o penalità automatica da rifiuto. Proposte senza poteri, invalidazione se autorità viene meno. Candidati tecnici: score=0.30*ambition+0.25*roleSkill+0.20*ideologicalCompatibility+0.10*riskPropensity+0.15*timeFit; soglia >=60, timeFit=100*min(1,availableHours/requiredHours). Ore indicative SN/ST 20, TN/TT 8, ON/OT 12; definire disponibilità senza introdurre agenda o vincoli retroattivi sulla biografia. Compatibilità ideologica MEC-002; caso N/D da definire. Score privato, risposta e motivazione comunicata visibili alle parti autorizzate; niente leak dei fattori privati. Non usare score come requisito statutario per il giocatore. Pesi base per roleSkill:
| Skill | Secretary | Treasurer | Organizer |
|---|---:|---:|---:|
| leadership |25|5|20|
| publicSpeaking |15|0|0|
| negotiation |25|0|10|
| organization |0|15|40|
| economics |0|40|0|
| legislation |0|10|0|
| communication |15|0|10|
| administration |0|30|20|
| diplomacy |0|0|0|
| strategicAnalysis |20|0|0|
Matrice base condivisa (1 compatibile, 0 incompatibile; diagonale non applicabile al medesimo posto). Ordine SN,TN,ON,ST,TT,OT:
SN [0,0,0,0,1,1]; TN [0,0,0,1,0,1]; ON [0,0,0,1,1,1]; ST [0,1,1,0,0,0]; TT [1,0,1,0,0,0]; OT [1,1,1,0,0,0]. SN/TN/ON nazionale, ST/TT/OT territoriale. Distinguere stessa unità e territori diversi; precisare diagonale per posti distinti dello stesso tipo e override simmetrici. Nessun doppio titolare dello stesso posto.
Abbinamenti scenario: Unione Conservatrice leaderistico, Partito Socialdemocratico collegiale, Alleanza Liberale federale, Rinascita Civica assembleare. Nessuna modifica a budget, membri, sedi o disponibilità iniziali v0.0.2.
Reggenza temporanea statutaria con poteri limitati, distinta dall'incarico elettivo vacante; nessuna promozione automatica o trasferimento integrale dei permessi. Durata, autorità di designazione, accettazione, cessazione e poteri da precisare; nessuna elezione simulata fittiziamente. Coordinare MEC-004. In assenza di reggente autorizzato, stallo delle sole operazioni dipendenti.

## Permissions
Cariche/titolari/mandati pubblici, informazioni sensibili secondo MEC-004. MEC-003 fornisce relazioni, regole statutarie, stato attivo, ambito, autorità procedurale; MEC-004 autorizza concretamente ogni comando e proiezione dati nel motore. Giocatore e NPC stessi controlli; inizializzazione scenario separata dalle azioni ordinarie. Nessun permesso ereditato solo dalla gerarchia. Revoca/dimissione/scadenza rimuove immediatamente i poteri legati al singolo incarico, preservando eventuali altri poteri validi. Nessun comando operativo prima delle specifiche pertinenti approvate.

## Systemic effects
Vacanza comporta mancanza delle operazioni che richiedono quel titolare, salvo altra autorità realmente autorizzata; nessun malus arbitrario a consenso o capacità. Tick contabile automatico continua anche senza titolare. Perdita incarico non cancella identità, membership o storico e non termina partita. Nomina non crea iscritti, denaro o competenze. Nessuna retribuzione automatica. Effetti registrati in eventi con causa, data, soggetti e autorità.

## Dependencies
MEC-002 approved, immutata: Character, biografia, ID, conteggi iniziali, NPC dirigenti effettivi e fino a 10 ordinari entro totale, privacy. MEC-004 proposed: autorizzazione comandi, dati e risorse; MEC-001 proposed: sedi distinte; MEC-005 ledger, MEC-006 save/versioni, MEC-007 UI. GDD, GAMEPLAY_SYSTEMS, UI_UX_GUIDELINES, ARCHITECTURE, ROADMAP. Preservare v0.0.2 (quattro partiti, disponibilità iniziali, budget 5–25k e 100 fondatori, calendario, finanze). Nessuna modifica alle altre specifiche.

## Statistics
Conteggi posti attivi, occupati, vacanti e tasso copertura = occupati/posti attivi (N/D se zero); titolari distinti vs incarichi; mandato in giorni dalla data gioco; storico incarichi e motivi cessazione, per partito e unità; dati iniziali sintetici dichiarati, eventi successivi reali. Nessun falso storico. Visibilità pubblica dei dati organizzativi concordati, informazioni private escluse.

## Design principles
DP-01,02,03,04,05,06,07,08,09,10: autorità effettiva, eventi misurabili, storico, parità, no XP, no game over per sconfitta, niente controlli inattivi decorativi.

## Acceptance criteria
Candidati: identità/ID e riferimenti integri; nessun doppio titolare; posto vacante distinto da ruolo non previsto; unità senza sede valida; mandato e cessazione verificabili; nomina diretta autorizzata e rifiuto senza potere o con procedura futura; dimissioni e scadenze conservano storico e personaggio; revoca autorizzata e rifiuto non autorizzato; incompatibilità simmetriche; nessuna skill assegna carica; conteggi iscritti invariati alle nomine; nessun potere residuo da incarico terminato; profili pubblici senza leak privati; salvataggio senza rigenerazione; regressioni v0.0.2. Da dettagliare dopo scelta dei preset e procedure.

## Test plan
Test automatici normali e limite per grafo territoriale, referenze, date, transizioni, compatibilità, inizializzazione, atomicità, permessi MEC-004, replay tick e round-trip save; regressioni v0.0.2, npm test, playtest Android organigramma, profili e comandi abilitati/disabilitati. Fixture numeriche e test specifici per modello da definire prima di approvazione. Nessun test motore eseguito.
