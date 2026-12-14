# Roadmap

MEC-007 r7 / QA-001-A: [allineamento del Date Picker](implementation/MEC-007-date-picker-fidelity.md) in review. Dopo confronto sul runtime mobile e approvazione UI/UX, integrare la correzione e riprendere il playtest della issue #17.

D13/F01 — MEC-007 r7 Date Picker: riferimento interattivo confermato dal responsabile e archiviato in [date-picker-r7.md](design/references/MEC-007/date-picker-r7.md) (commit 420b14c375c021c9035d0ebf06ee7eabb0002f50). Riferimento comportamentale approvato; trasposizione HTML non equivale al popup originale pixel-perfect. Correzione runtime e verifica di fedeltà pendenti; nessuna modifica alle regole o agli hash MEC.

D13: adottare [UI/UX Fidelity Gate](UI_UX_FIDELITY_GATE.md) in tutte le successive PR con impatto UI; primo caso di applicazione: allineamento del selettore date r7 al riferimento approvato, da recuperare/confermare e verificare. Nessuna nuova milestone o meccanica.

MEC-007 r7: Character Creator in review di implementazione. Regole della simulazione e perimetro di sessione della prima preview preservati. La verifica su Android segue l’approvazione della PR runtime, il merge e la CI. [Copertura](implementation/MEC-007-character-creator-r7.md).

MEC-007 r7: approvazione formale registrata il 10 dicembre 2026 per lo snapshot `197cc7bcdf871bb6aa582d995cd11c75cfc7069c`, SHA-256 `4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8`. Registro approved sul branch della PR #20; merge e verifica sul base pendenti. QA-001/002/002-A aperti. R6 già implementata nella preview precedente; nessun runtime, test o playtest r7 attestato. Le diciture candidate nella scheda sono storiche e non vanno riscritte.


Prima preview MEC-007 r6 collegata in Expo nella PR di implementazione della issue #17. Verifiche automatiche dei contratti e delle regressioni completate in locale. Dopo merge e CI verde seguono build manuale e playtest su telefono. [Copertura](implementation/MEC-007-preview-app.md).

MEC-007 r6 prima preview: design approvato formalmente, snapshot e hash registrati.
Comprende scelte 1A/2A/3A e contratti G01/G02, non sviluppo completato o v0.0.3 validata.
Prima della PR runtime integrare PR #9 design e verificare lo stesso snapshot sul base.
Persistenza, ledger, gestione sedi e comandi manuali restano fuori da questa preview.


MEC-007 r6: chiusura progettuale candidata G01/G02 e piano di verifica dei
payload, invarianti e casi limite. Prima preview secondo 1A/2A/3A; revisione formale
poi PR codice distinta. Nessuna milestone avanzata o persistenza anticipata.


MEC-007: confermate le scelte 1A/2A/3A della prima preview (riepilogo espandibile,
sole viste esistenti, sessione senza persistenza). MEC-006 resta incremento separato;
nessuna milestone completata o modifica ai criteri finali v0.0.3. G01/G02 da definire.

MEC-007 r4: proposta P1 per la prima preview, consultazione e comandi limitati al
motore MEC-004 r12 attuale. Setup/calendario/profili/organigramma/statuto/finanze
nazionali ed eventi autorizzati; sessione senza persistenza proposta, non approvata.
Riepilogo pre-conferma e contesto pubblico minimo da chiudere. Sedi/ledger/save e
procedure manuali restano incrementi successivi, criteri finali v0.0.3 invariati.
[Confronto e criteri](design/MEC-007-preview-scope.md). Nessuna milestone avanzata.

Design 2026-12-09: MEC-007 r1 proposta grafica completa come base di discussione;
primo mockup shell di navigazione, poi revisione progressiva delle singole schermate.
Nessuna milestone completata né implementazione autorizzata. [Verbale](design/MEC-007-review.md).

MEC-004 incremento 1: confine del motore preview r12 con setup, proiezioni, calendario e risposta alla propria offerta. 74 test locali superati. Seguono integrazione UI, persistenza e verifica della versione giocabile, dopo le approvazioni pertinenti. [Copertura](implementation/MEC-004-preview-permissions.md).

