> **Stato di lettura — revisione 12 candidata preview:** G1 A selezionata dal
> responsabile. Contratti e casi della preview sono stati consolidati nel testo
> normativo [MEC-004 revisione 12](../mechanics/MEC-004-permissions.md).
> Il presente allegato conserva la proposta precedente per confronto; formulazioni
> candidate o alternative qui presenti non aggiungono regole allo snapshot.
> Nessuna approvazione formale o implementazione ancora attribuita.

# MEC-004 — Contratti e casi limite della preview, proposta r1

Data: 2026-12-09. Allegato di lavoro alla MEC-004 revisione 11.
Base verificato: main 6d707a1c6ab5c1d7fd2e7beaa87acef4adcf288d.
Stato proposed: nessun codice, API pubblica o specifica completa approvati.
La richiesta «ok allora andiamo avanti a capire come consolidare i contratti tecnici
e i casi limite della revisione formale» autorizza questa preparazione, non l'approvazione.

## 1. Perimetro e decisione ancora necessaria

Questa bozza rende verificabili le righe preview P01–P19 e i processi automatici O06,
gli accessi alle proprie offerte di reggenza e le proiezioni/eventi pertinenti.
Conserva calendario/contabilità attuali e tutte le preferenze A–F applicabili.

**Proposta G1 A, raccomandata:** prima revisione formale completa limitata a questo
incremento preview; sedi, spese operative, nomine manuali, C1 e deleghe restano
direzioni di sviluppo non operative. La specifica deve dirlo esplicitamente:
non approvare le righe incomplete come se fossero già autorizzate.
Esempio: creare personaggio, consultare profili e avanzare giorni con reggenze
statutarie; nessun pulsante per aprire sedi o nominare liberamente un dirigente.

**Alternativa G1 B:** attendere la specifica MEC-004 completa per la v0.0.3,
comprendendo prima tutti i contratti di sedi/contabilità, permessi territoriali,
archivi e revisione MEC-003 per C1. Maggiore completezza iniziale, più dipendenze.
Esempio: rimandare la revisione formale finché sia definito anche chi autorizza
l'apertura di una sede e come vengono impegnati i suoi fondi.

G1 non ancora scelta. Non modificato lo scope approvato delle altre MEC;
non promuovere registry né chiedere approvazione completa di una bozza incompleta.

## 2. Contratto T01 — identità dell'attore e contesto

Tre contesti logici distinti, da rappresentare con schema finito:
- **Setup:** bozza e inizializzazione di una nuova partita, prima che esista il
  personaggio controllato. Cataloghi e input MEC-002/003 validati. Conferma atomica
  restituisce un nuovo mondo, non comandi su persone o statuti del mondo attivo.
- **Personaggio:** actorCharacterId esistente nel mondo, fonte di autorità dalle
  entità correnti. Per input della UI l'attore è controlledCharacterId del mondo;
  consultare un profilo non cambia l'attore. L'AI usa il personaggio effettivamente
  elaborato dal motore, con stessi controlli di autorizzazione.
- **Sistema:** soltanto transizioni previste da calendario/statuto/scenario,
  con causa verificabile nello stato. Non un personaggio con pieni poteri e
  non un flag system/superuser inviato dalla UI per saltare i controlli.

Il chiamante non concede a se stesso contesto, carica, partyId autorizzante,
statuto, autorità di sistema o data retroattiva. Il filtro richiesto sulla risorsa
può indicare cosa consultare; non amplia l'ambito del diritto.
Nessuna necessità di login, servizio o dipendenza aggiuntiva viene introdotta.
La rappresentazione tecnica concreta dello stato setup è proposta da congelare
con questa revisione, non una nuova meccanica di carriera.

Esempio: il creatore iniziale può scegliere un posto disponibile secondo le regole;
dopo l'avvio lo stesso editor non può essere richiamato per diventare segretario.

## 3. Contratto T02 — valutare capacità, leggere dati ed eseguire comandi

Distinguere tre operazioni pure di dominio; nomi tecnici definitivi ancora candidati:
1. **Valutare:** attore + azione del catalogo finito + riferimento risorsa + stato
   corrente => consentito/negato e motivo divulgabile. Nessuna mutazione.
2. **Proiettare:** dato osservatore e risorsa, costruire dai soli campi consentiti
   una nuova vista per UI/AI osservatore. Non passare stato completo e nasconderlo
   dopo; autorizzazione alla pagina non autorizza ogni campo.
3. **Eseguire:** validare richiesta, risolvere fonte/ambito/data correnti, controllare
   procedura e risorse, poi applicare in un'unica transizione o non cambiare nulla.

Riferimenti di risorsa tipizzati: personaggio, partito, unità, posto, mandato,
offerta, catalogo/bozza o calendario. Nessuna regola eseguibile libera in input.
Catalogo preview limitato alle operazioni effettive P01–P19/O06, non wildcard
che permetta per default comandi futuri.

