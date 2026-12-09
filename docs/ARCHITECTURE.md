# Architettura tecnica
Attuale: React Native 0.81.5, React 19.1, Expo SDK 54, JavaScript. Android/iOS target, solo Android validato. Node per test. Migrazione TypeScript futura, non obbligatoria ora.

## Struttura attuale
`preview-setup.mjs`, `preview-permissions.mjs` e `preview-projections.mjs` formano il confine del motore della preview MEC-004. [Contratti](implementation/MEC-004-preview-permissions.md).

`preview-coordinator.mjs` conserva la sessione in memoria e consegna proiezioni di setup e sessione a `App.js` e alle schermate `src/preview`. Le API di presentazione rivalidano i dettagli alla data corrente e mantengono i comandi separati dalle viste. [Integrazione MEC-007 r6](implementation/MEC-007-preview-app.md).

`organization-timeline.mjs` elabora il giorno organizzativo e la risposta a offerte proprie, con mandati, episodi di vacancy, offerte ed eventi serializzabili. [Contratti](implementation/MEC-003-regency-calendar.md).

`organization-scenario.mjs` compone territori sintetici, posti, titolari e roster NPC in uno scenario atomico. `statutes.mjs` risolve procedure e composizione degli organi tramite i registri. [Contratti](implementation/MEC-003-initial-organization.md).

`character-npcs.mjs` compone i moduli MEC-002 per generare NPC e roster deterministici. Restituisce i riferimenti dei titolari allo scenario organizzativo, con identità e profili conservati separatamente. [Contratto](implementation/MEC-002-npc-generation.md).

`character-economy.mjs` ricostruisce le finanze iniziali da biografia, abitazione, sostegni e prestiti espliciti. Il modulo puro restituisce saldi sintetici, riepiloghi annuali e preventivi con fonti tracciabili. [Contratto](implementation/MEC-002-initial-economy.md).

Incrementi MEC-002: `character-catalogs.mjs` contiene i parametri offline approvati e immutabili; `character-biography.mjs` valida cronologia/professioni e calcola pratica e competenze riusando `characters.mjs` e `dates.mjs`. Sono moduli interni puri, ancora separati dal runtime v0.0.2. Contratto e limiti in [MEC-002-biography](implementation/MEC-002-biography.md); non sostituiscono autorizzazioni, finanze iniziali o salvataggi.

index.js registra app; App.js UI e stato; src/simulation/world.mjs motore puro (createWorld, advanceWorld, availableRoles, canViewFinances, gameDate); career.js regole precedenti; tests/world.test.mjs test Node. package.json e app.json configurazione; .github/workflows/android.yml build manuale Gradle.

## Target
Separare presentazione, modelli e sistemi puri. Stato serializzabile, ID stabili per personaggi/partiti/sedi/incarichi, comandi validati e risultati espliciti. Tick deterministici dove possibile, casualità riproducibile con seed se introdotta. UI legge selector e invoca comandi; nessuna duplicazione di regole nei componenti. AI usa gli stessi comandi. Ledger e storico derivati da eventi o snapshot riconciliabili, con granularità e limiti di memoria dichiarati. Salvataggi locali versionati con migrazioni, atomicità e gestione errori; tecnologia da scegliere compatibile Expo. Evitare dipendenze inutili.

## Verifica e distribuzione
npm ci; npm test; build Android manuale via GitHub Actions su main; scaricare artefatto e installare APK. Non confondere test unitari, compilazione e playtest. Testare permessi nel motore, bilanci, casi limite, avanzamento cumulativo, persistenza e regressioni. Nessun nuovo servizio a pagamento senza consenso. Cache Gradle e cancellazione build duplicate sono miglioramenti proposti, non configurati.

## Target MEC-002 — design approvato
[MEC-002](mechanics/MEC-002-characters.md), revisione 10 rettificata: characterId immutabile, controlledCharacterId separato dal mondo; identità, biografia, skill, personalità, ideologia, impiego e finanze personali distinti da Membership e Appointment. Generatore e validatore puri condivisi, seed e catalogVersion persistenti, date e aritmetica monetaria secondo specifica. Proiezioni di profilo autorizzate separate dallo stato reale, senza leak di seed/skill NPC. Nessuna rigenerazione al tick o load. Dipendenze MEC-003/004/006/007; non introdurre codice prima delle approvazioni pertinenti. Queste sono strutture target, non descrizione del codice presente. Non cambia lo stack.
