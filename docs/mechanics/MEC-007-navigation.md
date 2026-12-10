# MEC-007 — Interfaccia a cinque sezioni

Revisione 7 — Character Creator e diagnostica della preview — 2026-12-10 — candidata, **proposed**, approval null.
Base r7: main 3526a8ebb2bf99ab23ac07ca0ebd9084e4f1c341. La r6 approvata resta conservata nello snapshot Git cbb99ecc3c911c9da4efa447d26ac5b769a7c535 (SHA-256 a9b8852d030b56cd87978b1e9cbd23e7ec908b04bd8ff54629702d13515d42b2). Le sezioni r6 seguenti restano normativa per la preview salvo le precisazioni r7 in fondo, che prevalgono limitatamente a Character Creator e diagnostica della propria bozza. I riferimenti storici a proposte/non implementazione descrivono il momento della r6; non sono un nuovo stato runtime. Nessuna estensione di gameplay o permessi. Registro del branch candidato proposed; main mantiene approvazione r6 fino al merge della distinta PR documentale.
Base motore verificata: `05b1d1816ab461fc310084b3cabbd405def290c0`.
La r6 governa il candidato della prima preview. Le sezioni grafiche r1/r2/r3 e la
visione completa delle cinque schermate restano riferimento estetico/storico o futuro;
in caso di differenza prevalgono inclusioni, esclusioni, contratti mancanti e criteri P1
riportati integralmente nelle sezioni finali. G01/G02 sono specificati come contratti
candidati; il responsabile può ora revisionare la scheda completa. Nessuna approvazione
formale attribuita e nessuna implementazione autorizzata qui.
Proposta da discutere progressivamente, non autorizza implementazione nell'app.
Palette, cinque tab e direzione dark restano vincolanti; dettagli aggiuntivi sono proposti.

## Scope
Design system, componenti, shell Home/Partito/Carriera/Finanze/Stato e calendario,
layout, grafici/tabelle, editor e profili MEC-002, riservatezza e smartphone.
Solo presentazione: nessun comando, formula politica, permesso, generatore o ledger nuovo.
Mockup interattivi come documenti di design separati da App.js, React Native e motore;
fixture dichiarate. Revisione progressiva: shell → Home → Partito → Carriera/profili →
creazione → Finanze → Stato. La versione giocabile resta 0.0.2.

## Rules
### Design system
Palette approvata: background #0D1117, surface #161D26, border #34475C,
accent #7797BA, testo #E8EDF2, secondario #8793A1, positivo #66B99A,
negativo #CF8075. Colore sempre accompagnato da testo o icona.
Nessun gradiente, gamification o decorazione che occupi spazio informativo.

| Famiglia | Token candidati alla revisione |
|---|---|
| Font | Sistema operativo, nessuna dipendenza; cifre tabulari dove supportate |
| Testo | Titolo 24/30 px, sezione 18/24, corpo 16/24, secondario 14/20, tab 12/16; scala di sistema rispettata |
| Peso | 400 corpo, 500 etichette, 600 titoli; niente maiuscolo su testo lungo |
| Spazio | 4/8/12/16/24/32 px; margine telefono 16, largo 24 |
| Superfici | Pannelli compatti, raggio 8 px, bordo 1 px, niente ombre decorative |
| Touch/focus | Area minima 48×48 dp; focus 2 px con offset, mai sola opacità |
| Icone | 20–24 px coerenti e label visibili per azioni importanti |
| Movimento | Facoltativo 120–180 ms, rispettare riduzione movimento |

### Riferimento visivo vincolante alla proposta r3
Il responsabile ha fornito cinque screenshot del prototipo originario con richiesta
«voglio che sia così la ui come nel protitipo che abbiamo fatto insieme».
Questi riferimenti prevalgono sulle interpretazioni estetiche r1/r2; provenienza e
hash sono registrati in docs/design/references/MEC-007/manifest.json. Gli originali
restano allegati alla chat: non sono pubblicati nel repository.
È una scelta esplicita di riferimento visivo, non l'approvazione formale dell'intera
specifica MEC-007 o delle regole/valori mostrati nelle immagini.

Ricostruzione navigabile corrente: docs/design/MEC-007-shell-r3.html.
Elementi da riprodurre: marchio REPUBLIC 28 px sobrio, sottotitolo semplice senza
tracciatura decorativa, calendario in fascia surface con data su due righe e +7G,
breadcrumb numerato, nessuna card-identità aggiuntiva in Home. Sfondo continuo,
card piene senza bordi visibili, raggio 8 px, gap 8 px, titoli 28 px, testo 14 px,
label 12–13 px, card numeriche 28 px, saldi 36 px. Contenitore largo fino a 736 px
per confrontare gli screenshot, fluido fino a 320 px; margine interno 16 px.
Selezione bottom tab con rettangolo blu pieno, icona sopra label; nessun indicatore
superiore r2. Cinque tab e sottosezioni locali con pill selezionata sobria.
L'estetica di r3 sostituisce le precedenti proposte di marchio tracciato, monogrammi
personali e sezioni con riga decorativa. Conservare il monogramma MP nella schermata
Partito e l'icona profilo nella schermata Carriera come nelle immagini.

Home: benvenuto/ruolo, quattro card (tesoreria/iscritti/consenso/sedi), agenda e notizia.
Partito: identità/tre indicatori, Dirigenti/Sedi/Statuto, card statutarie.
Carriera: identità, due riepiloghi, barre skill, incarichi, carriera istituzionale e righe finali.
Finanze: saldo prominente, periodi, grafico, entrate/uscite, transazioni e risultato.
Stato: identità nazionale, sottosezioni, grafico PIL, sei indicatori e gestione bloccata.
Tutti i contenuti del vecchio prototipo sono dimostrativi: grafici ricostruiti con
serie sintetiche dichiarate, non acquisiti da una partita. Filtri di periodo agiscono
soltanto sulla fixture. La serie finanziaria del riferimento inizia prima della
fondazione fittizia: non presentarla come storico effettivo del partito.
Mantenere una dicitura demo visibile e dettaglio delle limitazioni. Calendario,
notifiche/impostazioni e gestione non operativi, non fare scorrere il mondo.
L'anno di concept 0.0.3 nel sottotitolo non è versione giocabile attestata.

Separare rigorosamente forma e regole: consenso/notorietà/relazioni/attività/agenda
nelle immagini non approvano sistemi nuovi. Sette skill visibili riprendono soltanto
il vecchio esempio; il modello MEC-002 resta a dieci, da completare nel profilo
dettagliato. Nessun campo NPC privato o punteggio vero esposto.
Nel preset collegiale MEC-003 assegna l'elezione del segretario alla Direzione:
usare quel testo nella stessa card invece del Congresso del vecchio screenshot.
Date di congresso/quote e altre stime di scenario restano esempi, non procedure
operative. Nessuna modifica alle specifiche MEC-002/003 approvate o ai loro hash.
Le parti mancanti (Società/Parlamento, editor) restano da progettare; non inventare
schermate operative per riempire il riferimento. Target touch runtime 48 dp,
accessibilità e comportamento nativo restano da verificare separatamente.

### Rifinitura estetica r2 — proposta storica, sostituita visivamente da r3
Riferimento recuperato: chat 00_Project_Management, concept cinque schermate
messaggio bbb21db5-b640-4e77-b6a6-ca5417a1394b e ripresa del concept nel messaggio
e502ab17-ddb5-48f0-8d89-cfd27543da4a. La lettura restituisce testi e descrizione,
non il sorgente completo del mockup: non rivendicare equivalenza pixel-perfect.
Feedback attuale: il flusso può andare per ora, estetica troppo lontana dall'esempio.
Non costituisce approvazione formale della navigazione o della specifica.