**Esito visibile candidato:** stato consentito/negato/non disponibile/input invalido,
codice della matrice errori, testo/localizzazione e dettagli consentiti.
Una capacità mostrata prima non è un'autorizzazione riutilizzabile al commit.
Prova interna della concessione (mandato, statuto, ambito, causa) rimane separata;
nei dettagli pubblici compaiono solo elementi già divulgabili.

Il motore può restituire internamente stato aggiornato/eventi al suo chiamante
di dominio; il confine UI riceve soltanto proiezione e risultato consentiti,
non mondo grezzo o eventi privati non filtrati.
Nessun actorRole o scope dichiarato dall'interfaccia viene creduto come autorità.

Esempio: vedere la scritta «Puoi consultare le finanze» non basta dopo la scadenza
del mandato: il motore ricalcola l'accesso sulla data corrente.

## 4. Contratto T03 — dati restituiti e valori mancanti

Schema candidato minimo delle proiezioni, con ID stabili e sole entità reali:

| Vista | Campi/famiglie ammessi | Forma e limiti |
|---|---|---|
| Profilo altrui | characterId, nome pubblico, età compiuta, incarichi pubblici, parti biografiche pubblicate, stime skill | Nessuna data/ora biografica ricostruita da campi privati; seed/skill reali/tratti privati/finanze private esclusi |
| Skill stimata | stato stimata/sconosciuta, estremi dell'intervallo quando calcolabile, evidenze consentite, data di riferimento | Formula MEC-002, non probabilità; a biografia divulgata identica nessuna variazione da seed privato |
| Profilo proprio | biografia e valori personali previsti da MEC-002, origine competenze, incarichi, condizioni economiche iniziali | Nessun nuovo accesso ai segreti di terzi referenziati; non mostrare campi tecnici inutili |
| Organigramma | ID unità/posto/mandato, titolare pubblico, date, motivo cessazione pubblico, reggenza distinta | Posto vacante/non previsto/inattivo distinti; nessun elenco di offerte altrui o iscritti privati |
| Statuto | versione e regole previste consultabili, composizione degli organi | E1 pubblico; organi non operativi dichiarati, nessun verbale interno inventato |
| Finanze nazionali | saldo, arretrati, cumulativi entrate/uscite attuali, unità/periodo, qualità illustrativa | Stesso partito e mandato P09, non dati contabili futuri o finanze personali NPC; preservare unità del runtime, nessuna migrazione monetaria implicita |
| Offerta di reggenza propria | ID offerta/posto, date/scadenza, stato, esito e motivazione comunicata consentita | Fonte statutaria senza proponente fittizio; nessun score o elenco concorrenti riservato |
| Storico riuscito | eventId, data/sequence e sintesi; dettagli autorizzati a richiesta | Solo eventi realmente prodotti, con fonte/cause effettive; stesso evento, nessuna duplicazione |

Ogni dato distingue: valore reale (anche zero), sconosciuto, accesso negato,
non disponibile/non implementato. Un'informazione nascosta non appare come zero.
Per campi segreti non conoscibili, non emettere contenuto, ID privato, conteggio
totale nascosto o anteprima. Le liste espongono solo record visibili e relativi
conteggi autorizzati, non il totale delle entità segrete.

Questa whitelist tecnica è candidata; non modifica formule o regole degli snapshot
MEC-002/003. Identità e biografia pubbliche non rendono pubblici tutti i campi
del corrispondente record interno.

Esempio: un NPC può comparire come titolare di una carica senza che il suo profilo
riveli il saldo personale o il valore esatto delle competenze.

## 5. Contratto T04 — date, tick e reggenza

- ISO YYYY-MM-DD e intervalli [start,end), secondo MEC-002/003.
  Fine effettiva del mandato dalla prima cessazione applicabile, non solo plannedEndDate.
- All'apertura vista e al commit usare la stessa verità corrente del mondo.
  Una vista storica non restituisce poteri storici per comandi attuali.
- Un avanzamento di 7 giorni deve eseguire sette passi giornalieri equivalenti;
  niente scorciatoia che salti invalidazioni, offerte, scadenze o risposte NPC.
- Ordine già approvato MEC-003: scadenze incarichi/offerte, invalidazioni,
  creazione offerte di successione, risposte NPC su offerte create prima del giorno
  corrente, rivalidazione atomica. Ordinamenti e punteggi restano quelli approvati.
- Offerta da 1 gennaio con durata 14 giorni: expiresAt 15 gennaio, non accettabile
  il 15; nessuna assegnazione se fonte originaria non è più valida.
