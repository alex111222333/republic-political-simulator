> **Stato di lettura — revisione 12 candidata preview:** il perimetro G1 A è stato
> confermato. La fonte normativa da sottoporre ad approvazione è ora
> [MEC-004 revisione 12](../mechanics/MEC-004-permissions.md), che include integralmente
> matrice, contratti, criteri e test della preview. Le righe di questo allegato
> su incrementi successivi/futuro e le precedenti lacune restano materiale
> progettuale/storico; non conferiscono permessi oltre allo snapshot.
> Nessuna approvazione formale o implementazione ancora attribuita.

# MEC-004 — Matrice dei permessi r3

Data: 2026-12-09. Allegato alla specifica MEC-004 revisione di lavoro 10.
Stato: proposta documentale, non autorizza implementazione.
Base ufficiale: main 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Branch di lavoro: design/MEC-004-permissions; PR #11.
Le conferme A/B/C/D sono preferenze di design; non sono approvazione formale
di questa matrice o di una nuova revisione MEC-003.

## Come leggere la matrice

**V** = vincolo da principi o specifiche già approvate MEC-002/003.
**C** = direzione esplicitamente confermata per MEC-004.
**P** = precisazione candidata nuova, da revisionare.
**Aperto** = manca una decisione o il contratto della meccanica dipendente.
Le sigle possono coesistere: una direzione C non approva automaticamente un dettaglio P.
Identificatori di riga e nomi dei permessi sono etichette di design, non API esistenti.

**Pubblico**: accessibile anche senza carica e per altri partiti.
**Proprio**: accessibile al personaggio cui appartiene il dato, senza carica.
**Mandato**: permesso derivato da uno specifico incarico attivo, con risorsa/ambito.
**Parte**: accesso ai contenuti legittimamente comunicati come partecipante a una procedura.
**Sistema**: processo del motore con causa verificata; non personaggio amministratore.
Un contesto pubblico o proprio non è una concessione politica e non si perde
semplicemente perché termina una carica.

## Regole comuni di valutazione

- Attore e risorsa identificati per ID, data corrente dal mondo, fonte di autorità
  ricavata dallo stato. Mai ruolo, ambito o data retroattiva dichiarati dalla UI.
- Un mandato deve essere valido nell'intervallo [start,end), nello stesso partito
  e nell'ambito previsto dall'operazione. Nessuna eredità dalla gerarchia.
- Cumulo = unione di fonti complete valide: non mescolare territorio e potere
  di incarichi diversi. Vincoli statutari obbligatori restano applicati.
- Risoluzione condivisa NPC/giocatore; capacità UI indicative, rivalidazione al commit.
- Permesso, procedura implementata e risorse sufficienti sono condizioni distinte.
- Nessun dato privato nel payload solo per poi nasconderlo. Le proiezioni usano
  campi ammessi; filtri, conteggi, errori, cache e accessibilità rispettano lo stesso accesso.
- Il diritto allo storico non conferisce diritto a eseguire nuovamente un'operazione.
- Nessun permesso definito = nessuna autorizzazione. Zero, sconosciuto, riservato
  e non disponibile restano distinti.
- I nomi tecnici dei codici d'errore e il loro ordine di valutazione non sono ancora congelati.

## 1. Prima preview APK — creazione e consultazione

Tutte le righe indicano comportamento target, non funzionalità già integrate nell'app.

