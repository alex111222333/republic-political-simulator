# MEC-004 — Autorizzazioni operative

Stato: proposed. Target: v0.0.3. Revisione di lavoro 11 — 2026-12-09.
Proposta aperta per gruppi di decisioni, non specifica completa approvabile.
Gruppi A/B/C, tre scelte D, precisazioni E1/E2/E3 e F1/F2/F3 confermati come direzione progettuale.
Matrice, casi limite e contratti concreti ancora da completare.
Non è approvazione formale della specifica completa; approval resta null.
Base consultato: main 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Registro autorevole: registry.json. [Analisi e verbale](../design/MEC-004-review.md).
[Matrice proposta dei permessi](../design/MEC-004-permission-matrix.md).
[Contratti e casi limite proposti](../design/MEC-004-contracts-preview.md).

## Scope
Sistema centralizzato nel motore puro per autorizzare comandi e proiezioni informative,
identico per personaggi controllati e NPC. Incarichi effettivi, risorsa, ambito,
data di gioco e statuto determinano i diritti. La UI presenta il risultato.

Proposta di incremento preview APK v0.0.3: creazione personaggio e ingresso iniziale
secondo MEC-002/003; NPC persistenti; consultazione organigramma, incarichi, statuto,
profili pubblici e propri; navigazione MEC-007 con dati filtrati e capacità motivate;
revoca immediata degli accessi al cessare dell'autorità. Conservare il calendario e
la consultazione finanziaria nazionale v0.0.2 per segretario/tesoriere effettivi.
Questa preview intermedia non sostituisce i criteri della v0.0.3 completa.

In v0.0.3 completa servono anche autorizzazioni per le procedure dirette MEC-003 e,
dopo specifiche pertinenti approvate, sedi MEC-001 e contabilità MEC-005.
Deleghe dinamiche e autorizzazioni temporanee generiche proposte per v0.0.4,
coerentemente con roadmap e fuori scope MEC-003; la reggenza statutaria è distinta
e già prevista. Nessun sistema futuro diventa operativo tramite questo documento.

## Rules
### Vincoli già approvati
- DP-01/06/07 e D04: poteri da incarichi effettivi, parità AI/giocatore,
  dati pubblici consultabili anche senza carica; cumulabilità compatibile.
- MEC-002 rev.10: identità/ID separati dagli incarichi; nessun potere dalle skill;
  profili propri effettivi, NPC tramite dati divulgati e stime autorizzate.
- MEC-003 rev.6: nessuna eredità implicita per gerarchia, stesso partito,
  procedure statutarie, incompatibilità, date [start,end), poteri cessati subito.
  Inizializzazione scenario/fondazione distinta dalle azioni ordinarie.
- Statuto immutabile dopo fondazione nella v0.0.3. Organi non equivalgono a persone:
  appartenere alla direzione non consente di esercitarne individualmente i poteri.
  Procedure elettive/collegiali future restano non eseguibili.

### Gruppo A — origine e combinazione dei poteri (preferenze confermate)
Fonte: continuazione di 01 Game_Design, messaggio del responsabile del 2026-12-09:
> confermo le 3 raccomandazioni

Confermate A1b, A2a, A3a come presentate nel messaggio precedente della stessa chat.
Le alternative sono conservate per tracciabilità. Nessun consenso esteso ai gruppi B/C/D.
A1. Modello:
- A1a: permessi fissi per etichetta di ruolo; semplice, ma non rappresenta
  differenze statutarie, unità e cumuli.
- A1b, confermato: catalogo esplicito di azioni/risorse; concessioni derivate
  da singoli mandati attivi e regole statutarie tipizzate, mai regole eseguibili libere.
  Ogni concessione conserva fonte e ambito.
- A1c: linguaggio generale di policy; flessibile, costo e complessità eccessivi ora.
Non sono alternative ammissibili: controlli solo UI o privilegi del giocatore.

A2. Cumulabilità:
- A2a, confermato: unione delle concessioni valide, ciascuna con il proprio ambito.
  Per ogni operazione deve esistere una concessione completa valida: non assemblare
  permesso finanziario di un mandato con territorio o soglia di un altro.
  Vincoli oggettivi/statutari obbligatori dell'operazione restano applicati a tutti.
  Il limite di un singolo mandato non annulla un altro mandato indipendente valido.
- A2b: obbligo di scegliere manualmente una sola carica operativa per sessione;
  più attrito e rischio di errore, senza vantaggio sistemico.
Esempio: organizzatore nazionale più tesoriere regionale, se compatibili, non
ottiene il permesso finanziario nazionale. Alla cessazione del mandato regionale
perde solo i diritti derivati da esso. Reggenza non limita diritti autonomi del tesoriere.

A3. Territorio:
- A3a, confermato: unità stessa per default; discendenti soltanto se la regola
  specifica lo dichiara; nessun accesso ad antenati, rami fratelli o altri partiti.
  Nazionale non significa amministratore universale. Gerarchia geografica,
  parent organizzativo sparso e autorità statutaria sono distinti.
