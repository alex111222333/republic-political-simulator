# MEC-003 — fondamenta dell'organigramma

## Incremento 1 — 2026-12-09

Base: main `5c433be674beebe5d8a0bee3030f47a93c2db30a`, dopo merge della PR #6 MEC-002. Design MEC-003 revisione 6 già integrato con PR #5; SHA-256 `61efd78ff1d228a154af766e58ecc0e296045904483277093d4baf0c699c9d3f`, invariato.
MEC-003 passa a implementing, non implemented/tested/validated nel complesso.

### Regole applicate

`src/simulation/organization.mjs` è un modulo puro interno. Riceve registri espliciti di partiti (partyId/members), territori (territoryId/level/parentTerritoryId), unità (unitId/partyId/territoryId/level/parentUnitId), posti, membership e incarichi; usa le identità MEC-002 e le date UTC dell'incremento precedente. Non genera eventi passati, individui, sedi, fondi o iscritti.

Validazione strutturale: ID univoci e riferimenti esistenti, livelli geografici ordinati e senza cicli, un'unica radice nazionale per partito, unità distinte per partito/territorio, parent organizzativo nell'antenato geografico costituito più vicino (livelli saltati consentiti). Un posto per tipo/unità, tre posti ordinari nazionali obbligatori, almeno uno per ogni unità. Iscrizione singola senza sovrapposizioni, maggiorenni e appartenenze entro totale aggregato; incarichi coperti dall'intervallo di appartenenza allo stesso partito. Nessuna sovrapposizione di titolari dello stesso posto, intervalli semiaperti, fine effettiva al minimo fra plannedEndDate ed endedAt, motivo di cessazione e riferimenti dell'assegnazione conservati.

Query implementate: `activeAppointments(state,characterId,date)`, `positionVacancy(state,positionId,date)`, `organizationStatistics(state,partyId,date)`. Un posto inesistente genera errore, uno inattivo è distinto da uno vacante. Copertura = posti ordinari occupati / posti ordinari attivi, N/D se denominatore zero; distinti titolari vs incarichi; reggenze contate a parte senza riempire il posto elettivo vacante. Le query non mutano o scadono registri; leggono l'attività alla data, conservando lo storico.

### Confine tecnico e limiti

Schema tecnico iniziale: `kind: ordinary|regency` separa posto ordinario e temporaneo; reggenza nazionale con roleTypeId secretary, pianificazione della fine obbligatoria. Nessuna offerta o reggenza è creata automaticamente. Query con proiezione esplicita dei soli campi pubblici dell'incarico; non copiano Character né campi extra. Ordinamento stabile per appointmentId e risultati nuovi. Non sono un servizio di autorizzazione o proiezione dei profili.

`validateOrganization` controlla esclusivamente gli invarianti strutturali elencati, non costituisce un validatore completo di statuto/scenario o di eleggibilità. Mancano ancora cataloghi e quattro preset/override, incompatibilità, autorità e procedure, organi e composizione, fixture scenario completa 191 unità/396 posti, generazione atomica dei titolari con biografie MEC-002. Nessuna funzione qui deve essere usata per autorizzare un comando. `eligibleCandidate`, `resolveProcedure` e `activeBodyMembers` richiedono ulteriori incrementi.

Nomine/revoche/offerte, successione e tick della reggenza, eventi organizzativi operativi e UI non implementati: autorizzazioni MEC-004 proposed, salvataggi MEC-006 e navigazione MEC-007 proposed. Anche sedi MEC-001 e ledger MEC-005 restano proposte separate. MEC-008 non implementata. Non si aggiungono poteri o regole sostitutive. Registri non collegati al runtime createWorld/App: versione giocabile v0.0.2 invariata.

### Prove effettive

`npm test` locale: 34/34 superati (27 precedenti + 7 nuovi). Test con identità reali costruite tramite modulo MEC-002; fixture sintetica di test con 18 posti, 14 occupati, 4 vacanti, 12 titolari, copertura 77.78%. Non è la fixture completa dello scenario di gioco. Casi normali e limite: omonimi, riferimenti e input congelati, sovrapposizioni temporali, passaggio di titolare alla stessa data senza sovrapposizione, appartenenze e conteggi, gerarchia sparsa e parent errato/ciclico, reggenza distinta, anniversario esclusivo, fine anticipata, N/D e date invalide, whitelist dei campi, round-trip JSON e ordine query deterministico. Restano le regressioni del gate e v0.0.2.
Design-check sul diff Git contro la base della PR prima della pubblicazione. [PR #7](https://github.com/alex111222333/republic-political-simulator/pull/7) integrata: head `27dc493ea739b58f3ed5f3bed8291b180e9ee697`, merge `f434b0d1146d9c8d796291a2b35e0bb69862a8c0`. [CI #32](https://github.com/alex111222333/republic-political-simulator/actions/runs/48188738120) riuscita, test e design-check su Node 22; anche [push main #33](https://github.com/alex111222333/republic-political-simulator/actions/runs/48188843355) riuscito. Albero pubblicato identico a quello locale testato: `9c67bb54754d7e3b67bc85030d89b4e2e4f2adcf`. Nessuna build APK o prova su dispositivo; non attestare completamento della meccanica.
