# UI/UX — direzione approvata
Mobile verticale, dark minimalista, software gestionale istituzionale. Densità informativa con gerarchia e dettagli progressivi.

## Palette
Background #0D1117; surface #161D26; border #34475C; accent #7797BA; testo #E8EDF2; secondario #8793A1; positivo #66B99A; negativo #CF8075. Colore mai unica indicazione di stato. Numeri leggibili, allineati e con unità.

## Navigazione
Barra inferiore persistente: Home (dashboard, agenda, notizie), Partito (dirigenti, sedi, statuto), Carriera (profilo, competenze, incarichi, relazioni), Finanze (saldo, transazioni, storico), Stato (economia, società, Parlamento). Calendario sempre visibile con avanzamento controllato. Profili dirigenti approfondibili. UI contestuale alla carica; consultazione pubblica anche senza incarico, gestione bloccata con motivo. Non moltiplicare tab principali: sottosezioni contestuali.

## Dati
Card compatte, tabelle, filtri, grafici con periodi reali, confronto territoriale e storico, dettaglio delle variazioni. Mostrare origine dei numeri e differenza tra dati pubblici, riservati, stime e dimostrativi. Nessun grafico inventato presentato come storico effettivo. Controlli attivi collegati a funzioni reali; placeholder chiaramente etichettati e non interattivi. Usare componenti riutilizzabili, safe area, scroll e target touch adeguati.

## Scope
Mockup delle cinque schermate approvato nella chat; implementazione prevista per v0.0.3. Valori, personaggi, notizie e grafici del mockup erano esempi, non dati reali. Analisi avanzata e CSV sono idee future.

## Profili e creazione — MEC-002 approvata
Riferimento vincolante: [MEC-002](mechanics/MEC-002-characters.md). Creazione in sei passaggi, identità, biografia guidata/avanzata, personalità, ideologia, riepilogo, ingresso in politica; validazione nel motore e messaggi per incompatibilità. Profili propri con valori effettivi, profili NPC con informazioni autorizzate e intervalli derivati dalla biografia divulgata o sconosciuti; distinguere stime e dati effettivi, non esporre campi privati. Origine delle competenze consultabile quando autorizzata. Condizioni economiche iniziali etichettate, nessun controllo operativo fittizio. Non aggiungere tab principali; integrazione navigazione dipende da MEC-007 e permessi da MEC-004. Direzione approvata; stato runtime nel PROJECT_STATE. I riferimenti UI approvati sono vincolanti per layout, componenti e comportamento; adattamenti responsive/accessibili ammessi senza alterarne l'uso, secondo D13.

## Fedeltà al design approvato
Lo [UI/UX Fidelity Gate](UI_UX_FIDELITY_GATE.md) è obbligatorio per ogni intervento UI. Archiviare mockup e stati/interazioni approvati prima del codice; riprodurre il riferimento, confrontare con UI realmente eseguita prima del merge e registrare prove. Non è richiesta uguaglianza pixel assoluta fra dispositivi, ma ogni divergenza sostanziale richiede consenso esplicito. Nessuna reinterpretazione autonoma dei controlli.