MEC-003 incremento 3: scadenze, successione e reggenza nel motore puro. 68 test locali superati. Segue MEC-004 revision 12 per la sola preview. [Copertura](implementation/MEC-003-regency-calendar.md).

MEC-003 incremento 2: scenario organizzativo, preset e organi, 64 test locali superati. Prossimo incremento: scadenze e reggenza, in preparazione del motore autorizzativo MEC-004 preview. [Copertura](implementation/MEC-003-initial-organization.md).

MEC-002 incremento 4: generazione NPC e roster iniziale nel motore puro, con 59 test locali superati. Segue lo scenario organizzativo MEC-003. [Copertura](implementation/MEC-002-npc-generation.md).

MEC-002 incremento 3: ricostruzione finanziaria personale iniziale implementata nel motore puro, 55 test locali superati. Prossimo incremento: generazione NPC con validatori biografico ed economico condivisi. [Copertura](implementation/MEC-002-initial-economy.md).

MEC-002 incremento 2, 2026-12-09: cataloghi, scuola e validazione biografica cronologica/professionale implementati nel motore puro, con contributi alle competenze. 47 test locali passati; [copertura e limiti](implementation/MEC-002-biography.md). Prossimo incremento: economia biografica iniziale, poi generazione NPC. v0.0.3 ancora in sviluppo, nessun playtest nuovo o completamento dichiarato.

Incremento MEC-003 2026-12-09: registri e query organizzative di base, 34 test locali passati; scenario completo, statuti e procedure ancora da implementare. Stato implementing. [Dettagli e dipendenze](implementation/MEC-003-increments.md). v0.0.3 non completata né validata.

Avanzamento 2026-12-09: avviato il primo incremento MEC-002 (identità, date e primitive deterministiche); non ancora integrato nella versione giocabile. Restano cataloghi/biografie/economia iniziale e le funzionalità soggette alle dipendenze proposed MEC-004/006/007. Nessuna milestone dichiarata completata. [Copertura e limiti](implementation/MEC-002-increments.md).

Versioni incrementali, non scadenze. Lo stato reale è in PROJECT_STATE.md.

| Versione | Obiettivo | Stato |
|---|---|---|
| 0.0.1 | Menu, nuova partita, incarico, calendario | Validata in Expo |
| 0.0.2 | Motore puro, partiti, budget, organigrammi, finanze base | APK Android e playtest validati |
| Docs | Memoria permanente, principi e regole AI | Completato |
| Design Gate | Registro MEC, approvazione esplicita, CI e tracciabilità PR | Implementato; protezione main e design-check obbligatorio verificati |
| 0.0.3 | Party Management Update | Prossima |
| 0.0.4 | Attività operative, agenda, delega, relazioni | Pianificata |
| 0.0.5 | Carriera, nomine, congressi, elezioni interne | Pianificata |
| 0.1.0 | Alpha della vita interna del partito | Target |
| Successive | Territori, elezioni pubbliche, Parlamento, coalizioni, governo, economia avanzata, diplomazia | Future |

## v0.0.3 criteri di accettazione
Prima dello sviluppo: completare e approvare le specifiche MEC-001–MEC-007 pertinenti, separando
approvazione del design e PR di implementazione secondo docs/mechanics/README.md. Lo stato di ciascuna scheda è nel [registro autorevole](mechanics/registry.json); nessuna promozione automatica derivata dalla pianificazione.
Cinque tab funzionanti e calendario persistente; profili e organigramma con ID; azioni sede e costi effettivi, permessi validati nel motore; contabilità e storico reale, salvataggi locali con caricamento. Economia nazionale dichiarata dimostrativa. Preservare comportamenti validati, aggiungere test e documentare limiti. Se necessario dividere in incrementi senza introdurre pulsanti finti. Compilare su richiesta e playtest prima di dichiarare validata.

