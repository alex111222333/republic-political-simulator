# Specifiche di gameplay
Le regole seguenti descrivono il target; verificare PROJECT_STATE.md per il codice effettivo. Le schede MEC approvate definiscono le regole vincolanti; il [registro](mechanics/registry.json) è autorevole per gli stati. I valori non approvati restano proposte.

## Personaggi e carriera
MEC-002 [specifica approvata](mechanics/MEC-002-characters.md), revisione 10 rettificata: identità e ID stabili, età calcolata dal calendario, biografia valida, 10 competenze (leadership, oratoria, negoziazione, organizzazione, economia, legislazione, comunicazione, amministrazione, diplomazia, analisi strategica) su scala 0–100; inizializzazione esponenziale dalla pratica pertinente con rendimenti decrescenti e variabilità riproducibile. Dieci tratti, sette assi ideologici e priorità individuali, 30 professioni e 16 percorsi formativi. Stesso generatore e validatore per NPC e giocatore. Incarichi e appartenenze separati dall'identità; stime NPC solo da evidenze autorizzate. Nessuna soglia di skill assegna automaticamente una carica. Apprendimento operativo e decadimento, relazioni direzionali, reputazione, obiettivi e AI decisionale richiedono specifiche successive; sostegno personale distinto dal rapporto politico. Non implementato in v0.0.2.

## Ruoli e statuto
Incarico = titolare, organizzazione/territorio, permessi, mandato, assegnazione e revoca. Segretario: strategia e poteri statutari; tesoriere: contabilità e fondi autorizzati; organizzatore: attività e sedi assegnate; iscritto: assemblee, collaborazione e candidature. Modelli statutari proposti: leaderistico, collegiale, assembleare, federale. Vacanze e candidature condivise da AI e giocatore. Congresso e voti dipendono da regole, delegati, preferenze, risultati e relazioni; niente promozione automatica. Cariche istituzionali separate e cumulabili se compatibili.

## Attività e tempo
Tick giornaliero; avanzamento manuale 1/7 giorni attuale. Attività con responsabile, partecipanti, durata, ore, fondi autorizzati, costi, prerequisiti, risultato, stato e motivi di insuccesso. Agenda finita in ore, non energia. Esempi: assemblea, tesseramento, studio dossier, proposta, congresso, sede. Incarichi derivano da necessità reali, non quest fisse; delega e rendicontazione. Attività simultanee limitate da capacità, risorse e autorizzazioni.

## Finanze
Contabilità con entrate, uscite, liquidità, patrimonio, debiti e arretrati. Quote, donazioni, eventi, finanziamenti secondo scenario; affitti, personale e attività. Registro con data, categoria, importo e causa; saldo riconciliabile, storico mensile e previsioni con ipotesi dichiarate. Niente spese impossibili; insolvenza e debiti con conseguenze. Modello attuale semplificato (vedere codice). Sedi: apertura/chiusura con costo e mantenimento, capacità operativa, responsabili; nessun consenso automatico. Prezzi illustrativi: 2.400 euro apertura e 600/mese; da bilanciare.

### Economia personale
MEC-002 approva la ricostruzione delle condizioni iniziali a partire dai 18 anni, con liquidità e debiti distinti, redditi da biografia, costi e sostegni tracciabili, prestiti espliciti e validazione dei disavanzi; non una contabilità operativa durante la partita. Fondi personali e del partito separati. Direzione futura concordata: arretrati, credito sostenibile, ristrutturazione, conseguenze indirette economiche e politiche, privacy; nessun game over per povertà. Regole operative da approvare in specifica separata. Non alterare i parametri del capitale iniziale del partito.

## Popolazione, territori e consenso
Gruppi aggregati per territorio, età, condizione economica, interessi e preferenze. Voto emergente da condizioni materiali, ideologia, fiducia e valutazione dei risultati; sondaggi imperfetti. Sedi, iscritti, volontari e attività territoriali distinti. Mappa e confronti regionali/provinciali/comunali progressivi. Storico iscritti con entrate e uscite per causa. Informazioni concorrenti limitate a dati pubblici o autorizzati.

## Istituzioni ed economia
Candidature, requisiti, voto, scrutinio, seggi e procedure secondo scenario. Parlamento: gruppi, maggioranze, commissioni, leggi, emendamenti, fiducia. Governo: dicasteri, bilancio e attuazione, vincoli istituzionali. Economia settoriale: produzione, occupazione, salari, prezzi, domanda, investimenti e commercio; PIL nominale/reale, debito, deficit, disuguaglianza, demografia, servizi. Leggi persistono dopo cambio governo. Modelli causali con ritardi, incertezza e feedback, non bonus prestabiliti.