Proposta r2: marchio REPUBLIC 29 px con sottotitolo tracciato, calendario compatto,
numerazione delle sezioni 01–05, titoli 26 px, valori numerici 30 px, label secondarie
11–12 px e tab 12 px. Cifre tabulari, card statistiche a due colonne, identità con
monogramma, separatori sottili e intestazioni di gruppo. Niente grafici inventati.
Palette approvata preservata; toni derivati candidati #293544 separatore tenue,
#223143 monogrammi, #B5C9DE contenuto accentato, #1B2735 selezione tab.
Pannelli con raggio 10 px, margine 20 px (16 sui telefoni stretti); queste varianti
prevalgono sui token r1 per la shell r2 e restano tutte proposte. Navigazione attiva
con icona/label e indicatore superiore, non solo cambio colore. Icone dinamiche
inizializzate dopo ogni cambio vista. Pannello riservato senza valori privati.
Contenuti e flusso conservati; la Home riporta la tesoreria come riservata nel
medesimo contesto demo iscritto. Nessun nuovo dato del motore o azione di gioco.
Conservare il mockup r1 per confronto storico; r2 è il riferimento di discussione
corrente in docs/design/MEC-007-shell-r2.html, non implementazione React Native.

Target da verificare: testo normale contrasto ≥4.5:1, grande e indicatori UI ≥3:1.
Border è separatore decorativo, non unico indicatore funzionale di input/focus:
usare accent o testo. Non dichiarare conformità prima dei controlli.

### Componenti riutilizzabili
| Componente | Contratto |
|---|---|
| AppShell | Header identità/contesto, calendario, contenuto, bottom tab; nessuna autorità globale |
| CalendarBar | Data simulata e +1/+7 giorni; nel mockup disabilitati con motivo, in app solo comandi reali |
| BottomTabs | Cinque destinazioni, icona+nome, selezione leggibile e annunciata |
| SectionHeader | Titolo, contesto territoriale/partito, eventuale unica azione primaria supportata |
| Metric | Etichetta, valore+unità, qualità dato, periodo; dettaglio origine/storico disponibile |
| DataRow/Table | Testo a sinistra, valori a destra, unità in intestazione, ordinamento dichiarato |
| CharacterRow | Nome, carica/territorio, profilo tramite characterId, omonimi ammessi |
| AccessNotice | Pubblico / Riservato / Stima / Sconosciuto / Dimostrativo distinti |
| Action | default, focus, premuto, attesa, completato, errore, disabilitato con motivo |
| Field | Label persistente, unità, aiuto, valore, errore vicino e riepilogo collegato |
| DetailView | Schermata contestuale su telefono; pannello su largo se leggibile; ritorno all'origine |
| Empty/Error | Distinguere zero, nessun evento, sconosciuto, accesso negato, non implementato, caricamento, errore |

Controlli attivi del mockup cambiano solo viste locali. Azioni gestionali non supportate
assenti o disabilitate con motivo accanto; niente falso successo. In app errori dal motore,
senza dati privati; impedire duplicati durante comando, conservare input in caso di errore.

### Shell e navigazione
Ordine invariabile Home, Partito, Carriera, Finanze, Stato. Header sobrio REPUBLIC,
personaggio controllato e partito; calendario sempre accessibile in partita.
Ogni tab ha radice e stack dettagli. Cambio tab conserva posizione e filtri nella
sessione, senza tick; ritorno Android chiude prima dettaglio/dialogo e torna alla radice.
Profilo aperto da Partito torna a Partito, senza trasferire a Carriera.
Nessuna persistenza dopo riavvio promessa prima di MEC-006. Uscita con perdita di
modifiche richiede scelta esplicita, secondo futuro contratto salvataggi.
Nessun badge numerico privo di fonte reale e nessun sesto tab.

### Layout delle cinque sezioni
| Sezione | Ordine di lettura | Vincoli |
|---|---|---|
| Home | Contesto giocatore → riepilogo autorizzato → eventi reali → agenda/notizie disponibili | Non inventare contenuti per riempire |
| Partito | Nome/ambito → panoramica → Dirigenti / Sedi / Statuto → dettaglio | Cariche MEC-003; sede distinta da unità; gestione MEC-001/004 |
| Carriera | Profilo proprio → Biografia / Competenze / Incarichi / Condizioni iniziali | Relazioni operative e apprendimento futuri, niente XP |
| Finanze | Ambito Partito → accesso → saldo/periodo → movimenti → storico | Fondi personali separati; cumulativi v0.0.2 non sono ledger |
| Stato | Avviso economia dimostrativa → indicatori → Società / Parlamento disponibili | Nessun nuovo simulatore macro, sondaggio o storico fittizio |

Sottosezioni contestuali in riga scorrevole o selettore se non entrano; mai nuovi tab principali.
Schermate dipendenti esplorabili solo come proposta etichettata, non funzioni operative.

### Editor di creazione
Sei passi MEC-002: Identità → Biografia → Personalità → Ideologia → Riepilogo →
Ingresso in politica. Flusso pre-partita, non sesto tab. Titolo «Passaggio n di 6»,
Indietro/Continua, nessun avanzamento data. Identità: nome, nascita coerente con
età 18–65, luoghi da catalogo effettivo. Biografia guidata con avanzato opzionale:
periodi, formazione, professione, ore/settimana, date e prerequisiti; timeline con
lista equivalente accessibile. Errori indicano periodo incompatibile senza cambiare input.
Dieci tratti 0–100, nessun budget punti; sette assi ideologici -100..100 e priorità
0..100, estremi testuali dal catalogo MEC-002, campi numerici equivalenti agli slider.
Scelta partito non riscrive convinzioni. Riepilogo: competenze intere con origine,
biografia, condizioni iniziali personali separate da capitale partito, redditi previsti
distinti da movimenti. Ultimo passo rispetta fondazione/partito esistente e ruoli disponibili,
nessun incarico per skill. Seed non modificabile né rigenerabile per ottimizzazione.
Bozza nella sessione, ripristino dopo chiusura non promesso. Creazione finale atomica
dal motore, errore mantiene bozza. Dettagli editor da revisionare dopo la shell.

### Profili e interazioni
Proprio: identità, appartenenza, incarichi con date/ambito, biografia, competenze
effettive e origine, personalità/ideologia proprie, condizioni economiche iniziali.
NPC: identità/incarichi pubblici e sola biografia divulgata; skill con intervallo
conservativo MEC-002 e fonte oppure «Sconosciuto», mai valore effettivo né probabilità.
Tratti, seed, finanze, convinzioni private e punteggi decisionali NPC non esposti.
Nessuna barra fiducia inventata. Nomina/rifiuto/dimissioni seguono MEC-003/004 quando
operative; messaggi conseguenze solo da regole effettive. Relazioni MEC-008 future.

### Smartphone e accessibilità
Verificare 320/360/390/430 px logici, orizzontale e testo 200%. Una colonna; da 768 px
due colonne solo per blocchi indipendenti. Non rimpicciolire testo per far entrare tabelle.
Safe area, calendario/tab fuori dallo scroll principale in app, padding finale sopra tab.
Editor con tastiera: campo, errore e azione raggiungibili; nessuna barra partita nel pre-partita.
Tabelle con colonne prioritarie e dettaglio riga oppure scroll orizzontale confinato;
nessun dato essenziale troncato senza accesso al testo. Nomi lunghi a capo.
Focus e lettura coerenti, nome/ruolo/stato dei controlli, tab selezionata annunciata,
errori live non ripetuti; niente azioni solo hover. Mockup in chat ad altezza naturale:
mostra composizione, non certifica sticky nativo, safe area o tastiera su dispositivo.

## Permissions
MEC-007 non assegna permessi. Motore fornisce proiezioni autorizzate e capacità
operative per attore/risorsa/ambito; deny by default se non definite da MEC-004.
Frontend non riceve campi segreti per poi nasconderli. Perdita incarico: rivalidare vista
e comando, scartare cache riservata e chiudere dettagli non più autorizzati.
Stesse regole del motore per AI e giocatore. La v0.0.2 espone finanze a segretario/tesoriere:
non dedurne nuovi poteri territoriali o di reggenza. Distinguere permesso negato da
funzione assente senza rivelare eventi privati. Mockup non simula autenticazione.