- A3b: concessioni elencate unità per unità; molto esplicito, ma fragile quando
  cambia lo scenario. Possibile per eccezioni, non come regola generale.
Esempio: nel leaderistico il segretario nazionale può proporre la nomina di un
segretario territoriale quando previsto da MEC-003; non ne deriva il diritto
a spendere fondi locali. Nel federale l'elezione locale non diventa nomina centrale.
La matrice concreta azione/ruolo/preset/ambito va ancora definita nel gruppo C.

### Gruppo B — informazioni e privacy (preferenze confermate)
Proposta: tre classi operative pubblico, interno per risorsa, riservato per finalità;
nessun livello numerico globale che sblocchi tutti i dati.
Accesso proprio separato dai poteri di partito: perdere carica non nasconde il profilo proprio.
Pubblico: dati organizzativi MEC-003, incarichi/storico e biografia divulgata MEC-002.
L'iscrizione non apre automaticamente tutti i dati interni.
Una carica politica non sblocca tratti, convinzioni private, patrimonio o seed NPC.
I valori NPC effettivi usati dalla policy decisionale approvata MEC-003 sono input
del modello interno del personaggio, non conoscenza onnisciente degli altri NPC.

Definire destinatari degli eventi di offerta (candidato, proponente e autorità
eventualmente legittimate), cambi di autorità e accesso agli archivi.
Nessun successore acquisisce automaticamente la conoscenza privata del predecessore.
La visibilità degli incarichi pubblici non rende pubbliche offerte rifiutate.
Whitelist interna della reggenza ancora da enumerare; non inventare dossier o
azioni per dare contenuto al potere di continuità amministrativa.


#### Scelte del gruppo B — preferenze confermate, alternative conservate
Fonte: continuazione di 01 Game_Design, messaggio del responsabile del 2026-12-09:
> confermo le 3 raccomandazioni e direi di occuparci anche di mec 002 no?

Confermate B1a/B2a/B3a come presentate nel messaggio precedente.
Non è approvazione formale della specifica completa; nessun consenso esteso a C/D.
B1. Classificazione dell'informazione:
- B1a, confermata: pubblico, interno e riservato come etichette descrittive;
  ogni accesso non pubblico richiede una regola per risorsa, destinatari e ambito.
  Dati propri restano un diritto distinto, non un livello superiore.
- B1b: soli campi pubblici e permessi specifici senza etichette intermedie;
  stessa precisione possibile, ma spiegazioni UI e revisione matrice meno immediate.
Nessuna delle due consente accesso globale attraverso un generico livello di segretezza.

B2. Accesso dell'iscritto ordinario:
- B2a, confermata per la preview: dati pubblici, dati propri e comunicazioni
  procedurali di cui è destinatario (es. una propria offerta). Nessun accesso
  generale a finanze o documentazione interna per la sola membership.
  Eventuali nuove categorie condivise con tutti gli iscritti richiedono una regola
  esplicita nella matrice; non creare contenuti o archivi fittizi.
- B2b: aggiungere già una categoria interna comune agli iscritti.
  Occorre elencare subito dati reali, ambiti e destinatari: non basta il nome
  «documentazione interna». Maggiore scope senza necessità dimostrata nella preview.
Il perimetro pubblico e le comunicazioni alle parti rispettano MEC-002/003.

B3. Presentazione di accessi negati in MEC-007:
- B3a, confermata: per una sezione/risorsa già pubblicamente nota mostrare
  «Riservato» e una motivazione autorizzata senza valori, conteggi o anteprime.
  Risorse private la cui esistenza non è autorizzata non vengono enumerate.
- B3b: nascondere sempre le sezioni non accessibili; interfaccia più breve,
  ma minore comprensione dei poteri e della progressione negli incarichi.
Esempio B3a: la sezione Finanze rimane riconoscibile all'iscritto senza saldo,
mentre l'elenco di offerte altrui non viene mostrato con nomi o contatori.
In entrambi i casi il motore filtra i dati prima della UI; la scelta è di presentazione.

B1/B2/B3 confermate; B4/B5/B6 sottostanti precisano storico e continuità.
Restano da enumerare matrice campi/destinatari e whitelist informativa della reggenza.
Non si propone di trasferire conoscenza privata da un titolare al successore.


#### Coordinamento con MEC-002 — vincoli approvati e punti ancora aperti
Il responsabile ha chiarito di voler «Coordinare profili e permessi (consigliato)».
Si analizza il contratto con MEC-002 senza riaprire la revisione 10 approvata
e senza avviare implementazione delle parti mancanti.