| ID | Operazione/dati | Chi può accedere | Risorsa e ambito | Condizioni, limiti e proiezione | Base |
|---|---|---|---|---|---|
| P01 | Consultare cataloghi e compilare bozza di creazione | Contesto di creazione prima della partita | Propria bozza, cataloghi scenario | Validazione MEC-002; non modifica personaggi esistenti, statuto in partita o mondo attivo. Confine del contesto da chiudere Q1 | V + P |
| P02 | Confermare creazione e ingresso iniziale | Procedura di inizializzazione, scelta del giocatore validata | Nuovo mondo/personaggio, configurazione iniziale | Atomica; ruoli disponibili, biografia e scenario validi; nessun richiamo come auto-nomina in partita. Non applicare come nomina ordinaria | V + P |
| P03 | Generare identità/NPC iniziali | Sistema di inizializzazione | Scenario e bacino approvati | Stesso generatore/validatore, ID persistenti, no NPC per coprire vacanze, nessuna duplicazione o rigenerazione al tick/load | V |
| P04 | Leggere unità, posti, titolari, mandati e storico incarichi | Pubblico | Tutti i partiti e territori rappresentati | Solo registri organizzativi pubblici; incarichi per ID; vacanza distinta da posto non previsto e reggenza; nessuna offerta privata inclusa | V |
| P05 | Leggere copertura e conteggi organizzativi | Pubblico | Partito/unità consultati | Posti, occupati, vacanti, titolari distinti; copertura da MEC-003; N/D se denominatore zero; niente stime inventate o storico anteriore | V |
| P06 | Consultare identità e biografia altrui | Pubblico | Personaggio consultato | Identità pubblica ed età; soli titoli/periodi divulgati e professione corrente pubblicata, con date/ore se dichiarate; nessun record interno completo | V |
| P07 | Consultare competenze altrui | Osservatore con evidenze divulgate autorizzate | Personaggio/skill consultati | Solo intervallo conservativo MEC-002 e origine consentita; sconosciuto se Eknown=0. Mai skill reale, delta privato o seed. Stessa evidenza pubblica => stessa stima | V |
| P08 | Consultare profilo proprio | Proprietario del profilo | Solo se stesso | Biografia completa, skill effettive e origine, tratti/ideologia propri, condizioni economiche iniziali; non perde accesso con la carica. Dati tecnici non necessari esclusi dalla vista candidata | V + P |
| P09 | Consultare le finanze nazionali del proprio partito | Segretario nazionale ordinario o tesoriere nazionale con mandato attivo | Stesso partito, contabilità nazionale già presente | Lettura saldo, arretrati e cumulativi entrate/uscite del modello v0.0.2; valori illustrativi dichiarati. Non ledger, spesa o autorizzazione territoriale | V + C |
| P10 | Consultare Finanze senza il mandato P09 | Nessun accesso ai valori | Sezione pubblicamente nota | Mostrare Riservato e motivo consentito, senza saldo/conteggi/anteprime. Organizzatore/iscritto/reggente da solo non ottiene P09 | C |
| P11 | Consultare statuto e regole di composizione degli organi | Pubblico | Tutti i partiti/unità consultati | E1 A: classificazione pubblica confermata; nessun archivio interno o elenco privato di iscritti incluso | V + C |
| P12 | Consultare riepilogo organizzativo come reggente | Pubblico per P04/P05/P11 | Viste organizzative pubbliche previste | E2 A: nella preview nessun documento interno aggiuntivo né offerta privata altrui dalla sola reggenza. Accessi B6 futuri solo con risorse definite; propri dati e diritti indipendenti conservati | V + C |
| P13 | Aprire viste, profili, filtri e cinque tab | Contesto di navigazione | Dati già filtrati per il personaggio controllato | Nessun tick, potere o effetto politico. Le viste non aggirano P04–P12. Cambiare profilo consultato non cambia il personaggio controllato | V + C |
| P14 | Avanzare calendario 1/7 giorni | Controllo della simulazione previsto dal gioco | Tempo del mondo | Comando di sessione, non potere di una carica; preservare comportamento v0.0.2. Non attribuisce autorità sulle azioni di altri personaggi | V |
| P15 | Vedere dettagli personali di un altro NPC | Non autorizzato dalla sola carica | Tratti, convinzioni private, patrimonio, seed, score NPC | Nessun nuovo accesso nella preview. L'NPC può usare i propri dati interni per la sua policy senza renderli noti agli altri | V + C |
| P16 | Modificare personaggio/statuto dopo inizializzazione | Nessuna autorizzazione introdotta dalla preview | Mondo attivo | Editor iniziale non è un comando permanente. Statuto immutabile in partita v0.0.3; sviluppo personale dinamico fuori scope MEC-002 | V |
| P17 | Leggere gli indicatori Stato già presenti | Conservare consultazione del runtime esistente | Dati macro dimostrativi attuali | Etichetta dimostrativa, unità e periodo quando disponibili; nessuna nuova simulazione o serie storica. Non si introduce privilegio politico | V |
| P18 | Consultare propria offerta statutaria di reggenza e gli esiti comunicati | Candidato alla reggenza | Solo offerta rivolta a sé e relativo storico personale consentito | Consenso MEC-003 e B4, nessuna visibilità delle offerte di altri candidati o score privato. Leggere non attribuisce poteri | V + C |
| P19 | Accettare/rifiutare propria offerta statutaria di reggenza | Candidato, NPC o controllato | Offerta pending nei 14 giorni, procedura statutaria valida, mandato originario ancora attivo e controlli MEC-003 | E3 e consenso obbligatorio: giocatore decide, NPC risponde con policy approvata. Non è nomina ordinaria né designazione libera del reggente; nessuna assegnazione forzata | V + C |

