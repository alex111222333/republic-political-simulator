# MEC-007 — contratti G01/G02 della prima preview

Revisione 6 candidata, 9 dicembre 2026. **Proposed**, non implementata né approvata.
Scelte C01/C02/C03 confermate; stile r3 invariato. Base motore esaminata:
05b1d1816ab461fc310084b3cabbd405def290c0. Questo è il documento di lettura;
il testo integrale è incluso nella scheda MEC-007 sottoposta al gate.

## Limite della proposta
Si specificano dati e comportamento del confine di presentazione, non nuove
formule, cariche, facoltà o condizioni di creazione. Riutilizzare MEC-002 r10,
MEC-003 r6 e MEC-004 r12. Non modificare i loro snapshot approvati per aggiungere
questi nomi tecnici. I nomi sotto sono candidati: i contratti logici prevalgono.
Se la revisione tecnica rileva un ampliamento di autorizzazioni rispetto a MEC-004,
fermare quella parte e sottoporla a revisione pertinente prima del codice;
l'approvazione MEC-007 non autorizza estensioni occulte del motore.

## G01 — riepilogo prima della conferma
**Scopo:** al passo 5 mostrare valori personali calcolati senza creare una partita.
Il passo 6 sceglie ingresso/partito/ruolo e conferma; non invertirli per aggirare
la mancanza di un'API. Non chiamare confirmPreviewSetup per poi scartare il mondo.

### Input e autorità
Richiesta logica `readCharacterDraftSummary(characterDraft)` nel solo setup inattivo.
Il coordinatore aggiunge config con data scenario, namespace mondo, seed stabile e
versioni dei cataloghi; non sono campi editabili della richiesta UI.
characterDraft ammette esclusivamente identity, periods, financeInputs, personality,
ideology, con gli stessi schemi già validati in preview-setup.mjs.
Non richiede player/founding: al passo 5 l'ingresso in politica non è ancora scelto.
Il riepilogo non certifica disponibilità di partito, posto o statuto.
Non accetta controlledCharacterId, nuovi seed, ruolo autorizzante, actor o flag system.

### Esito e payload consentito
Esito `allowed` con value oppure i consueti `invalid/INVALID_INPUT` e
`unavailable/NOT_AVAILABLE` se una sessione esiste già. Nessuno status nuovo.
Un risultato allowed significa soltanto bozza personale valida, mai mondo creato.

| Campo logico in value | Contenuto |
|---|---|
| referenceDate, catalogVersion | Data scenario e versione effettivamente usate nel calcolo |
| identity | Nome, nascita, età compiuta, birthplaceId/residenceId della propria bozza |
| biography | Periodi normalizzati e validati, con periodId della bozza, date/categorie/ore/riferimenti a catalogo pertinenti |
| skills | Tutte le dieci skill calcolate dal motore, precisione interna invariata; UI mostra interi /100 |
| skillContributions | Sole origini proprie: periodId/skill e contributi causali già prodotti dal calcolo; niente seed/delta privati o record grezzi |
| personality, ideology | Tratti e posizioni/priorità proprie validati, senza programma di un partito non scelto |
| employment | Profili professionali iniziali propri calcolati, non una nuova scelta di lavoro in partita |
| finances | cashCents, debtCents, netWorthCents, asOf, source, forecast, annualTotals e unit EUR cent, stessa whitelist di OwnCharacter |

Nessun world/state/store, characterId definitivo, contatore allocato, seed, PRNG,
NPC, roster, membership, mandato, offerta, score o finanza di terzi nel payload.
Eventuali ID tecnici usati per calcolare il personaggio rimangono interni ed effimeri.
La proiezione seleziona campi espliciti e restituisce una copia indipendente.
Niente oggetto interno completo da ripulire successivamente nel componente.

### Calcolo, invalidazione e conferma
Riutilizzare i validatori e gli algoritmi già usati per buildPlayer, biografia,
pratica e ricostruzione finanziaria: nessuna seconda formula JavaScript nella UI.
Il riepilogo non muta activeWorld, contatori, configurazione, seed o stream persistenti;
non genera NPC né uno scenario organizzativo per ottenere valori personali.
A parità di config e bozza produce gli stessi dati; tornare indietro e riaprire
non rilancia la casualità né ottimizza le skill.