| Dati del profilo | Vincolo dalla MEC-002 approvata | Responsabilità MEC-004 |
|---|---|---|
| Identità pubblica, età e incarichi | Consultabili pubblicamente; storico incarichi pubblico | Proiezione dei soli campi pubblici |
| Biografia altrui | Solo parti pubblicate; date/ore se dichiarate | Filtro delle evidenze prima del calcolo e della presentazione |
| Competenze proprie | Valori effettivi e origine consultabili | Accesso proprio, indipendente dalla carica |
| Competenze altrui | Intervalli conservativi da evidenze divulgate; unknown senza pratica pertinente nota | Non passare valori reali, seed o contributi privati all'osservatore |
| Personalità e convinzioni private altrui | Nessuna esposizione automatica | Nessuna nuova autorizzazione politica per questi campi nella preview |
| Finanze personali proprie | Condizioni iniziali distinte da flussi operativi | Profilo proprio; nessuna confusione con fondi del partito |
| Finanze personali altrui | Private, salvo divulgazione/obbligo effettivo previsto | Nessun accesso generale tramite tesoreria o segreteria |

I flag published della biografia sono metadati interni: non autorizzano a inviare
alla UI un record completo con parti private. Il validatore cronologico/professionale
esistente non è un autorizzatore. Competenze, biografia e seed completi restano dati
interni; la policy NPC può usare i propri dati senza renderli conoscenza di altri.
A parità di informazioni pubbliche, cambiare seed o skill private del soggetto
non cambia la stima mostrata, secondo i criteri già approvati MEC-002.

Punti di completamento proposti per la matrice finale, non nuove scelte confermate:
- Proiezioni distinte per sé/altri, con provenienza delle evidenze e significato
  esplicito di effettivo/stima/sconosciuto/riservato; separare dati tecnici dal profilo.
- Definire esattamente il sottoinsieme divulgato nel payload, senza usare i dati
  privati per completare date/ore mancanti o rendere artificialmente precisa una stima.
- Dopo perdita carica, rimuovere soltanto gli accessi derivati dal mandato;
  profilo proprio e dati pubblici restano consultabili secondo le regole valide.
- Verificare insieme a MEC-007 payload, cache, errori, accessibilità e dettagli,
  non solo la visibilità grafica dei campi.

Accessi agli archivi e passaggio di consegne seguono B4/B5/B6: la matrice concreta
è ancora da completare. La tabella non rende pubbliche informazioni personali.
Economia iniziale, generatore NPC e integrazione app ancora mancanti in MEC-002
non vengono implementati o dichiarati completati da questo coordinamento.


#### B4/B5/B6 — storico, passaggio di consegne e reggenza: preferenze confermate
Fonte: continuazione di 01 Game_Design, messaggio del responsabile del 2026-12-09
«ok confermo», in risposta alla tabella con questi tre punti. La precedente
richiesta «allora direi di chiudere prima i tre punti sull'accesso alle informazioni»
delimita l'ambito: non conferma la proposta di cambio fra incarichi incompatibili.

B4. Storico personale delle offerte: candidato e proponente conservano accesso
alle offerte a cui hanno partecipato, anche dopo la perdita dell'incarico.
Solo contenuti ed esiti legittimamente comunicati; nessun potere operativo residuo
o accesso alle offerte successive. L'accesso personale allo storico non deriva
da una carica cessata e non consente lettura di motivazioni private o score NPC.
Esempio: ex segretario rilegge il rifiuto ricevuto a una propria proposta.

B5. Passaggio di consegne: nuovo titolare può consultare documenti e storico
procedurale pertinenti alla carica tramite un permesso esplicito, non perché
eredita la persona del predecessore. Non acquisisce conoscenze personali,
motivazioni private o punteggi decisionali di quest'ultimo.
Esempio: accesso all'esito registrato di un'offerta solo se la matrice autorizza
l'archivio della carica, non al calcolo privato NPC. Campi, risorse e destinatari
della matrice vanno ancora enumerati prima dell'approvazione completa.

B6. Informazioni del reggente: riepilogo organizzativo e documenti interni
necessari alla continuità, da elencare nella matrice dei permessi.
La sola reggenza non apre finanze, nomine o revoche; restano validi i diritti
derivanti da altri incarichi. Non equivale alla segreteria ordinaria.
La lista concreta dei documenti rimane da completare con risorse realmente
presenti nella versione, senza inventare dossier o funzioni.

Alternative già discusse: perdita di ogni storico personale con la carica;
archivi limitati ai partecipanti originari senza continuità per il successore.
Non selezionate. Equiparare il reggente al segretario ordinario contrasterebbe
con i limiti già approvati MEC-003 e non è una proposta adottata.
Queste conferme chiudono le tre direzioni, non la matrice completa né il gate.

#### Caso separato — passaggio fra incarichi incompatibili: direzione C1 confermata
Il responsabile ha confermato il passaggio unico proposto nel gruppo C:
offerta per incarico incompatibile e operazione «Lascia gli incarichi incompatibili
e accetta». Se un controllo fallisce, conservare gli incarichi precedenti.
Questa è una preferenza progettuale, non approvazione della revisione completa.
MEC-003 attuale richiede compatibilità nei comandi e all'accettazione:
la nuova procedura non è autorizzata dallo snapshot approvato. Preparare una
revisione tracciata separata di MEC-003 e la policy equivalente per NPC.
Non modificare qui snapshot, hash o stato di approvazione MEC-003.
La precedente scelta di chiudere prima B4/B5/B6 resta nella storia;
la conferma successiva di C1 seleziona ora la direzione, senza approvazione retroattiva.

