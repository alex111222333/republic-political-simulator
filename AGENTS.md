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

## Design Approval Gate obbligatorio
- Leggere anche docs/DECISIONS.md e docs/mechanics/README.md. Registrare ogni nuova meccanica in docs/mechanics/registry.json e nella relativa scheda MEC prima di implementarla, iniziando da proposed.
- Non interpretare discussione, roadmap o proposta come approvazione. Solo il responsabile può approvare esplicitamente una revisione completa; registrare autore, data, fonte recuperabile, citazione reale e hash della specifica. Salvare su GitHub subito dopo l'approvazione senza attendere altra richiesta; verificare commit e salvataggio riuscito.
- Prima di scrivere codice, verificare che la stessa revisione approvata sia già sul ramo base. Design e implementazione richiedono PR separate. Se manca approvazione o GitHub non è accessibile, sospendere implementazione e riportare il blocco.
- Per modifiche a gioco/configurazione aggiornare .design/change.json con ID, file, test e documentazione; seguire docs/mechanics/README.md. Aggiornare stati soltanto sulla base di risultati reali. Nuove regole invalidano l'approvazione precedente.
- Non aggirare il gate tramite percorsi esclusi o modifiche al checker. Non promuovere automaticamente proposte né attribuire approvazioni retroattive alla v0.0.2. Non dichiarare main protetto senza verifica amministrativa effettiva.

## Workflow dei branch obbligatorio
- Seguire docs/DEVELOPMENT_WORKFLOW.md (D12): main stabile e protetto, nessun develop permanente; verificare branch e PR esistenti prima di creare un branch temporaneo dedicato.
- PR separate per design e implementazione, test e design-check obbligatori; integrare solo dopo esito positivo e cancellare il branch dopo merge verificato. Tag per le versioni.
- Per lo stato corrente delle meccaniche consultare registry.json e docs/mechanics/README.md; le diciture storiche delle schede approvate non prevalgono sul registro. Non alterare hash o checker per correggerle.

## UI/UX Fidelity Gate obbligatorio (D13)
- Per qualsiasi intervento con impatto UI leggere docs/UI_UX_GUIDELINES.md e docs/UI_UX_FIDELITY_GATE.md. Prima del codice verificare riferimento approvato riproducibile, archiviato e versionato; se manca, bloccare la parte UI fino alla conferma del riferimento.
- Riprodurre layout, comportamento e stati approvati. Nessuna sostituzione arbitraria; difformità sostanziali richiedono approvazione esplicita e riferimento aggiornato. Non alterare regole o permessi.
- Prima del merge runtime, allegare confronto visivo e interattivo della UI realmente eseguita, ambiente, commit e risultati per criterio. Review UI/UX e approvazione del responsabile; FAIL/NOT RUN o prove mancanti bloccano merge. N/A motivato solo per PR senza impatto UI. Test automatici e design-check non sostituiscono il confronto. Playtest fisico separato prima della validazione.