## Avanzamento design v0.0.3
MEC-002 [Personaggi persistenti](mechanics/MEC-002-characters.md): approved, PR #2 integrata in main; non implementata. Comprende identità, biografia, competenze iniziali, personalità, ideologia, patrimonio iniziale, profili e persistenza. MEC-003 approved (revisione 6); MEC-001 e MEC-004–007 proposed al momento di questo aggiornamento. Relazioni e AI operativa, apprendimento dinamico, economia personale operativa, pensionamento e successione restano future, da specificare e approvare separatamente. Nessuna modifica alle milestone o alle priorità già concordate.

## Pianificazione approvata — nomine e conseguenze del rifiuto
- v0.0.3: MEC-003, offerte, accettazione/rifiuto/scadenza, storico organizzativo; nomine e revoche dirette autorizzate anticipate rispetto alla v0.0.5 con MEC-003 approvata; implementazione dopo integrazione e approvazione delle dipendenze pertinenti.
- v0.0.4: [MEC-008](mechanics/MEC-008-political-interactions.md), memoria, motivazioni e reazioni relazionali contestuali, dipendenti da agenda e conoscenza; proposed.
- v0.0.5: integrazione delle interazioni conosciute nelle future nomine, rivalità e candidature; specifiche da approvare.
Pianificazione approvata, non implementazione né approvazione automatica di MEC-008. Nessuna penalità fissa per rifiuto.

## Proposta preview intermedia — MEC-004 r1, 2026-12-09
Da discutere, senza sostituire i criteri v0.0.3: creazione personaggio/NPC,
organigramma e profili consultabili con permessi reali, nuova UI previa approvazione
MEC-007, calendario e lettura finanziaria nazionale preservati.
Nomine/revoche e altre procedure MEC-003 rimangono nello scope v0.0.3 completa;
matrice di autorità da chiudere. Sedi/ledger/save richiedono MEC pertinenti.
Deleghe dinamiche restano pianificate v0.0.4; reggenza statutaria distinta.
[Proposta e dipendenze](mechanics/MEC-004-permissions.md). Nessuna milestone avanzata.

## Direzione preview confermata — MEC-004 C2, 2026-12-09
Prima preview APK centrata su creazione, profili, organigramma consultabile e nuova UI.
Nomine dirette, revoche e dimissioni manuali nello stesso scope v0.0.3 ma in un
incremento successivo alla preview. Specifiche pertinenti, integrazione e test restano
prerequisiti; non è approvazione formale della MEC-004 completa o completamento milestone.
C1 richiede revisione separata MEC-003 per il passaggio fra incarichi incompatibili;
nessuna modifica alla revisione già approvata e nessuna implementazione avviata qui.

## Preview — precisazioni E1/E2/E3 confermate, 2026-12-09
Statuto pubblico; reggente con sole viste organizzative pubbliche previste, senza
nuovi documenti interni. Già nella preview scadenze e successione/reggenza automatiche
MEC-003 con consenso obbligatorio (risposta propria offerta per giocatore, policy NPC).
Nomine, revoche e dimissioni manuali ordinarie nell'incremento successivo v0.0.3.
Direzione MEC-004, non approvazione completa, implementazione o milestone validata.

## Prima revisione formale MEC-004 — scelta G1 A, 2026-12-09
Preparare la revisione completa limitata alla preview: autorizzatore, creazione,
profili/organigramma/statuto, lettura finanziaria nazionale esistente, calendario,
scadenze e reggenza con consenso. La candidata r12 non è ancora approvata.
Comandi manuali di carriera, C1, sedi/spese/ledger, archivi successori e deleghe
restano negli incrementi futuri con specifiche/revisioni approvate pertinenti.
La scelta non dichiara completa la milestone v0.0.3 né rimuove i requisiti finali.

## MEC-004 — revisione 12 preview approvata, 2026-12-09
Approvazione esplicita registrata per il perimetro preview scelto con G1 A.
Specifica e hash invariati; registro approved. Prima del codice verificare
integrazione della PR design #11 sul base e dipendenze pertinenti.
Sedi/nuove spese/ledger/C1/archivi successori/deleghe rimangono incrementi futuri;
MEC-007/MEC-006 non approvate implicitamente. Nessun completamento v0.0.3 attestato.
