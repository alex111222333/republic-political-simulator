# MEC-003 — Organigramma avanzato

Stato proposed, target v0.0.3, revisione di lavoro 6 — candidata alla revisione formale — 2026-12-09. Nessuna autorizzazione a implementare. Registro autorevole registry.json.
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

## Decisioni di direzione condivise — revisione 4
Fonte: chat 05 — Political Simulation, «Consolidiamo la revisione 4 di MEC-003, senza approvazione formale:» e nove scelte esplicite.
35. Reggenza default 90 giorni, configurabile 30–180.
36. Designazione secondo ordine di successione statutario, accettazione obbligatoria.
37. Continuità amministrativa senza nomine, revoche o modifiche politiche.
38. Reggenza compatibile con incarico originario, nessun trasferimento integrale dei poteri.
39. Disponibilità oraria stimata da biografia e incarichi effettivi per decisione NPC.
40. Offerte multiple valutate in ordine di preferenza e rivalidate dopo ogni accettazione.
41. Distribuzione territoriale differenziata proposta, unità e posti espliciti nello scenario.
42. Numero e tipologia dei posti nelle unità minori configurabili secondo statuto.
43. Rifiutare incoerenze tecniche, consentire strutture politicamente inefficienti.

## Decisioni di direzione condivise — revisione 5
Fonte: chat 05 — Political Simulation, richiesta del responsabile «Consolido e preparo la specifica finale dei punti che ci siamo detti prima» riferita alle dieci scelte proposte nella revisione 5. Consenso di direzione, non approvazione formale.
44. Posti default: 3 nazionali, 3 regionali, 2 provinciali, 1 comunale.
45. Segretari territoriali in carica, altri posti territoriali vacanti.
46. Composizione e matrice degli organi dei quattro modelli proposte.
47. Livelli territoriali intermedi non costituiti ammessi.
48. Incompatibilità territoriali nella stessa unità e tra unità diverse per default, personalizzabili.
49. Successione organizzatore poi tesoriere, configurabile.
50. Un solo ciclo di reggenza per episodio di vacanza, nessun rinnovo automatico.
51. Fiduciari senza termine di default, durata opzionale 1–6 anni.
52. Formula NPC, pesi, soglia 60 e stima disponibilità proposti.
53. Contratto MEC-003/MEC-004 e deny by default.

## Scope
v0.0.3: strutture e posti persistenti, titolari MEC-002, appartenenze, statuto consultabile e configurabile alla fondazione, modello territoriale sparso, organi previsti dallo statuto, vacanze reali, mandati, storico, assegnazioni di inizializzazione, dimissioni e scadenze, nomine/revoche dirette autorizzate, incompatibilità. Tre cariche ordinarie nazionali (segretario, tesoriere, responsabile organizzativo) e reggenza temporanea statutaria distinta. Rifiuto e mancata risposta sono esiti effettivi e persistenti; conseguenze relazionali e carriera futura non operative in questa versione. L'iscrizione ordinaria non è carica. Le operazioni dirette anticipano limitatamente la roadmap v0.0.5 secondo la preferenza 10; aggiornare roadmap solo dopo approvazione formale. Congressi, elezioni, votazioni collegiali, mozioni di sfiducia, correnti, deleghe dinamiche, retribuzioni, agenda e AI politica completa e costituzione dinamica di unità fuori scope; inclusa la risposta minima NPC alle proposte di nomina, da specificare. Nessuna simulazione fittizia di una procedura futura.