## Systemic effects
Navigazione/profili/filtri non cambiano risorse, data, personaggi o AI. Solo comandi
approvati del motore producono effetti/costi/storico; UI non duplica formule.
Calendario 1/7 giorni conserva comportamento esistente, niente attese reali o automatismi.
Mockup non esegue tick né salva mondi. Nessuna migrazione per questa proposta;
integrazione runtime futura deve specificare migrazione MEC-006 quando pertinente.

## Dependencies
MEC-002 rev.10 rettificata sul base: implementing, hash approvato
`1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982`.
MEC-003 rev.6 e MEC-004 rev.12 preview approvate e implementing sul base verificato;
hash MEC-004 adb4560c5d29b93d6f51571ecb3af7ac54272d4d99659b33813f97dcced50024.
MEC-001/005/006 proposed: sedi/ledger/save esclusi dal candidato P1; MEC-006 è
prerequisito se si include persistenza su dispositivo. MEC-008 proposta futura.
Fonti lette: AGENTS, DESIGN_PRINCIPLES, PROJECT_STATE, ROADMAP, UI_UX_GUIDELINES,
DECISIONS, DEVELOPMENT_WORKFLOW e mechanics/README al base indicato.
App.js e src/simulation/world.mjs verificati: schermata unica, calendario 1/7,
finanze cumulative e macro illustrative; nuovi personaggi non collegati alla UI.
Implementazione solo dopo approvazione completa MEC-007 integrata sul base,
dipendenze pertinenti approvate e PR runtime separata con manifest.

## Statistics
Ogni dato: qualità, fonte, unità, data/periodo, precisione, ambito, visibilità e causa
quando esistente. Zero è valore; N/D non disponibile; Sconosciuto assenza conoscenza;
Riservato accesso negato. Non convertirli in zero.
| Dato | Unità e origine |
|---|---|
| Iscritti | Persone, data simulata, world.party.members; individui già nel bacino aggregato |
| Cariche | Posti/occupati/vacanti/titolari distinti da MEC-003, reggenza separata |
| Copertura | occupati/posti attivi ×100, N/D se zero; formula MEC-003 |
| Denaro | EUR, ambito/periodo; saldo/cumulativi esistenti distinti dal futuro ledger |
| Skill | /100, effettive proprie o intervallo/sconosciuto NPC da MEC-002, fonte autorizzata |
| Macro | Unità/periodo espliciti, valori attuali sempre dimostrativi |

Linee per serie con date proporzionali, barre per categorie comparabili; niente 3D,
radar obbligatori o doppio asse ambiguo. Assi/unità/periodo, legenda testuale, tabella
equivalente e dettaglio punto. Filtri solo su dati presenti, nessuna interpolazione
spacciata per osservazione. Con meno di due osservazioni non disegnare trend;
niente variazioni percentuali con base nulla o non comparabile. Periodo vuoto non
genera dati. Serie demo etichettate anche nel dettaglio. Tabelle semantiche, numeri
allineati, ordinamento solo se funzionante. CSV futuro. Shell r1 non include grafici:
revisione statistica dopo navigazione, senza inventare dataset storici.

## Design principles
DP-01/07 contesto/autorità; DP-02/06 nessun effetto UI o privilegio distinto AI;
DP-03 azioni vere o disabilitate con motivo; DP-04/05 metadati/storico reale;
DP-08/09 niente XP/energia/game over politico; DP-10 cinque radici e dettaglio progressivo.

## Acceptance criteria
1. Cinque tab nello stesso ordine, calendario visibile su tutte, cambio tab senza tick.
2. Profilo da elenco torna all'origine, omonimi distinti tramite ID.
3. Nessun dato NPC privato in payload, accessibilità, cache, grafico o errore.
4. Demo e azioni non supportate dichiarate; nessun falso storico o comando.
5. Layout 320–430 e testo 200% senza sovrapposizioni; touch/focus/contrasto verificati.
6. Editor nei sei passi MEC-002, bozza conservata agli errori senza inventare risorse.
7. Profili distinguono effettivi/stime/sconosciuti; nessuna nuova formula.
8. Grafico/tabella concordano su valori/unità/periodo; dati mancanti distinti da zero.
9. Perdita autorità rimuove dati/capacità; motore rivalida comandi.
10. Regressioni v0.0.2, npm test, gate e playtest pertinenti attestati realmente prima
    di dichiarare runtime testato/validato; proposta non equivale a completamento UI.

## Test plan
Piano runtime futuro: tab/ritorno, calendario in ogni radice, nomi lunghi, orizzontale,
testo 200%, tastiera/lettore schermo; fixture zero/null/unknown/denied, due osservazioni
vs una, base percentuale zero, periodo vuoto, importi grandi, NPC omonimi, revoca con
dettaglio aperto, comando duplicato/negato. Editor: età 18/65 e rifiuto 17/66,
ore 70/oltre limite, titolo futuro, prerequisiti incompatibili, ritorno tra passi senza
rigenerare seed e fondi separati. Eseguire npm test e gate sul diff documentale;
nessuna build APK necessaria. Test UI runtime e playtest Android non eseguiti.
Risultati reali del design in docs/design/MEC-007-review.md.

## Decisioni da revisionare
R1-A shell con calendario in alto, tab inferiori permanenti e dettagli per tab.
R1-B gerarchia/touch/token aggiuntivi e densità istituzionale.
R1-C ordine contenuti delle cinque schermate e profilo contestuale.
R1-D presentazione editor e statistiche, da esplorare con mockup successivi.
Nessuna richiesta di progettazione è approvazione formale. Revisione progressiva
prima di chiedere approvazione dell'intera specifica. Status proposed e approval null.


## Perimetro P1 e confronto motore — testo completo candidato r6

I documenti di lettura in docs/design riproducono il confronto e i contratti seguenti.
L'eventuale approvazione riguarda questa scheda integrale, non allegati mutabili.
C01/C02/C03 sono confermate, i contratti tecnici r6 restano candidati alla revisione.

9 dicembre 2026. Proposta r6 con scelte C01/C02/C03 confermate e contratti G01/G02 specificati; non approvazione formale. PR #9 di solo design.
Motore verificato su main **05b1d1816ab461fc310084b3cabbd405def290c0**;
head della proposta confrontata **78765bfe7d92b0c5db006de317ee1624ef9b9d97**.
I vecchi screenshot/r3 restano il riferimento estetico, non il dataset della preview.

## Scelte di direzione confermate — 9 dicembre 2026
Fonte: continuazione della chat 03 — UI / UX; alla proposta esplicita
«1A · 2A · 3A» il responsabile risponde «confermo».
La conferma riguarda le tre preferenze seguenti, non l'approvazione formale della
specifica completa, dei contratti ancora aperti o dell'implementazione.

| ID | Scelta confermata | Conseguenza per il design |
|---|---|---|
| C01 / 1A | Riepilogo sintetico con dettagli espandibili | Prima della conferma mostrare identità, percorso, dieci competenze e condizioni economiche iniziali calcolate dal motore; dettagli di origine accessibili e ritorno ai passi di modifica |
| C02 / 2A | Dati già esposti dal motore | Card adattate a posti occupati, vacanze, copertura e finanze autorizzate; niente ampliamento degli aggregati pubblici solo per imitare i numeri degli screenshot |
| C03 / 3A | Preview di sessione in memoria | Nessun salvataggio/caricamento o ripristino promesso; avviso prima di iniziare e conferma prima di abbandonare la sessione |