- Reggenza secondo statuto, sequenza finita per episodio, consenso, durata e
  limite di un ciclo; nessun rinnovo automatico, riavvio del ciclo su load o
  generazione autonoma di normali offerte di nomina.
- Giocatore risponde a propria offerta P18/P19; NPC con policy MEC-003 al tick
  previsto. Identici requisiti oggettivi, diversa scelta libera/policy NPC.
- Scadenze/cessazioni hanno effetti su diritti e viste subito alla data corretta,
  anche se l'evento deve essere presentato nella schermata successiva.

Esempio: premere +7 giorni produce gli stessi mandati e offerte che premere
sette volte +1 giorno, a parità di risposte manuali intermedie.
Non confrontare due percorsi con decisioni manuali diverse come se dovessero coincidere.

## 6. Contratto T05 — errori, doppie conferme e bozze

F1/F2/F3 e catalogo candidato della matrice r3 rimangono il riferimento.
Precedenza candidata: struttura richiesta, contesto e perimetro conoscibile,
autorità, operazione disponibile, condizioni e fattibilità, rivalidazione finale.
Per risorsa privata non conoscibile, stesso esito esterno se inesistente o
non autorizzata; mai un messaggio diagnostico con campi segreti.

**Doppia conferma, proposta tecnica:** offerta non pending non può produrre
una seconda accettazione o evento. Restituire esito non applicato e spiegazione
consentita «L'offerta è già stata risolta» quando l'attore può conoscerla.
L'esito storico è leggibile solo attraverso la sua proiezione autorizzata.
Non ricalcolare né riapplicare la transizione; nessuna penalità per il doppio tocco.
Questo non introduce coda/retry automatici o un nuovo sistema di deduplicazione globale.

**Bozza dopo perdita accesso:** invalidare cache, anteprime e risultati derivati;
riproiettare prima di mostrare contenuti conservati. Conservare solo input ancora
consentiti; non salvare segreti nascosti nel modello della schermata.
Una successiva conferma ricalcola permessi e condizioni. Nessuna nuova promessa
di salvataggio dispositivo o accesso offline prima di MEC-006.

Esempio: doppio tocco su «Accetta reggenza» produce al massimo un mandato
e un esito accettato, senza duplicare eventi o poteri.

## 7. Contratto T06 — tracciabilità e salvataggi

Evento riuscito con identità stabile, data/sequence e causa, entità coinvolte,
actorRef o trigger statutario, fonte mandato/statuto quando pertinente e visibilità.
Non inventare un personaggio che abbia proposto una successione di sistema.
Il registro della meccanica responsabile conserva l'evento; lo storico UI è una
proiezione. Azione respinta senza evento nel mondo o reazione NPC (F1).
Eventuali diagnostiche tecniche non sono eventi politici e non contengono segreti.

Il caricamento, quando implementato con MEC-006, conserva ID/stati/eventi,
non rigenera NPC/offerte né riparte da una cache di capacità salvata.
Le prove JSON interne controllano serializzabilità/determinismo, non certificano
save su dispositivo. La preview senza salvataggio persistente deve dichiararlo.
Nessun riuso di seed/ID per creare una nuova identità al caricamento.

## 8. Casi limite e prove da implementare — non test già eseguiti

V = vincolo da specifiche approvate; C = preferenza confermata; P = chiusura tecnica candidata.
Fixture di mondo coerenti con statuto e dati minimi reali; no combinazioni di cariche
incompatibili costruite per far passare un test.