## Rules
Proposte tecniche da consolidare: Character e Membership separati da OrganizationUnit, Position e Appointment. ID stabili; OrganizationUnit partyId, territoryId, level, parentUnitId; Position unitId, roleTypeId, status; Appointment characterId, positionId, startDate, plannedEndDate nullable, assignmentMethod, appointedBy, endedAt, endReason, statuteVersionId. Un solo titolare attivo per posto, mandato terminato conservato, nuova nomina nuovo ID. Stesse date ISO e intervalli semiaperti di MEC-002. Organigramma derivato dai registri, non dal nome del personaggio. Non rigenerare su tick/load. Unità non coincide con sede MEC-001; nessuna generazione automatica di tutte le suddivisioni geografiche. Nuovo partito proposto con sola unità nazionale, capitale e 100 iscritti invariati; dirigenti contati nel totale; nessun NPC creato per coprire un posto vacante. Preservare disponibilità iniziali dei quattro partiti e scelta iniziale del giocatore della v0.0.2; scelta iniziale distinta da nomina in gioco. Fixture deterministiche specificate sotto.
Catalogo iniziale: secretary, treasurer, organizer; ruoli territoriali analoghi in unità effettive secondo statuto. Vicesegretario, presidente, comunicazione, programma, tesseramento, elettorale futuri. Organi candidati: congresso, assemblea nazionale, direzione nazionale, segreteria, collegio di garanzia, assemblea territoriale; esistenza/composizione secondo statuto, nessun organo fittizio operativo. Mandati elettivi default 4 anni; fiduciari a termine o senza scadenza secondo statuto; temporanei solo con scadenza esplicita, procedure di sostituzione da definire. Dimissioni del titolare, scadenza automatica al calendario, revoca solo da autorità prevista, nomina solo di candidato idoneo a posto vacante da autorità prevista, mai nominare al posto di un'elezione non implementata. Nessun trasferimento automatico di poteri per gerarchia. Incompatibilità simmetriche configurabili, ipotesi iniziali: segretario nazionale incompatibile con tesoriere e organizzatore nazionali, segretario nazionale e regionale incompatibili di default, tesoriere nazionale e territoriale incompatibili di default; altri casi da definire. Nessun vincolo skill/XP. Cariche istituzionali future distinte. Nessuna retribuzione dinamica.
Statute versionato, modello iniziale e override validati: definizioni posti e organi, metodo assegnazione, autorità di nomina/revoca, durata, incompatibilità, autonomia territoriale. I quattro modelli devono differire per procedure e poteri, non bonus astratti; regole avanzate modificabili alla fondazione entro schema da definire. Nessuna riforma statutaria in gioco finché non prevista da specifica approvata. Base dei preset condivisa sotto. I dettagli normativi delle chiusure sono riportati nelle sezioni seguenti.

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
AppointmentOffer separata da Appointment; 14 giorni di gioco; NPC risponde entro tick successivo, giocatore manualmente; una proposta pendente per Position. Accettazione obbligatoria e nuova verifica di autorità, vacancy, Membership e compatibilità prima della creazione atomica dell'incarico. Ritiro da autorità proponente, nessun costo monetario o penalità automatica da rifiuto. Proposte senza poteri, invalidazione se autorità viene meno. Candidati tecnici: score=0.30*ambition+0.25*roleSkill+0.20*ideologicalCompatibility+0.10*riskTolerance+0.15*timeFit; soglia >=60, timeFit=100*min(1,availableHours/requiredHours). Ore indicative SN/ST 20, TN/TT 8, ON/OT 12; disponibilità come precisato sotto, senza agenda o vincoli retroattivi. Compatibilità ideologica MEC-002; N/D contributo neutro 50. Score privato, risposta e motivazione comunicata visibili alle parti autorizzate; niente leak dei fattori privati. Non usare score come requisito statutario per il giocatore. Pesi base per roleSkill:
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
SN [0,0,0,0,1,1]; TN [0,0,0,1,0,1]; ON [0,0,0,1,1,1]; ST [0,1,1,0,0,0]; TT [1,0,1,0,0,0]; OT [1,1,1,0,0,0]. SN/TN/ON nazionale, ST/TT/OT territoriale. Distinguere stessa unità e territori diversi con override simmetrici come precisato sotto. Nessun doppio titolare dello stesso posto.
Abbinamenti scenario: Unione Conservatrice leaderistico, Partito Socialdemocratico collegiale, Alleanza Liberale federale, Rinascita Civica assembleare. Nessuna modifica a budget, membri, sedi o disponibilità iniziali v0.0.2.
Reggenza temporanea statutaria con poteri limitati, distinta dall'incarico elettivo vacante; nessuna promozione automatica o trasferimento integrale dei permessi. Durata 90 giorni (30–180 configurabili), successione statutaria fra titolari effettivi, accettazione obbligatoria, cumulabile con incarico originario. Continuità amministrativa senza nomine, revoche o modifiche politiche; cessazione e confini di autorizzazione precisati sotto; nessuna elezione simulata fittiziamente. Coordinare MEC-004. In assenza di reggente autorizzato, stallo delle sole operazioni dipendenti.

