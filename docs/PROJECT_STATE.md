# Stato del progetto — 9 dicembre 2026
MEC-007 r3 proposed: cinque screenshot originari forniti dal responsabile diventano
il riferimento visivo della proposta. Ricostruzione navigabile in
docs/design/MEC-007-shell-r3.html; impronte dei riferimenti in docs/design/references/MEC-007/.
Nessuna approvazione formale completa, nuova meccanica o integrazione runtime.

Aggiornamento estetico MEC-007: r2 proposed, mockup corrente
docs/design/MEC-007-shell-r2.html; flusso conservato e veste gestionale rifinita
dopo feedback. Nessuna approvazione formale o integrazione nell'app.

Aggiornamento design 9 dicembre 2026: MEC-007 revisione grafica 1 proposed sul branch
design/MEC-007-navigation. [Specifica](mechanics/MEC-007-navigation.md),
[verbale e limiti](design/MEC-007-review.md), shell interattiva di sola presentazione
in docs/design/MEC-007-shell-r1.html. Nessuna integrazione nell'app, nuova meccanica,
approvazione o validazione UI. Revisione progressiva iniziata dalla navigazione.


Incremento 2 MEC-002: cataloghi completi (16 percorsi/30 professioni), scuola di base, validazione cronologica e professionale condivisa per giocatore/NPC e calcolo delle competenze da periodi validi. **47/47 test locali superati**, incluse le regressioni precedenti. [Contratto, prove e limiti](implementation/MEC-002-biography.md). MEC-002 resta implementing; non ancora presenti ricostruzione economica iniziale, generazione NPC completa o integrazione nell'app. Le note sui primi incrementi sottostanti descrivono lo stato precedente.

PR #6 e #7 integrate, rispettivamente commit 5c433be e f434b0d, dopo CI design-check riuscite (#30: 27 test; #32: 34 test). Push main #33 riuscito. [Prove MEC-002](implementation/MEC-002-increments.md) e [prove MEC-003](implementation/MEC-003-increments.md). La versione giocabile è ancora 0.0.2: nessun collegamento dei nuovi moduli all'app, nessun APK o playtest nuovo. Parti ancora da sviluppare: economia iniziale e generazione NPC MEC-002, preset/statuti/organi/fixture completa MEC-003. Restano inoltre bloccate dalle dipendenze proposed le relative autorizzazioni operative, persistenza su dispositivo e nuova navigazione.

Aggiornamento MEC-003 9 dicembre 2026: fondamenta dei registri organizzativi e query pure, dopo PR #6 MEC-002 integrata in main (commit 5c433be). 34/34 test locali passati. MEC-002 e MEC-003 restano implementing, non complete o validate; nessuna integrazione nell'app. [Copertura e limiti MEC-003](implementation/MEC-003-increments.md). La PR #5 di design risulta integrata nel main di partenza; la precedente nota che la indicava subordinata all'integrazione è storica.

Aggiornamento implementazione 9 dicembre 2026: primo incremento MEC-002 nel motore puro, ancora non collegato all'app. Identità e seed persistenti nello stato serializzabile, date UTC, primitive matematiche, tratti e ideologia; 27/27 test locali superati. Stato MEC-002 implementing, non completata né validata. Dettagli, prove e parti mancanti in [MEC-002-increments](implementation/MEC-002-increments.md). Le descrizioni precedenti seguono come fotografia della versione giocabile 0.0.2.

Versione 0.0.2, ramo main. Build Android #3 riuscita, test automatici superati, utente conferma funzionamento sul telefono. Build: https://github.com/alex111222333/republic-political-simulator/actions/runs/48113962552

## Implementato
Menu e configurazione, nuovo partito con 100 iscritti e capitale 5–25k, quattro partiti esistenti, incarichi disponibili predefiniti per partito, organigrammi con nomi semplici, calendario 1/7 giorni, tick giornalieri per tutti i partiti, entrate/uscite cumulative e arretrati, variazione iscritti ogni 30 giorni simulati. Visibilità finanze per segretario e tesoriere. APK autonomo, workflow manuale. Test vincoli iniziali, tick, immutabilità e calendario.

## Limiti e debito tecnico
Economia nazionale e competenze statiche; nessuna AI decisionale completa, attività, storico transazioni, sedi individuali, personaggi con ID, nomine dinamiche, elezioni, salvataggi o cinque tab. Disponibilità ruoli fissa. Formule finanziarie illustrative: quote annuali pro rata arrotondate, costi giornalieri, crescita iscritti semplificata; non rappresentano contabilità definitiva. Possibile ripetizione nomi NPC. Validare input e migrare verso comandi con permessi reali. Non scambiare organigrammi semplici per personaggi simulati. README contiene descrizioni storiche della v0.0.1.

## Prossimo passo
v0.0.3 secondo ROADMAP e UI_UX_GUIDELINES. Prima leggere AGENTS e principi. Nessuna modifica di gameplay prevista nello sprint documentazione. Build manuale soltanto quando utile; artefatti scadono dopo 7 giorni. Non promettere aggiornamenti automatici senza configurazione.

## Design Approval Gate
Registro docs/mechanics con otto meccaniche (due approvate, sei proposte al momento dell'allineamento MEC-003), template e processo di approvazione
esplicita per revisione. Prima della v0.0.3 completare e approvare le specifiche pertinenti sul base;
la roadmap non autorizza da sola implementazione. Workflow design-check e test del controllo aggiunti
allo sprint infrastruttura. Nessuna modifica a gameplay, versione o APK v0.0.2.
Repository pubblica e protezione main attiva: PR obbligatorie e design-check required per tutti, incluso amministratori; ramo aggiornato, force push e cancellazione non consentiti. Verifica UI salvata e API in DESIGN_GATE_STATUS.md. Test locali e CI 20/20 superati; implementazione nella PR #1.

## Design v0.0.3 — MEC-002
MEC-002 Personaggi persistenti: design approvato (revisione 10 con rettifica formale), PR #2 integrata in main, design-check superato. [Specifica](mechanics/MEC-002-characters.md) e [registro autorevole](mechanics/registry.json). Nessuna implementazione, test della meccanica o playtest ancora eseguiti. MEC-003 è ora approvata; le dipendenze operative restano da approvare; rispettare le dipendenze MEC-003/004/006/007 prima delle relative funzionalità. Versione giocabile invariata 0.0.2.

## Design MEC-003 — 9 dicembre 2026
Revisione 6 approvata esplicitamente; [specifica](mechanics/MEC-003-organization.md) e [registro](mechanics/registry.json). PR #5 di solo design, integrazione subordinata ai controlli obbligatori. 53 decisioni condivise, organigramma, statuti, mandati, nomine dirette, rifiuto e reggenza limitata. MEC-008 proposed per v0.0.4. Nessuna implementazione, test della meccanica o playtest attestati; versione 0.0.2 invariata.