Per C01 resta da definire il payload G01 senza confermare un mondo in anticipo.
C02 chiude la scelta sulle statistiche; G02 resta limitato a riferimenti ed etichette
minime per orchestrare le viste esistenti, senza aggregati o permessi nuovi.
C03 rinvia la persistenza a MEC-006 senza ridurre lo scope finale della v0.0.3.
G01/G02 sono ora specificati nella r6; prossimo passaggio: revisione completa del
responsabile prima dell'approvazione, poi implementazione e verifica separate.

## Esito del confronto
App.js usa ancora world.mjs e la schermata unica v0.0.2. I nuovi moduli esistono
nel motore ma non sono integrati nella versione giocabile. MEC-002/003/004 sono
implementing con snapshot approvati invariati; MEC-007/006/005/001 restano proposed.
MEC-004 r12 è ora approvata e implementata nel perimetro preview: non è più una
dipendenza di design assente come risultava nella scheda r3.

Fonti riproducibili al commit verificato:
- src/simulation/preview-setup.mjs: cataloghi, validazione e conferma atomica.
- src/simulation/preview-permissions.mjs: valutazione, lettura autorizzata, comandi e refresh bozza.
- src/simulation/preview-projections.mjs: whitelist effettive delle viste.
- src/simulation/organization-timeline.mjs: scadenze, offerte, consenso e reggenza.
- docs/implementation/MEC-004-preview-permissions.md e tests/preview-permissions.test.mjs.

## Matrice fra schermate e fonti effettive
| Area r3 | Fonte disponibile oggi | Prima preview proposta | Escluso / differenza dal concept |
|---|---|---|---|
| Shell | Coordinatore possiede stato corrente; advanceCalendar con days 1/7 | Cinque tab, data simulata, +1/+7, ritorno contestuale | UI non riceve stato grezzo, nessun clock reale o autosalvataggio |
| Home | organization/coverage, nationalFinances, visibleEvents, ownOffers | Riepilogo autorizzato, posti occupati/vacanti/copertura, eventi visibili e proprie offerte | Niente consenso 0.3%, agenda/notizie inventate, delta mensili o contatori relazioni |
| Partito | organization: partyId/units/positions/appointments/statistics/asOf | Unità effettive, posti e titolari, mandati, vacanze; copertura e reggenti distinti | La proiezione non contiene name/members/offices/seats; non leggerli dallo stato interno |
| Statuto | publicStatute: versione, preset, durate, autorità, organi e reggenza | Consultazione pubblica, procedure future dichiarate | Niente riforme, congresso datato fittizio, elezioni o votazioni operative |
| Sedi | Nessuna proiezione di singole sedi nella preview | Avviso non disponibile / sottosezione disabilitata con motivo | Nessun elenco Milano fittizio, affitto, apertura/chiusura o confusione sede/unità |
| Carriera propria | ownCharacter: identità/biografia/10 skill/origini/tratti/ideologia/impiego/finanze iniziali | Tutte le dieci skill, dettaglio biografico e condizioni iniziali, incarichi pubblici da organization | Non sette skill definitive; notorietà, relazioni/attività e redditi dinamici esclusi |
| Profilo NPC | publicCharacter + skillEstimates | Nome/età/incarichi/biografia pubblicata, intervalli con evidence o unknown | Niente nascita completa, luoghi privati, skill vere, tratti, seed, finanze o score NPC |
| Finanze partito | nationalFinances: cash/arrears/income/expenses/unit/quality/asOf/periodStart | Saldo, arretrati, cumulativi dalla data iniziale, qualità illustrativa dichiarata | Nessun ledger, risultato mensile, transazione o serie temporale; niente filtri 1M/3M/6M/1A |
| Stato | macroIndicators: gdp 2140 EUR billion, inflation 2.8%, unemployment 7.4%, debtToGdp 136%; period null | Solo quattro card sempre dimostrative, periodo N/D | Niente grafico 2020–27, crescita annua, deficit, pressione fiscale o PIL pro capite non forniti |
| Società/Parlamento | Nessuna vista o comando pertinente nel catalogo preview | Indicazione funzione futura senza dati fittizi | Nessuna amministrazione dello Stato o meccanica politica nuova |
| Offerta propria | ownOffers / ownOffer / replyToOwnOffer | Dettaglio, scadenza, accetta/rifiuta; ignorare non invia comando | Nessuna nomina libera, revoca, dimissione o risposta per altri candidati |
| Eventi | visibleEvents / eventDetails | Lista e dettaglio degli eventi autorizzati, ordine visibile del motore | Nessun conteggio di eventi nascosti, cronaca inventata o transazione finanziaria dedotta |

Le card del concept restano lo stile: se una misura manca, sostituire la misura con
un indicatore organizzativo già disponibile o rimuoverla. Non mantenere numeri demo
nella sessione giocabile accanto ai valori del mondo. La sola macroeconomia resta
dimostrativa perché il relativo endpoint lo dichiara esplicitamente.

## Contratti verificati e limiti da risolvere prima del codice UI
Le lacune del motore descritte sotto restano reali. La r6 ne specifica però la
chiusura progettuale nel documento MEC-007-preview-contracts.md, incluso integralmente
nella scheda: sono contratti candidati da implementare, non scelte ancora indefinite.
**G01 — riepilogo pre-conferma.** evaluatePreviewDraft restituisce soltanto status
(oppure reasonCode), non biografia normalizzata/competenze/finanze calcolate.
confirmPreviewSetup restituisce status e state al coordinatore solo dopo conferma.
Non mostrare calcoli come già verificati né confermare segretamente per ottenere
un'anteprima. Il flusso MEC-002 richiede sei passi e riepilogo delle condizioni
iniziali: serve una proiezione di valutazione senza pubblicare un mondo, riusando
gli stessi validatori. È un contratto mancante, non una funzione esistente attestata.
Prima dell'implementazione definire e revisionare nel dominio il payload consentito;
nessun cambiamento alle regole MEC-002/004 o al seed. La preview completa di creazione
non è pronta per essere collegata fino a tale chiusura.

**G02 — contesto pubblico minimo.** Il catalogo di creazione espone CHARACTER_CATALOG,
non un elenco UI di partiti/ruoli disponibili. La vista organization non contiene
nome, iscritti, sedi o seggi. Definire nel coordinatore un confine minimo e verificato
per data corrente, riferimento proprio, etichette scenario/partito, opzioni iniziali
e associazione ID/etichette, senza inoltrare state/roster/profili privati. Elenchi di
ruoli non autorizzano la scelta: conferma dal motore. I campi pubblici ulteriori
eventualmente necessari richiedono revisione del contratto pertinente; la UI non
allarga da sola la whitelist MEC-004. In assenza di proiezione usare solo gli ID
pubblici già restituiti e le etichette scenario approvate disponibili al coordinatore.
Non dichiarare disponibili i conteggi legacy solo perché esistono nello stato interno.

**G03 — errori editor.** Il validatore setup pubblica INVALID_INPUT generale, non
un elenco strutturato di errori per periodo. Validazioni formali locali aiutano
l'inserimento, ma non autorizzano il mondo. La prima preview mostra errore generale
veritiero, conserva input e consente correzione; non attribuisce al motore dettagli
che non restituisce. Messaggi cronologici specifici richiedono payload consentito
da definire assieme a G01, non accesso agli errori interni o ai dati degli NPC.

**G04 — dati temporali/contabili.** Non risolvibile con layout: ledger/storico
finanziario richiede MEC-005; non crearlo in memoria UI per riempire il grafico.
Nessuna registrazione finanziaria o percentuale mensile nella prima preview.

Questi punti sono attività di integrazione da specificare e verificare, non
approvazione implicita di nuove API o autorizzazione a sviluppare nuove regole.

## Perimetro P1 proposto
Una **preview di sessione in memoria**, scelta C03 confermata; non la v0.0.3 completa. Nessun caricamento,
salvataggio, ripristino dopo chiusura o migrazione da promettere. Avviso all'avvio
e conferma all'abbandono della sessione: chiudendo si perde la partita corrente.
Se si vuole continuità sul dispositivo, MEC-006 diventa prerequisito separato;
questa proposta non decide le sue regole né riduce lo scope finale della roadmap.