### Distribuzione territoriale iniziale condivisa
| Partito | Regioni | Province | Comuni |
|---|---:|---:|---:|
| Unione Conservatrice |20|40|20|
| Partito Socialdemocratico |20|35|15|
| Alleanza Liberale |12|15|8|
| Rinascita Civica |1|1|0|
Unità effettive e posti definiti nello scenario, nessuna equivalenza con numero sedi. Nuovo partito solo nazionale come proposta. Catalogo e dimensione delle unità minori configurabili. Selezione territoriale e occupazione specificate sotto.

### Regole tecniche consolidate e precisazioni candidate — revisione 6
- Territorio: parentUnitId punta all'unità costituita più vicina tra gli antenati geografici nello stesso partito; sono ammessi livelli saltati, nessun ciclo, unica radice nazionale. Unicità partyId+territoryId; una Position per tipo per unità nella v0.0.3. Preset iniziale: tre posti nazionale e regionale, segretario e organizzatore provinciale, solo segretario comunale; override in editor alla fondazione. Le unità scenario possono non avere sede; nessuna costituzione in partita.
- Fixture: nazionale v0.0.2 con disponibilità preservate (UC organizer libero; PSD treasurer libero; AL organizer libero; RC secretary e treasurer liberi). Per nuovo partito tutte le tre scelte iniziali ammesse, altre cariche assegnate a NPC come configurazione fondativa; se giocatore iscritto, tre NPC. Territori scelti in fixture esplicite versionate, occupazione candidata: segretari territoriali in carica, altri posti vacanti. Dirigenti individualizzati entro totale membri, fino a 10 ordinari come MEC-002, non generare NPC per posti vacanti; giocatore conta una volta. Composizione organi ex officio derivata dagli incarichi attivi; rappresentanti aggiuntivi solo se scenario li identifica e conta nel bacino. Congressi e assemblee di massa non equivalgono a migliaia di personaggi: iscritti aggregati con diritto futuro, componenti individualizzati effettivi e seggi non rappresentati distinti, nessuna votazione fittizia.
- Mandati: intervallo [startDate, plannedEndDate), anni di calendario; anniversario 29 febbraio -> 1 marzo se non bisestile come MEC-002. Inizializzazione startDate scenario, metodo scenario_initial/founding_selection distinto da nomina/elezione; nessuno storico elettorale inventato. Fiduciari default senza scadenza, editor opzionale termine 1–6 anni; permanenza dopo cessazione del nominante salvo revoca statutaria. Revoca spetta al titolare attuale della posizione autorizzante, non alla persona che storicamente nominò. Nessuna revoca diretta di elettivi.
- AppointmentOffer: offerId, positionId, candidateId, proposerCharacterId, authorizingAppointmentId, createdAt, expiresAt, resolvedAt, status, reasonCode, statuteVersionId. Stati pending, accepted, declined, expired, withdrawn, invalidated. Scadenza esclusiva createdAt+14 giorni. Tick: scadenze incarichi e offerte, invalidazioni, creazione offerte di successione, risposte NPC su offerte create prima del giorno corrente, rivalidazione atomica. Ordinare candidati per ID, offerte del candidato per score decrescente poi createdAt e offerId; ricalcolare score e validità dopo ogni accettazione. Nessuna ripetizione automatica di offerta ordinaria; risposta NPC al giorno successivo, non generazione autonoma di nomine ordinarie prima della AI successiva. Stessi comandi manuali e automatici; controlli anche a fronte di più offerte incompatibili. Cessazione autorità specifica invalida offerta; non trasferirla silenziosamente al successore.
- Disponibilità = max(0,70 - ore lavoro e formazione correnti da biografia - 2 ore iscrizione ordinaria - somma ore incarichi attivi); non doppio conteggio pratica politica storica. Ore stimate non vincolo di idoneità, non aggiornano biografia, agenda o reddito. Per NPC score >=60 accetta, altrimenti rifiuta; rischio = riskTolerance; compatibilità ideologica N/D trattata neutra 50 (solo nel calcolo), non esposta come dato reale. Nessuna casualità o modifica tratti. Reggenza: profilo skill Secretary e 8 ore aggiuntive indicative. Comunicare esito e motivazione generica veritiera (es. non disponibile ad assumere incarico), mai punteggio o fattori privati. Pesi roleSkill come tabella condivisa, somma 100%. Esempio A70, skill65, ideologia75, rischio50, timeFit100 -> 72.25; disponibile zero -> 57.25. Il giocatore decide liberamente con stessi requisiti oggettivi, non soggetto alla policy NPC.
- Reggenza: Position temporanea separata, non conta tra posti ordinari di segreteria; default abilitata nei quattro preset, ordine organizer nazionale poi treasurer nazionale (override/inversione o disabilitazione in fondazione). Per ciascun episodio di vacanza, una sequenza finita di offerte (stessa validità 14 giorni); proponente è procedura statutaria, non un personaggio fittizio; controllare mandato originario ancora attivo al momento dell'accettazione. Se rifiuto/scadenza/inidoneità, candidato successivo, ciascuna persona al massimo una volta per episodio. Reggenza cessa a scadenza, dimissioni, perdita incarico originario o nuova segreteria effettiva; nessun rinnovo automatico e nessun nuovo ciclo dopo reggenza accettata, anche se cessa anticipatamente. Stallo residuo ammesso, operazioni autorizzate da altri incarichi continuano. Poteri aggiuntivi candidati: consultazione documentazione interna e riepilogo organizzativo, nessuna gestione finanziaria o sedi conferita dalla sola reggenza, nessun potere di nomina/revoca, modifica politica o statutaria. Se reggente è tesoriere conserva i poteri propri di quel mandato. Whitelist definitiva MEC-004. Evidenziare che la reggenza non risolve la mancanza di elezioni nella v0.0.3.
- Compatibilità: matrice simmetrica base fra ruoli nazionali e territoriali. Coppie territoriali nella stessa unità incompatibili di default; fra unità diverse tutte incompatibili di default anche stesso tipo, personalizzabili con matrice distinta sameUnit/differentUnit; ruoli nazionali con territoriali seguono matrice base. Mai due titolari per Position. Reggenza eccezione esplicita compatibile con incarico originario e altri incarichi già validi, non conferisce diritto a nuove cariche.
- Statuto: versionId immutabile, presetId e override normalizzati; ruolo/autorità/organismo/ambito referenziato deve esistere nella definizione, non necessariamente avere titolare. Metodi ammessi directAppointment, election, bodyDecision; questi ultimi non eseguibili nella v0.0.3. Non consentire auto-nomina ordinaria, non trasformare carica elettiva in revocabile direttamente. Editor non promette procedure future operative, avverte rischio di stallo. Nessun campo libero eseguibile; regole validate da schema.
- Autorità territoriali candidate: leaderistico, segretario nazionale nomina/revoca segretari territoriali e segretario dell'unità nomina/revoca fiduciari locali; altri modelli segretari territoriali elettivi, fiduciari locali nominati/revocati dal segretario locale (assembleare: assemblea locale, futura). Autorità per operazioni sede e fondi da definire in MEC-004, nessuna eredità implicita.
- Contratto MEC-004: query puri activeAppointments(characterId,date), positionVacancy(positionId,date), resolveProcedure(positionId,action,date), eligibleCandidate(characterId,positionId,date), activeBodyMembers(bodyId,date). MEC-004 risolve actor/permission/action/resource/scope da incarichi effettivi, non stringhe UI; deny by default, verifica autorità al commit, errori pubblici senza dati privati. Eventi OrganizationEvent con eventId, gameDate, sequence, partyId, unitId, positionId, appointmentId/offerId, actorRef, causeCode, visibility. Eventi di offerta privati alle parti autorizzate; storico incarichi pubblici. Copertura ordinaria esclude reggenza, conteggio reggenti separato. Nessuna modifica alle altre MEC.
- Fixture test aggiuntive: offerta 1 gennaio scade 15 gennaio (accettabile fino al 14); mandato quadriennale 1 gennaio 2027 scade 1 gennaio 2031; reggenza 90 giorni dal 1 gennaio 2027 scade 1 aprile 2027; score 72.25/57.25 come sopra; 14 occupati su 18 = 77.78%, 4 vacanti, 12 titolari distinti se due cumulano due cariche. Verificare reggenza non colma vacancy, rifiuti sequenziali, stallo definitivo, più offerte incompatibili, autorità cessata, composizione organo senza duplicati, annualità bisestili, tick 7 vs sette tick 1, round-trip e replay deterministico, privacy. Nessun test motore ancora eseguito.
Le scelte 44–53 sono condivise come direzione; le ulteriori precisazioni sottostanti sono candidate alla stessa approvazione formale della revisione 6.