### Gruppo C — procedure e risorse (sei preferenze confermate)
Derivare la matrice nomina/revoca da resolveProcedure MEC-003 e dalla versione
statutaria effettiva. Accettare/rifiutare spetta al candidato; dimissioni al titolare;
ritiro e invalidazione seguono l'autorità specifica dell'offerta.
Nessuna auto-nomina ordinaria, revoca diretta elettivi, finta deliberazione o
nuova proposta autonoma NPC fuori dalla policy MEC-003.
Reggenza: nessuna nomina/revoca, modifica politica/statutaria, finanze o sedi dalla
sola reggenza; conserva diritti validi del mandato originario.

Finanze: preservare lettura nazionale segretario/tesoriere v0.0.2, separare lettura
e spesa. Non esiste oggi un'autorizzazione di spesa dimostrata da canViewFinances.
Matrice finanziaria territoriale, limiti monetari, doppie firme e gestione sedi
restano da progettare con MEC-001/005; non introdurre budget territoriali fittizi.
Consentire non implica risorse sufficienti: permesso e fattibilità sono entrambi
necessari. Un'offerta non è un incarico e non conferisce alcun potere.


#### C1/C2/C3 — scelte confermate il 2026-12-09
Fonte: continuazione di 01 Game_Design, messaggio del responsabile:
> confermo

Risposta alle tre raccomandazioni esplicite C1/C2/C3 e al modulo selezionabile.
Non attribuire conferma a finanze, sedi, policy NPC dettagliata o scelte D non presentate.

C1 — Passaggio fra incarichi incompatibili:
- Confermato passaggio unico: lasciare gli incarichi incompatibili e accettare
  il nuovo soltanto se l'intera operazione riesce. Un controllo fallito conserva
  gli incarichi precedenti. Nessuna sovrapposizione di poteri incompatibili.
- Alternativa non selezionata: mantenere la regola attuale, con dimissioni
  precedenti e successiva nuova offerta valida.
- Serve revisione separata MEC-003: distinguere proposta condizionata e assunzione
  dell'incarico, enumerare i controlli al momento dell'accettazione e definire
  comportamento equivalente NPC. Non approvata né implementata da questa conferma.
  Effetti su offerte pendenti, ordine eventi e policy di scelta NPC ancora da completare.

C2 — Perimetro della prima preview APK:
- Confermata preview concentrata su creazione, profili e organigramma consultabile,
  con nuova UI e accessi reali secondo le dipendenze pertinenti.
- Nomine dirette, revoche e dimissioni manuali previste dallo statuto in un
  successivo incremento della stessa v0.0.3; non eliminate dalla milestone completa.
- Alternativa non selezionata: includerle già nella prima preview, ampliando il lavoro.
  Nessun pulsante operativo di carriera attivo prima del relativo incremento.
  Questa scelta non modifica da sola calendario, tick o transizioni automatiche:
  integrazione e perimetro di tali processi vanno esplicitati nella specifica finale.

C3 — Elenco candidati nella futura UI di nomina:
- Confermati candidati nominabili per primi, con opzione per vedere anche gli
  esclusi e il motivo consentito. Mai motivi che rivelino dati privati.
- Alternativa non selezionata: tutti i candidati insieme, esclusi disabilitati.
- Autorità, idoneità e compatibilità vengono dal motore, non dal filtro UI.
  Nessun ordinamento tramite punteggio NPC privato; motivazione ed elenco rispettano
  proiezioni autorizzate. Nessuna selezione UI garantisce l'esito al commit.

C1/C2/C3 sono preferenze, non approvazione completa. C4/C5/C6 sottostanti
consolidano la direzione su risorse; restano matrice concreta,
revisione MEC-003 pertinente e gruppo D.



#### C4/C5/C6 — finanze e sedi: preferenze confermate il 2026-12-09
Fonte: continuazione di 01 Game_Design, dopo riproposizione in chat delle
alternative A/B (i riquadri selezionabili non risultavano visibili), il responsabile:
> confermo consigliate

Selezionate C4 A, C5 A, C6 A. La conferma riguarda questi tre punti,
non costi, soglie monetarie, budget territoriali, supplenze o altre regole non presentate.
Operazioni successive alla prima preview consultabile, come C2.

C4 — Spese ordinarie:
- Il tesoriere autorizza entro finalità e limiti esplicitamente autorizzati.
  Non è un permesso generale di spendere: risorsa, ambito e limiti devono essere
  definiti e validati nella matrice statutaria/procedurale e da MEC-005.
- Alternativa non selezionata: approvazione politica e del tesoriere per ogni
  nuova spesa ordinaria. Non si introduce doppia approvazione universale.
- Lettura delle finanze e autorizzazione di spesa restano permessi distinti.
  Fondi sufficienti sono condizione di fattibilità, non fonte di autorità.
  Nessun nuovo diritto sul patrimonio personale altrui o su fondi di altri ambiti.

