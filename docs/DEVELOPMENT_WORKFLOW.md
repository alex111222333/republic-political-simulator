# Development workflow — REPUBLIC

Decisione approvata dal responsabile l'8 dicembre 2026; riferimento D12 in DECISIONS.md.

## Branch
- main è l'unico ramo permanente, stabile e protetto; nessun develop permanente.
- Prima di iniziare, verificare branch, PR aperte e lavoro già integrato; riutilizzare il branch pertinente se ancora attivo, senza duplicare interventi.
- Creare branch temporanei dal main aggiornato per una singola meccanica o intervento.
- Prefissi: design/ (specifiche), feature/ (implementazione), fix/ (correzioni), refactor/ (ristrutturazioni), docs/ (documentazione), chore/ (infrastruttura), release/ (preparazione versione). Usare nomi descrittivi e ID MEC quando pertinente.

## Pull request e integrazione
1. Consultare AGENTS.md, principi, stato, roadmap e specifiche pertinenti.
2. Registrare e consolidare il design nel branch design; ottenere approvazione esplicita della revisione e registrare hash ed evidenza secondo il Design Approval Gate.
3. Integrare la PR di design in main solo dopo design-check e test riusciti. Verificare che l'approvazione sia sul base prima di aprire la distinta PR di implementazione.
4. Implementare in un branch temporaneo separato, aggiornando manifest, test e documentazione secondo il gate. Non modificare meccaniche non approvate.
5. Per ogni PR verificare diff, assenza di conflitti, aggiornamento rispetto a main, npm test e design-check; non aggirare protezioni o check. Documentare esiti effettivi e limiti. Integrare in main solo dopo i controlli richiesti.
6. Dopo il merge verificato, cancellare il branch temporaneo; non cancellare branch con lavoro non integrato. Conservare storia mediante commit e PR.
7. Usare tag per identificare versioni; non confondere tag, build e validazione. Build APK manuale quando necessaria e playtest prima di dichiarare validata una versione.

## Specifiche approvate
Lo stato corrente è esclusivamente in docs/mechanics/registry.json. La scheda sottoposta ad approvazione è uno snapshot: anche correzioni editoriali cambiano il digest integrale. Conservare il testo e l'hash approvati; per una rettifica del testo seguire il processo di autorizzazione esplicita della nuova revisione. Non alterare il checker per ignorare modifiche.

## UI/UX Fidelity Gate (D13)
Prima dello sviluppo UI verificare il riferimento approvato archiviato sul base; se assente, fermare la parte interessata. Prima del merge della PR runtime applicare integralmente [F01–F05](UI_UX_FIDELITY_GATE.md): confronto visivo e interattivo su runtime, evidenze per commit, review UI/UX e approvazione del responsabile. Solo PASS (o N/A motivato per PR senza impatto UI) consente merge, oltre ai controlli già richiesti. FAIL/NOT RUN bloccano integrazione; difformità sostanziali richiedono approvazione esplicita. Il gate è manuale e non implica un nuovo check Actions configurato. Playtest fisico dopo merge, distinto dalla review pre-merge.
