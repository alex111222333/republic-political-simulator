# MEC-004 — Autorizzazioni operative
## Revisione 12 — specifica candidata della prima preview v0.0.3

Data: 2026-12-09. Stato: proposed, approval null.
Candidata alla revisione formale del responsabile; non approvata, non implementata.
Base ufficiale verificato: main 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Registro autorevole: docs/mechanics/registry.json.

**Perimetro G1 A scelto dal responsabile:**
> Direi assolutamente di completare comunque la parte A consigliata.

La citazione conferma la preparazione di una specifica completa limitata alla
prima preview, non approvazione formale della presente revisione.
Le precedenti scelte A–F restano tracciate in DECISIONS.md; questa revisione
consolida quelle pertinenti alla preview e le chiusure tecniche candidate T01–T06.
Tutte le regole normative nuove, matrice, contratti, acceptance criteria e piano
test di questo incremento sono qui incluse e coperte dall'hash integrale.
Gli allegati docs/design sono documenti di lettura/storici: non aggiungono
permessi, regole o approvazioni oltre al presente testo.

## Scope

**Obiettivo:** risoluzione centralizzata nel motore puro, indipendente dalla UI,
con medesime autorizzazioni per giocatore e NPC; proiezioni informative filtrate,
comandi atomici e fonte di ogni diritto verificabile.

**Incluso nell'incremento preview:**
- contesti di creazione/inizializzazione, identità e NPC persistenti nello stato;
- organigramma, cariche, mandati, statistiche organizzative e statuto consultabili;
- profilo proprio, profili altrui con dati pubblicati e stime autorizzate MEC-002;
- lettura delle finanze nazionali esistenti per segretario nazionale ordinario
  e tesoriere nazionale effettivi dello stesso partito;
- calendario e tick esistenti, scadenze mandati e offerte, successione/reggenza
  statutaria automatica MEC-003, compresa consultazione/risposta alla propria offerta;
- errori senza effetti nel mondo, storico reale filtrato, invalidazione cache
  e conservazione della bozza in sessione solo nei dati ancora accessibili;
- contratti di integrazione con MEC-007 e round-trip interno.

**Non operativo e non autorizzato da questa revisione:** nomine/revoche/dimissioni
manuali (incluse dimissioni del reggente), cambio atomico fra incarichi incompatibili C1, gestione sedi,
nuovi impegni di spesa/trasferimenti, ledger, budget territoriali, archivi riservati
di altri titolari, deleghe/subdeleghe, riforme statutarie in partita, elezioni,
deliberazioni collegiali, relazioni/reputazione dinamiche, apprendimento operativo,
economia personale dinamica, salvataggi su dispositivo o successione del personaggio.
Sono moduli successivi, non eliminati dalla pianificazione.
Le risposte alla propria offerta di reggenza sono incluse per rispettare il consenso
MEC-003: non sono potere di nominare liberamente un dirigente.
Non applicare score NPC al giocatore né assegnargli una reggenza senza consenso.

Non presentare questa approvazione incrementale, quando avverrà, come completamento
dell'intera v0.0.3 o di tutte le future autorizzazioni MEC-004. Ogni estensione
richiederà una nuova specifica/revisione approvata sul base prima del relativo codice.
Nessuna build APK richiesta da questo documento; implementazione e verifica separate.

## Rules

### Fonti vincolanti e precedenza

