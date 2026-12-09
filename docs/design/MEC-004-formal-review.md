> **Stato aggiornato — 2026-12-09:** revisione 12 approvata formalmente dal
> responsabile, limitatamente alla preview; registro ed evidenza in DECISIONS.
> Snapshot e hash invariati. Il testo sottostante documenta la candidatura.
> Nessuna implementazione o nuova validazione attestata.

# MEC-004 — Revisione formale candidata 12, preview v0.0.3

Data: 2026-12-09. Stato proposed, approval null. Nessuna implementazione autorizzata.
Documento da leggere: [snapshot completo MEC-004](../mechanics/MEC-004-permissions.md).
Questo riepilogo non aggiunge regole o permessi oltre allo snapshot.

## Perimetro scelto e oggetto dell'eventuale approvazione
Il responsabile ha scelto G1 A:
> Direi assolutamente di completare comunque la parte A consigliata.

La scelta autorizza preparazione di una revisione completa limitata all'incremento
preview, non è approvazione formale del testo tecnico finale.
Un'eventuale approvazione della revisione 12 riguarderà soltanto questo perimetro.

## Cosa sarà possibile realizzare dopo il gate e le dipendenze pertinenti
Creazione e inizializzazione validate, profili propri/altrui filtrati, stime NPC,
organigramma e statuto pubblici, lettura finanziaria nazionale secondo mandato,
calendario con scadenze e reggenza automatica statutaria, risposta alla propria
offerta, storico reale filtrato ed errori senza conseguenze.
Motore e viste distinti; stessa autorità per NPC e giocatore.

Esempio: un tesoriere legge i dati del proprio partito; alla scadenza del mandato
perde quell'accesso anche con la schermata aperta. Il proprio profilo resta leggibile.
Un organizzatore può accettare una propria offerta statutaria di reggenza valida,
ma non ottiene per questo il potere di spendere o nominare altri.

## Limiti espliciti da conoscere
- Nessuna sede, nuova spesa, ledger, delega, elezione o nomina/revoca/dimissione
  manuale abilitata. Inclusa l'uscita manuale dalla reggenza ancora rinviata:
  prima di accettare il gioco lo dichiara; nessuna assegnazione forzata,
  restano scadenze e cause automatiche MEC-003.
- Cambio C1 incompatibili e archivi riservati dei successori richiedono moduli/revisioni
  successive. Le direzioni concordate rimangono nella storia del progetto.
- Round-trip JSON non è salvataggio dispositivo; MEC-006 ancora da approvare.
- La nuova UI richiede approvazione MEC-007 pertinente. Personaggi/economia iniziale/
  NPC/statuti/procedure MEC-002/003 ancora da completare dove necessari all'integrazione.
- Nessun stato di completamento dell'intera v0.0.3 o di futuri moduli MEC-004 attribuito.

## Chiusure tecniche candidate comprese nel testo da approvare
T01–T06 consolidati: contesti setup/personaggio/sistema, fonti effettive,
catalogo chiuso P01–P19/O06, whitelist delle proiezioni, date/tick/reggenza,
otto codici d'errore con precedenza privacy, doppia conferma, bozza ripulita,
eventi/round-trip e nessuna mutazione al rifiuto.
Non si richiede al responsabile di scegliere i nomi delle funzioni:
può approvare o chiedere correzioni al comportamento completo e verificabile.
Nessuna nuova regola dettagliata viene attribuita alle precedenti conferme A–F.

## Criteri e verifiche previste
14 acceptance criteria, 30 casi limite normativi e piano test automatico,
integrazione e Android. I casi non sono test già eseguiti sul futuro autorizzatore.
Regressioni, privacy payload/cache/errori/accessibilità, +7 vs sette +1,
offerte/reggenza, doppie conferme e serializzazione devono essere dimostrati
nell'implementazione e nel playtest, non soltanto dalla build riuscita.

## Regola del congelamento
Tutta la normativa preview è dentro la singola scheda MEC-004 coperta da hash.
Gli allegati sono copie di lettura/proposte storiche, senza normativa aggiuntiva.
Una modifica delle regole della scheda richiede nuova revisione e approvazione;
nessuna modifica a checker, snapshot o prove approvate altrui per evitarlo.

## Passo successivo
Pubblicare e verificare commit, diff solo documentale, test e CI della candidata.
Presentare al responsabile revisione esatta e hash per l'approvazione formale.
Se esplicitamente approvata, registrare subito autore/data/fonte/citazione/digest,
verificare salvataggio, poi integrazione della PR design dopo check riusciti.
Solo dopo approvazione sul base aprire implementazione separata con manifest.
In assenza della conferma formale questa candidata rimane proposed.

## Evidenza locale della candidata
npm test: 47/47 superati; checkDesign programmatico sul diff documentale senza errori.
Controlli strutturali dello snapshot: 20 righe, 14 criteri e 30 casi con ID unici,
sei contratti, nessun marcatore normativo irrisolto; link locali dei documenti verificati.
Queste prove non attestano l'autorizzatore, la UI o un APK ancora non realizzati.
Hash SHA-256 LF dello snapshot r12:
adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