Percorso: creazione in sei passi → shell a cinque tab → consultazione effettiva →
calendario +1/+7 → eventuale offerta statutaria propria → risposta → viste aggiornate.
Editor guidato/avanzato condividono bozza, cataloghi e validatori. Seed dal
coordinatore, nessun rilancio casuale. Il riepilogo calcolato deve attendere G01.
Statuto/configurazione di fondazione solo entro schema esistente, non editor di regole libere.

Il coordinatore conserva lo stato interno; le componenti ricevono solo viste e
esiti pubblicabili. Dopo ogni comando consentito rivalidare e ricaricare tutte le
viste aperte, eliminare payload riservati in cache, mantenere soltanto richieste
ancora accessibili con refreshPreviewDraft. La risposta di executePreviewCommand
contiene state per il coordinatore: non passare l'intero oggetto alle componenti.

Due soli comandi di sessione: advanceCalendar e replyToOwnOffer. Attese locali
servono solo a prevenire doppio invio, non sono energia/cooldown. Offerta scaduta,
doppia risposta o perdita requisiti mostrano l'esito reale e nessun successo simulato.
Reggenza non occupa il posto ordinario e non concede finanze; le finanze dipendono
da mandato nazionale ordinario segretario/tesoriere dello stesso partito.

## Criteri di accettazione P1
- Stile r3 conservato; cinque tab, calendario sempre accessibile e ritorno al dettaglio d'origine.
- Configurazione e sei passi coerenti con MEC-002; G01/G02 risolti con payload verificati prima del collegamento.
- Profilo proprio a dieci skill; profilo NPC solo whitelist e stime autorizzate; errori senza dati riservati.
- Finanze con EUR del partito distinti da EUR cent personali; nessuna conversione di stato o somma fra fondi.
- Cumulativi con periodStart/asOf, condizioni personali etichettate iniziali e forecast non movimenti effettivi.
- Macro quattro dati demo e periodo N/D; nessun grafico fittizio nella sessione.
- Organigramma/statuto aggiornati dal motore, copertura e reggenza separate; nessuna nomina manuale.
- Eventi e offerte proprie visibili senza ID/sequence/conteggi derivati da record privati.
- +7 coerente con sette +1 a parità di input; scadenze e consenso effettivi, perdita permessi aggiorna subito le viste.
- Nessun salvataggio promesso; uscita esplicita, limiti della preview dichiarati prima di iniziare.
- 320/360/390/430, rotazione, testo 200%, tastiera, focus, contrasto e lettore schermo da verificare sulla UI reale.
- Test del motore, design-check e successivo playtest APK riportati separatamente; build solo quando utile/richiesta.

## Verifiche svolte per il confronto
Audit ad hoc sulle API effettive con fixture sintetica valida: creazione consentita,
10 skill proprie, NPC senza skill vere/finanze, finanze RC consentite e UC negate,
organization priva di name/members, macro quattro valori/period null, ownOffers e
visibleEvents consultabili; calendario porta 2027-01-01 a 2027-01-08. Nessuna vista
di riepilogo pre-conferma in evaluatePreviewDraft. Non è un test della nuova UI.
`npm test` sul motore main verificato: **74/74 pass**, zero fallimenti.
Nessun codice UI o del motore modificato, nessun APK/playtest/validazione r4 attestati.

## Passaggio alla revisione formale
R6 registra C01/C02/C03 confermate per P1 e specifica G01/G02: riepilogo personale
prima della scelta partito e contesti minimi di setup/sessione, con whitelist,
invarianti e piano dei casi limite. Le API mancano ancora nel codice: non dichiararle
implementate. Il responsabile può revisionare la scheda completa identificata da
commit/hash. Nessuna approvazione è dedotta dalla richiesta di procedere.


## Contratti G01/G02 — testo integrale candidato r6

Revisione 6 candidata, 9 dicembre 2026. **Proposed**, non implementata né approvata.
Scelte C01/C02/C03 confermate; stile r3 invariato. Base motore esaminata:
05b1d1816ab461fc310084b3cabbd405def290c0. Questo è il documento di lettura;
il testo integrale è incluso nella scheda MEC-007 sottoposta al gate.

## Limite della proposta
Si specificano dati e comportamento del confine di presentazione, non nuove
formule, cariche, facoltà o condizioni di creazione. Riutilizzare MEC-002 r10,
MEC-003 r6 e MEC-004 r12. Non modificare i loro snapshot approvati per aggiungere
questi nomi tecnici. I nomi sotto sono candidati: i contratti logici prevalgono.
Se la revisione tecnica rileva un ampliamento di autorizzazioni rispetto a MEC-004,
fermare quella parte e sottoporla a revisione pertinente prima del codice;
l'approvazione MEC-007 non autorizza estensioni occulte del motore.

## G01 — riepilogo prima della conferma
**Scopo:** al passo 5 mostrare valori personali calcolati senza creare una partita.
Il passo 6 sceglie ingresso/partito/ruolo e conferma; non invertirli per aggirare
la mancanza di un'API. Non chiamare confirmPreviewSetup per poi scartare il mondo.

### Input e autorità
Richiesta logica `readCharacterDraftSummary(characterDraft)` nel solo setup inattivo.
Il coordinatore aggiunge config con data scenario, namespace mondo, seed stabile e
versioni dei cataloghi; non sono campi editabili della richiesta UI.
characterDraft ammette esclusivamente identity, periods, financeInputs, personality,
ideology, con gli stessi schemi già validati in preview-setup.mjs.
Non richiede player/founding: al passo 5 l'ingresso in politica non è ancora scelto.
Il riepilogo non certifica disponibilità di partito, posto o statuto.
Non accetta controlledCharacterId, nuovi seed, ruolo autorizzante, actor o flag system.

### Esito e payload consentito
Esito `allowed` con value oppure i consueti `invalid/INVALID_INPUT` e
`unavailable/NOT_AVAILABLE` se una sessione esiste già. Nessuno status nuovo.
Un risultato allowed significa soltanto bozza personale valida, mai mondo creato.

| Campo logico in value | Contenuto |
|---|---|
| referenceDate, catalogVersion | Data scenario e versione effettivamente usate nel calcolo |
| identity | Nome, nascita, età compiuta, birthplaceId/residenceId della propria bozza |
| biography | Periodi normalizzati e validati, con periodId della bozza, date/categorie/ore/riferimenti a catalogo pertinenti |
| skills | Tutte le dieci skill calcolate dal motore, precisione interna invariata; UI mostra interi /100 |
| skillContributions | Sole origini proprie: periodId/skill e contributi causali già prodotti dal calcolo; niente seed/delta privati o record grezzi |
| personality, ideology | Tratti e posizioni/priorità proprie validati, senza programma di un partito non scelto |
| employment | Profili professionali iniziali propri calcolati, non una nuova scelta di lavoro in partita |
| finances | cashCents, debtCents, netWorthCents, asOf, source, forecast, annualTotals e unit EUR cent, stessa whitelist di OwnCharacter |

Nessun world/state/store, characterId definitivo, contatore allocato, seed, PRNG,
NPC, roster, membership, mandato, offerta, score o finanza di terzi nel payload.
Eventuali ID tecnici usati per calcolare il personaggio rimangono interni ed effimeri.
La proiezione seleziona campi espliciti e restituisce una copia indipendente.
Niente oggetto interno completo da ripulire successivamente nel componente.

### Calcolo, invalidazione e conferma
Riutilizzare i validatori e gli algoritmi già usati per buildPlayer, biografia,
pratica e ricostruzione finanziaria: nessuna seconda formula JavaScript nella UI.
Il riepilogo non muta activeWorld, contatori, configurazione, seed o stream persistenti;
non genera NPC né uno scenario organizzativo per ottenere valori personali.
A parità di config e bozza produce gli stessi dati; tornare indietro e riaprire
non rilancia la casualità né ottimizza le skill.