La lettura pubblica cross-party non è un potere operativo sugli altri partiti.
Cariche territoriali non conferiscono P09 e non si simulano conti territoriali assenti.
La persistenza delle identità nello stato non equivale al save/caricamento dispositivo:
il secondo richiede MEC-006, ancora proposta.

### Campi da includere/escludere nel profilo

| Vista | Ammesso | Escluso dal payload dell'osservatore |
|---|---|---|
| Profilo altrui pubblico | Identità pubblica, età, incarichi/storico pubblici, dati biografici divulgati | Periodi e ore non divulgati; finanze private, personalità/ideologia private, seed, valori effettivi e score decisionali |
| Stime skill altrui | Intervallo o sconosciuto, evidenze consentite e formula MEC-002 | Completamento da campi nascosti, precisione derivata da skill reale, motivazioni private |
| Profilo proprio | Dati personali previsti da MEC-002, valori propri e origine | Dati privati di terzi eventualmente referenziati, informazioni tecniche non necessarie alla vista |
| Finanze nazionali | Saldo/cumulativi/arretrati già disponibili all'attore autorizzato | Dati di altri partiti, finanze personali NPC, movimenti/conti non esistenti |

Schema esatto delle proiezioni e trattamento dei campi tecnici propri sono candidati,
da congelare nella revisione completa. Non cambiano formule e snapshot MEC-002.

## 2. Procedure di carriera — incrementi successivi ed eccezione automatica preview

Nomine, revoche e dimissioni manuali escluse dalla prima preview per C2.
E3 include già O06 e le risposte necessarie P18/P19 alle offerte di reggenza;
nessuna estensione alle normali nomine manuali.
Nessuna riga rende operative procedure che richiedono dipendenze ancora proposed.

