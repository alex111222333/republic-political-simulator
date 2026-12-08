# REPUBLIC — istruzioni per sviluppatori e agenti AI

Prima di modificare codice o design, leggere docs/DESIGN_PRINCIPLES.md, docs/PROJECT_STATE.md, docs/ROADMAP.md e i documenti pertinenti. GitHub è la fonte persistente; verificare il ramo corrente e il codice reale, non affidarsi alla memoria della chat.

## Regole
- Non alterare principi approvati o scope senza consenso esplicito del responsabile del progetto. Registrare decisioni in docs/DECISIONS.md. Distinguere proposte, implementazione e validazione.
- Motore puro separato da React Native; azioni validate dal motore, non soltanto dalla UI. Stesse regole per giocatore e AI. Nessun bonus arbitrario, XP, energia o pulsante gestionale inerte.
- Ogni indicatore deve avere unità, fonte, formula o evento causale; storico e dettaglio per indicatori importanti. Non presentare mockup o stime come dati reali.
- Conservare compatibilità delle funzionalità validate e pianificare migrazioni dei salvataggi.
- Sviluppare incrementi piccoli; prima specificare regole, poi implementare, testare e documentare. Non avviare build costose senza necessità; APK manuale via GitHub Actions.
- Non aggiungere dipendenze, servizi a pagamento o cambiare stack senza motivazione; non introdurre segreti nel repository.

## Definition of Done
Verificare principi, causalità, permessi, risorse, storico, comportamento AI pertinente, test normali e limite, regressioni, documentazione e playtest. Eseguire npm test e riportare esito reale; distinguere build riuscita da test su dispositivo. Aggiornare PROJECT_STATE, CHANGELOG e ROADMAP quando pertinente. Non dichiarare completato ciò che non è verificato.