Il coordinatore mantiene una revisione locale della bozza/configurazione. Non è
autorità, ID del mondo o campo extra inoltrato ai validatori attuali. Qualsiasi
modifica invalida il riepilogo precedente; risultati tardivi di revisioni precedenti
vengono scartati. Non mostrare un riepilogo vecchio come valido durante il ricalcolo.
Errore generale veritiero, nessuna correzione silenziosa e input recuperabili.
Aiuti locali per formati non sostituiscono cronologia/prerequisiti/capienza del motore.
Non ampliare qui i reasonCode né dedurre errori interni non proiettati.

La sintesi C01 mostra identità/percorso, dieci competenze e condizioni iniziali;
origini e annualità sono espandibili. Redditi/spese previsti sono forecast,
non transazioni della partita; fondi personali distinti da capitale partito.
Ritorno al passo pertinente conserva la bozza. Al passo 6 l'eventuale nome/budget
del nuovo partito non riscrive il patrimonio personale del riepilogo.

Conferma finale: config e seed stabili, stessa bozza corrente, aggiunta di player e
founding nei campi già ammessi, rivalidazione completa di confirmPreviewSetup.
Partito/ruolo/posto sono verificati soltanto dal motore alla conferma; un riepilogo
allowed non è token o promessa di assegnazione. Nessuna riserva di posto implicita.
Conferma fallita conserva bozza e nessun mondo parziale. Valori personali proiettati
dopo successo devono coincidere con il riepilogo della medesima bozza/config.

## G02 — contesto minimo del setup e della sessione
**Scopo:** consentire navigazione e label senza passare state/roster alle componenti.
Sono due viste logiche separate; nessuna amplia il catalogo di azioni politiche.

### G02a — opzioni di setup
Il coordinatore richiede `readSetupContext()` quando non c'è una partita attiva.
Input UI privo di ruolo, seed o attore privilegiato. Risposta di sola presentazione:
- data scenario, versione cataloghi e riferimenti ai cataloghi carattere già disponibili;
- partiti iniziali selezionabili: partyId e nome pubblico del catalogo scenario;
- codici/etichette dei ruoli iniziali offerti per partito, derivati dalle stesse
  disponibilità usate dalla configurazione, non duplicati in una matrice React;
- modalità fondazione esistente, riferimenti ai preset e limiti del budget già
  applicati dal motore; nessun editor di regole libere o potere aggiuntivo;
- cataloghi ID/etichette per luoghi/ruoli/preset effettivamente usati nello scenario.
I luoghi sintetici sono dichiarati sintetici: non trasformare scenario-region-01
in una regione italiana reale senza mapping approvato. In mancanza di etichetta
mostrare ID pubblico e avviso, senza inferire nomi da dati privati.

Queste sono opzioni della configurazione iniziale, non query di cariche correnti.
Niente conteggi membri, saldi dei partiti, dirigenti NPC, seed o mondo precostruito.
Non generare l'intero roster per riempire il selettore. Le opzioni sono aiuti,
non autorità: input estranei, ruolo non disponibile e statuto invalido restano
rifiutati dalla conferma atomica. Setup su mondo attivo: NOT_AVAILABLE.

### G02b — intestazione della sessione
Il coordinatore forma `readSessionContext()` dallo stato corrente, senza accettare
characterId/partyId autorizzanti o date arbitrarie dalla UI. Whitelist:
- gameDate ISO e day, dalla data/giorno effettivi della sessione;
- controlledCharacterRef: solo characterId del personaggio realmente controllato;
- ownPartyRef: partyId e label pubblica, o null se senza appartenenza attiva;
- etichette scenario necessarie a riferimenti pubblici già restituiti, senza
  record/indici contenenti soggetti privati o membership altrui.

Nome/età/dati personali del giocatore provengono da OwnCharacter, incarichi/ruolo
da PublicOrganization e relative date: non aggiungere una stringa role che conceda
permessi. ownPartyRef deriva dall'appartenenza effettiva del controllato;
incoerenza interna non si risolve scegliendo arbitrariamente un partito.
Un nome di partito è la label pubblica della stessa definizione già selezionabile
nel setup, o il nome di fondazione inserito dal giocatore e validato dal motore.
Il confine non pubblica l'elenco dei membri né le membership usate internamente.

Il campo descrive identità e contesto, non concedendo finanze o reggenza. Navigare
al profilo di un NPC o al partito avversario non cambia il personaggio controllato,
l'appartenenza o il destinatario dei comandi. Risorse consultate e ambito proprio
rimangono distinti. I riferimenti servono a formulare richieste alle API esistenti,
che rivalidano ogni accesso. Nessun campo members/offices/seats/cash nel contesto.

Prima di un mondo attivo non esiste un contesto di sessione valido. Dopo ogni
comando ammesso il coordinatore aggiorna contesto, proiezioni e capacità con
la stessa nuova versione di stato: niente header nuovo con finanze vecchie.
Cambio data/perdita mandato/offerta risolta puliscono cache e bozza riservate,
usando refreshPreviewDraft. Non conservare capacità come autorizzazione futura.
Non passare executePreviewCommand(...).state alle componenti, neppure via props,
context globale React, tooltip, accessibilità o oggetti di diagnostica della UI.

## Confine tecnico e compatibilità
G01/G02 sono contratti da implementare in un incremento successivo, non export
attualmente disponibili. Il coordinatore/facciata del motore deve costruire le
whitelist prima della consegna alla UI; non è codice di simulazione nei mockup.
I nomi indicati non autorizzano nuovi actionId o richieste estranee alle API attuali.
Riutilizzare evaluate/project/execute esistenti per capacità, viste e due comandi.
Nessuna nuova regola demografica/finanziaria/politica, permesso territoriale, evento,
bonus o modifica di seed. Nessuna nuova dipendenza o salvataggio dispositivo.
Una variante futura del payload che espone altri dati richiede revisione esplicita.

## Piano di verifica dell'incremento futuro
| Caso | Esito richiesto |
|---|---|
| G01 prima della scelta partito | Riepilogo personale valido, nessuna attestazione di posto disponibile |
| Stessa bozza/config ripetuta | Stessi dati, nessun contatore/seed/evento/roster mutato |
| Cambio data, periodi o input | Vecchio riepilogo invalidato; risultato tardivo non applicato |
| Bozza invalida | Esito generale, input conservati, nessun payload precedente presentato come valido |
| Mondo già attivo | Riepilogo/setup indisponibili, mondo invariato |
| Controllo whitelist | Nessun seed/store/ID definitivo/NPC in G01; nessun saldo/membro altrui in G02 |
| Riepilogo poi conferma identica | Stessi valori personali proiettati, identità finale creata una sola volta |
| Ruolo occupato o statuto invalido | Conferma respinta atomicamente anche dopo riepilogo allowed |
| G02 opzioni | Stesse disponibilità delle funzioni del dominio, nessuna matrice UI divergente |
| Scenario sintetico/label assente | ID pubblico leggibile, nessuna geografia reale inventata |
| Profilo NPC/partito avversario aperto | controlledCharacterRef e destinatario dei comandi invariati |
| Scadenza mandato o reggenza | Contesto e viste rivalidati; finanze negate se manca fonte ordinaria valida |
| Risultato comando | Solo coordinatore riceve stato; UI riceve viste/esiti consentiti coerenti |
| Uscita e riavvio preview | Nessun ripristino promesso, limiti C03 espliciti |

Questa tabella è un piano, non test del nuovo contratto già eseguiti. I 74 test
attuali validano il motore esistente, non G01/G02 né UI/dispositivo.

