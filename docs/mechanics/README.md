# Registro delle meccaniche e Design Approval Gate

## Stato MEC-007 — approvazione revisione 7 — 2026-12-10

MEC-007 r7: approvazione formale registrata il 10 dicembre 2026 per lo snapshot `197cc7bcdf871bb6aa582d995cd11c75cfc7069c`, SHA-256 `4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8`. Registro approved sul branch della PR #20; merge e verifica sul base pendenti. QA-001/002/002-A aperti. R6 già implementata nella preview precedente; nessun runtime, test o playtest r7 attestato. Le diciture candidate nella scheda sono storiche e non vanno riscritte.


## Stato MEC-007 — approvazione revisione 6 preview — 2026-12-09
Registro autorevole: approved. Snapshot docs/mechanics/MEC-007-navigation.md al
commit cbb99ecc3c911c9da4efa447d26ac5b769a7c535, SHA-256 LF
a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2.
Autore/data/fonte e citazione integrale in DECISIONS.md; perimetro prima preview
con contratti G01/G02. Diciture proposed/approval null interne alla scheda sono
storiche: non riscriverle dopo l'approvazione né alterare hash/checker.
Approvazione del design, non implementazione o validazione. PR #9 da integrare
solo dopo controlli; stessa approvazione già sul base prima del codice distinto.


## Stato implementazione — 2026-12-09

MEC-002 e MEC-003 sono implementing dopo i primi incrementi nelle PR #6 e #7, integrate con test e design-check riusciti. Specifiche e approvazioni immutate. [Copertura MEC-002](../implementation/MEC-002-increments.md) e [copertura MEC-003](../implementation/MEC-003-increments.md) distinguono codice presente, prove e parti mancanti. Non completate né validate nel complesso; versione giocabile 0.0.2 invariata. Le note approved/non implementata sottostanti descrivono gli allineamenti storici precedenti agli incrementi; registry.json resta autorevole.


GitHub è la memoria condivisa. `registry.json` è il registro autorevole di ID e stati;
ogni ID ha una scheda `MEC-NNN-slug.md` basata su [MECHANIC_TEMPLATE.md](MECHANIC_TEMPLATE.md).
Gli ID sono univoci, progressivi e non si riutilizzano. Le sette schede iniziali erano proposte incomplete derivate dalla roadmap: lo stato corrente è esclusivamente nel registro. MEC-002 è stata approvata nella PR #2 (revisione 10 rettificata); le altre schede restano proposed al momento dell'allineamento. Le diciture storiche interne a una scheda non prevalgono sul registro e sull'hash approvato. Non modificare la scheda approvata per aggiornare un'etichetta: anche una modifica formale richiede tracciabilità e un hash autorizzato.
Le decisioni generali già approvate in DECISIONS rimangono valide.

## Stati

| Stato | Significato e prova richiesta |
|---|---|
| proposed | Discussione; nessun permesso di implementare |
| approved | Responsabile approva esplicitamente questa revisione completa |
| implementing | Sviluppo avviato dopo registrazione dell'approvazione |
| implemented | Codice presente; non implica test o validazione |
| tested | Esiti e riferimenti reali in testEvidence |
| validated | Anche validationEvidence con conferma umana/playtest pertinente |
| rejected | Proposta respinta; approval null |
| superseded | Scheda sostituita; indicare successore nella scheda, approval null |

Il percorso ordinario è proposed → approved → implementing → implemented → tested → validated.
Non avanzare uno stato per intenzione. Una revisione delle regole ritorna proposed con
approval null e richiede nuova approvazione; conservare motivazione e storia in DECISIONS/Git.
Rifiuti e sostituzioni non cancellano la storia.

## Registrazione e approvazione esplicita

1. Quando si apre una meccanica in una chat specializzata, creare subito ID e proposta su GitHub.
   Non aspettare l'implementazione. Una chat non viene osservata automaticamente da Actions:
   è l'assistente della conversazione a salvare; verificare commit e URL prima di dire registrata.
2. Completare regole, autorizzazioni, effetti sistemici, dipendenze, statistiche, principi,
   criteri di accettazione e piano test; chiedere al responsabile approvazione della revisione precisa.
   Apprezzamento, esempi, roadmap e silenzio non sono approvazioni dettagliate.
3. Solo dopo un sì esplicito, registrare `approval` con `by`, `date` ISO, `source` (URL messaggio,
   commento o riferimento chat/messaggio recuperabile), `quote` con il testo reale e `specSha256`.
   Calcolare hash UTF-8 normalizzando CRLF a LF:
   `node --input-type=module -e "import {readFileSync} from 'node:fs'; import {digest} from './scripts/design-check.mjs'; console.log(digest(readFileSync(process.argv[1],'utf8')))" docs/mechanics/MEC-NNN-slug.md`
4. Salvare subito approvazione e decisione su GitHub, senza attendere una richiesta separata,
   e integrarle nel ramo base tramite una PR di solo design. Verificare che siano davvero sul base.
   Se il salvataggio fallisce, segnalarlo e fermare l'implementazione.
5. Aprire una PR separata di implementazione. Il gate rifiuta approvazione e codice nella stessa PR
   e rifiuta specifiche cambiate rispetto all'hash già approvato sul base.

