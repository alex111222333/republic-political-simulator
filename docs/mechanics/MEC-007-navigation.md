# MEC-007 — Interfaccia a cinque sezioni

Revisione 5 — scelte confermate della prima preview — 2026-12-09 — **proposed**, approval null.
Base motore verificata: `05b1d1816ab461fc310084b3cabbd405def290c0`.
La r5 governa il candidato della prima preview. Le sezioni grafiche r1/r2/r3 e la
visione completa delle cinque schermate restano riferimento estetico/storico o futuro;
in caso di differenza prevalgono inclusioni, esclusioni, contratti mancanti e criteri P1
riportati integralmente nella sezione finale. Nessuna approvazione formale richiesta prima
della chiusura dei punti indicati, nessuna implementazione autorizzata qui.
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


## Perimetro P1 e confronto motore — testo completo candidato r5

Il documento di lettura docs/design/MEC-007-preview-scope.md riproduce il seguente
confronto; l'approvazione eventuale riguarda questa scheda integrale, non allegati
mutabili. La conferma C01/C02/C03 non approva formalmente la specifica completa.

9 dicembre 2026. Proposta r5 con scelte C01/C02/C03 confermate; non approvazione formale. PR #9 di solo design.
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
Prossimo lavoro: chiusura progettuale G01/G02, poi revisione completa per approvazione.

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
R5 registra C01/C02/C03 confermate per P1; r3 rimane riferimento estetico.
Prima della richiesta di approvazione chiudere i contratti G01/G02 coerentemente
con queste scelte. Poi sottoporre la revisione completa
identificata da commit/hash. Nessuna approvazione è dedotta dalla richiesta odierna.
