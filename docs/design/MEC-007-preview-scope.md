# MEC-007 — confronto motore e perimetro della prima preview

9 dicembre 2026. Proposta r6 con scelte C01/C02/C03 confermate e contratti G01/G02 specificati; non approvazione formale. PR #9 di solo design.
Motore verificato su main **05b1d1816ab461fc310084b3cabbd405def290c0**;
head della proposta confrontata **78765bfe7d92b0c5db006de317ee1624ef9b9d97**.
I vecchi screenshot/r3 restano il riferimento estetico, non il dataset della preview.

## Scelte di direzione confermate — 9 dicembre 2026
Fonte: continuazione della chat 03 — UI / UX; alla proposta esplicita
«1A · 2A · 3A» il responsabile risponde «confermo».
La conferma riguarda le tre preferenze seguenti, non l'approvazione formale della
specifica completa, dei contratti ancora aperti o dell'implementazione.

| ID | Scelta confermata | Conseguenza per il design |
|---|---|---|
| C01 / 1A | Riepilogo sintetico con dettagli espandibili | Prima della conferma mostrare identità, percorso, dieci competenze e condizioni economiche iniziali calcolate dal motore; dettagli di origine accessibili e ritorno ai passi di modifica |
| C02 / 2A | Dati già esposti dal motore | Card adattate a posti occupati, vacanze, copertura e finanze autorizzate; niente ampliamento degli aggregati pubblici solo per imitare i numeri degli screenshot |
| C03 / 3A | Preview di sessione in memoria | Nessun salvataggio/caricamento o ripristino promesso; avviso prima di iniziare e conferma prima di abbandonare la sessione |

Per C01 resta da definire il payload G01 senza confermare un mondo in anticipo.
C02 chiude la scelta sulle statistiche; G02 resta limitato a riferimenti ed etichette
minime per orchestrare le viste esistenti, senza aggregati o permessi nuovi.
C03 rinvia la persistenza a MEC-006 senza ridurre lo scope finale della v0.0.3.
G01/G02 sono ora specificati nella r6; prossimo passaggio: revisione completa del
responsabile prima dell'approvazione, poi implementazione e verifica separate.

## Esito del confronto
App.js usa ancora world.mjs e la schermata unica v0.0.2. I nuovi moduli esistono
nel motore ma non sono integrati nella versione giocabile. MEC-002/003/004 sono
implementing con snapshot approvati invariati; MEC-007/006/005/001 restano proposed.
MEC-004 r12 è ora approvata e implementata nel perimetro preview: non è più una
dipendenza di design assente come risultava nella scheda r3.

Fonti riproducibili al commit verificato:
- src/simulation/preview-setup.mjs: cataloghi, validazione e conferma atomica.
- src/simulation/preview-permissions.mjs: valutazione, lettura autorizzata, comandi e refresh bozza.
- src/simulation/preview-projections.mjs: whitelist effettive delle viste.
- src/simulation/organization-timeline.mjs: scadenze, offerte, consenso e reggenza.
- docs/implementation/MEC-004-preview-permissions.md e tests/preview-permissions.test.mjs.