C5 — Apertura e chiusura sedi:
- Organizzatore propone; autorità politica competente prevista dallo statuto
  approva; tesoreria autorizza gli impegni finanziari.
- Alternativa non selezionata: organizzatore decide entro autorizzazione
  preventiva esplicita, con solo controllo finanziario della tesoreria.
- Non attribuire automaticamente l'approvazione politica al segretario in ogni
  preset: se spetta a un organo collegiale con procedura futura, non simularne
  l'approvazione tramite un singolo personaggio.
- Non conferire impegni di spesa al solo organizzatore. Costi di apertura,
  mantenimento/chiusura ed effetti operativi richiedono MEC-001/005 complete.
  Questa direzione non decide costi, tempi, soglie o budget territoriali.

C6 — Vacanza di una carica autorizzante:
- Nuove operazioni bloccate salvo altra fonte di autorità già esplicitamente
  valida. Nessun sostituto automatico per gerarchia, appartenenza o vacanza.
- Alternativa non selezionata: progettare una supplenza statutaria esplicita.
  Nessun potere aggiuntivo al reggente oltre B6 e limiti MEC-003.
- Gli obblighi già assunti continuano secondo le regole contabili pertinenti.
  Non cancellare costi o fermare il tick contabile per la sola vacanza.
  Non introdurre qui nuove regole di pagamento, insolvenza o annullamento contratti.

Restano da precisare nelle specifiche pertinenti: catalogo delle spese ordinarie,
limiti e origine delle autorizzazioni, risorse finanziarie reali, ambiti territoriali,
matrice dei quattro preset, effetti e lifecycle delle approvazioni per sedi.
La distinzione tra funzioni non impone qui tre persone distinte: applicazione dei
cumuli compatibili, fonti di autorità e possibili vincoli procedurali da esplicitare
nella matrice finale, senza inventare approvazioni o un nuovo vincolo di separazione.
Nessuna nuova regola dettagliata MEC-001/005 o modifica MEC-003 viene approvata
implicitamente. MEC-004 rimane proposed/approval null.

### Gruppo D — tempo, deleghe e tracciabilità (tre preferenze confermate)
Proposta: nessuna memorizzazione di permessi come verità persistente; derivarli
dallo stato corrente. Rivalidare ogni comando al commit, anche dopo anteprima UI.
Revoca/scadenza/dimissioni rimuovono subito la fonte, senza cancellare storico.
Load non ripristina capacità obsolete; migrazioni coordinate con MEC-006.

Per v0.0.4 studiare delega esplicita con delegante/delegato, fonte, azione, risorsa,
ambito, inizio/fine e revoca: mai più ampia della fonte e mai oltre la sua validità.
Subdelega, concorso di deleghe e vincoli non delegabili ancora aperti. Questi sono
punti di studio, non regole approvate né deleghe operative v0.0.3.


#### D1/D2/D3 — preferenze confermate il 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile alle alternative
D1/D2/D3 A/B presentate direttamente in chat:
> tutte scelte consigliati

Confermate tutte A. La cessazione immediata dei poteri era già un vincolo;
queste scelte completano direzioni su autorizzazioni pendenti e deleghe future.

D1 — Autorizzazioni ancora da eseguire:
- Se l'autorizzazione dipendeva dal mandato specifico cessato, serve conferma
  della nuova autorità competente prima di eseguire l'operazione.
- Alternativa non selezionata: sopravvivenza come decisione dell'organizzazione
  salvo revoca e verifica delle condizioni.
- Ambito: autorizzazioni pendenti e non ancora tradotte in obblighi assunti.
  Esempio: apertura sede approvata, contratto non ancora stipulato.
  Obblighi già assunti continuano secondo MEC-001/005 pertinenti; non annullati qui.
- Non deroga alle offerte MEC-003: perdita della fonte specifica invalida l'offerta,
  non trasferisce la proposta al successore. Neppure una riconferma riattiva
  silenziosamente quell'offerta: valgono le procedure approvate.
- Stati, eventi di riconferma, esatta frontiera dell'impegno e gestione delle
  approvazioni politiche/finanziarie multiple da specificare con MEC-001/005.
  La nuova autorità deve essere effettivamente competente, non un successore automatico.

D2 — Subdelega:
- Nessuna subdelega nella prima versione del futuro sistema; solo titolare
  originario può attribuire le deleghe nei limiti del suo potere delegabile.
- Alternativa non selezionata: catene di subdelega esplicitamente autorizzate.
- Preferenza per v0.0.4, non funzionalità della preview o della v0.0.3.
  Non crea diritti delegabili oggi; catalogo e vincoli da approvare separatamente.

D3 — Durata delle deleghe:
- Ogni delega ha scadenza esplicita, è revocabile e termina comunque se viene
  meno l'autorità da cui deriva. Nessun rinnovo automatico.
- Alternativa non selezionata: deleghe senza scadenza propria fino a revoca
  o cessazione della fonte.
