# MEC-007 r6 — prima preview Expo

Implementazione della [issue #17](https://github.com/alex111222333/republic-political-simulator/issues/17). Base GitHub `b05a25a74f55f2449d2d02976089de55a312d56b`, con il design r6 integrato dalla PR #9 e il motore preview r12 dalla #16. La specifica approvata conserva il digest `a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2`.

## Avvio e confine delle viste

`App.js` apre Nuova partita, poi Identità, Biografia, Personalità, Ideologia, Riepilogo e Ingresso in politica. L'editor guidato propone la ricostruzione scolastica e consente di inserire lavoro e abitazione. I controlli avanzati usano gli stessi periodi, cataloghi e validatori. Una modifica personale invalida il riepilogo. La conferma rivalida la bozza, la disponibilità del ruolo e lo statuto. Se viene respinta, la bozza rimane modificabile e la sessione non viene creata.

G01 riusa la stessa preparazione del personaggio della conferma. La proiezione personale riprende la whitelist del profilo proprio prima di avere una scelta politica. Il coordinatore sceglie un seed per nuova bozza e lo conserva fino alla conferma o all'abbandono. G02 deriva cataloghi, partiti, disponibilità e budget iniziali dagli stessi dati della configurazione. Il contesto di sessione usa data, giorno e riferimenti propri. Per i luoghi sintetici si mostra l'ID del catalogo. Il mondo rimane nella chiusura del coordinatore e le schermate ricevono soltanto i risultati consentiti.

| Sezione | Collegamento |
|---|---|
| Home | Profilo controllato, copertura, tesoreria se autorizzata, eventi e offerte proprie |
| Partito | Organigramma per partito e unità, titolari e posti vacanti, profilo pubblico e stime, statuto e organi |
| Carriera | Biografia, dieci competenze e origini, tratti, ideologia, incarichi e condizioni iniziali personali |
| Finanze | Cassa nazionale, cumulativi e arretrati in EUR per chi ha accesso, altrimenti vista riservata |
| Stato | Quattro indicatori macro dimostrativi, con periodo N/D |

Il calendario esegue +1 e +7 attraverso il motore. Il dettaglio di un'offerta propria mostra i termini e permette accettazione o rifiuto quando applicabili. Dopo un comando si ricalcolano contesto e viste insieme, e i dettagli inaccessibili vengono rimossi. I tab mantengono le proprie sottosezioni in sessione. L'uscita chiede conferma e scarta la sessione. Sedi, ledger, salvataggi su dispositivo e nomine manuali sono fuori perimetro.

## Evidenza

`npm test`: 81/81 locali, incluse 74 regressioni. I sette casi nuovi esercitano parità riepilogo/sessione, modifica e conferma atomica, cataloghi, isolamento delle viste, perdita del mandato al tick, equivalenza +1/+7 e reggenza. `design-check` sul diff verificato. Il runtime Node esercita il coordinatore e il motore. L'installazione locale delle dipendenze Expo è bloccata dalla risoluzione di `registry.npmjs.org`, quindi bundle, accessibilità su smartphone e playtest restano da verificare. Nessuna build APK avviata. La issue #17 rimane aperta fino al playtest.
