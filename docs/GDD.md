# REPUBLIC — Game Design Document
Documento vivo, sintesi delle decisioni progettuali fino all'8 dicembre 2026. Non è un elenco di funzionalità già implementate. Per le regole dettagliate e lo stato delle approvazioni consultare le schede MEC e il [registro autorevole](mechanics/registry.json).

## Visione
Gestionale politico sandbox single player per smartphone. Italia come scenario iniziale proposto, geografia reale e partiti/personaggi fittizi. Reference: Rival Regions (territorio), Football Manager (organizzazione e carriera), Democracy 4 (interdipendenze), Victoria 3 (società/economia), Lawgivers II (istituzioni). Identità propria: facile da navigare, difficile da padroneggiare.

## Core loop
Analizzare dati → pianificare risorse e agenda → avviare o delegare attività → avanzare il tempo → osservare risultati e cause → adattare strategia. Mondo autonomo anche senza intervento. Nessun obbligo di seguire una sequenza.

## Inizio partita
Creare un personaggio e scegliere partito esistente o fondarne uno. Nuovo partito: nome, territorio, programma, statuto e capitale limitato; ruolo iniziale a scelta tra quelli previsti, altre cariche assegnate a NPC. Partito esistente: eredita struttura, finanze, dirigenti e problemi; scelta tra posizioni disponibili e iscrizione ordinaria. Parametri v0.0.2: 5.000–25.000 euro, 100 fondatori, nessuna sede o seggio. Valori di bilanciamento provvisori. Modalità sandbox libera per test proposta, non implementata.

## Personaggi persistenti — design approvato
[MEC-002](mechanics/MEC-002-characters.md), revisione 10 rettificata, approvata nella PR #2 per v0.0.3: identità immutabile, età iniziale 18–65, creazione tramite biografia guidata o avanzata, 16 percorsi formativi, 30 profili professionali, dieci competenze derivanti dalla pratica e variabilità riproducibile, dieci tratti configurabili senza budget di punti, sette assi ideologici indipendenti dal partito. NPC generati con le stesse regole; profili con informazioni autorizzate e stime basate sulla biografia nota. Liquidità e debiti iniziali ricostruiti separatamente dai fondi del partito. Nessuna carica o consenso automatico dalle competenze. Identità e mondo persistono; economia personale dinamica, relazioni, reputazione, apprendimento, mortalità e successione richiedono specifiche future. Dopo il decesso, direzione concordata: continuare nello stesso mondo con un personaggio esistente vivo e giocabile. Non ancora implementato.

## Carriera
Personaggio persistente distinto dal partito. Competenze, relazioni, reputazione, ambizioni, esperienza, patrimonio e agenda. Incarichi tramite nomina, voto degli organi, elezioni interne e congressi, secondo statuto. Correnti autonome, rivalità, scissioni, fusioni. Cariche cumulabili se compatibili. Perdere la segreteria non implica perdere un mandato istituzionale.

## Sistemi
Partiti con contabilità, sedi, personale, attività, iscritti, programma e governance. Territori con economia, popolazione, amministrazione e storico elettorale. Elezioni locali, regionali e nazionali, candidature e seggi secondo regole dello scenario. Parlamento con proposte, emendamenti, votazioni, coalizioni e fiducia. Governo con ministeri, bilancio e iter legislativo; potere mai illimitato. Economia settoriale, demografia aggregata, politica internazionale in fasi successive.

## Interfaccia e informazione
Dashboard pubblica disponibile da subito; strumenti di governo e informazioni riservate soltanto per cariche autorizzate. Cinque sezioni principali, dettagli e storico consultabili. Vedere UI_UX_GUIDELINES.md.
## Scope
Prima rendere coinvolgente la vita interna di un partito; poi elezioni e Stato. Vedere ROADMAP.md e GAMEPLAY_SYSTEMS.md.
