# MEC-007 — Interfaccia a cinque sezioni

Revisione grafica 3 — 2026-12-09 — **proposed**, approval null.
Base ufficiale main: `5c433be674beebe5d8a0bee3030f47a93c2db30a`.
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
MEC-003 rev.6 approvata, ora implementing dopo PR #7: incarichi/statuto, hash immutato. MEC-001/004/005/006 proposed:
sedi/permessi/ledger/save bloccano le operazioni pertinenti. MEC-008 proposta futura.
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
