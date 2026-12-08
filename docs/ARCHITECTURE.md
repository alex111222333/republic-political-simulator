# Architettura tecnica
Attuale: React Native 0.81.5, React 19.1, Expo SDK 54, JavaScript. Android/iOS target, solo Android validato. Node per test. Migrazione TypeScript futura, non obbligatoria ora.

## Struttura attuale
index.js registra app; App.js UI e stato; src/simulation/world.mjs motore puro (createWorld, advanceWorld, availableRoles, canViewFinances, gameDate); career.js regole precedenti; tests/world.test.mjs test Node. package.json e app.json configurazione; .github/workflows/android.yml build manuale Gradle.

## Target
Separare presentazione, modelli e sistemi puri. Stato serializzabile, ID stabili per personaggi/partiti/sedi/incarichi, comandi validati e risultati espliciti. Tick deterministici dove possibile, casualità riproducibile con seed se introdotta. UI legge selector e invoca comandi; nessuna duplicazione di regole nei componenti. AI usa gli stessi comandi. Ledger e storico derivati da eventi o snapshot riconciliabili, con granularità e limiti di memoria dichiarati. Salvataggi locali versionati con migrazioni, atomicità e gestione errori; tecnologia da scegliere compatibile Expo. Evitare dipendenze inutili.

## Verifica e distribuzione
npm ci; npm test; build Android manuale via GitHub Actions su main; scaricare artefatto e installare APK. Non confondere test unitari, compilazione e playtest. Testare permessi nel motore, bilanci, casi limite, avanzamento cumulativo, persistenza e regressioni. Nessun nuovo servizio a pagamento senza consenso. Cache Gradle e cancellazione build duplicate sono miglioramenti proposti, non configurati.