| ID | Operazione/dati | Fonte autorizzante | Ambito e precondizioni principali | Limiti/stato |
|---|---|---|---|---|
| O01 | Creare offerta di nomina diretta | Mandato attivo previsto da statuto/procedura | Stesso partito e posto, vacancy, candidato idoneo, una pending per posto, versione statutaria | MEC-003; no auto-nomina, elezioni/decisioni collegiali non simulate |
| O02 | Accettare/rifiutare offerta ordinaria | Candidato identificato | Propria offerta pendente, entro scadenza, autorità originale ancora valida; all'accettazione rivalidare requisiti e compatibilità | Offerta non concede poteri. Rifiuto distinto da scadenza, nessuna penalità automatica |
| O03 | Ritirare offerta ordinaria | Proponente con fonte specifica ancora valida | Propria offerta pendente | Cessazione fonte invalida offerta: successore non si appropria della pending |
| O04 | Revocare incarico fiduciario | Titolare attuale della posizione autorizzante prevista dallo statuto | Stesso partito/ambito, incarico revocabile, autorità attuale | Non necessariamente persona che nominò; no revoca diretta elettivi |
| O05 | Dimettersi | Titolare dell'incarico | Proprio mandato attivo | Perdita immediata dei poteri di quella fonte, altri poteri validi conservati; avvertire stallo pertinente |
| O06 | Cessazioni/scadenze e successione statutaria | Sistema con causa verificata | Date, statuto, mandato originario e episodio di vacancy | Già nella preview E3: applicare ordine tick, invalidazioni, consenso, durata e unicità del ciclo MEC-003. Nessun amministratore fittizio o nomina ordinaria autonoma |
| O07 | Leggere offerta ed esiti come parte | Candidato/proponente, contenuti legittimamente comunicati | Offerta a cui partecipa/ha partecipato | B2/B4: storico personale conservato dopo carica; no score o poteri residui |
| O08 | Leggere archivio della carica come successore | Mandato attuale più permesso esplicito di archivio | Documenti pertinenti, stesso ambito, campi consentiti | B5: non eredità di conoscenza privata. Associazione precisa incarichi/archivi aperta Q4 |
| O09 | Lasciare incompatibili e accettare insieme | Direzione C1 confermata, procedura ancora da rivedere | Offerta condizionata, fonte valida, requisiti, elenco mandati cessanti; tutto o niente | Richiede revisione separata MEC-003 e policy NPC. NON permesso già approvato sul base |
| O10 | Consultare elenco candidati | Autorità che può proporre la specifica nomina | Proiezioni e requisiti conoscibili per l'attore | C3: nominabili per primi, esclusi consultabili con motivo consentito. Classificazione di incompatibilità C1 da completare |
| O11 | Eleggere o deliberare collegialmente | Nessuna procedura operativa v0.0.3 | Organi e metodi descritti dallo statuto | Comando non disponibile, nessuna conversione in potere individuale |

### Matrice nazionale delle nomine e revoche dirette — MEC-003 approvata

| Operazione | Leaderistico | Collegiale | Assembleare | Federale |
|---|---|---|---|---|
| Offrire tesoreria nazionale | Segretario nazionale | Direzione: futura | Assemblea: futura | Direzione federale: futura |
| Offrire organizzazione nazionale | Segretario nazionale | Segretario nazionale | Assemblea: futura | Segretario nazionale |
| Revocare fiduciario nazionale | Titolare attuale della medesima posizione autorizzante, se procedura diretta | Solo dove autorità prevista è individuale e procedura diretta | Procedura collegiale futura | Solo dove autorità prevista è individuale e procedura diretta |
| Assegnare segreteria ordinaria nazionale | Elezione futura | Elezione futura | Elezione futura | Elezione futura |
| Attribuire pieni poteri al reggente | Non consentito dalla sola reggenza | Non consentito | Non consentito | Non consentito |

Nazionale e territori: nel leaderistico SN nomina/revoca segretari territoriali;
segretario dell'unità nomina/revoca fiduciari locali. Negli altri modelli segretari
territoriali elettivi; fiduciari locali da segretario locale, salvo assembleare
con assemblea locale futura. Solo posti effettivamente previsti/esistenti e regole
statutarie applicabili, nessuna costituzione dinamica di unità.
Gli override ammessi alla fondazione vengono risolti dalla versione statutaria:
la tabella non sostituisce la configurazione effettiva.

## 3. Incrementi successivi v0.0.3 — spese e sedi