Il coordinatore mantiene una revisione locale della bozza/configurazione. Non è
autorità, ID del mondo o campo extra inoltrato ai validatori attuali. Qualsiasi
modifica invalida il riepilogo precedente; risultati tardivi di revisioni precedenti
vengono scartati. Non mostrare un riepilogo vecchio come valido durante il ricalcolo.
Errore generale veritiero, nessuna correzione silenziosa e input recuperabili.
Aiuti locali per formati non sostituiscono cronologia/prerequisiti/capienza del motore.
Non ampliare qui i reasonCode né dedurre errori interni non proiettati.

La sintesi C01 mostra identità/percorso, dieci competenze e condizioni iniziali;
origini e annualità sono espandibili. Redditi/spese previsti sono forecast,
non transazioni della partita; fondi personali distinti da capitale partito.
Ritorno al passo pertinente conserva la bozza. Al passo 6 l'eventuale nome/budget
del nuovo partito non riscrive il patrimonio personale del riepilogo.

Conferma finale: config e seed stabili, stessa bozza corrente, aggiunta di player e
founding nei campi già ammessi, rivalidazione completa di confirmPreviewSetup.
Partito/ruolo/posto sono verificati soltanto dal motore alla conferma; un riepilogo
allowed non è token o promessa di assegnazione. Nessuna riserva di posto implicita.
Conferma fallita conserva bozza e nessun mondo parziale. Valori personali proiettati
dopo successo devono coincidere con il riepilogo della medesima bozza/config.

## G02 — contesto minimo del setup e della sessione
**Scopo:** consentire navigazione e label senza passare state/roster alle componenti.
Sono due viste logiche separate; nessuna amplia il catalogo di azioni politiche.

### G02a — opzioni di setup
Il coordinatore richiede `readSetupContext()` quando non c'è una partita attiva.
Input UI privo di ruolo, seed o attore privilegiato. Risposta di sola presentazione:
- data scenario, versione cataloghi e riferimenti ai cataloghi carattere già disponibili;
- partiti iniziali selezionabili: partyId e nome pubblico del catalogo scenario;
- codici/etichette dei ruoli iniziali offerti per partito, derivati dalle stesse
  disponibilità usate dalla configurazione, non duplicati in una matrice React;
- modalità fondazione esistente, riferimenti ai preset e limiti del budget già
  applicati dal motore; nessun editor di regole libere o potere aggiuntivo;
- cataloghi ID/etichette per luoghi/ruoli/preset effettivamente usati nello scenario.
I luoghi sintetici sono dichiarati sintetici: non trasformare scenario-region-01
in una regione italiana reale senza mapping approvato. In mancanza di etichetta
mostrare ID pubblico e avviso, senza inferire nomi da dati privati.

Queste sono opzioni della configurazione iniziale, non query di cariche correnti.
Niente conteggi membri, saldi dei partiti, dirigenti NPC, seed o mondo precostruito.
Non generare l'intero roster per riempire il selettore. Le opzioni sono aiuti,
non autorità: input estranei, ruolo non disponibile e statuto invalido restano
rifiutati dalla conferma atomica. Setup su mondo attivo: NOT_AVAILABLE.

### G02b — intestazione della sessione
Il coordinatore forma `readSessionContext()` dallo stato corrente, senza accettare
characterId/partyId autorizzanti o date arbitrarie dalla UI. Whitelist:
- gameDate ISO e day, dalla data/giorno effettivi della sessione;
- controlledCharacterRef: solo characterId del personaggio realmente controllato;
- ownPartyRef: partyId e label pubblica, o null se senza appartenenza attiva;
- etichette scenario necessarie a riferimenti pubblici già restituiti, senza
  record/indici contenenti soggetti privati o membership altrui.

Nome/età/dati personali del giocatore provengono da OwnCharacter, incarichi/ruolo
da PublicOrganization e relative date: non aggiungere una stringa role che conceda
permessi. ownPartyRef deriva dall'appartenenza effettiva del controllato;
incoerenza interna non si risolve scegliendo arbitrariamente un partito.
Un nome di partito è la label pubblica della stessa definizione già selezionabile
nel setup, o il nome di fondazione inserito dal giocatore e validato dal motore.
Il confine non pubblica l'elenco dei membri né le membership usate internamente.