## Matrice fra schermate e fonti effettive
| Area r3 | Fonte disponibile oggi | Prima preview proposta | Escluso / differenza dal concept |
|---|---|---|---|
| Shell | Coordinatore possiede stato corrente; advanceCalendar con days 1/7 | Cinque tab, data simulata, +1/+7, ritorno contestuale | UI non riceve stato grezzo, nessun clock reale o autosalvataggio |
| Home | organization/coverage, nationalFinances, visibleEvents, ownOffers | Riepilogo autorizzato, posti occupati/vacanti/copertura, eventi visibili e proprie offerte | Niente consenso 0.3%, agenda/notizie inventate, delta mensili o contatori relazioni |
| Partito | organization: partyId/units/positions/appointments/statistics/asOf | Unità effettive, posti e titolari, mandati, vacanze; copertura e reggenti distinti | La proiezione non contiene name/members/offices/seats; non leggerli dallo stato interno |
| Statuto | publicStatute: versione, preset, durate, autorità, organi e reggenza | Consultazione pubblica, procedure future dichiarate | Niente riforme, congresso datato fittizio, elezioni o votazioni operative |
| Sedi | Nessuna proiezione di singole sedi nella preview | Avviso non disponibile / sottosezione disabilitata con motivo | Nessun elenco Milano fittizio, affitto, apertura/chiusura o confusione sede/unità |
| Carriera propria | ownCharacter: identità/biografia/10 skill/origini/tratti/ideologia/impiego/finanze iniziali | Tutte le dieci skill, dettaglio biografico e condizioni iniziali, incarichi pubblici da organization | Non sette skill definitive; notorietà, relazioni/attività e redditi dinamici esclusi |
| Profilo NPC | publicCharacter + skillEstimates | Nome/età/incarichi/biografia pubblicata, intervalli con evidence o unknown | Niente nascita completa, luoghi privati, skill vere, tratti, seed, finanze o score NPC |
| Finanze partito | nationalFinances: cash/arrears/income/expenses/unit/quality/asOf/periodStart | Saldo, arretrati, cumulativi dalla data iniziale, qualità illustrativa dichiarata | Nessun ledger, risultato mensile, transazione o serie temporale; niente filtri 1M/3M/6M/1A |
| Stato | macroIndicators: gdp 2140 EUR billion, inflation 2.8%, unemployment 7.4%, debtToGdp 136%; period null | Solo quattro card sempre dimostrative, periodo N/D | Niente grafico 2020–27, crescita annua, deficit, pressione fiscale o PIL pro capite non forniti |
| Società/Parlamento | Nessuna vista o comando pertinente nel catalogo preview | Indicazione funzione futura senza dati fittizi | Nessuna amministrazione dello Stato o meccanica politica nuova |
| Offerta propria | ownOffers / ownOffer / replyToOwnOffer | Dettaglio, scadenza, accetta/rifiuta; ignorare non invia comando | Nessuna nomina libera, revoca, dimissione o risposta per altri candidati |
| Eventi | visibleEvents / eventDetails | Lista e dettaglio degli eventi autorizzati, ordine visibile del motore | Nessun conteggio di eventi nascosti, cronaca inventata o transazione finanziaria dedotta |

Le card del concept restano lo stile: se una misura manca, sostituire la misura con
un indicatore organizzativo già disponibile o rimuoverla. Non mantenere numeri demo
nella sessione giocabile accanto ai valori del mondo. La sola macroeconomia resta
dimostrativa perché il relativo endpoint lo dichiara esplicitamente.

## Contratti verificati e limiti da risolvere prima del codice UI
Le lacune del motore descritte sotto restano reali. La r6 ne specifica però la
chiusura progettuale nel documento MEC-007-preview-contracts.md, incluso integralmente
nella scheda: sono contratti candidati da implementare, non scelte ancora indefinite.
**G01 — riepilogo pre-conferma.** evaluatePreviewDraft restituisce soltanto status
(oppure reasonCode), non biografia normalizzata/competenze/finanze calcolate.
confirmPreviewSetup restituisce status e state al coordinatore solo dopo conferma.
Non mostrare calcoli come già verificati né confermare segretamente per ottenere
un'anteprima. Il flusso MEC-002 richiede sei passi e riepilogo delle condizioni
iniziali: serve una proiezione di valutazione senza pubblicare un mondo, riusando
gli stessi validatori. È un contratto mancante, non una funzione esistente attestata.
Prima dell'implementazione definire e revisionare nel dominio il payload consentito;
nessun cambiamento alle regole MEC-002/004 o al seed. La preview completa di creazione
non è pronta per essere collegata fino a tale chiusura.

**G02 — contesto pubblico minimo.** Il catalogo di creazione espone CHARACTER_CATALOG,
non un elenco UI di partiti/ruoli disponibili. La vista organization non contiene
nome, iscritti, sedi o seggi. Definire nel coordinatore un confine minimo e verificato
per data corrente, riferimento proprio, etichette scenario/partito, opzioni iniziali
e associazione ID/etichette, senza inoltrare state/roster/profili privati. Elenchi di
ruoli non autorizzano la scelta: conferma dal motore. I campi pubblici ulteriori
eventualmente necessari richiedono revisione del contratto pertinente; la UI non
allarga da sola la whitelist MEC-004. In assenza di proiezione usare solo gli ID
pubblici già restituiti e le etichette scenario approvate disponibili al coordinatore.
Non dichiarare disponibili i conteggi legacy solo perché esistono nello stato interno.

**G03 — errori editor.** Il validatore setup pubblica INVALID_INPUT generale, non
un elenco strutturato di errori per periodo. Validazioni formali locali aiutano
l'inserimento, ma non autorizzano il mondo. La prima preview mostra errore generale
veritiero, conserva input e consente correzione; non attribuisce al motore dettagli
che non restituisce. Messaggi cronologici specifici richiedono payload consentito
da definire assieme a G01, non accesso agli errori interni o ai dati degli NPC.