| ID | Operazione/dati | Chi/fonte | Ambito e condizioni | Da completare |
|---|---|---|---|---|
| R01 | Autorizzare spesa ordinaria | Tesoriere con mandato attivo e finalità/limiti espliciti | Risorsa finanziaria effettiva nello scope autorizzato; fondi e procedura validi | C4; categorie, limiti, origine autorizzazioni e conti MEC-005 |
| R02 | Proporre apertura/chiusura sede | Organizzatore autorizzato per risorsa/ambito | Unità e sede effettive, nessuna spesa dalla sola proposta | C5; ambiti e lifecycle MEC-001/004 |
| R03 | Approvare scelta politica della sede | Autorità politica competente prevista dallo statuto | Stessa operazione/risorsa; non sempre segretario | Preset/override concreti non ancora scelti; organo futuro non simulato |
| R04 | Autorizzare impegni finanziari della sede | Tesoreria competente | Stessa operazione, finalità/limiti/costi/risorse verificati | MEC-001/005 complete; distinzione leggere/spendere/eseguire |
| R05 | Eseguire operazione sede/spesa | Soggetto o processo esecutore da specificare | Tutte le fonti richieste ancora valide, impegni definiti e fattibilità | Non inventare firma esecutiva, effetti o costi; ruolo esecutore aperto |
| R06 | Riconfermare autorizzazione pendente dopo cessazione fonte | Nuova autorità effettivamente competente | Operazione non ancora vincolante, stessa risorsa e controlli aggiornati | D1; confine obbligo assunto/stati e più approvazioni MEC-001/005 |
| R07 | Proseguire obblighi già assunti/tick contabile | Sistema secondo regole contabili pertinenti | Nessun titolare necessario per il solo tick automatico già previsto | C6/D1; nessuna nuova regola di insolvenza, pagamento o cancellazione |
| R08 | Sostituire titolare assente per spendere/gestire sedi | Nessun sostituto automatico | Solo altra fonte completa già esplicitamente valida può autorizzare | C6; carica superiore, membership o sola reggenza non bastano |

I tre passaggi R02–R04 non sono tre persone obbligatoriamente diverse: C5 conferma
funzioni distinte; cumuli compatibili e vincoli procedurali vanno definiti senza
aggiungere automaticamente una regola di separazione.
Non esiste un budget territoriale implicito né un potere nazionale universale.
Queste righe non attribuiscono ai quattro preset l'approvazione sede R03 ancora aperta.

## 4. Direzioni future v0.0.4 — deleghe

| ID | Operazione | Direzione confermata | Stato |
|---|---|---|---|
| F01 | Conferire delega | Fonte originaria effettiva, azione/risorsa/ambito limitati alla fonte | Catalogo delegabile, schema e procedura da progettare; non operativo v0.0.3 |
| F02 | Subdelegare | Non previsto nella prima versione del sistema | D2 A; nessuna catena di subdelega introdotta |
| F03 | Cessare/revocare delega | Scadenza esplicita, revocabile, termina con autorità fonte; niente rinnovo automatico | D3 A; durata massima e dettagli non definiti |

La reggenza MEC-003 è un mandato statutario distinto: non una delega F01
e non beneficia automaticamente di alcuna direzione futura.


## 5. Errori e storico — F1/F2/F3 confermate, contratto tecnico candidato

Le preferenze seguenti sono confermate; i codici proposti sotto non sono ancora
una nuova API approvata. Valgono anche per le procedure successive, quando operative.

- F1: rifiuto senza mutazione del mondo, penalità, reazione NPC o evento personale
  del tentativo. Il motivo visibile deve rispettare l'accesso dell'attore.
- F2: storico di operazioni riuscite con riepilogo e dettaglio dell'evento esistente,
  filtrato per l'osservatore; niente evento duplicato o storico fittizio.
- F3: a fronte di contesto cambiato, blocco e bozza conservata in sessione con soli
  dati ancora consentiti; nuova conferma obbligatoria. Nessuna promessa di save
  dopo riavvio o comando automaticamente ripetuto con il nuovo contesto.

### Motivi candidati da congelare nella revisione completa

| Codice proposto | Quando è divulgabile | Esempio semplice consentito |
|---|---|---|
| INVALID_INPUT | L'errore riguarda input dell'attore e non rivela dati di terzi | «La data inserita non è valida» |
| ACCESS_DENIED | Operazione/risorsa già conoscibile, autorità insufficiente | «Questo incarico non consente di autorizzare la spesa» |
| RESOURCE_INACCESSIBLE | Non è consentito sapere se la risorsa privata esiste | «Risorsa non accessibile», stesso esito esterno anche se inesistente |
| NOT_AVAILABLE | Funzione/operazione nota ma non implementata nel perimetro corrente | «Le nomine manuali non sono ancora disponibili in questa preview» |
| CONTEXT_CHANGED | È consentito spiegare il cambiamento relativo all'attore o a dati già pubblici | «Il tuo mandato è terminato; aggiorna la bozza prima di confermare» |
| PRECONDITION_FAILED | Una condizione non soddisfatta è conoscibile dall'attore | «Il posto non è più vacante» per un posto pubblico |
| INSUFFICIENT_RESOURCES | Operazione e risorsa autorizzate; motivo/importi solo nei limiti di lettura | «Fondi insufficienti»; nessun saldo o ammontare privato aggiunto |
| PUBLIC_NOT_FOUND | Ricerca in un insieme effettivamente pubblico | «Posto non trovato»; mai usarlo per distinguere offerte private altrui |