### Composizione definitiva candidata degli organi
Preset leaderistico: segreteria, direzione nazionale, congresso. Collegiale: segreteria, direzione, assemblea nazionale, congresso, assemblee territoriali. Assembleare: segreteria, direzione, assemblea nazionale, assemblee territoriali. Federale: segreteria, direzione federale, congresso federale, assemblee territoriali. Collegio di garanzia futuro, non istanziato. Segreteria = titolari attivi SN/TN/ON; direzione nazionale/federale = unione segreteria e segretari regionali attivi (questi ultimi rappresentanti ex officio); deduplicare characterId. Assemblea nazionale: tutti gli iscritti attivi aventi diritto (bacino aggregato + individualizzati, senza doppio conteggio); assemblea territoriale: iscritti con affiliazione territoriale nella sotto-gerarchia geografica dell'unità. Il record di appartenenza individuale registra territoryId di residenza iniziale, non impone residenza come requisito di nomina territoriale. Se non esiste distribuzione aggregata territoriale, totale assemblea locale N/D, non stimarlo; mostrare solo componenti individualizzati noti. Congresso: composizione per delegati futura, nessun delegato inventato; stato notConstituted, non deliberante in v0.0.3. Direzioni e segreterie sono organi effettivi anche se incomplete; nessun voto collegiale operativo. Reggente non diventa membro ex officio tramite la sola reggenza. Per modifiche avanzate alla fondazione, selezionare organi tra catalogo precedente, composizione per regole ex officio o assemblea iscritti; non eliminare autorità ancora referenziate. Le procedure future rimangono descrittive.