Il campo descrive identità e contesto, non concedendo finanze o reggenza. Navigare
al profilo di un NPC o al partito avversario non cambia il personaggio controllato,
l'appartenenza o il destinatario dei comandi. Risorse consultate e ambito proprio
rimangono distinti. I riferimenti servono a formulare richieste alle API esistenti,
che rivalidano ogni accesso. Nessun campo members/offices/seats/cash nel contesto.

Prima di un mondo attivo non esiste un contesto di sessione valido. Dopo ogni
comando ammesso il coordinatore aggiorna contesto, proiezioni e capacità con
la stessa nuova versione di stato: niente header nuovo con finanze vecchie.
Cambio data/perdita mandato/offerta risolta puliscono cache e bozza riservate,
usando refreshPreviewDraft. Non conservare capacità come autorizzazione futura.
Non passare executePreviewCommand(...).state alle componenti, neppure via props,
context globale React, tooltip, accessibilità o oggetti di diagnostica della UI.

## Confine tecnico e compatibilità
G01/G02 sono contratti da implementare in un incremento successivo, non export
attualmente disponibili. Il coordinatore/facciata del motore deve costruire le
whitelist prima della consegna alla UI; non è codice di simulazione nei mockup.
I nomi indicati non autorizzano nuovi actionId o richieste estranee alle API attuali.
Riutilizzare evaluate/project/execute esistenti per capacità, viste e due comandi.
Nessuna nuova regola demografica/finanziaria/politica, permesso territoriale, evento,
bonus o modifica di seed. Nessuna nuova dipendenza o salvataggio dispositivo.
Una variante futura del payload che espone altri dati richiede revisione esplicita.

## Piano di verifica dell'incremento futuro
| Caso | Esito richiesto |
|---|---|
| G01 prima della scelta partito | Riepilogo personale valido, nessuna attestazione di posto disponibile |
| Stessa bozza/config ripetuta | Stessi dati, nessun contatore/seed/evento/roster mutato |
| Cambio data, periodi o input | Vecchio riepilogo invalidato; risultato tardivo non applicato |
| Bozza invalida | Esito generale, input conservati, nessun payload precedente presentato come valido |
| Mondo già attivo | Riepilogo/setup indisponibili, mondo invariato |
| Controllo whitelist | Nessun seed/store/ID definitivo/NPC in G01; nessun saldo/membro altrui in G02 |
| Riepilogo poi conferma identica | Stessi valori personali proiettati, identità finale creata una sola volta |
| Ruolo occupato o statuto invalido | Conferma respinta atomicamente anche dopo riepilogo allowed |
| G02 opzioni | Stesse disponibilità delle funzioni del dominio, nessuna matrice UI divergente |
| Scenario sintetico/label assente | ID pubblico leggibile, nessuna geografia reale inventata |
| Profilo NPC/partito avversario aperto | controlledCharacterRef e destinatario dei comandi invariati |
| Scadenza mandato o reggenza | Contesto e viste rivalidati; finanze negate se manca fonte ordinaria valida |
| Risultato comando | Solo coordinatore riceve stato; UI riceve viste/esiti consentiti coerenti |
| Uscita e riavvio preview | Nessun ripristino promesso, limiti C03 espliciti |

Questa tabella è un piano, non test del nuovo contratto già eseguiti. I 74 test
attuali validano il motore esistente, non G01/G02 né UI/dispositivo.

## Stato dopo la definizione
G01/G02 sono **specificati come candidati**, non più scelte di prodotto lasciate
indefinite. La loro implementazione/verifica resta prerequisito del collegamento
della preview. C01/C02/C03 sono confermate; il responsabile può ora revisionare
la scheda integrale r6 e approvarne o correggerne questa precisa revisione.
Fino all'approvazione esplicita registrata e integrata sul base: proposed,
approval null, PR di design in bozza e nessun codice autorizzato da questa chat.