**Ordine candidato per evitare rivelazioni:** validare la struttura della richiesta,
identità/contesto e perimetro divulgabile; per risorse private non conoscibili usare
esito indistinguibile; poi verificare autorità, procedura, condizioni e fattibilità
rivelando solo motivi consentiti. Ultima rivalidazione atomica prima degli effetti.
I controlli possono usare dati interni, ma i loro dettagli non passano automaticamente
nell'errore. Nessun punteggio NPC, requisito inferito da dato privato o numero riservato.
Questa sequenza è proposta tecnica da verificare, non nuova preferenza attribuita.

**Storico riuscito candidato:** eventId, data/sequence e sintesi visibile; dettaglio
con attore/trigger, fonte autorizzante, azione, risorsa/ambito, esito e cause
effettivamente disponibili. Campi omessi se non visibili. Riutilizzare l'evento
della meccanica responsabile, senza un secondo registro di simulazione duplicato.
Non includere né inventare costo prima di MEC-001/005 operative e dei relativi eventi.

**Bozza candidato:** rivalutare anche proiezioni, anteprime, dettagli, cache e
risultati derivati. Conservare solo input e dati ancora consentiti. Se un campo
non può più essere mostrato, rimuoverlo prima di ripresentare la bozza.
Nessuna capacità ricavata dalla bozza o dalla vista precedente autorizza il commit.
Errori visualizzati non diventano messaggi conosciuti dagli NPC del mondo.

## 6. Casi di controllo — fixture di progetto, non test eseguiti

| Caso | Esito atteso dalla direzione approvata/confermata |
|---|---|
| Iscritto di A legge organigramma pubblico di B | Consentito; non può nominare o accedere alle finanze di B |
| Segretario senza fonte finanziaria appropriata legge patrimonio di un NPC | Nessun accesso dalla carica |
| Organizzatore nazionale + tesoriere regionale, se compatibili | Nessun permesso di lettura finanziaria nazionale derivato dal cumulo |
| Tesoriere con fonte valida scaduta nella data corrente | Accesso da quella fonte cessato, dati pubblici/propri e altre fonti valide conservati |
| Reggente che è anche tesoriere nazionale effettivo | Lettura P09 dal mandato tesoriere; nessun potere finanziario dalla sola reggenza |
| Stessa biografia pubblica, diverso seed/skill privato NPC | Stessa stima mostrata, nessun leak |
| Autorità persa dopo apertura dettaglio riservato | Vista/cache riservata invalidata; conferma comando non usa la vecchia capacità |
| Reggenza offerta al personaggio controllato nella preview | Può consultare e accettare/rifiutare la propria offerta; nessuna assegnazione senza consenso |
| Reggenza automatica NPC | Risposta secondo policy approvata, fonte originaria rivalidata e nessun score privato esposto |
| Statuto di un altro partito | Consultabile per E1, senza archivi interni o elenco privato degli iscritti |
| Offerta pending e fonte specifica cessata | Invalidata secondo MEC-003, non ereditata dal successore |
| Ex proponente legge esito già comunicato di propria offerta | Consentito da B4, nessuna operazione residua |
| Nuovo titolare apre archivio non ancora associato a un permesso | Nessun accesso dedotto dalla sola successione; definire Q4 |
| Nuova apertura sede, posto organizzatore vacante | Nessun sostituto automatico; valutare altre fonti esplicite realmente previste |
| Costo automatico già previsto con tesoreria vacante | Tick contabile continua; nessuna cancellazione per vacancy |
| Fallimento controllo nel futuro passaggio C1 | Nessuna dimissione o nuovo mandato parziale; procedura ancora da approvare |
| Richiesta privata su risorsa non conoscibile | Nessuna enumerazione/anteprima; esito esterno indistinguibile, codici/ordine tecnici ancora candidati |
| Organizzatore tenta autorizzazione di spesa senza permesso | Blocco con motivo consentito; mondo invariato, nessun evento/reazione personale del tentativo |
| Operazione riuscita consultata da osservatori diversi | Stesso evento, proiezioni filtrate; riepilogo breve e dettagli soltanto autorizzati |
| Mandato cessato mentre una bozza è aperta | Nessun commit, bozza conservata solo nei dati ancora accessibili, cache/anteprime ripulite e nuova conferma richiesta |