- Preferenza futura v0.0.4 come D2; durata massima, rinnovo esplicito, schema,
  azioni delegabili e comandi restano da definire prima di implementare.
  Non attribuisce ulteriori poteri al reggente statutario MEC-003.

Confermate le direzioni A/B/C/D presentate, non una specifica completa approvabile.
Nessuna nuova regola dettagliata per risorse o deleghe viene dedotta dalle conferme.

#### Punti da completare prima della revisione formale
1. Matrice azioni/risorse/ruoli/preset/territori: pubblica lettura, profilo proprio,
   offerta privata/storico personale, archivio della carica, whitelist reggenza.
2. Catalogo reasonCode pubblici, dati negli errori e condizioni del risultato;
   comando negato senza mutazione e tracciabilità delle operazioni riuscite.
   F1: nessuno storico simulato del tentativo negato; nomi codici e schema errori ancora candidati.
3. Eventi con fonte autorizzante e visibilità; rivalidazione al commit, tick/load,
   invalidazione cache e contratto MEC-007; fixture e test normali/limite.
4. Revisione separata MEC-003 per C1, con offerte condizionate, cambio atomico
   e policy NPC equivalente. Snapshot attuale resta approvato e invariato.
5. Contratti MEC-001/005: costi/risorse, finalità/limiti di spesa, ambiti finanziari,
   catena approvazioni, riconferma D1 e obblighi già assunti. Nessun parametro scelto.
6. Separare esplicitamente criteri preview, completamento v0.0.3 e direzioni future
   v0.0.4; nessuna delega operativa nella v0.0.3.

Queste sono attività di completamento, non decisioni già prese. Se richiedono
nuove regole, presentarle come proposte e ottenerne il consenso prima di congelare
la revisione completa da sottoporre ad approvazione formale con hash.


## Matrice dei permessi — proposta allegata r3
[Matrice leggibile](../design/MEC-004-permission-matrix.md), allegato integrante
di questa revisione di lavoro 11, non approvato formalmente.
Distingue V vincoli già approvati, C preferenze confermate, P precisazioni candidate
e punti aperti. Identificatori di riga/permesso sono etichette proposte, non API.

- Preview: P01–P19, creazione/inizializzazione, proiezioni proprie e pubbliche,
  finanze nazionali esistenti, organigramma, calendario e confini UI.
- Carriera: O01–O11 procedure e storico (O06 automatico già nella preview); R01–R08 spese e sedi nei successivi incrementi v0.0.3;
  nessuna procedura futura o risorsa inesistente viene autorizzata.
- Direzioni v0.0.4: F01–F03 deleghe senza implementazione nella v0.0.3.
- Fixture di progetto e lacune Q1–Q11 esplicitano contratti e scelte ancora aperti.

Nuove precisazioni P non dedotte come consenso dal responsabile: contesto setup
prima dell'esistenza dell'attore, statuto pubblico candidato, schema proiezioni,
whitelist reggenza e processi automatici della preview ora precisati da E1/E2/E3;
contesto setup e schema proiezioni restano da completare.
Mandati sempre valutati alla data corrente; nessun potere scaduto conservato
perché i comandi manuali di carriera sono rinviati.
L'allegato cambia con la proposta e deve essere congelato insieme alla revisione
completa per l'approvazione formale. Non usare approvazione/hash della sola scheda
per autorizzare modifiche successive a regole normative nell'allegato.
La scelta di come includere integralmente la matrice nello snapshot/hash
della futura revisione formale resta da chiudere senza cambiare il checker.


## E1/E2/E3 — precisazioni preview confermate il 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile alle alternative E1/E2/E3:
> tutte A

- E1 A: statuto e regole degli organi pubblici, anche per osservatori di altri partiti;
  nessuna pubblicazione implicita di archivi interni o dati degli iscritti.
- E2 A: il reggente nella prima preview usa viste organizzative pubbliche già previste;
  nessun documento interno aggiuntivo inventato. Accessi futuri B6 solo insieme a
  risorse esplicitamente definite; nessun riepilogo riservato delle offerte altrui.
- E3 A: includere scadenze dei mandati e successione/reggenza automatiche MEC-003,
  oltre al calendario/tick contabile esistenti. Nomine, revoche e dimissioni
  manuali restano nell'incremento successivo.

Conseguenza del consenso obbligatorio MEC-003: le offerte statutarie di reggenza
devono poter essere consultate e accettate/rifiutate dal candidato controllato;
gli NPC rispondono con la policy approvata, senza score privato esposto.
Questo è il raccordo necessario con E3, non un comando per nominare liberamente
un reggente o una riapertura di tutte le azioni manuali rinviate da C2.
La procedura non impone un incarico al giocatore. Nessun potere dalla sola offerta.
Nella matrice P18/P19 coprono il caso; O06 è un processo previsto già nella preview.