### Fixture scenario v0.0.3 — proposta tecnica riproducibile
Territori: usare un catalogo scenario versionato di regioni, province/equivalenti e comuni con ID stabili e parent geografico, non indici dell'array o nomi. In assenza di catalogo geografico già approvato, fissare una fixture sintetica di scenario (non dichiarare rappresentazione completa dell'Italia reale): 20 regioni, 40 province, 20 comuni, con chiavi scenario-region-01..20, scenario-province-01..40, scenario-municipality-01..20; provincia k appartiene alla regione ceil(k/2); comune k appartiene alla provincia 2*k-1. Queste chiavi sono di fixture interna, non codici ISTAT; etichette geografiche reali e mapping definitivo saranno definiti nella specifica territoriale successiva. Non introdurre mappe fittizie come geografia reale. UC usa tutte; PSD usa regioni 01..20, province 01..35, comuni 01..15; AL usa regioni 01..12, province 01..15, comuni 01..08; RC usa regione 01 e provincia 01. Parent organizzativo = antenato geografico costituito più vicino. Alternativa futura catalogo reale, senza cambiare conteggi, richiede mapping/migrazione e approvazione se modifica regole. Questa scelta fixture sintetica è candidata, non decisione pregressa. Nuovo partito solo nazionale. Posti come scelta 44, un ruolo per unità; titolari territoriali distinti e tutti secretary occupati, altri vacanti; nazionali preservano disponibilità v0.0.2. Assegnazioni iniziali esplicitamente scenario_initial, non elezioni simulate, accettazione iniziale implicita nella configurazione scenario; giocatore accetta scegliendo il posto iniziale. Prima dell'assegnazione al giocatore:
| Partito | Unità | Posti ordinari | Occupati | Vacanti |
|---|---:|---:|---:|---:|
| Unione Conservatrice |81|163|82|81|
| Partito Socialdemocratico |71|148|72|76|
| Alleanza Liberale |36|77|37|40|
| Rinascita Civica |3|8|3|5|
| Totale |191|396|194|202|
Copertura 194/396=48.9899%; fino a 234 personaggi distinti prima della scelta del giocatore (194 dirigenti + 40 ordinari). Non generare individui oltre totale membri; eventuale giocatore iscritto conta nel bacino ordinario, nuovo titolare su vacanza aumenta occupati di uno, senza aumentare totale membri scenario. Per nuovo partito con ruolo scelto, tre posti occupati, inclusi NPC necessari, 100 fondatori e fino a 10 ordinari. Generazione atomica e deterministica con MEC-002. In caso di calo dei membri aggregati v0.0.2, non eliminare personaggi per far quadrare un numero: floor al conteggio Membership individuali attive; eventuale uscita individuale futura richiede evento e specifica. Il floor è una precisazione candidata da coordinare con sistema iscritti, non bonus.