Esempio struttura `approval` (valori da sostituire con evidenza vera, mai copiare come approvazione):

```json
{"by":"responsabile","date":"2026-12-08","source":"riferimento recuperabile","quote":"testo esplicito effettivo","specSha256":"hash SHA-256 della scheda approvata"}
```

## Tracciabilità di una PR di implementazione

Creare/aggiornare `.design/change.json` in ogni PR che cambia gioco o configurazione:

```json
{
  "version": 1,
  "mechanics": [{
    "id": "MEC-001",
    "files": ["src/simulation/offices.mjs"],
    "tests": ["tests/offices.test.mjs"],
    "docs": ["docs/PROJECT_STATE.md"]
  }]
}
```

Tutti i file di gioco modificati, eliminati o rinominati devono essere coperti; aggiungere più ID
quando necessario. `tests` e `docs` devono esistere ed essere cambiati nella PR. Il workflow esegue
`npm test` senza installazioni o build APK. Non considera un file test come prova del suo contenuto:
revisione umana e criteri di accettazione restano necessari. Anche fix/refactor di gameplay richiedono
un ID approvato; per il codice storico v0.0.2 creare prima una specifica del comportamento da preservare,
senza inventare un'approvazione retroattiva. Documentazione, test, script e infrastruttura CI sono esclusi
dal requisito di meccanica, ma restano soggetti a revisione e test. Percorsi nuovi e configurazioni
sono coperti per default. Non spostare logica di gioco nei percorsi esclusi per aggirare il gate.

## Esecuzione e limiti

`npm test` include regressioni positive e negative del gate e i test della simulazione.
Per il confronto locale: impostare `DESIGN_BASE` e `DESIGN_HEAD` a SHA completi disponibili in Git,
poi eseguire `node scripts/design-check.mjs` dal checkout del head.
Il workflow gira su tutte le PR e sui push main, senza filtri path che lascino check in attesa.
Il job stabile da rendere obbligatorio è **design-check**. I push rilevano violazioni dopo il push;
solo la protezione del ramo e le PR possono bloccare l'integrazione prima che avvenga.

Il controllo verifica struttura, presenza di prove e hash, non autentica l'approvazione umana,
non comprende il gameplay e non garantisce qualità o copertura dei test. Alterazioni del checker,
workflow, test o prove richiedono particolare revisione. Non usare pull_request_target per eseguire
codice di una PR con privilegi; il workflow usa soltanto contents: read e nessun segreto.
Stato effettivo di protezione e operazioni amministrative: [DESIGN_GATE_STATUS.md](../DESIGN_GATE_STATUS.md).

## Stato corrente MEC-002 — chiarimento del 2026-12-08

**MEC-002 — Personaggi persistenti: approved (revisione 10 rettificata, PR #2).** [Registro autorevole](registry.json) · [Snapshot approvato](MEC-002-characters.md).

Le diciture «Stato: proposed», «registry.approval resta null», «Registry proposed, approval null» e «nessuna implementazione autorizzata oggi» nella scheda descrivono il momento della candidatura, non lo stato corrente. Le chiusure tecniche della revisione 10 sono state approvate con l'evidenza registrata in DECISIONS.md e nel registro. Restano validi scope, criteri, dipendenze e limiti della specifica; nessuna implementazione o validazione è attestata. Il digest integrale approvato rimane 1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982. La scheda non viene riscritta per non invalidare il digest; questa nota è esterna allo snapshot e non costituisce una nuova approvazione.

## Stato MEC-003 — 2026-12-09
MEC-003 revisione 6: approved nel registro, evidenza in DECISIONS.md, snapshot immutato. Le diciture proposed/candidate nella scheda descrivono il momento della candidatura. MEC-008 resta proposed (target v0.0.4); approvata solo la pianificazione, non le regole dettagliate della nuova meccanica. Nessuna implementazione o validazione attestata.

## Stato MEC-004 — 2026-12-09 — approvazione revisione 12 preview
Registro autorevole: approved, per la specifica completa del solo incremento preview.
Snapshot [MEC-004](MEC-004-permissions.md) al commit
410dc423414732b8177f855535f51231edeaf903, SHA-256 LF
adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
Evidenza e citazione reale in DECISIONS.md; fonte chat/turn/messaggio recuperati.
Le diciture proposed/candidata/approval null interne allo snapshot fotografano
la candidatura; non riscriverle dopo l'approvazione né alterare hash/checker.
Nessuna implementazione o test della meccanica/playtest attestati.
Sedi/spese/ledger/C1/archivi successori/deleghe restano moduli futuri, non autorizzati
da questa approvazione. Anche gli eventuali stati successivi MEC-004 dovranno
riferirsi al perimetro effettivamente approvato, non all'intera futura v0.0.3.

## Relazione con UI/UX Fidelity Gate (D13)
Ogni PR runtime con impatto UI rispetta anche [UI/UX Fidelity Gate](../UI_UX_FIDELITY_GATE.md), con riferimento approvato sul base e prove di fedeltà prima del merge. D13 non sostituisce approvazioni MEC, manifest o design-check; nessun hash approvato cambia per questa decisione di processo.