Applicare durata, priorità di successione, unicità del ciclo per episodio,
scadenza offerte, controllo mandato originario, consenso e limiti della reggenza
dalla revisione MEC-003 approvata; nessun automatismo di nomina ordinaria.
Scadenze e cessazioni aggiornano subito fonti di autorità, accessi e proiezioni.
Le nuove precisazioni E non approvano la specifica MEC-004 completa.


## F1/F2/F3 — errori, storico e interruzioni: preferenze confermate il 2026-12-09
Fonte: continuazione di 01 Game_Design, risposta del responsabile alle alternative F1/F2/F3:
> tutte A

F1 A — Azione non autorizzata: bloccare, spiegare il motivo consentito e non
produrre conseguenze nel mondo. Nessun movimento di denaro, incarico, evento
politico, memoria/reazione NPC o storico personale del tentativo.
Alternativa non selezionata: registrare il tentativo in uno storico personale privato.
Diagnostica tecnica eventuale resta distinta dalla simulazione, senza payload
privati o effetti politici; non introdotta come nuova funzionalità di gioco.
Esempio: organizzatore tenta spesa riservata al tesoriere, riceve spiegazione
consentita; niente spesa e nessun NPC reagisce al solo tentativo.

F2 A — Operazione riuscita: riepilogo breve nello storico, dettaglio a richiesta
con attore, incarico/fonte, data e risorsa nei limiti del permesso corrente.
Alternativa non selezionata: tutti i dettagli già nell'elenco principale.
Il dettaglio è proiezione dell'evento effettivo, non nuovo evento duplicato:
non genera falso storico, movimenti assenti o conoscenze private.
Esempio futuro MEC-001/005: «Sede aperta a Torino», con responsabili,
autorizzazioni e costo effettivo nel dettaglio solo quando operazione/dati esistono
e sono visibili. Nella preview mostrare solo eventi realmente prodotti dai moduli integrati.

F3 A — Condizione cambiata prima della conferma: fermare l'operazione,
conservare bozza ripulita dai dati non più accessibili e spiegare cosa aggiornare.
Serve nuova conferma; nessuna esecuzione o ripetizione automatica.
Alternativa non selezionata: chiudere la bozza e ricominciare.
Rivalidazione finale era già vincolo: questa scelta definisce gestione dell'interruzione.
Conservazione in sessione, senza promettere persistenza dopo riavvio MEC-006.
Esempio: mandato tesoriere terminato prima della conferma; niente spesa,
input ancora consentiti leggibili, dati riservati decaduti rimossi dalla bozza,
dettagli e cache. Bozza conservata non concede nuovi poteri.

Queste tre preferenze chiudono comportamento visibile e assenza di audit
simulato del tentativo, non i nomi tecnici dei codici, lo schema completo degli
errori o l'intera specifica. Proposte tecniche nella matrice r3 da congelare
con acceptance criteria e piano test prima dell'approvazione formale.


## Contratti tecnici e casi limite — proposta allegata r1
[Contratti preview e casi limite](../design/MEC-004-contracts-preview.md):
sei contratti candidati T01–T06 (contesto/attore, valutazione-lettura-comando,
proiezioni, date/tick, errori/doppie conferme/bozze, eventi/round-trip) e 30 casi K01–K30.
Sono precisazioni proposte da revisionare con lo snapshot, non codice o
test del risolutore già eseguiti. Nessun consenso nuovo attribuito al responsabile.

G1 da decidere: prima revisione formale completa limitata all'incremento preview
(raccomandazione candidata), oppure completare prima tutte le dipendenze operative
della MEC-004 v0.0.3. La richiesta di consolidamento non approva un cambio di perimetro.
Entrambe le opzioni conservano direzioni successive e snapshot approvati.
Per la futura approvazione integrare testo normativo di matrice e contratti
nello snapshot MEC-004 coperto da hash; non affidarsi a regole aggiuntive in
allegati modificabili e non cambiare il checker.

## Permissions
Contratto candidato: richiesta con actorCharacterId, actionId, resourceRef,
data di gioco ricavata dallo stato e contesto effettivo. Il chiamante non può
attribuirsi ruolo, ambito o data storica per autorizzare azioni correnti.
Identità pubbliche consultabili anche per osservatore senza carica.

Risultato candidato: allowed e reasonCode pubblico; fonti autorizzanti e dettagli
solo nella misura visibile all'osservatore. Distinguere accesso negato, procedura
non implementata, precondizione mancante e risorsa inesistente senza rivelare
esistenza o contenuti di risorse private. Ordine dei controlli e catalogo codici
da chiudere nei gruppi B/D.

Proiezioni costruite nel motore con whitelist dei campi; mai stato completo
passato alla UI per nasconderne alcuni. Capacità visualizzate non sostituiscono
validazione atomica. Alla perdita autorità invalidare dati e capacità in cache,
dettagli aperti e risultati derivati. Nessun numero privato in errori, log UI,
accessibilità, conteggi o spiegazioni NPC.
Trigger statutari di sistema verificati e limitati (es. successione MEC-003),
non un personaggio amministratore né bypass per AI.
Deny by default per azioni non definite. Nessuna autorizzazione dal nome del ruolo UI.

