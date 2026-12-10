# MEC-007 r7 — Character Creator

Implementazione sul ramo temporaneo dedicato. Base GitHub `da700f64bbaef7c97b08c1c6b23ac1a31edf12ab` dopo il merge della PR #20. Approvazione e SHA-256 `4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8` coincidono con lo snapshot `197cc7bcdf871bb6aa582d995cd11c75cfc7069c`. MEC-007 è implementing. La [issue #17](https://github.com/alex111222333/republic-political-simulator/issues/17) rimane aperta.

## Comportamento

- Identità, biografia e prestiti usano selettori di date civili con visualizzazione italiana e valori ISO per il motore. I selettori rispettano età, categoria, data scenario e giorni realmente esistenti.
- Il percorso guidato espone scuola, impiego e abitazione. L’editor avanzato usa la stessa bozza e conserva campi e periodi alla chiusura. Gli importi di sostegno, capitale e rate usano euro in input e centesimi interi nel dominio.
- La personalità ha dieci slider e input numerici esatti. I sette orientamenti mantengono segni, ordine e priorità approvati, con descrizioni di presentazione. Il riepilogo porta direttamente al passo da modificare e mostra fonti leggibili e annualità espandibili. La tracciabilità fuori dal setup rimane disponibile.
- Il confine del setup proietta la diagnostica esistente senza cambiare i validatori di biografia, economia, identità o i permessi. La conferma rivalida la bozza e l’ingresso con i cataloghi e i controlli del motore. Le eccezioni inattese restano distinguibili dai normali rifiuti. Il coordinatore mantiene lo stato della sessione fuori dalle viste.
- Dopo il cambio di nascita il motore ricostruisce la scuola. I periodi di lavoro e le voci economiche esplicite restano intatti. La UI propone il riallineamento della sola abitazione predefinita non modificata e attende l’azione del giocatore.

## Evidenze e limiti

| Criterio r7 | Verifica |
|---|---|
| AC1, AC8 | Test sui limiti 18/65, bisestili, date pre-18 ed economia alla data esatta del diciottesimo compleanno. Esecuzione del caso date in fusi UTC, Los Angeles e Kiritimati. |
| AC2, AC9 | Caso controllato di QA-002 e input negativi verificati automaticamente. QA-002-A riprodotto in entrambe le direzioni, isolando la copertura abitativa dopo il riallineamento del lavoro. Verificata anche la sovrapposizione abitativa. Gli input completi dei tentativi iniziali di QA-002 restano sconosciuti. |
| AC3, AC4, AC11 | Test su conversione esatta, dati biografici, frazioni, poli, estremi e priorità. Prova di interazione React con controlli nativi simulati per chiusura e riapertura dell’avanzato, trascinamento e azione accessibile del cursore. |
| AC5, AC6, AC10, AC12 | Test di coerenza G01, rifiuto atomico, campi diagnostici, ingresso, doppia conferma, calendario e reggenza. Prova React dalla scelta della data all’ingresso, con modifica dal riepilogo e recupero dopo il cambio di nascita. Bundle JS Android esportato. |
| AC7 e parte dispositivo di AC12 | Layout, tastiera, touch, scorrimento e TalkBack da verificare su Android fisico, insieme alle regressioni UI. Nessun APK avviato. |

`npm test`: 89 test superati. `design-check`: verificato sul diff della PR. Il bundle JavaScript e la prova con controlli simulati sono verifiche distinte da build APK, installazione e playtest nativo.
