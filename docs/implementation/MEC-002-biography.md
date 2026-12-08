# MEC-002 — incremento 2: cataloghi e biografia

Base verificato: main `0967de40380a27c52a3b2a68320de0ee396f6079`, 2026-12-09.
Specifica: revisione 10 rettificata, SHA-256 `1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982` già approvato sul base. Snapshot, approvazione e checker invariati. MEC-002 resta implementing: questo incremento copre cataloghi e validazione cronologica/professionale, non tutti i criteri della meccanica.

## Regole implementate

- Cataloghi offline immutabili: tutti i 16 percorsi, le 30 professioni, matrici nell'ordine delle dieci skill, durate, redditi mensili base in centesimi e orari della tabella approvata. Valori di scenario, non osservazioni salariali o norme professionali italiane. Default di qualità/orario e qualificazioni dalla sezione finale rev.10.
- Ricostruzione esplicita della scuola di base a 11–14 anni; diploma opzionale scelto dal chiamante a 14–19. A 18 anni il diploma è ancora incompleto, tagliato alla data scenario. Nessuna aggiunta silenziosa a una biografia esistente.
- Validazione pura condivisa per input giocatore/NPC, collegata a characterId/catalogVersion. Periodi ISO semiaperti, fine entro createdAt, formazione da 11 anni e lavoro/politica/preparazione da 18. Nessuna lettura del clock, nessuna generazione casuale o modifica del seed.
- Somma delle ore per ogni segmento temporale <=70, controllo di due impieghi full-time sovrapposti, ID univoci e duplicati esatti della stessa pratica. Studente solo stato a zero ore, coperto da formazione effettiva; disoccupazione e inattività non generano pratica. Più impieghi part-time diversi restano ammessi entro il limite.
- Scuola, titoli completati, durata, corsi 3–12 mesi, autonoma da 1 mese, magistrale/master/dottorato e qualificazioni. Un titolo incompleto contribuisce pratica, ma non soddisfa prerequisiti; un titolo conseguito dopo l'inizio di un lavoro non lo autorizza retroattivamente. Medico/infermiere qualificati contestualmente al titolo, senza periodo aggiuntivo fittizio.
- Prerequisiti per tutte le 30 professioni e alternative previste dalla specifica. Esperienza rilevante solo precedente alla data richiesta, pro-rata orario, unione degli intervalli con frazione totale massima 1. Nessuna autoqualificazione dal lavoro da iniziare. Attività preparatorie esplicite, senza reddito o titolo implicito.
- Storia politica confrontata con un contesto scenario esplicito: organizzazione, date e ruolo devono esistere. In assenza di storia verificabile, solo attivismo generico senza carica attribuita. Nessun Appointment o Membership corrente creato dalla biografia.
- Calcolo E_s da periodi validati, con durata /365.2425, Q e ore, pertinenza /100. Collegamento a `initialSkills` già presente, stesso seed; contributi distinti per periodId e risultati interni a due decimali. Nessun apprendimento/decadimento durante la partita, reputazione o bonus.

## Contratto tecnico

`character-catalogs.mjs` esporta oggetti profondamente congelati, con ID testuali stabili e catalogVersion `mec002-r10`. Nessuna dipendenza aggiunta. Matrici/redditi/orari verificati dai test direttamente contro lo snapshot approvato; il test non lo riscrive.

`baseEducationBiography(character,diplomaId|null)` restituisce una nuova biografia. Il chiamante conserva il risultato: non richiamarlo per sovrascrivere un profilo manuale o al tick/load.

`validateBiography(character,biography,{organizations})` restituisce `{ok,errors,biography?}`. Gli errori hanno code e periodId, talvolta intervallo/ID correlato; un risultato invalido non espone una biografia parzialmente accettata. Nessun dato esplicito viene corretto. La validità qui è **cronologica e professionale**, non economica, statutaria o autorizzativa.

Biografia: `{characterId,catalogVersion,periods}`. Campi comuni: periodId, category, startDate, endDate, hoursPerWeek opzionale (default approvato), published opzionale (false). Campi estranei e valori non finiti respinti. Categories:

| Categoria | Campi specifici |
|---|---|
| education | educationId, stage, completed; plannedMonths per course/selfStudy; qualificationFor per qualification |
| work | professionId (student/unemployed sono stati a zero ore) |
| political | practiceId, organizationId e historicalRoleId nullable, activityType general/union |
| preparation | educationId, practiceType selfPractice/research, ore sempre esplicite |
| inactivity | nessun campo aggiuntivo, zero ore |

Stages: core, mastersDegree, master, doctorate, course, selfStudy, qualification. Le specializzazioni riusano la materia e la matrice del catalogo. Non si introduce un catalogo di compatibilità fra materie diverse: l'attuale percorso di specializzazione è nella stessa materia. Formazione professionale tecnica -> engineering, sociale -> sociology, stampa/designer -> communication, informatica -> computerScience/engineering; queste associazioni sono esplicite e ispezionabili nel codice. Per giornalismo il corso pertinente è communication.

Anni equivalenti: orario di riferimento della professione per lavoro, 20 per corso, 5 per autonoma, 40 per ricerca/pratica politica full-time, secondo i relativi orari del catalogo. I periodi sono tagliati alla data del prerequisito e la somma delle frazioni contemporanee è limitata a 1. I corsi incompleti possono offrire pratica effettiva, non qualifiche. Docente: qualifica nella materia di un titolo già completato. Preparazione selfPractice usa Q=0.50, ricerca Q=0.85; entrambe senza retribuzione.

Aritmetica delle durate: anni interi con anniversario 29 febbraio -> 1 marzo come approvato. Le altre durate in mesi usano lo stesso numero di giorno, limitato all'ultimo giorno del mese di destinazione. Gli anni equivalenti lavorativi usano invece giorni/365.2425: tre anni di calendario possono risultare leggermente inferiori a tre anni equivalenti; non viene aggiunta tolleranza arbitraria.

`biographyPractice` compone validazione e calcolo delle competenze con contributi causali, senza persistere o esporre profili. Tutti gli output sono dati interni; published non autorizza da solo un accesso. Proiezioni e comandi restano subordinati a MEC-004. Un round-trip JSON dei test non equivale a salvataggi su dispositivo MEC-006.

## Verifica effettiva e limiti

`npm test` locale: **47/47 superati**, inclusi i 34 precedenti. Tredici test nuovi, con casi positivi e negativi: tutte le righe dei cataloghi e tutte le professioni raggiungibili, diploma incompleto a 18 anni, date invalide/bisestili/fine mese, prerequisiti e titoli futuri, durata delle qualificazioni, part-time e cap dell'esperienza, sovrapposizioni e 70 ore, duplicati, storia politica non verificabile, input congelati, errore atomico, ordine dei periodi e round-trip deterministico, competenze da contributi pertinenti, assenza di doppio conteggio dello stato studente. Test locale con Node 26.13.1. Design-check e CI verificati nella PR prima dell'integrazione.

Runtime App/createWorld, calendario e finanze v0.0.2 invariati. Nessun cambiamento a statuti/permessi, nessuna UI o flusso di creazione, nessuna build APK o playtest. Non attestare la validazione della meccanica completa.

Prossimo incremento: ricostruzione economica iniziale con abitazioni, redditi storici, sostegni, prestiti e controllo delle coperture. Il validatore corrente non afferma che una biografia possa sostenersi economicamente. Seguono generatore NPC e integrazione nello scenario. Persistenza su dispositivo, viste autorizzate e navigazione richiedono le rispettive specifiche approvate.