DP-01–DP-10 e D04: personaggio controllato distinto dal mondo, parità, autorità da
incarichi effettivi, consultazione pubblica, cumulabilità compatibile, no XP/bonus,
conseguenze reali e tracciabilità.
MEC-002 revisione 10 rettificata, SHA-256
1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982:
identità, biografia, generatore/validatore, stime e dati privati.
MEC-003 revisione 6, SHA-256
61efd78ff1d228a154af766e58ecc0e296045904483277093d4baf0c699c9d3f:
statuti, mandati, incompatibilità, date, procedure e reggenza.
Snapshot immutabili consultati:
[MEC-002](https://github.com/alex111222333/republic-political-simulator/blob/6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d/docs/mechanics/MEC-002-characters.md) e
[MEC-003](https://github.com/alex111222333/republic-political-simulator/blob/6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d/docs/mechanics/MEC-003-organization.md).
Nessuna modifica a essi.

Questa revisione definisce i permessi del solo incremento dichiarato e non modifica
le regole approvate MEC-002/003. In particolare non abilita C1 incompatibili.
Il catalogo preview non esegue azioni rinviate, anche se una procedura futura
potrebbe attribuirle al medesimo ruolo. Non trasferire al segretario i poteri
di un organo collegiale non operativo.

### T01 — attore, risorsa e contesto

Tre contesti logici distinti, senza flag privilegiato inviato dalla UI:

| Contesto | Origine e autorità | Limiti |
|---|---|---|
| Setup | Procedura di nuova partita con bozza/cataloghi validati | Prima dell'esistenza del personaggio controllato; crea un nuovo mondo atomicamente, non modifica cariche/statuto del mondo attivo |
| Personaggio | characterId esistente nel mondo corrente | Percorso UI vincolato a controlledCharacterId; AI al personaggio effettivamente elaborato dal motore, stessi requisiti oggettivi |
| Sistema | Causa effettiva di inizializzazione/calendario/statuto verificata dal motore | Solo transizioni previste, non un personaggio amministratore né bypass alle regole |

Il motore forma e controlla il contesto dal proprio stato e dalle procedure
ammesse. actorCharacterId arbitrario, ruolo, partyId autorizzante, data passata,
statuto, flag system o contesto dichiarato dall'interfaccia non concedono autorità.
La consultazione di un profilo non cambia il personaggio controllato.
L'AI può usare i propri dati interni, non i segreti altrui come osservatore.

Richieste con actionId da catalogo finito, riferimento di risorsa tipizzato
(personaggio, partito, unità, posto, mandato, offerta, catalogo/bozza, calendario)
e soli input pertinenti. Data e appartenenze autorizzanti dal mondo corrente.
Non accettare script/regole libere o campi estranei per attribuire poteri.

Setup distingue bozza dalla conferma: modificare input non muta il mondo;
la conferma valida identità/biografia/economia iniziale/scenario e disponibilità
del posto con MEC-002/003, genera ID/NPC secondo quelle specifiche e crea
il mondo interamente o non lo crea. Nessuna correzione silenziosa dei dati espliciti.
Inizializzazione scenario_initial/founding_selection distinta da nomina in gioco.
Seed, ID, conteggi e cariche vacanti preservati secondo le fonti approvate.
Nessun bottone editor permette di riapplicare setup al mondo attivo.

### T02 — valutazione, proiezione ed esecuzione

Il contratto logico è vincolante; i nomi delle funzioni possono seguire le convenzioni
del repository senza cambiare regole:
1. Valutare capacità da stato/attore/azione/risorsa: risultato e motivo consentito,
   nessuna mutazione.
2. Proiettare una risorsa per un osservatore: nuovo oggetto con soli campi consentiti.
3. Eseguire comando: nuova verifica completa sullo stato corrente e transizione
   atomica, oppure stato invariato.

Il dominio rimane puro, senza React Native, clock reale, I/O o dipendenze aggiuntive.
Lo stato interno può essere restituito al coordinatore di dominio/persistenza;
il confine delle viste UI riceve soltanto proiezioni e risultati consentiti,
non il mondo grezzo né tutti gli eventi privati.

Esito visibile della valutazione:
- status: allowed, denied, unavailable o invalid;
- reasonCode: uno dei codici T05 quando non allowed, assente quando allowed;
- dettagli pubblici ammessi dal codice e dalla proiezione, mai prova interna grezza.
Testo UI localizzabile dal codice, senza interpretare stringhe UI come permessi.

Esito del comando applicato: conferma e riferimenti/eventi proiettati consentiti.
Esito non applicato: status/reasonCode senza effetti nel mondo. Può attivare
pulizia della bozza/vista lato presentazione, non un evento politico.
L'evidenza interna della fonte (mandato/statuto/ambito o trigger) è distinta
dall'esito visibile e conservata nell'evento riuscito pertinente.
Una capacità ottenuta in precedenza non è un token che autorizzi un commit futuro.

### Validità delle fonti e cumulabilità

Un mandato concede diritti solo se esistente, riferito a un posto previsto/attivo,
temporalmente attivo e coerente con appartenenza, partito e statuto applicabili.
Data ISO YYYY-MM-DD e intervalli [start,end); fine effettiva dalla prima cessazione
applicabile fra scadenza prevista e cessazione reale, come MEC-003.
La validità si valuta alla data del mondo, anche se la UI non ha ancora aggiornato
l'etichetta della carica. Stato organizzativo incoerente non concede permessi.

Cumulare significa unire fonti complete valide. Non combinare il permesso
finanziario di un incarico con territorio o livello di un altro.
Perdita di una fonte rimuove subito i suoi diritti; altre fonti complete valide,
dati propri e informazioni pubbliche restano accessibili.
Gerarchia nazionale/territoriale o geografica non attribuisce permessi implicitamente.
Per ogni azione operativa serve stesso partito e ambito esplicito, non unità
sorelle/antenate o altri partiti. La lettura pubblica può riguardare altri partiti.

### T03 — schema delle proiezioni

I nomi dei campi sono etichette logiche; unità, contenuto, whitelist e significato
non possono essere ampliati da una scelta tecnica d'implementazione.

| Proiezione | Contenuto ammesso | Contenuto escluso |
|---|---|---|
| PublicCharacter | ID stabile, nome pubblico, età compiuta, incarichi/storico pubblici, dati biografici divulgati | Data di nascita completa/luoghi se non previsti fra dati divulgati, periodi o ore nascosti, seed, skill effettive, tratti/convinzioni/finanze private |
| SkillEstimate | stato estimated/unknown; se estimated estremi lower/upper, data di riferimento e sole evidenze divulgate pertinenti | Valore effettivo, delta/seed, precisione ottenuta da campi nascosti o probabilità inventata |
| OwnCharacter | dati personali MEC-002, biografia completa, skill e origini effettive, tratti/ideologia propri, condizioni economiche iniziali | Dati privati di terzi referenziati e campi tecnici inutili per il profilo |
| PublicOrganization | ID unità/posto/mandato, ruolo/ambito/titolare pubblico, date e motivi pubblici, conteggi e reggenza separata | Offerte private altrui, elenchi privati di iscritti, score NPC |
| PublicStatute | versione/regole/composizione degli organi previste dalla MEC-003 | Documenti/verbali interni o membri privati pubblicati per semplice appartenenza |
| NationalFinances | saldo/arretrati/cumulativi esistenti, unità/periodo, qualità illustrativa dichiarata | Finanze di altri partiti o personali NPC; ledger, conti o storici non esistenti |
| OwnRegencyOffer | ID offerta/posto, date/scadenza, stato e risultato/motivo comunicato, causa statutaria | Concorrenti/offerte altrui, score, fattori privati; proponente fittizio |
| VisibleEvent | ID, data/sequence e sintesi; dettagli autorizzati attore/trigger, fonte, risorsa, risultato/cause | Dati privati dell'evento non autorizzati o effetti/costi inesistenti |

Ogni valore distingue effettivo (anche zero), stimato, unknown, denied e unavailable
quando pertinente; non trasformare dato nascosto o mancante in zero.
Per campi segreti non conoscibili omettere il contenuto e qualsiasi ID/anteprima
che ne riveli l'esistenza. Liste e conteggi derivano solo da record autorizzati.
I metadati generici di stato non devono enumerare categorie segrete sconosciute.
Non trasmettere record completo per poi cancellare campi nella componente.

Skill altrui: usare esclusivamente la formula conservativa e le evidenze divulgate
MEC-002. Se Eknown=0, unknown; non usare dati privati per completare date/ore mancanti.
A parità di biografia pubblicata, cambiando skill/seed privati l'intervallo
visibile rimane identico. Nessuna nuova esperienza o osservazione inventata.
Provenienza, riferimento temporale e unità/100 consultabili quando ammessi.
Nessuna stima di personalità privata introdotta senza una formula/meccanica approvata.

Mantenere dati e unità delle finanze del runtime attuale: nessuna migrazione
silenziosa euro/centesimi, ledger o trasferimento monetario introdotti qui.
Finanze proprie di MEC-002 sono condizioni iniziali, non flussi dinamici in partita.

### T04 — calendario, scadenze e reggenza

Il comando calendario di sessione controlla il tempo secondo il gioco: non è
un potere della carica e non autorizza azioni politiche di altri personaggi.
Conservare +1/+7 giorni e il tick finanziario esistente di tutti i partiti,
coordinando i conteggi persistenti con i vincoli MEC-002/003.
Non eliminare individui per adattarli a un aggregato: vincoli/floor dello scenario
e della membership secondo MEC-003, senza nuove formule economiche.

Ogni giorno simulato applica l'ordine approvato MEC-003:
scadenze mandati/offerte, invalidazioni, creazione offerte di successione,
risposte NPC a offerte create prima del giorno corrente, rivalidazione atomica.
Conservare ordinamenti deterministici per candidati/offerte, score/pesi/soglia
e policy di disponibilità della revisione approvata; nessun nuovo valore candidato.

La successione di sistema verifica vacancy, regola statutaria abilitata,
snapshot finito dei candidati e validità del mandato originario.
Default e override, durata 90 giorni entro 30–180, offerte di 14 giorni,
ordine organizzatore poi tesoriere, un tentativo per persona e un ciclo per
episodio, consenso, cause di cessazione e nessun rinnovo automatico:
tutti secondo MEC-003. Non inventare titolari quando la sequenza si esaurisce.

Offerta creata 1 gennaio con expiresAt 15 gennaio: accettabile fino al 14
se gli altri requisiti sono validi; il 15 non accettabile.
Nuova offerta creata durante tick: NPC risponde non prima del giorno successivo.
Giocatore: propria scelta accetta/rifiuta/ignora; niente score minimo imposto.
Ignorare resta pending fino a scadenza, poi expired, non declined.
Accettazione rivalida mandato originario, membership, vacancy, statuto e requisiti;
crea reggenza solo se tutti validi. Nessun potere dalla sola proposta.

Dopo reggenza accettata, nessun nuovo ciclo nello stesso episodio anche se termina
anticipatamente. Vacancy ordinaria resta tale; reggente non conta come titolare
della segreteria ordinaria né membro ex officio per la sola reggenza.
Reggenza non aggiunge finanze, sedi, nomine/revoche o riforme.
Se il reggente è anche tesoriere nazionale, i diritti finanziari derivano soltanto
dal mandato tesoriere ancora valido.

+7 giorni deve equivalere a sette passi +1 con stessi input e risposte manuali.
Stato, mandati/offerte, ordine degli eventi e fonti finali devono coincidere.
Decisioni manuali diverse fra i percorsi non sono un confronto equivalente.
Nessuna autorità storica riattivata da filtri di data o caricamento.

### T05 — errori, doppia conferma, bozza e cache

F1: un comando respinto non muove denaro, crea/chiude cariche o offerte, genera
eventi/memorie politiche o reazioni NPC. Nessuno storico personale del tentativo.
La diagnostica tecnica eventuale resta fuori dalla simulazione, senza dati privati.
Una transizione automatica reale di scadenza/invalidazione è invece un evento
MEC-003, prodotto dal processo di sistema, non effetto politico del comando respinto.

Ordine di validazione:
1. Struttura/tipi/campi ammessi e contesto effettivo. Azione sconosciuta o input
   malformato: invalid/INVALID_INPUT, senza echo di campi privati.
2. Perimetro conoscibile della risorsa per osservatore. Offerta privata inesistente
   o non autorizzata: stesso denied/RESOURCE_INACCESSIBLE, nessun contatore.
   Ricerche in cataloghi pubblici possono invece usare PUBLIC_NOT_FOUND.
3. Operazione abilitata nel catalogo preview. Operazione nota ma rinviata:
   unavailable/NOT_AVAILABLE, senza interrogare segreti per spiegare il rinvio.
4. Fonte di autorità attuale, condizioni e fattibilità. Motivo specifico soltanto
   se il fatto è divulgabile; altrimenti motivo generale senza dati nascosti.
5. Nuova verifica immediata prima degli effetti; applicare tutto o niente.

| reasonCode | status | Significato e dettagli ammessi |
|---|---|---|
| INVALID_INPUT | invalid | Tipi/date/formato/campi non validi, riferimento al proprio campo consentito; nessun input sensibile ripetuto |
| RESOURCE_INACCESSIBLE | denied | Risorsa privata non conoscibile: esito indistinguibile da inesistenza |
| PUBLIC_NOT_FOUND | denied | Risorsa cercata in un insieme effettivamente pubblico non trovata |
| NOT_AVAILABLE | unavailable | Azione pubblicamente nota ma esclusa dal catalogo preview/non implementata |
| ACCESS_DENIED | denied | Autorità mancante per operazione/risorsa conoscibile; nessuna fonte segreta divulgata |
| CONTEXT_CHANGED | denied | Cambiamento verificato e divulgabile rispetto al contesto della bozza/vista: non un permesso ricavato dai dati del chiamante |
| PRECONDITION_FAILED | denied | Condizione non soddisfatta e conoscibile, es. offerta già risolta/posto pubblico non più vacante |
| INSUFFICIENT_RESOURCES | denied | Fattibilità insufficiente solo in operazioni/risorse autorizzate; importi non visibili omessi. Nessun handler di nuova spesa abilitato dalla sola presenza del codice |

Per più errori applicare il primo controllo fallito nell'ordine sopra.
Un cambio confermato di condizione della bozza divulgabile può essere comunicato
come CONTEXT_CHANGED al punto 4/5; in assenza di confronto verificabile usare
ACCESS_DENIED o PRECONDITION_FAILED, non inventare un cambiamento.
Eventuali riferimenti al contesto precedente sono indizi non autorizzanti:
il motore verifica il cambiamento e non crede a date/ruoli/fonti dichiarati.

Doppio tocco o risposta su offerta non pending: nessuna nuova assegnazione,
accettazione o evento duplicato. Se la propria offerta è leggibile, restituire
PRECONDITION_FAILED con spiegazione consentita che è già risolta; il suo esito
resta nella proiezione storica consentita. Nessun retry automatico.
Un'offerta scaduta non è accettabile anche se una vista precedente dice pending.
Il rifiuto del comando non esegue silenziosamente un tick per cambiare altri stati.

F3: condizioni cambiate prima della conferma fermano l'operazione.
Conservare in sessione solo input/dati ancora consentiti, ripulire dettagli,
cache/anteprime e risultati derivati prima di mostrarli.
Una nuova conferma ricalcola tutte le condizioni; nessun potere dalla bozza.
Date avanzate senza perdita di requisiti non attribuiscono nuovi poteri né
obbligano a inventare un errore: valutare la validità effettiva.
Nessuna promessa di bozza persistente su riavvio/offline prima di MEC-006.

### T06 — eventi, inizializzazione e round-trip

Evento di transizione riuscita con eventId stabile, gameDate e sequence ordinata,
entità coinvolte, actorRef o trigger statutario, causeCode/outcome e visibilità.
Mandato/statuto autorizzanti riferiti quando pertinenti, senza proponente fittizio
per successione statutaria. Campi personali/score interni non nel motivo comunicato.

F2: riepilogo breve dello storico e dettaglio a richiesta con soli campi autorizzati.
Stessa transizione/evento, non un secondo registro duplicato per l'interfaccia.
Una singola accettazione produce una sola transizione accepted e il relativo
nuovo mandato; doppio comando non crea un secondo evento di accettazione.
Storico incarichi pubblico dai registri dei mandati; non rendere pubblica per
questo la corrispondente offerta privata o le sue motivazioni.
Evento di offerta statutaria riservato al candidato per quanto comunicato;
lo storico personale già comunicato rimane leggibile senza il mandato cessato.
Nessun accesso all'archivio privato di altri titolari introdotto dalla preview.

Inizializzazione conserva scenario_initial/founding_selection come cause reali,
nessuna elezione simulata o storia precedente inventata. Serie/statistiche partono
dai dati iniziali dichiarati e dagli eventi successivi effettivi.
Nessun costo sede/ledger o effetto futuro inventato nel dettaglio.

Round-trip JSON dello stato interno conserva identità/seed/ID, biografie,
membership/mandati, ciclo di vacancy, offerte ed eventi; nessuna funzione,
rigenerazione di NPC o riavvio successione da cache.
Capacità non salvate come autorità: ricalcolare da fonte/data correnti.
Questo è un requisito di serializzabilità/determinismo, non il salvataggio su
dispositivo. Quando MEC-006 lo implementerà, serviranno approvazione/migrazioni/test
pertinenti senza alterare la semantica qui definita.

## Permissions

### Catalogo chiuso della preview

Gli ID seguenti sono riferimenti normativi di riga; i nomi di funzione potranno
essere adattati senza cambiare attori, campi, ambiti o condizioni.
I divieti e i controlli di presentazione sono inclusi per rendere esplicito il confine;
non sono concessioni operative. Alla data di questa proposta nessun handler è implementato qui.

| ID | Azione/dato | Attore o fonte | Ambito e risultato |
|---|---|---|---|
| P01 | Cataloghi/bozza creazione | Setup | Propria bozza; validazione MEC-002/003, nessuna mutazione del mondo attivo |
| P02 | Conferma creazione/ingresso | Sistema di inizializzazione con scelta giocatore validata | Nuovo mondo atomico; solo disponibilità/regole iniziali, non auto-nomina in partita |
| P03 | Generazione NPC iniziali | Sistema di inizializzazione | Scenario approvato, ID/seed stabili e conteggi MEC-002/003; nessun NPC per riempire vacancy |
| P04 | Unità/posti/titolari/mandati/storico | Pubblico | Tutti i partiti/unità rappresentati, PublicOrganization; offerte private escluse |
| P05 | Conteggi e copertura | Pubblico | Formula MEC-003, N/D se zero posti, titolari distinti/mandati/reggenze distinti, nessun falso storico |
| P06 | Profilo pubblico altrui | Pubblico | PublicCharacter, sole informazioni divulgate; nessuna lettura privata dalla carica |
| P07 | Stime skill altrui | Evidenze divulgate consentite | SkillEstimate secondo MEC-002, unknown se nessuna evidenza pertinente, nessuna fuga da valori reali |
| P08 | Profilo proprio | Proprietario | OwnCharacter, senza requisito di carica, fondi personali distinti da partito |
| P09 | Finanze nazionali proprie | Segretario nazionale ordinary o tesoriere nazionale ordinary, attivi | Stesso partito con membership valida; NationalFinances attuali. Nessun mandato territoriale o regency abilita questa lettura dalla sola etichetta secretary/treasurer |
| P10 | Sezione Finanze senza P09 | Nessun accesso ai valori | Sezione nota con Riservato/motivo consentito, nessuna cifra/anteprima o conteggio privato |
| P11 | Statuto/regole organi | Pubblico | PublicStatute anche per altri partiti, senza archivi interni o elenco privato iscritti |
| P12 | Consultazione reggente | Diritti pubblici P04/P05/P11 | Nessun documento interno aggiuntivo preview; dati propri e altre fonti indipendenti conservati |
| P13 | Tab/profili/filtri | Contesto UI sulle proiezioni | Nessun tick, cambio personaggio controllato o potere politico |
| P14 | Calendario +1/+7 | Controllo della simulazione | Tempo del mondo e processi previsti, non autorità politica su altri personaggi |
| P15 | Segreti di altri personaggi | Non concessi dalla preview | Tratti/convinzioni private, patrimonio, seed, score e valori effettivi esclusi dal payload osservatore |
| P16 | Editor dopo avvio/statuto in partita | Nessuna autorizzazione | Setup non riutilizzabile per modificare personaggio/carica/statuto nel mondo attivo |
| P17 | Indicatori Stato già presenti | Consultazione esistente preservata | Dati macro dichiarati dimostrativi, unità/periodo effettivi; niente nuova simulazione o serie |
| P18 | Propria offerta statutaria di reggenza e storico comunicato | Candidato identificato | OwnRegencyOffer; attuale o risolta, niente offerte di altri candidati/score |
| P19 | Accetta/rifiuta propria offerta reggenza | Candidato identificato, NPC o controllato | Pending entro scadenza e requisiti MEC-003 rivalidati; scelta libera giocatore/policy NPC |
| O06 | Scadenze/invalidazioni/successione/reggenza | Sistema con causa verificata | Ordine, consenso, durata e singolo ciclo statutari MEC-003, eventi reali e nessuna nomina ordinaria autonoma |

Un personaggio può leggere dati pubblici di un altro partito ma non acquisisce
diritti su sue risorse private o operazioni. Nessun numero di conto territoriale
o permesso finanziario territoriale viene inventato per un posto territoriale.

Per P09 occorre seguire ID mandato->posto->unità nazionale->partito,
roleTypeId e kind ordinary, stato attivo e appartenenza valida. Non usare il nome
visualizzato o world.role storico della v0.0.2 per attribuire accesso.
Reggenza con roleTypeId secretary ma kind regency non equivale a segretario ordinario.

Per P18/P19 il posto temporaneo è una reggenza effettiva prevista dallo statuto;
la sola richiesta candidateId/offerId non autorizza la lettura. Per identità
inesistente/offerta altrui privata usare le regole di indistinguibilità T05.
Il proponente della successione è il sistema statutario, non il giocatore o un NPC.
Per le offerte ordinarie rinviate nessun nuovo archivio/comando è abilitato qui.

### Operazioni deliberatamente non disponibili

Nessuna autorizzazione implicita per spesa, sede, delega, nomina/revoca/dimissione
manuale (anche del reggente), voto/elezione, cambio C1 o riforma statuto.
L'offerta di reggenza al giocatore dichiara prima della conferma che in questa
preview l'uscita manuale dall'incarico non è ancora operativa: può rifiutare o
ignorare l'offerta, mentre dopo l'accettazione valgono le cessazioni automatiche
approvate e i comandi manuali arriveranno nell'incremento successivo.
Le azioni note possono essere assenti o disabilitate con motivo pubblico; una
richiesta diretta al dispatcher preview resta NOT_AVAILABLE, anche fuori dalla UI,
dopo i controlli di privacy/struttura. Non spostare logica di gioco in componenti,
test/script o percorsi esclusi per aggirare il gate.

Le preferenze C4–C6 sulle risorse, D1 sulle approvazioni non vincolanti, D2/D3 sulle
deleghe v0.0.4 e B5 sugli archivi dei successori restano documentate come direzioni
future in DECISIONS e negli allegati storici. Non costituiscono qui nuovi handler,
budget, supplenze o diritti di archivio.
C1 richiede revisione separata MEC-003; l'approvazione di questa preview non la sostituisce.

## Systemic effects

Il risolutore autorizzativo non crea denaro/iscritti/competenze né bonus astratti.
Lettura, filtro o cambio tab non fanno avanzare il tempo o mutano entità.
Transizioni di inizializzazione/calendario/reggenza hanno soltanto gli effetti
previsti da MEC-002/003 e dal runtime contabile preservato.
Una vacancy impedisce le azioni che richiedono un titolare effettivo, senza malus
arbitrari né cancellazione di obblighi/tick. Stallo dichiarato, nessun game over.
Nomina a reggente non crea membri, patrimonio, stipendio o abilità.

F1–F3: rifiuto di comando senza conseguenze, storico causale di eventi riusciti,
bozza ripulita e nuova conferma. Nessuna reputazione, sanzione o memoria relazionale
per tentativi, rifiuti o scadenze. Motivo generico veritiero NPC senza score privato.
Eventi pubblici e privati separati dalla proiezione: conoscere una carica
non dà diritto a tutte le informazioni che hanno preceduto l'assegnazione.

## Dependencies

**Già approvate e immutate:** MEC-002 rev.10 rettificata e MEC-003 rev.6 con digest
riportati in Rules. Implementazione ancora parziale al base: non dichiarare
biografie/economia iniziale/NPC/statuti/procedure già integrati nell'app.
Le funzioni organizzative attuali sono validazione strutturale e query
activeAppointments, positionVacancy, organizationStatistics, non un autorizzatore completo.
API di procedura/idoneità/organi previste da MEC-003 devono essere realizzate
secondo quella revisione prima di usarle per eventi reali.

**MEC-007 ancora proposed:** contratto proiezioni/capacità/cache di questa specifica
non approva nuova navigazione o layout. Integrazione UI richiede sua approvazione
sul base e implementazione pertinente. La dipendenza non impedisce di sviluppare
separatamente il motore dopo approvazione MEC-004.
**MEC-006 ancora proposed:** round-trip non autorizza salvataggi/caricamento dispositivo;
nessuna promessa di ripristino dopo chiusura. Futuri formati versionati/migrazioni
richiedono specifica e test pertinenti; non rompere stati validati senza piano.
**MEC-001/005 ancora proposed:** sedi/ledger fuori perimetro operativo, nessun parametro
economico nuovo. Contabilità v0.0.2 preservata e dichiarata illustrativa.
**MEC-008 e altri sistemi futuri:** nessuna memoria/reazione o conoscenza automatica.

Non modificare stack, dipendenze, servizi o costi. Prima di ogni implementazione
verificare questa revisione esatta approvata già sul base; PR runtime distinta con
manifest .design/change.json, test e documentazione, più ID pertinenti dove richiesti.
MEC-004 non conferisce approvazione a codice che implementa altre meccaniche proposed.

## Statistics

- Età: anni compiuti da data corrente/nascita MEC-002; non esposizione automatica
  della data di nascita completa se il campo non è divulgato.
- Skill proprie: /100 effettive; skill altrui: intervallo conservativo /100 o unknown,
  con sole evidenze e formula approvate, nessuna probabilità o valore reale nascosto.
- Organigramma: posti attivi, occupati, vacanti, titolari distinti e reggenti
  secondo MEC-003; copertura occupati/posti ×100, N/D se zero. Non colmare vacancy
  ordinaria con reggenza.
- Finanze: EUR e periodo/cumulativi del modello esistente, importi illustrativi
  etichettati; fondi personali iniziali separati e nessun ledger simulato.
- Storico: date/sequence/eventi reali, origine/cause e visibilità consultabili.
  Nessuna osservazione passata inventata; conteggi nascosti non ricostruibili da filtri.

## Design principles

DP-01/07: personaggio e incarichi effettivi, permessi nel motore.
DP-02/06: stesse regole NPC/giocatore ed effetti reali senza privilegi.
DP-03: azioni disponibili funzionanti, altre assenti/disabilitate con motivo.
DP-04/05: unità/provenienza e storico causale senza inventare dati.
DP-08/09: niente XP/energia, penalità arbitrarie o fine partita per perdita carica.
DP-10: contesti finiti, catalogo chiuso preview, dettaglio progressivo e
separazione esplicita degli incrementi futuri.

## Acceptance criteria

I criteri seguenti definiscono la verifica dell'intero incremento; questa
revisione è soltanto candidata e non ne attesta l'esito. implemented significa
codice presente, non test riusciti; tested richiede prove automatiche e di
integrazione pertinenti realmente eseguite, validated anche playtest Android e
conferma umana. Documentare separatamente incrementi parziali senza promuovere
lo stato globale della meccanica per un sottoinsieme dei requisiti.

| ID | Criterio verificabile | Casi minimi |
|---|---|---|
| AC01 | Setup/attore/sistema non falsificabili tramite campi UI; inizializzazione atomica e non richiamabile come modifica mondo attivo | K01–K03 |
| AC02 | Catalogo P01–P19/O06 chiuso; azioni rinviate respinte anche fuori UI | K29 e test catalogo |
| AC03 | Date, cessazione effettiva, stesso partito/ambito, cumuli completi, regency distinta da ordinary; nessun residuo da fonte cessata | K04–K09 |
| AC04 | Proiezioni proprie/pubbliche/riservate corrette, stime invarianti ai segreti e valori mancanti distinti da zero | K10–K15 |
| AC05 | Cache/bozze/anteprime ripulite alla perdita accesso, nuova conferma e stato immutato al rifiuto | K16–K17 |
| AC06 | Storico unico per evento, dettaglio filtrato e nessuna fuga da errori/conteggi/accessibilità | K13/K18/K30 |
| AC07 | Offerte/reggenza con deadline esclusiva, fonte originaria e requisiti rivalidati; consenso obbligatorio | K19–K23 |
| AC08 | Sequenza di successione finita, niente rinnovo/ciclo su load, stallo reale senza sostituto inventato | K24–K25 |
| AC09 | +7 equivale a sette +1 con stesse decisioni e ordinamento, tutti i partiti avanzano; tick contabile non richiede titolare | K26/K28 |
| AC10 | Stato JSON conserva ID/seed/mandati/offerte/eventi/ciclo, nessuna rigenerazione o capacità obsoleta come verità | K27 |
| AC11 | Nessun mandato/offerta duplicato per doppia conferma, nessun parziale in transizione fallita | K22 e test atomici |
| AC12 | Regressioni v0.0.2 e MEC-002/003 pertinenti preservate; snapshot/hash approvati immutati, npm test e gate reali riusciti | Suite completa e check Git |
| AC13 | UI autorizzata solo dopo MEC-007 approvata, profili/tab/calendario/finanze/reggenza con dati filtrati ed errori veritieri | Playtest e test integrazione |
| AC14 | Nessun save/ledger/sede/nuova spesa/delega/carriera manuale dichiarati operativi per effetto di questa approvazione | Verifica scope e playtest |

### Casi limite normativi — fixture di progetto, non test già eseguiti

Le etichette di fonte V/C indicano regole approvate/confermate in origine;
tutte le precisazioni tecniche qui incluse sono candidate all'approvazione
integrale di questa revisione. Fixture coerenti con statuto e dati minimi reali.
Per K29 il catalogo è quello preview, non l'API di una meccanica futura.

| Caso | Situazione semplice | Risultato verificabile | Fonte |
|---|---|---|---|
| K01 | Riutilizzare l'editor dopo l'avvio | Nessun cambio carica/statuto del mondo attivo attraverso setup | § Rules / T01 |
| K02 | UI cambia actorCharacterId a un NPC | Nessuna impersonificazione nel percorso del personaggio controllato | § Rules / T01 |
| K03 | UI invia flag system o ruolo segretario | Nessun bypass, fonte ricalcolata dallo stato | § Rules / T01 |
| K04 | Iscritto di A legge organigramma B | Dati pubblici sì, nessun comando o finanza privata B | V/C |
| K05 | Mandato [1 gennaio,15 gennaio), lettura il 14 e il 15 | Consentita il 14 dalla fonte valida; negata il 15 senza fonte alternativa | V |
| K06 | Scadenza prevista nel futuro, endedAt già passato | Nessun potere residuo | V |
| K07 | Organizzatore nazionale e tesoriere regionale compatibili | Nessun potere finanziario nazionale ricavato dal cumulo | C A2 |
| K08 | Tesoriere ordinario diventa anche reggente | Poteri tesoriere dalla fonte propria, non duplicati dalla reggenza | V/C B6 |
| K09 | Perdita una fonte con altra fonte completa valida | Conservare soltanto accessi realmente concessi dall'altra fonte | V/C A2 |
| K10 | NPC con biografia pubblica identica, seed/skill privati diversi | Stesse stime visibili; nessun valore reale nel payload | V |
| K11 | Nessuna evidenza pertinente divulgata | Sconosciuto, non zero o skill reale | V |
| K12 | Titolo/ore parzialmente divulgati | Non completare evidenze con campi privati per calcolare stima | V |
| K13 | Risorsa privata altrui inesistente oppure esistente | Esito esterno indistinguibile, nessun conteggio/ID/anteprima segreto | T05 |
| K14 | Statuto altro partito e suo elenco privato iscritti | Statuto pubblico, nessuna pubblicazione implicita dell'elenco | C E1 |
| K15 | Reggente chiede documento interno non definito | Nessuna autorizzazione aggiuntiva preview | C E2 |
| K16 | Fonte tesoriere termina con dettaglio Finanze aperto | Cache/vista/bozza ripulite, niente commit, dati propri/pubblici conservati | C F3 |
| K17 | Tentativo di spesa di organizzatore senza fonte finanziaria | Mondo identico prima/dopo, nessun evento/reazione personale del tentativo | C F1 |
| K18 | Storico riuscito letto con accessi diversi | Stesso evento, proiezioni differenti senza campi vietati | C F2 |
| K19 | Offerta reggenza creata 1 gennaio, risposta 14/15 gennaio | Il 14 valutabile se valida, il 15 scaduta; nessuna nuova assegnazione | V |
| K20 | Mandato originario perso prima dell'accettazione reggenza | Nessuna assegnazione; invalidazione secondo procedura statutaria | V |
| K21 | Offerta creata nel tick corrente per NPC | Nessuna risposta nello stesso giorno; risposta al tick previsto successivo | V |
| K22 | Doppio tocco Accetta sulla stessa offerta | Un solo esito di accettazione e mandato, nessun evento duplicato; seconda richiesta senza mutazione | T05 |
| K23 | Giocatore non risponde alla propria offerta | Nessuna accettazione forzata; pending fino alla scadenza, poi expired | V |
| K24 | Nessun candidato accetta nella sequenza di reggenza | Stallo reale; nessun ciclo infinito o successore inventato | V |
| K25 | Reggenza accettata e cessata, stesso episodio di vacancy | Nessun nuovo ciclo automatico | V |
| K26 | +7 giorni contro sette +1, stessi input e decisioni | Stesso stato, ordine eventi e fonti di autorità a fine percorso | V |
| K27 | Round-trip JSON stato completo di dominio | ID/seed/offerte/eventi conservati, nessuna rigenerazione o capacità persistita come verità | T06 |
| K28 | Carica richiesta vacante, tick contabile dovuto | Tick esistente continua; nuova operazione senza fonte bloccata | V/C C6 |
| K29 | Comando manuale di carriera rinviato, chiamato fuori UI | Nessuna esecuzione se non disponibile nel catalogo preview | C2 / T02 |
| K30 | Motivo di rifiuto NPC nello storico di propria offerta | Solo motivo comunicato consentito, nessuno score o fattore privato | V/C |


Per K05: accesso il 15 negato da quella fonte; se esiste un'altra fonte completa
valida, valutare quest'ultima senza mescolarne i poteri.
Per K09: usare fonti realmente compatibili e un permesso realmente comune,
non inventare una seconda concessione finanziaria nel catalogo preview.
Per K17: spesa nuova resta non disponibile nel catalogo preview e nessun controllo
di autorità può trasformarla in operazione attiva; sempre nessun effetto.
Per K22: un solo evento di accettazione/offerta e mandato, nessuna duplicazione;
eventuali altri eventi di sistema hanno cause distinte e non derivano dal doppio tocco.
Per K27: round-trip interno, non prova del salvataggio sul telefono.
Il passaggio C1 tutto-o-niente è fuori perimetro e non viene testato come handler qui.

## Test plan

### Verifiche automatiche durante l'implementazione
- Unit test del risolutore e proiezioni: K01–K18, K29–K30, input congelati,
  errori atomici, whitelist, tipi/campi extra, ruolo/data/scope falsificati,
  stessi risultati di autorizzazione per attori giocatore/NPC in stato equivalente.
- Test di transizione e tempo MEC-003 pertinenti: K19–K28, offerte reggenza
  automatiche, risposta manuale/AI, fonte cessata, scadenze esatte e fine ciclo.
- Fixture matematiche di skill/stime MEC-002 e date bisestili approvate, controlli
  che cambiare segreti NPC non cambi proiezione pubblica o motivo di errore.
- Prove privacy su schema serializzato DTO, errori, dettagli, filtri/conteggi,
  cache invalidata e bozze conservate; non solo proprietà nascoste graficamente.
- Test catalogo chiuso e regressione finanze: P09 solo mandato nazionale ordinary
  valido nello stesso partito, non kind regency o stringa UI; lettura non spesa.
- Test eventi: cause/ID/sequence coerenti, pubblico incarichi separato da offerta
  privata, niente evento o mutazione per comando negato/duplicato.
- Round-trip JSON e replay; esplicitare non copertura dispositivo finché MEC-006 assente.
- npm test completo e design-check sul diff Git contro base aggiornata,
  con manifest/test/docs nella distinta PR runtime e CI reale riuscita.

### Integrazione UI e playtest Android
Dopo approvazione/implementazione MEC-007 pertinente: nuovo personaggio e NPC
senza rigenerazione, organigramma anche altro partito, statuto pubblico,
profilo proprio/NPC e stime/sconosciuti, Finanze per iscritto/organizzatore/
tesoriere/segretario/reggente, perdita accesso con dettaglio aperto,
bozza ripulita, errori leggibili e nessuna cifra privata nel lettore schermo.
Offerta reggenza al giocatore accettata/rifiutata/ignorata; doppio tocco,
scadenza e perdita del mandato originario; NPC secondo policy, nessun punteggio esposto.
Calendario +1/+7 con stessi input, stallo dichiarato, ritorno tra viste senza tick.
Nomi omonimi/lunghi, stato zero/unknown/denied/unavailable, orientamento/testo accessibile
secondo requisiti MEC-007 approvati, nessun controllo attivo finto.
Registrare data/build/scenario/esiti e problemi; build riuscita non equivale a playtest.

### Evidenze e gate
La suite esistente va eseguita per la proposta documentale e riportata realmente
nel verbale; non prova il futuro risolutore o tutti i casi K.
Questa revisione resta proposed finché il responsabile non approva esplicitamente
revisione, commit e hash integrale con evidenza recuperabile.
Solo allora registrare autore/data/fonte/citazione reale/digest, salvare su GitHub
e verificare approvazione integrata sul base attraverso PR design e controlli richiesti.
Non implementare, promuovere stati o modificare checker/snapshot approvati per anticipare.
La presente firma futura riguarderà solo il perimetro preview qui completo;
moduli rinviati e dipendenze proposed non ricevono approvazione implicita.