## Stato dopo la definizione
G01/G02 sono **specificati come candidati**, non più scelte di prodotto lasciate
indefinite. La loro implementazione/verifica resta prerequisito del collegamento
della preview. C01/C02/C03 sono confermate; il responsabile può ora revisionare
la scheda integrale r6 e approvarne o correggerne questa precisa revisione.
Fino all'approvazione esplicita registrata e integrata sul base: proposed,
approval null, PR di design in bozza e nessun codice autorizzato da questa chat.


---

## Revisione 7 — estensione normativa del Character Creator

# MEC-007 r7 — Character Creator (candidata)
Stato: proposta tecnica da approvare formalmente. Direzione UX approvata dal responsabile nella chat UI/UX il 10 dicembre 2026: «ok ci piace il mockup e lo approviamo». Il successivo «procedi» autorizza la preparazione documentale, non una revisione tecnica ancora inesistente.
Base: main 3526a8ebb2bf99ab23ac07ca0ebd9084e4f1c341, build Android #4, issue #17 QA-001/002. R6 e relativo hash restano intatti su main fino al gate della nuova revisione. Documento di lettura: la candidata normativa r7 incorpora integralmente queste regole. Non autorizza codice.
## Regole e presentazione
R7-01 Identità: nome, nascita, luogo di nascita e residenza dai cataloghi effettivi. Selettori giorno/mese/anno, formato italiano, conversione ISO UTC senza slittamento; età 18–65 inclusi alla data scenario, date impossibili escluse. Stesso trattamento per le date biografiche, anche prestiti. Nessun genere o nuovo campo.
R7-02 Biografia: percorso guidato istruzione, impiego e abitazione; riepilogo dei periodi scolastici ricostruiti. I periodi aggiuntivi e le modifiche avanzate restano accessibili: tutti i diplomi, 30 professioni, formazione (titolo, completamento, durata, abilitazione), preparazione, politica, inattività, ore, pubblicazione ove ammessa, più impieghi, abitazioni, sostegni, prestiti (creditore, capitale, rata, durata), date e rimozione. Nessuna perdita di dati quando si chiude un editor. Importi in EUR convertiti esattamente in centesimi, massimo due decimali, nessun arrotondamento silenzioso. Mantiene i default esistenti, nessuna generazione automatica nuova. Modifica nascita: ricostruire scuola con il motore; segnalare periodi non più validi, non riscrivere periodi personalizzati senza consenso; riallineare eventuale abitazione predefinita solo con conferma esplicita. Nessun alleggerimento dei prerequisiti o copertura economica.
R7-03 Personalità: dieci slider 0–100, default 50, valori leggibili e regolabili con accessibilità; descrivere i poli senza bonus o budget punti.
R7-04 Ideologia: sette assi nello stesso ordine del motore, posizione −100..100, priorità 0..100, default 0 per entrambe. Una scheda per asse con selezione diretta degli altri; testo esplicito, scala e priorità distinta. Convenzione di presentazione secondo ordine delle etichette attuali (negativo/primo, positivo/secondo): intervento pubblico/libero mercato; redistribuzione/bassa imposizione; progressismo/conservatorismo; libertà individuali/autorità; centralismo/autonomia; sovranismo/integrazione internazionale; tutela ambientale/priorità produttiva. Il motore conserva vettori numerici e non assegna semantica testuale ai segni: review statica: MEC-002 e ui.js hanno lo stesso ordine; characters.mjs tratta vettori numerici, createConfig in preview-coordinator.mjs non fornisce programmi e organization-scenario.mjs usa null se assenti. La convenzione non inverte vettori esistenti; dopo approvazione vincola la presentazione e le future specifiche dei programmi. Descrizioni proposte: valore zero posizione intermedia, non necessariamente indifferenza; priorità zero nessuna priorità. Nessuna compatibilità nuova o riscrittura da partito.
R7-05 Riepilogo G01: identità, biografia, tutte dieci competenze intere e condizioni economiche effettive/ricostruite, origini consultabili con titoli e periodi leggibili, niente coefficienti o formule tecniche durante creazione; storico annuale, personalità, ideologia espandibili. Modifica diretta ai passi; ogni modifica invalida riepilogo, ricalcolo stesso seed e revisione, scarto risposte obsolete. Nessun risultato inventato.
R7-06 Ingresso: partiti, ruoli, statuti e capitale solo da G02, nessun ruolo automatico nuovo; conferma atomica e rivalidazione. Navigazione avanti/indietro e riepilogo non aggirano validazione, barra inferiore raggiungibile con tastiera, safe area e scroll; target touch almeno 48dp secondo UI attuale. Nessuna nuova persistenza.
## Contratto diagnostico R7-07 (candidato al gate)
Conservare status/reasonCode di MEC-004 T05; per sola bozza personale, aggiunta opzionale di diagnostics: array di {code, field, entryId?, relatedEntryId?, startDate?, endDate?, date?, shortfallCents?}. Campi e codici in whitelist, ID soltanto se corrispondono a voci della bozza, date/importi solo se pertinenti e autorizzati. Niente eccezioni raw, stack, segreti NPC o echo indiscriminato. Diagnostica non muta mondo, seed, storico o permessi. Validatori restano fonte autorevole; nessuna duplicazione di formule UI. Errori inattesi generici, non inventare cause.
Mappature candidate: INVALID_INTERVAL / PERIOD_BEFORE_MINIMUM_AGE → periodo e date; PREREQUISITE_NOT_MET → professione/formazione; INVALID_HOURS / WEEKLY_HOURS_EXCEEDED / OVERLAPPING_FULL_TIME_JOBS → orario e periodi interessati; HOUSING_COVERAGE / INVALID_ECONOMIC_PERIOD → abitazione/date; UNCOVERED_LIVING_COST / UNCOVERED_REPAYMENT / LOAN_NOT_AFFORDABLE / SUPPORT_INELIGIBLE → copertura economica, intervallo e correzioni consentite. Errori identità specifici (nome, data, età, catalogo), personalità/ideologia fuori scala e ingresso politico con motivi già autorizzati. Ulteriori codici effettivi mappati a categoria/voce pertinente o fallback sicuro. La UI mostra errore vicino al campo, riepilogo collegato al passo e indicazione di correzione; conserva bozza; non attribuisce causa non accertata. Validazione locale di formato non sostituisce motore; verifica anticipata solo mediante validatori esistenti o adattatori puri da testare.
## Autorizzazioni, effetti e dipendenze
MEC-002 r10, MEC-004 r12 preview e MEC-007 r6 G01/G02 invariati nelle regole; DP-01/03/04/06/07/08/10. Nessun nuovo effetto sistemico o indicatore; stessi dati, unità, origine, seed, vincoli e proiezioni. Nessuna alterazione del mondo prima della conferma; nessuna estensione di visibilità. DP-04 resta valido fuori dal setup. MEC-006 non anticipata.
## Acceptance criteria / Test plan
AC1 QA-001: data adulta valida senza separatori digitati; ISO round-trip, 18/65 validi, 17/66 rifiutati, bisestili e fine scenario, timezone.
AC2 QA-002: caso controllato issue #17 (1998-04-10, licenza media, operaio 40h 2016-04-10–2027-01-01, famiglia stesso periodo) con valori neutri; stesso esito del motore. Test negativi per lavoro prima dei 18, fine futura, prerequisiti, sovrapposizioni, ore, copertura, sostegno/prestito, cambio nascita; causa esatta dei tentativi originali ancora non riprodotta.
AC3 Round-trip guidato/avanzato conserva tutti i campi e periodi; conversione EUR/centesimi esatta, nessuna perdita all'espansione/chiusura.
AC4 Dieci tratti e sette assi con priorità, estremi e centro, ordine/polarità verificati; nessun cambio dei default o effetto partito.
AC5 Riepilogo G01 identico alla conferma a parità di bozza/seed; invalidazione dopo modifica, errori collegati, nessuna sessione parziale; nessuna esposizione di dati non autorizzati.
AC6 Ruoli e partiti solo dal contesto; conferma rivalida; test regressioni calendario, cinque tab e offerta reggenza.
AC7 Android: layout piccolo/grande, tastiera, scroll, touch, leggibilità, TalkBack e navigazione, errori recuperabili; nessun placeholder operativo.
Eseguire npm test, design-check, diff review, build manuale dopo merge della PR runtime, playtest Android fisico; registrare esiti separati. Nessun test eseguito da questa proposta; QA-001/002 restano aperti.