## Systemic effects
MEC-004 non crea denaro, iscritti, incarichi o bonus. Governa accessi e ammissibilità;
effetti delle operazioni appartengono alle meccaniche corrispondenti.
Proposta: comando respinto senza mutazione del mondo e senza penalità automatica.
F1 esclude uno storico simulato dei tentativi non autorizzati e conseguenze politiche.
Eventuale diagnostica tecnica resta separata dagli eventi di simulazione,
senza dati privati o nuovo sistema reputazionale.
Transizione reale di un'offerta già esistente può invece produrre evento MEC-003.

Operazioni riuscite conservano evento causale, data/sequence, attore o trigger,
risorsa, mandato autorizzante e versione statutaria quando pertinenti, visibilità
filtrata. Non duplicare eventi MEC-003 né ricostruire decisioni mai avvenute.

## Dependencies
MEC-002 rev.10 rettificata e MEC-003 rev.6 approvate sul base, registry implementing:
realizzazione ancora parziale. activeAppointments e positionVacancy esistono;
resolveProcedure, eligibleCandidate, activeBodyMembers sono contratti previsti,
non funzioni già implementate. Il validatore organizzativo presente è strutturale.
Runtime v0.0.2 ancora separato dai nuovi registri.

MEC-007 proposed nella PR #9: utile contratto proiezioni/capacità/cache, non fonte
di nuovi poteri. Non modificata qui. MEC-001/005/006 proposed: sedi/ledger/save
richiedono rispettive approvazioni e integrazioni. MEC-008 non introduce penalità
o conoscenza automatica. Roadmap deleghe v0.0.4 mantenuta.
Fonti: AGENTS, DESIGN_PRINCIPLES, DECISIONS, PROJECT_STATE, ROADMAP,
DEVELOPMENT_WORKFLOW, mechanics/README, GAMEPLAY_SYSTEMS e UI_UX_GUIDELINES.

## Statistics
Nessun indicatore astratto di potere. Eventuali capacità sono esiti della valutazione
alla data di gioco, con fonte di autorità e ambito quando divulgabili.
Statistiche organizzative e storici mantengono formule MEC-003.
Importi in EUR/centesimi, ambito e periodo dai dati contabili effettivi; lettura non
genera transazioni. Distinguere zero, sconosciuto, riservato e non disponibile.

## Design principles
DP-01/07 incarichi e accessi; DP-06 stessa risoluzione AI/giocatore; DP-02 effetti
solo dalle operazioni reali; DP-03 capacità motivate, nessun controllo finto;
DP-04/05 fonte e storico; DP-08/09 nessuna penalità astratta o fine partita;
DP-10 policy tipizzate e incremento preview circoscritto.

## Acceptance criteria
Candidati, da completare con matrici B/C/D:
1. Nessuna carica: consultazione pubblica sì, operazioni riservate no.
2. Stessa richiesta/stato per NPC e giocatore: stesso risultato autorizzativo.
3. Mandato non iniziato, scaduto, revocato: nessun potere da quella fonte.
4. Cumulo valido: nessuna combinazione artificiale di permesso/territorio.
5. Gerarchia sparsa: no poteri su fratelli, antenati o altri partiti impliciti.
6. Reggenza senza nuovi poteri esclusi; diritti originari validi conservati.
7. Procedura collegiale/elettiva futura non sostituita da comando individuale.
8. DTO, errori, cache e dettagli non rivelano dati privati; stime MEC-002 invariate
   a parità di informazioni pubbliche anche cambiando segreti.
9. Autorità cessata fra apertura vista e conferma: comando negato atomicamente.
10. Creazione iniziale non può essere richiamata come scorciatoia in partita.
11. Regressione lettura finanziaria nazionale v0.0.2 e calendario preservati.
12. Criteri preview separati dai criteri v0.0.3 completa, nessun completamento implicito.

## Test plan
Piano futuro: unit test del risolutore puro con matrice ruolo/preset/risorsa/ambito,
date limite, multi-incarico, reggenza, offerta pendente, autorità persa, unità sparse,
input contraffatto, inesistenza privata, errori senza mutazione, trigger ammessi,
tick 7 vs sette tick 1 e caricamento con permessi ricalcolati.
Test d'integrazione proiezioni/UI e cache; regressioni v0.0.2; playtest Android
consultazione da iscritto e titolare, perdita autorità con dettaglio aperto.
Nessun test di MEC-004 o APK eseguito: esiste soltanto questa proposta.
npm test e controllo del diff documentale riportati nel verbale con esiti reali.

## Percorso di revisione
Ordine proposto A: fonti/cumulo/territorio; B: informazioni; C: procedure/risorse;
D: cessazione/deleghe/audit; infine matrice completa e revisione formale.
Le selezioni dei singoli gruppi saranno preferenze di design, non approvazione
dell'intera specifica. Solo approvazione esplicita di una revisione completa con
evidenza/hash, salvata e integrata sul base, consentirà PR separata di implementazione.