### Rifiuto, mancata risposta e futura evoluzione
In v0.0.3 decline chiude offerta pending con esito declined, conserva posizione vacante, incarichi, membership, competenze, personalità, finanze, reputazione e relazioni (nessuna mutazione automatica). Ignorare mantiene pending fino a expiresAt, poi expired; non equivale a declined. Solo candidato può accettare/rifiutare; l'autorità può ritirare. Nessuna penalità automatica, cooldown o perdita XP. Altra proposta possibile se valida; nessuna selezione autonoma di candidati ordinari in v0.0.3, solo risposte NPC e successione statutaria. OrganizationEvent conserva actorRef, proposerCharacterId nullable per successione statutaria, candidateId, positionId, offerId, date, sequence, outcome, reasonCode procedurale, communicatedReason nullable, visibility. Motivo NPC generico e veritiero; giocatore può non comunicarlo; motivazioni articolate e relativa UI future. Eventi privati alle parti e autorizzati MEC-004; storico di incarichi pubblico, non esporre offerte rifiutate a tutti. Nessuna ricostruzione retroattiva di conoscenze.
Pianificazione futura proposta dal responsabile: v0.0.4 interpretazione relazionale, motivazioni articolate, memoria e disponibilità da agenda; v0.0.5 uso nelle future nomine, rivalità e candidature. Registrare proposta separata MEC-008 (reazioni e memoria delle interazioni politiche), non approvata da questa specifica. Eventi non implicano penalità fisse o conseguenze garantite; NPC interpreta solo informazioni conosciute. Nessun sistema futuro implementato sotto MEC-003.