| Caso | Situazione semplice | Risultato verificabile | Fonte |
|---|---|---|---|
| K01 | Riutilizzare l'editor dopo l'avvio | Nessun cambio carica/statuto del mondo attivo attraverso setup | V/P T01 |
| K02 | UI cambia actorCharacterId a un NPC | Nessuna impersonificazione nel percorso del personaggio controllato | V/P T01 |
| K03 | UI invia flag system o ruolo segretario | Nessun bypass, fonte ricalcolata dallo stato | V/P T01 |
| K04 | Iscritto di A legge organigramma B | Dati pubblici sì, nessun comando o finanza privata B | V/C |
| K05 | Mandato [1 gennaio,15 gennaio), lettura il 14 e il 15 | Consentita il 14 dalla fonte valida; negata il 15 senza fonte alternativa | V |
| K06 | Scadenza prevista nel futuro, endedAt già passato | Nessun potere residuo | V |
| K07 | Organizzatore nazionale e tesoriere regionale compatibili | Nessun potere finanziario nazionale ricavato dal cumulo | C A2 |
| K08 | Tesoriere ordinario diventa anche reggente | Poteri tesoriere dalla fonte propria, non duplicati dalla reggenza | V/C B6 |
| K09 | Perdita una fonte con altra fonte completa valida | Conservare soltanto accessi realmente concessi dall'altra fonte | V/C A2 |
| K10 | NPC con biografia pubblica identica, seed/skill privati diversi | Stesse stime visibili; nessun valore reale nel payload | V |
| K11 | Nessuna evidenza pertinente divulgata | Sconosciuto, non zero o skill reale | V |
| K12 | Titolo/ore parzialmente divulgati | Non completare evidenze con campi privati per calcolare stima | V |
| K13 | Risorsa privata altrui inesistente oppure esistente | Esito esterno indistinguibile, nessun conteggio/ID/anteprima segreto | V/P T05 |
| K14 | Statuto altro partito e suo elenco privato iscritti | Statuto pubblico, nessuna pubblicazione implicita dell'elenco | C E1 |
| K15 | Reggente chiede documento interno non definito | Nessuna autorizzazione aggiuntiva preview | C E2 |
| K16 | Fonte tesoriere termina con dettaglio Finanze aperto | Cache/vista/bozza ripulite, niente commit, dati propri/pubblici conservati | C F3 |
| K17 | Tentativo di spesa di organizzatore senza fonte finanziaria | Mondo identico prima/dopo, nessun evento/reazione personale del tentativo | C F1 |
| K18 | Storico riuscito letto con accessi diversi | Stesso evento, proiezioni differenti senza campi vietati | C F2 |
| K19 | Offerta reggenza creata 1 gennaio, risposta 14/15 gennaio | Il 14 valutabile se valida, il 15 scaduta; nessuna nuova assegnazione | V |
| K20 | Mandato originario perso prima dell'accettazione reggenza | Nessuna assegnazione; invalidazione secondo procedura statutaria | V |
| K21 | Offerta creata nel tick corrente per NPC | Nessuna risposta nello stesso giorno; risposta al tick previsto successivo | V |
| K22 | Doppio tocco Accetta sulla stessa offerta | Un solo esito, mandato ed evento; seconda richiesta senza mutazione | V/P T05 |
| K23 | Giocatore non risponde alla propria offerta | Nessuna accettazione forzata; pending fino alla scadenza, poi expired | V |
| K24 | Nessun candidato accetta nella sequenza di reggenza | Stallo reale; nessun ciclo infinito o successore inventato | V |
| K25 | Reggenza accettata e cessata, stesso episodio di vacancy | Nessun nuovo ciclo automatico | V |
| K26 | +7 giorni contro sette +1, stessi input e decisioni | Stesso stato, ordine eventi e fonti di autorità a fine percorso | V |
| K27 | Round-trip JSON stato completo di dominio | ID/seed/offerte/eventi conservati, nessuna rigenerazione o capacità persistita come verità | V/P T06 |
| K28 | Carica richiesta vacante, tick contabile dovuto | Tick esistente continua; nuova operazione senza fonte bloccata | V/C C6 |
| K29 | Comando manuale di carriera rinviato, chiamato fuori UI | Nessuna esecuzione se non disponibile nel catalogo preview | C C2/P T02 |
| K30 | Motivo di rifiuto NPC nello storico di propria offerta | Solo motivo comunicato consentito, nessuno score o fattore privato | V/C |

K19/K20 riguardano il consenso e i requisiti approvati, non il futuro cambio C1.
Per K29 distinguere il dispatcher preview dal catalogo completo di dominio,
senza alterare le regole della meccanica futura o consentire aggiramento dall'UI.
K27 è round-trip interno; test dispositivo e migrazioni hanno verifica distinta.

## 9. Dalla bozza alla revisione formale

1. Decidere G1 e delimitare lo scope della revisione da approvare.
2. Completare schema proiezioni/risultati/contesti e mappatura dei casi al piano test;
   le proposte T01–T06 non diventano automaticamente preferenze confermate.
3. Includere integralmente le regole normative di matrice e contratti nel testo
   dello snapshot MEC-004 sottoposto a hash. Gli allegati potranno essere copie
   di lettura, senza contenere regole ulteriori fuori dallo snapshot approvato.
   Non cambiare il checker per ignorare allegati o rendere approvata una bozza.
4. Acceptance criteria: tutti i casi del perimetro scelto e regressioni pertinenti,
   più privacy UI/cache/errori, determinismo tick e playtest Android reali.
5. Presentare al responsabile revisione esatta, commit e hash, indicando dipendenze
   ancora proposed e ciò che l'approvazione consentirebbe di implementare.
6. Solo dopo approvazione esplicita salvare evidenza/hash, verificare integrazione
   sul base tramite PR design; implementazione in PR distinta.
7. Test futuri con prove reali, nessun avanzamento stato per intenzione.
   Un'approvazione preview non approva implicitamente sedi, ledger, C1 o deleghe.

Questo documento non esegue test del futuro risolutore. Specifica i controlli
che dovranno essere dimostrati durante l'implementazione e la validazione.