**G04 — dati temporali/contabili.** Non risolvibile con layout: ledger/storico
finanziario richiede MEC-005; non crearlo in memoria UI per riempire il grafico.
Nessuna registrazione finanziaria o percentuale mensile nella prima preview.

Questi punti sono attività di integrazione da specificare e verificare, non
approvazione implicita di nuove API o autorizzazione a sviluppare nuove regole.

## Perimetro P1 proposto
Una **preview di sessione in memoria**, scelta C03 confermata; non la v0.0.3 completa. Nessun caricamento,
salvataggio, ripristino dopo chiusura o migrazione da promettere. Avviso all'avvio
e conferma all'abbandono della sessione: chiudendo si perde la partita corrente.
Se si vuole continuità sul dispositivo, MEC-006 diventa prerequisito separato;
questa proposta non decide le sue regole né riduce lo scope finale della roadmap.

Percorso: creazione in sei passi → shell a cinque tab → consultazione effettiva →
calendario +1/+7 → eventuale offerta statutaria propria → risposta → viste aggiornate.
Editor guidato/avanzato condividono bozza, cataloghi e validatori. Seed dal
coordinatore, nessun rilancio casuale. Il riepilogo calcolato deve attendere G01.
Statuto/configurazione di fondazione solo entro schema esistente, non editor di regole libere.

Il coordinatore conserva lo stato interno; le componenti ricevono solo viste e
esiti pubblicabili. Dopo ogni comando consentito rivalidare e ricaricare tutte le
viste aperte, eliminare payload riservati in cache, mantenere soltanto richieste
ancora accessibili con refreshPreviewDraft. La risposta di executePreviewCommand
contiene state per il coordinatore: non passare l'intero oggetto alle componenti.

Due soli comandi di sessione: advanceCalendar e replyToOwnOffer. Attese locali
servono solo a prevenire doppio invio, non sono energia/cooldown. Offerta scaduta,
doppia risposta o perdita requisiti mostrano l'esito reale e nessun successo simulato.
Reggenza non occupa il posto ordinario e non concede finanze; le finanze dipendono
da mandato nazionale ordinario segretario/tesoriere dello stesso partito.

## Criteri di accettazione P1
- Stile r3 conservato; cinque tab, calendario sempre accessibile e ritorno al dettaglio d'origine.
- Configurazione e sei passi coerenti con MEC-002; G01/G02 risolti con payload verificati prima del collegamento.
- Profilo proprio a dieci skill; profilo NPC solo whitelist e stime autorizzate; errori senza dati riservati.
- Finanze con EUR del partito distinti da EUR cent personali; nessuna conversione di stato o somma fra fondi.
- Cumulativi con periodStart/asOf, condizioni personali etichettate iniziali e forecast non movimenti effettivi.
- Macro quattro dati demo e periodo N/D; nessun grafico fittizio nella sessione.
- Organigramma/statuto aggiornati dal motore, copertura e reggenza separate; nessuna nomina manuale.
- Eventi e offerte proprie visibili senza ID/sequence/conteggi derivati da record privati.
- +7 coerente con sette +1 a parità di input; scadenze e consenso effettivi, perdita permessi aggiorna subito le viste.
- Nessun salvataggio promesso; uscita esplicita, limiti della preview dichiarati prima di iniziare.
- 320/360/390/430, rotazione, testo 200%, tastiera, focus, contrasto e lettore schermo da verificare sulla UI reale.
- Test del motore, design-check e successivo playtest APK riportati separatamente; build solo quando utile/richiesta.

## Verifiche svolte per il confronto
Audit ad hoc sulle API effettive con fixture sintetica valida: creazione consentita,
10 skill proprie, NPC senza skill vere/finanze, finanze RC consentite e UC negate,
organization priva di name/members, macro quattro valori/period null, ownOffers e
visibleEvents consultabili; calendario porta 2027-01-01 a 2027-01-08. Nessuna vista
di riepilogo pre-conferma in evaluatePreviewDraft. Non è un test della nuova UI.
`npm test` sul motore main verificato: **74/74 pass**, zero fallimenti.
Nessun codice UI o del motore modificato, nessun APK/playtest/validazione r4 attestati.

## Passaggio alla revisione formale
R6 registra C01/C02/C03 confermate per P1 e specifica G01/G02: riepilogo personale
prima della scelta partito e contesti minimi di setup/sessione, con whitelist,
invarianti e piano dei casi limite. Le API mancano ancora nel codice: non dichiararle
implementate. Il responsabile può revisionare la scheda completa identificata da
commit/hash. Nessuna approvazione è dedotta dalla richiesta di procedere.