## 7. Tracciamento delle lacune e decisioni, senza approvazione completa attribuita

| ID | Punto | Raccomandazione candidata / lavoro necessario | Impatto |
|---|---|---|---|
| Q1 | Creazione prima che esista actorCharacterId | T01 del contratto candidato distingue setup/personaggio/sistema e vincola l'attore UI al personaggio controllato; setup non riutilizzabile sul mondo attivo | Proposta tecnica concreta, da revisionare |
| Q2 | Visibilità statuto | E1 A confermata: statuto e regole degli organi pubblici; nessuna lista privata di iscritti | Direzione chiusa, da includere nello snapshot formale |
| Q3 | Whitelist reggente | E2 A confermata: sole viste organizzative pubbliche previste nella preview, nessun documento interno aggiuntivo. B6 futura solo con risorse definite | Direzione preview chiusa; nessuna estensione economica |
| Q4 | Archivi offerta e successori | B4 personale definito; B5 richiede mappatura carica/archivio/campi/destinatari senza score o conoscenza privata | Incrementi di carriera successivi |
| Q5 | Tick e carriere nella preview | E3 A confermata: scadenze e successione/reggenza automatiche MEC-003, con offerte/consenso P18/P19 e policy NPC approvata. Validità sempre alla data corrente | Direzione chiusa; integrazione e fixture/test ancora da verificare |
| Q6 | Errori, storico e interruzioni | F1/F2/F3 confermate; sezione 5 e contratti candidati T02/T05 propongono risultati, precedenza privacy, doppia conferma e bozza ripulita | Comportamento visibile chiuso; contratto tecnico proposto da revisionare |
| Q7 | Cambio incompatibili | Revisione separata MEC-003: offerta condizionata, transizione atomica e scelta NPC, senza riscrivere snapshot approvato | Incremento carriera |
| Q8 | Risorse finanziarie e sedi | Costi, limiti, esecutore R05, autorità politica R03 per preset, territorialità e stati D1 con MEC-001/005 | Successivi incrementi v0.0.3 |
| Q9 | Proiezioni e integrazione | T03/T05/T06 propongono whitelist, valori mancanti, invalidazione cache e round-trip senza rigenerazione; integrazione/migrazioni MEC-006 dove pertinenti | Contratto proposto, nessuna implementazione/save attestati |
| Q10 | Regole/revisioni definitive | T01–T06 e casi K01–K30 candidati; integrare tutte le regole normative nello snapshot MEC-004 con hash e completare acceptance criteria/piano test | Gate prima del codice |
| Q11 | Perimetro della prima revisione formale | G1: preview completa prima (raccomandato) oppure attendere MEC-004 v0.0.3 intera con dipendenze operative definite | Scelta non ancora confermata |

Nessuna lacuna autorizza silenziosamente un nuovo comportamento. La matrice è
una proposta verificabile e separa ciò che può essere chiuso per la preview
dalle dipendenze successive. Lo scope dell'eventuale revisione formale
(sola preview o MEC-004 completa con moduli rinviati) deve essere esplicito,
senza promuovere parti incomplete né eliminare i requisiti della v0.0.3.

## 8. Contratti e casi limite candidati

[Contratti preview r1](MEC-004-contracts-preview.md): T01–T06 e K01–K30.
Documentazione proposta, nessuna nuova approvazione o test del risolutore.
G1 sul perimetro della prima revisione formale ancora da scegliere.
