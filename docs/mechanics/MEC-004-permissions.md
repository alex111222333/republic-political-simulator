# MEC-004 — Autorizzazioni operative

Stato: proposed. Target: v0.0.3. Revisione di lavoro 1 — 2026-12-09.
Proposta aperta per gruppi di decisioni, non specifica completa approvabile.
Nessuna scelta nuova è attribuita al responsabile; approval resta null.
Base consultato: main 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Registro autorevole: registry.json. [Analisi e verbale](../design/MEC-004-review.md).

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

### Gruppo A — origine e combinazione dei poteri (da scegliere)
A1. Modello:
- A1a: permessi fissi per etichetta di ruolo; semplice, ma non rappresenta
  differenze statutarie, unità e cumuli.
- A1b, raccomandato: catalogo esplicito di azioni/risorse; concessioni derivate
  da singoli mandati attivi e regole statutarie tipizzate, mai regole eseguibili libere.
  Ogni concessione conserva fonte e ambito.
- A1c: linguaggio generale di policy; flessibile, costo e complessità eccessivi ora.
Non sono alternative ammissibili: controlli solo UI o privilegi del giocatore.

A2. Cumulabilità:
- A2a, raccomandato: unione delle concessioni valide, ciascuna con il proprio ambito.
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
- A3a, raccomandato: unità stessa per default; discendenti soltanto se la regola
  specifica lo dichiara; nessun accesso ad antenati, rami fratelli o altri partiti.
  Nazionale non significa amministratore universale. Gerarchia geografica,
  parent organizzativo sparso e autorità statutaria sono distinti.
- A3b: concessioni elencate unità per unità; molto esplicito, ma fragile quando
  cambia lo scenario. Possibile per eccezioni, non come regola generale.
Esempio: nel leaderistico il segretario nazionale può proporre la nomina di un
segretario territoriale quando previsto da MEC-003; non ne deriva il diritto
a spendere fondi locali. Nel federale l'elezione locale non diventa nomina centrale.
La matrice concreta azione/ruolo/preset/ambito va ancora definita nel gruppo C.

### Gruppo B — informazioni e privacy (da discutere dopo A)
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

### Gruppo C — procedure e risorse (da discutere)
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

### Gruppo D — tempo, deleghe e tracciabilità (da discutere)
Proposta: nessuna memorizzazione di permessi come verità persistente; derivarli
dallo stato corrente. Rivalidare ogni comando al commit, anche dopo anteprima UI.
Revoca/scadenza/dimissioni rimuovono subito la fonte, senza cancellare storico.
Load non ripristina capacità obsolete; migrazioni coordinate con MEC-006.

Per v0.0.4 studiare delega esplicita con delegante/delegato, fonte, azione, risorsa,
ambito, inizio/fine e revoca: mai più ampia della fonte e mai oltre la sua validità.
Subdelega, concorso di deleghe e vincoli non delegabili ancora aperti. Questi sono
punti di studio, non regole approvate né deleghe operative v0.0.3.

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
Diagnostica tecnica separata dagli eventi di simulazione; eventuale registrazione
dei tentativi non autorizzati è da decidere, non un nuovo sistema reputazionale.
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