### Precisazioni di validazione candidate
Per ogni comando, attore identificato da characterId e autorità effettiva o trigger statutario di sistema verificato; no auto-nomina ordinaria. Candidato esistente, vivo/attivo, >=18 anni, membership attiva nello stesso partito, compatibilità, vacancy, posto previsto e procedura eseguibile; no skill o limite universale. Il cap 65 vale solo alla creazione giocatore MEC-002. Controlli atomici; in caso di rifiuto di comando nessuna mutazione, mentre invalidazione di offerta già pendente è transizione registrata. Per eventi di perdita membership/cessazione vita futura, chiudere incarichi e invalidare offerte se e quando tali sistemi approvati generano evento; non introdurre cambio partito, espulsione o mortalità in v0.0.3. Statuto editor consente scelta autorità entro catalogo, ambito stesso partito e ruoli definiti, nessuna autorità su altri partiti; override territoriali per livello, procedure e matrice simmetrica; durata e successione nei limiti; i tre posti nazionali obbligatori, almeno un posto per unità costituita, non creare posti per ruoli futuri. Segretario nazionale sempre elettivo, reggente distinta procedura statutaria, no revoca diretta elettivi; le autorità collegiali restano future, non automaticamente delegate. Reggenza avviata anche per vacanza iniziale (al primo tick dopo scelta del ruolo iniziale), salvo segreteria occupata; massimo un ciclo per episodio, snapshot candidati effettivi in ordine, saltare invalidi, nessuna rigenerazione su load; se offerta reggenza creata durante tick, risposta NPC al prossimo tick. Durata inizia al giorno dell'accettazione. Non assegnare poteri di nomina/revoca attraverso la reggenza; MEC-004 definisce whitelist di continuità amministrativa e accessi senza finte azioni. La v0.0.3 può restare in stallo fino a procedure future, dichiararlo prima della fondazione e prima delle dimissioni irrevocabili. Nessuna fine partita.
Le nuove precisazioni (fixture sintetica, membership territoriale, floor aggregati, organi e trigger iniziale) sono candidate per approvazione esplicita, non già concordate.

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
Candidati: identità/ID e riferimenti integri; nessun doppio titolare; posto vacante distinto da ruolo non previsto; unità senza sede valida; mandato e cessazione verificabili; nomina diretta autorizzata e rifiuto senza potere o con procedura futura; dimissioni e scadenze conservano storico e personaggio; revoca autorizzata e rifiuto non autorizzato; incompatibilità simmetriche; nessuna skill assegna carica; conteggi iscritti invariati alle nomine; nessun potere residuo da incarico terminato; profili pubblici senza leak privati; salvataggio senza rigenerazione; regressioni v0.0.2. Applicare anche i criteri dettagliati sotto.

Criteri aggiuntivi revisione 6: verificare rifiuto preserva integralmente tutti gli stati personali e incarichi, registra un solo evento e libera il posto per nuova proposta; mancata risposta scade senza fingere rifiuto; candidate privacy, no esposizione score; prove dei quattro preset (solo nomine dirette eseguibili), reggenza distinta e nessuna attribuzione di poteri extra, scadenze e casi di autorità cessata; fixture 191 unità/396 posti/194 occupati/202 vacanti pre-scelta, nessuna generazione oltre membership; stallo esplicitato; dati futuri non presentati come operativi.

## Test plan
Test automatici normali e limite per grafo territoriale, referenze, date, transizioni, compatibilità, inizializzazione, atomicità, permessi MEC-004, replay tick e round-trip save; regressioni v0.0.2, npm test, playtest Android organigramma, profili e comandi abilitati/disabilitati. Fixture numeriche e test specifici per modello definiti nelle sezioni di revisione 6. Nessun test motore eseguito.

## Revisione formale
53 decisioni di direzione, precisazioni tecniche candidate incluse. Registry resta proposed/approval null; nessuna implementazione autorizzata. MEC-004/001/005/006/007 restano dipendenze da approvare per le relative funzionalità. MEC-008 è proposta futura distinta e non rientra nell'approvazione di MEC-003.