## Chiusure tecniche della review — 10 dicembre 2026
- Date: usare le primitive condivise dateDay, ageOn, addCalendarYears; 29 febbraio compie gli anni il 1 marzo negli anni non bisestili. Intervalli semiaperti, non imporre durata positiva ai periodi economici quando il diciottesimo compleanno coincide con lo scenario e il validatore ammette l'intervallo vuoto. Nessuna duplicazione del calcolo età. Selettori rispettano limiti per categoria (formazione da 11 anni ove ammessa, lavoro da 18); non bloccare date legittime.
- QA-002-A (issue #17): dopo modifica nascita, ricostruire solo scuola base; conservare tutti gli input espliciti. Proporre riallineamento del periodo abitativo iniziale solo se riconoscibile come predefinito e non modificato, previa conferma; altrimenti editor manuale. Testare nascita 1998-04-10 → 2000-04-10, e anticipazione della nascita; isolare abitazione riallineando separatamente il lavoro. Nessuna riscrittura silenziosa, nessuna aggiunta implicita di sostegno. Causa dei tentativi originali non accertata.
- Editor guidato e avanzato condividono una sola bozza; mantenere ogni campo già editabile in Setup.js e i riferimenti tecnici esistenti dei periodi (inclusi practiceId/organizationId/historicalRoleId, senza offrire incarichi storici non documentati). Nessun nuovo catalogo, controllo operativo fittizio o generatore. Istruzione base generata dal motore, non dalla UI. Nessun impiego non implica assenza di spese né validità automatica. Default attuali invariati, ore vuote usano il catalogo quando consentito.
- Slider: posizione e priorità indipendenti, descrizioni puramente presentazionali; mantenere possibilità di immettere valori numerici finiti ammessi dal motore, senza arrotondare silenziosamente valori già presenti. Descrizioni dei poli non introducono effetti. Economia: negativo preferenza per ruolo attivo dello Stato, positivo preferenza per concorrenza/iniziativa privata; zero posizione intermedia. Le soglie descrittive del mockup (35/70) sono solo label, non soglie della simulazione.
- Riepilogo: ricalcolare prima di mostrare un esito valido quando cambia la bozza, non necessariamente a ogni battuta; conservare il seed. Percorso di modifica diretta e ritorno al riepilogo. Consentire consultazione delle origini leggibili e annualità autorizzate, non rimuovere tracciabilità fuori dal setup.
### R7-07a — Confine diagnostico e mapping
Alle sole risposte invalid/INVALID_INPUT di school, summary, evaluate/confirm setup è ammesso diagnostics opzionale. Nessun nuovo status/reasonCode, nessuna diagnostica su NOT_AVAILABLE o su query/sessioni di terzi. Valore allowed non contiene diagnostica di errore; invalid non contiene riepilogo o mondo. Il coordinatore scarta state come oggi e inoltra solo esito e diagnostica proiettata; evaluate/confirm condividono la stessa validazione. Non restituire oggetti error grezzi. Campi ammessi: identity.name/birthDate/birthplaceId/residenceId; periods (categoria, date, titolo, professione, ore, visibilità, durata, abilitazione, riferimenti già consentiti); financeInputs.housing/support/loans (tipo, date, importi, creditore, durata); personality.<traitId valido>; ideology.positions/priorities.<indice 0–6>; player.partyId/role; founding.name/budget/presetId/statute; draft (fallback). Gli ID sono riferimenti locali verificati nella richiesta, non ID definitivi; in caso ambiguo ometterli. Date ISO valide e importi interi safe non negativi solo da diagnostica propria pertinente; nessun eco raw, stack, campo arbitrario, seed, dati NPC, roster o finanza altrui. Ignorare dettagli sconosciuti.
Mappa minima obbligatoria:
- Identità: nome mancante, data/formato, età non ammessa, luogo non valido → campo specifico, indicare formato/intervallo/opzione ammessa.
- INVALID_INTERVAL, PERIOD_BEFORE_MINIMUM_AGE → date periodo; indicare limiti della categoria e data scenario; INVALID_HOURS, WEEKLY_HOURS_EXCEEDED, OVERLAPPING_FULL_TIME_JOBS, DUPLICATE_PRACTICE → ore/periodi, correggere sovrapposizioni; PREREQUISITE_NOT_MET, INCOMPLETE_TITLE, MISSING_BASIC_EDUCATION → istruzione/professione, completare requisiti o scegliere alternativa.
- INVALID_ECONOMIC_INPUT/ENTRY/PERIOD/DATE, HOUSING_COVERAGE → sezione economica pertinente, esattamente un'abitazione per data secondo il validatore; INVALID_LOAN, LOAN_NOT_AFFORDABLE, UNCOVERED_REPAYMENT → prestiti; SUPPORT_INELIGIBLE, UNEMPLOYMENT_SUPPORT_LIMIT → sostegni; UNCOVERED_LIVING_COST → copertura economica e intervallo, rivedere entrate/spese. MONEY_OUT_OF_RANGE → importi, nessuna cifra inventata. INVALID_ECONOMIC_DATE e errori senza ID certo → sezione, non campo arbitrario.
- Personalità/ideologia: valori non finiti/fuori scala → campo o gruppo identificabile; errori strutturali → gruppo. Ingresso: solo motivi divulgabili, se non identificabili messaggio generale senza dedurre posto o dati nascosti.
- Altri codici effettivi dei validatori: mapping esplicito se univoco, altrimenti fallback draft/categoria. Non attribuire cause non note. Eccezioni inattese restano distinte dalla normale invalidità: messaggio tecnico generico recuperabile alla UI, nessun leak né successo fittizio; conservare comportamento di debug/test per difetti inattesi.
Errori del validatore biografico già strutturati (code/periodId/relatedPeriodId e intervalli), economico (code/id/date/shortfallCents) vengono proiettati senza cambiare calcoli. Identità e vettori: adattatori puri riusano i validatori, eventuali nuovi codici diagnostici sono interni al payload, non nuove regole. Ordine di validazione resta quello del motore; non promettere tutti gli errori contemporaneamente quando il motore si ferma al primo. UI scarta diagnostica obsoleta dopo edit, apre il passo/sezione pertinente, focus e testo accessibili; consente correzione, non cambia input senza consenso. Validazione locale limitata a forma/controlli di presentazione; la conferma rivalida tutto.
### Casi limite aggiuntivi
AC8: 29 febbraio, data scenario uguale al 18esimo compleanno, date di formazione pre-18 ammesse; confronto con validatori reali.
AC9: QA-002-A cambio nascita in entrambe le direzioni, scuola ricostruita, periodi personalizzati preservati, conferma esplicita solo per proposta di riallineamento, diagnostica se lacuna/sovrapposizione.
AC10: diagnostica per ciascuna famiglia minima, fallback sconosciuto, ID non appartenenti alla bozza, richiesta malformata, mondo attivo, nessuna esposizione di stack/seed/dati terzi, nessuna mutazione di stato; stessa decisione valid/invalid prima e dopo intervento. Verificare anche la facciata coordinatore e doppia conferma.
AC11: tutti i valori e campi del setup attuale round-trip, incluso valore frazionario ammesso e importi con virgola italiana, nessun arrotondamento o perdita. Test UI dei sette assi con estremi/centro e priorità zero/100, nessun cambio dopo scelta politica.
AC12: riepilogo invalidato e ritorno diretto dopo edit, errori nel passo corretto, recupero bozza e accessibilità Android. Nessuna validazione dichiarata finché non eseguita.
