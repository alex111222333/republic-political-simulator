# MEC-002 — Personaggi persistenti

Stato: proposed. Target: v0.0.3. Revisione di lavoro 10 — candidata alla revisione formale, 2026-12-08.
Non autorizza implementazione. Il responsabile ha espresso consenso alla direzione della revisione 4 («direi che per il momento approvo tutto») e successivamente selezionato le 12 preferenze sui cataloghi e formule nella chat 05 — Political Simulation, esplicitamente prima dell'approvazione formale. Non costituisce approvazione della specifica completa; registry.approval resta null.

## Scope
v0.0.3: identità persistente e ID immutabili, generatore condiviso, editor biografia guidato e avanzato, validazione cronologica/professionale, 10 competenze, 10 tratti, 7 assi ideologici con priorità, professione e condizioni economiche iniziali, dirigenti e piccolo bacino di iscritti individualizzati, collegamento agli incarichi, età derivata dal calendario, profili e accesso autorizzato, persistenza. Non implementare qui agenda, contabilità personale dinamica, cambio professione, apprendimento operativo, decadimento, relazioni/conoscenza/reputazione dinamiche, Utility AI completa, pensionamento, mortalità o successione.

## Decisioni di direzione condivise
1. Biografia iniziale determina competenze; 2. stime NPC migliorano con conoscenza; 3. personalità cambia lentamente attraverso esperienze; 4. professione, reddito e patrimonio personale; 5. invecchiamento, pensionamento, mortalità futura; 6. profilo iniziale del giocatore ed evoluzione dalle azioni; 7. età iniziale giocatore 18–65 inclusi; 8. nessuna compensazione artificiale tra biografie; 9. cambio professione futuro; 10. patrimonio derivato da biografia, reddito ed esperienza; 11. dopo decesso continuazione stesso mondo; 12. personalità configurabile senza budget punti; 13. ideologia indipendente dal partito; 14. biografia più piccola variabilità riproducibile; 15. dieci competenze; 16. inizialmente solo liquidità e debiti; 17. cambio personaggio normale solo dopo decesso; 18. successore qualsiasi personaggio esistente vivo e giocabile; 19. dirigenti effettivi e piccolo bacino iscritti individualizzati; 20. editor guidato con avanzato opzionale.
21. 30 professioni; 22. titolo principale, specializzazioni e formazione professionale; 23. apprendimento esponenziale a rendimenti decrescenti; 24. decadimento lento dopo lunga inattività; 25. reddito dipendente da esperienza e orario, territorio in futuro; 26. ricostruzione annuale reddito/spese; 27. spese essenziali fisse e variabili sul reddito; 28. personalità NPC normale centrata su 50; 29. ideologia NPC vicina al partito con divergenze significative; 30. dati reali adattati allo scenario; 31. anche incarichi politici passati coerenti con scenario; 32. seed fisso non modificabile nella creazione normale.

## Ulteriori dieci preferenze condivise
Fonte: chat 05 — Political Simulation, 2026-12-08, messaggio del responsabile «consolido i parametri finali però vorrei capire cosa potrebbe accadere se il personaggio è in bancarotta o non riesce a pagare le spese?». Le dieci opzioni preselezionate nel modulo precedente risultano confermate nella direzione; non è approvazione formale della specifica.
33. Tre condizioni abitative (famiglia, condivisa, indipendente).
34. Sostegno familiare, borse di studio e sussidi come condizioni biografiche.
35. Debiti iniziali solo da prestiti esplicitamente registrati; nessuna conversione automatica del disavanzo in debito.
36. Prerequisiti professionali realistici semplificati.
37. Limite biografico complessivo 70 ore/settimana.
38. Decadimento futuro dopo due anni di inattività, esponenziale 2% annuo della parte sopra la base.
39. Personalità NPC: normale troncata con parametro media 50 e sigma 20.
40. Ideologia NPC: normale troncata attorno al programma con sigma 25.
41. Stime iniziali delle competenze basate sulla biografia pubblica; sconosciute se senza informazioni.
42. Condizioni economiche iniziali generate proceduralmente e mostrate nel riepilogo.
La direzione futura dell'insolvenza e delle spese non pagate è consolidata sotto; non estendere lo scope v0.0.3. Valori illustrativi delle spese essenziali mensili 450/850/1250 EUR secondo abitazione e 25% delle entrate come spese variabili: da calibrare e specificare. Per ogni disavanzo iniziale occorre una copertura esplicita, oppure un modello esplicito di arretrati/bisogni non soddisfatti ancora da definire. Non attribuire prestiti fittizi o liquidità negativa. Le procedure dinamiche di insolvenza, rinegoziazione, eventuali arretrati e recupero richiederanno una specifica successiva e approvazione separata; nessun automatismo di perdita carica, consenso o game over.

## Economia personale futura — sei preferenze condivise
Fonte: chat 05 — Political Simulation, 2026-12-08, messaggio «consolido l'economia personale e volevo chiederti se effettivamente stiamo lavorando su un branch temporaneo adesso», con tutte le sei opzioni iniziali selezionate nel modulo precedente.
43. Conseguenze economiche, professionali e politiche indirette, non simulazione della sopravvivenza.
44. Obbligazioni scadute e non pagate registrate come arretrati con creditore e scadenza, distinti dai prestiti; evitare doppio conteggio.
45. Credito limitato dalla capacità di rimborso; nessun prestito automatico per coprire disavanzi.
46. Possibilità di ristrutturazione consensuale dei debiti secondo regole future.
47. Condizione economica influenza la valutazione delle alternative AI, senza determinare automaticamente comportamenti illeciti.
48. Debiti personali privati salvo obbligo di dichiarazione o divulgazione effettiva.
Nessuna perdita automatica di competenza, consenso, incarico o partita per povertà. Costi e tempo limitano azioni effettive; fondi personali e del partito separati. Possibili strumenti futuri: lavoro, riduzione spese, cambio abitazione, sostegno, ristrutturazione. Queste preferenze definiscono la direzione, non le regole operative definitive. La futura economia personale dinamica necessita di una specifica MEC separata, non ancora autorizzata. La generazione iniziale v0.0.3 deve comunque risolvere esplicitamente eventuali disavanzi biografici prima dell'approvazione formale.

## Revisione 9 — nove decisioni condivise
Fonte: messaggio del responsabile nella chat 05 — Political Simulation «Consolido le decisioni tecniche della revisione 9 di MEC-002» seguito dalle nove opzioni esplicite; richiesta di preparare la specifica, non approvazione formale.
49. Formazione incompleta produce competenze proporzionali alla pratica senza titolo.
50. Infermieristica aggiunta al catalogo, 16 percorsi.
51. Specializzazioni riusano matrici della materia, durata e intensità specifiche.
52. Distribuzioni iniziali differenziate dirigenti/iscritti, nessun privilegio futuro.
53. Nuovi redditi base della revisione 9 (tabella aggiornata).
54. Liquidità e debiti zero a 18 anni.
55. Correggere condizioni procedurali incompatibili; editor segnala errori senza inventare denaro.
56. Intervalli stimati esclusivamente dalla biografia conosciuta.
57. Intensità derivata da ore effettive e qualità della pratica.

## Rules
Identità separata da Membership, Appointment, CharacterBiography, CharacterSkills, CharacterPersonality, CharacterIdeology, CharacterEmployment e PersonalFinances. In futuro Relationship, CharacterKnowledge, CharacterGoal, CharacterEvent, Reputation. Il mondo conserva controlledCharacterId; nessuna rigenerazione al tick/caricamento. Età da birthDate e data di gioco. Omonimi ammessi. Incarichi referenziano characterId, non nomi; nessun potere automatico dalle skill. Successione futura non trasferisce patrimonio, incarichi o conoscenze del predecessore.
Flusso: identità, biografia, personalità, ideologia, riepilogo, ingresso in politica (rispettare ruoli disponibili, D02). Stesso generatore e validatore per NPC e giocatore. Seed persistente; +/-5 punti per skill, non rigenerabile nella creazione normale; precisione interna due decimali, UI interi. Fino a 10 iscritti individualizzati aggiuntivi per partito, compatibilmente con totale già esistente e senza duplicare il giocatore/dirigenti. Nessuna crescita artificiale del totale. Distribuzioni iniziali età proposte (18–24,25–34,35–44,45–54,55–65): membri [15,25,25,20,15]%, dirigenti [2,12,28,33,25]%; non requisiti di nomina.
Tratti 0–100: ambition, integrity, riskTolerance, flexibility, sociability, competitiveness, discipline, empathy, assertiveness, patience. NPC distribuzione normale troncata, media 50; deviazione standard parametrica 20, troncamento 0..100. Giocatore configurazione libera, non impone azioni o abilità esclusive.
Ideologia 7 assi -100..100, priorità 0..100: intervento pubblico/libero mercato, redistribuzione/bassa imposizione, progressismo/conservatorismo, libertà individuali/autorità, centralismo/autonomia, sovranismo/integrazione internazionale, tutela ambientale/priorità produttiva. Posizioni private, pubbliche e programma distinti. NPC inizialmente correlati a programma con deviazione standard parametrica 25 per asse, troncamento -100..100. Compatibilità proposta = 100*(1-sum(priority*abs(position-partyPosition)/200)/sum(priority)); se somma zero N/D. Non è consenso né requisito automatico.
Biografia: periodi datati, ore settimanali, categoria, prerequisiti; fine non oltre data scenario, niente doppio conteggio, sovrapposizioni compatibili. Limite totale 70 ore/settimana (studio/lavoro/politica), condiviso. Nessuna esperienza inattiva genera pratica. Formazione obbligatoria di base ricostruita, titolo incompleto non soddisfa prerequisiti. Specializzazioni per materia: magistrale 2 anni, master 1, dottorato 3, corso 3–12 mesi, autonoma variabile; prerequisiti e matrici da completare.
Competenze nell'ordine LEA, ORA, NEG, ORG, ECO, LEG, COM, AMM, DIP, STR: leadership, publicSpeaking, negotiation, organization, economics, legislation, communication, administration, diplomacy, strategicAnalysis.
Formula candidata: E_s=sum(durationYears*intensity*relevance_s), con pertinenza normalizzata 0..1; S_s=clamp(100-85*exp(-0.12*E_s)+delta_s,0,100). intensity=Q*min(1,hoursPerWeek/40), Q=0.70 formazione, 0.85 lavoro e politica, sostituisce intensità fisse illustrative precedenti. Decadimento futuro condiviso: per S>15, 15+(S-15)*exp(-0.02*max(0,inactiveYears-2)); per S<=15 lasciare invariato il valore; fuori scope v0.0.3.
Catalogo formativo candidato: durata anni e pertinenze 0..100 (ordine sopra).
| Formazione | Durata | LEA | ORA | NEG | ORG | ECO | LEG | COM | AMM | DIP | STR |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Licenza media |3|10|20|10|20|5|5|20|5|0|20|
| Diploma liceale |5|10|35|10|25|10|10|30|15|5|40|
| Diploma tecnico |5|10|15|10|60|25|10|20|35|0|65|
| Diploma professionale |5|15|15|20|60|15|5|20|30|0|40|
| Economia |3|25|25|40|45|100|25|30|75|10|80|
| Giurisprudenza |5|20|65|70|35|25|100|50|60|25|70|
| Scienze politiche |3|40|55|60|35|55|75|60|40|80|75|
| Ingegneria |3|20|15|20|75|30|10|20|35|0|95|
| Comunicazione |3|30|80|40|50|15|15|100|25|15|55|
| Medicina |6|30|25|25|65|10|10|45|25|0|85|
| Infermieristica |3|25|25|25|70|10|15|55|25|0|60|
| Informatica |3|15|10|15|60|10|5|20|20|0|95|
| Lettere e filosofia |3|20|75|35|35|10|20|70|15|10|80|
| Sociologia |3|30|50|40|40|30|30|65|20|25|80|
| Relazioni internazionali |3|30|55|85|45|40|65|65|35|100|80|
| Management |3|90|45|70|90|75|20|55|95|20|80|

Catalogo professionale candidato (reddito netto mensile base in euro, ore full-time, pertinenze). Redditi base revisione 9, approvati come parametri di design; adattamenti progettuali ispirati a fonti aggregate, NON stime osservate per singola professione. Base netta mensile equivalente su 12 mensilità; lavoratori autonomi modellati come reddito personale equivalente.
| Professione | Netto | Ore | LEA | ORA | NEG | ORG | ECO | LEG | COM | AMM | DIP | STR |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Studente |0|30|10|30|10|30|10|10|30|10|5|45|
| Operaio |1300|40|15|10|20|40|10|5|15|10|0|20|
| Tecnico specializzato |1550|40|25|15|25|65|20|15|20|30|0|60|
| Ingegnere |1850|40|35|25|35|75|35|15|30|45|5|90|
| Dirigente industriale |3500|45|85|55|80|95|80|30|60|90|25|85|
| Commerciante |1500|45|35|40|75|60|65|15|65|55|5|45|
| Imprenditore |2500|50|80|55|85|85|90|35|65|90|25|85|
| Manager |2500|45|90|45|80|95|65|10|60|85|20|80|
| Impiegato amministrativo |1350|40|15|15|25|65|40|30|25|85|0|40|
| Funzionario pubblico |1700|36|40|30|50|70|45|80|35|100|15|70|
| Dirigente pubblico |3000|40|85|55|80|90|65|80|65|100|30|85|
| Avvocato |1800|45|25|75|85|35|20|100|50|35|10|65|
| Consulente legale |1600|40|25|50|75|40|25|95|45|50|15|75|
| Economista |1800|40|20|35|45|40|100|25|40|70|20|90|
| Commercialista |1800|40|20|25|50|65|95|70|35|95|5|75|
| Impiegato bancario |1550|40|20|30|50|45|80|30|50|60|5|45|
| Consulente finanziario |1800|40|25|50|75|55|95|40|65|55|10|80|
| Giornalista |1400|40|25|85|55|45|30|35|100|20|35|80|
| Addetto stampa |1450|40|20|55|50|60|15|25|95|30|25|65|
| Specialista comunicazione |1650|40|45|65|60|75|35|20|100|40|20|80|
| Insegnante |1450|36|60|90|35|60|20|10|85|35|10|50|
| Professore universitario |2500|40|65|95|40|70|35|20|90|45|25|85|
| Medico |2700|40|50|45|35|65|20|20|65|45|5|80|
| Infermiere |1500|38|35|30|35|70|10|15|60|30|0|55|
| Informatico |1750|40|20|15|25|65|15|5|25|30|0|95|
| Designer |1450|40|25|35|45|55|20|5|80|25|5|65|
| Agricoltore |1200|45|30|20|40|70|55|15|25|50|0|45|
| Sindacalista |1500|40|75|85|95|80|50|60|80|35|10|60|
| Operatore sociale |1250|38|40|50|60|55|20|30|75|35|10|50|
| Disoccupato |0|0|0|0|0|0|0|0|0|0|0|0|

Pratica politica candidata (pertinenze): iscritto [15,20,20,30,10,15,25,10,0,15], attivista [45,65,45,75,15,25,80,25,5,35], organizzatore [75,50,65,95,30,35,65,75,10,55], dirigente [95,80,90,85,45,65,85,70,35,85]. Incarichi storici solo se organizzazione esisteva e scenario ammette ruolo; non conferiscono poteri correnti. Non contare studente come esperienza separata quando coincide con lo stesso corso formativo. Prerequisiti professionali completi, qualifiche specifiche, distribuzioni per percorsi e ore ancora da chiudere.

Economia: cashCents, debtCents non negativi, netWorthCents=cashCents-debtCents, reddito/spesa mensile previsti. R=B*(1+0.6*(1-exp(-0.08*Y)))*F_t*F_h; Y anni equivalenti di professione, F_t=1 finché economia territoriale non disponibile, F_h frazione orario rispetto a full-time professionale. Ricostruzione annuale a prezzi costanti, pro-rata periodi parziali, reddito e spese essenziali + variabili; non applicare stipendio attuale retroattivamente. Disavanzi devono avere fonte esplicita, non generare credito illimitato. Condizioni abitative e fonti di sostegno condivise; importi, limiti credito e gestione gap ancora da definire; nessun movimento dinamico in 0.0.3. Fondi personali separati da quelli del partito; non modificare budget iniziale approvato/provvisorio esistente.
Riferimenti verificati per calibrazione, non conversione diretta lordo/netto:
- INPS, 2025, dipendenti privati non agricoli, retribuzione annua media lorda 25.176 EUR: https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.11.online-l-osservatorio-sui-lavoratori-del-settore-privato-non-agricolo.html
- ISTAT, spesa mensile famiglia unipersonale 2025, 2.070 EUR: https://www.istat.it/comunicato-stampa/spese-per-consumi-delle-famiglie-anno-2025/
- ISTAT struttura retribuzioni 2022: https://www.istat.it/comunicato-stampa/la-struttura-delle-retribuzioni-in-italia-anno-2022/
Catalogo versionato offline. Fonti aggregate verificate 2026-12-08; non sono una conversione statistica lordo/netto. La calibrazione individuale è scelta di scenario, da validare tramite playtest; non rivendicare corrispondenza empirica per professione.

## Permissions
Identità pubblica, biografia pubblicata e incarichi pubblici accessibili; informazioni riservate solo se titolare o autorizzato da MEC-004. Competenze/tratti NPC non esposti come verità: stime fondate su evidenze consentite, altrimenti sconosciuto. Ambizioni, convinzioni private, patrimonio e relazioni altrui non visibili automaticamente. Nessun accesso onnisciente AI. Tutti i comandi validati dal motore, non dalla sola UI; player e NPC stessi vincoli.

## Systemic effects
Identità/biografia determinano condizioni iniziali, non consenso o cariche automatiche. Incarichi determinano autorità; cambio incarico non cancella storia. Individualizzazione conserva conteggi iscritti. In futuro pratica pertinente cambia capacità, attività produce risultati e percezioni; nessun XP/livelli/energia. Relazioni direzionali (fiducia, simpatia, rispetto, sostegno, rivalità) separate da conoscenza e reputazione per pubblico (notorietà, approvazione, credibilità, autorevolezza); memorie causali con fonte, data e visibilità. Utility AI futura sceglie azioni ammissibili da obiettivi, costi, rischi, informazioni e tratti; stessa risoluzione del giocatore. Questi sistemi richiedono proprie specifiche prima dello sviluppo.

## Dependencies
MEC-003 incarichi/organigramma, MEC-004 permessi, MEC-006 salvataggi, MEC-007 navigazione, MEC-005 per eventuali trasferimenti monetari futuri. GDD, GAMEPLAY_SYSTEMS, UI_UX_GUIDELINES, ROADMAP. Preservare v0.0.2; migrazione versionata se applicabile, non inventare eventi passati. Nessuna modifica codice o roadmap in questa bozza.

## Statistics
Età anni compiuti da birthDate/calendario; competenze 0..100 da biografia, matrice e seed; personalità 0..100 da input/generatore; ideologia -100..100 e priorità 0..100; redditi e patrimonio centesimi, condizioni iniziali ricostruite e dichiarate; appartenenza e incarichi da registri. Provenienza delle stime, data, precisione, visibilità; storico degli eventi reali da inizio partita; biografie sintetiche esplicitamente dati iniziali, non serie osservate. Nessun dato dimostrativo presentato come simulato.

## Design principles
DP-01–DP-10: personaggio non mondo, effetti misurabili, nessun controllo inerte, causalità/storico, parità, autorizzazioni, niente XP, continuità, profondità.

## Acceptance criteria
Test automatici per unicità ID e omonimi; età iniziale 17/66 rifiutate, 18/65 valide se biografia coerente; date/prerequisiti/sovrapposizioni; stessa biografia/seed stessi output; variazione limitata; valori fuori scala/NaN rifiutati; esperienza non pertinente nulla; personalità 100 su tutti i tratti valida; ideologia non riscritta da partito; conteggi iscritti conservati; incarichi referenziano ID; cambio incarico conserva identità; nessuna rigenerazione al tick o load; dati riservati inaccessibili senza permessi; fondi separati e liquidità/debito non negativi; nessun falso storico; stessi validatori AI/player; regressioni v0.0.2.

## Test plan
Test normali/limite e round-trip save; npm test e playtest Android per profili e creazione, non eseguiti. Dettagliare fixture numeriche dopo chiusura dei parametri.

## Parametri tecnici candidati alla revisione formale (rev.10)
Le seguenti chiusure sono proposte tecniche nuove, da approvare esplicitamente con l'intera revisione. Prevalgono sulle precedenti formulazioni illustrative in caso di conflitto.

### Date, identità, riproducibilità
Date ISO YYYY-MM-DD gregoriane, intervalli semiaperti [start,end), giorni UTC senza dipendenza dal fuso; età anni compiuti (29 febbraio: compleanno 1 marzo negli anni non bisestili). Durata anni = giorni/365.2425, ore settimanali finite 0..70, controllo somma per ogni segmento fra confini temporali, rifiuto sovrapposizione di due impieghi full-time e duplicati esatti; formazione e politica possono coesistere. Formazione prima di 18 ammessa, lavoro/politica modellati da 18. Identità: worldId + contatore persistente monotono, characterId non riutilizzato; birthDate, name, residenceId, birthplaceId, createdAt, status. Nome non chiave. Seed mondo uint32 e seed individuale derivato deterministicamente da worldSeed e characterId (FNV-1a UTF-8 32 bit); PRNG Mulberry32 con substream per dominio e chiavi stabili; delta skill = -5+10*u, u in [0,1). Non cambiare seed durante editor, non rigenerare a load; catalogVersion e valori persistiti. Ordine iterazione ID stabili. Nessuna dipendenza esterna. Intervalli normali mediante Box-Muller con rejection sampling nei limiti; priorità ideologiche NPC intere uniformi 0..100. NPC indipendenti senza programma: normale centrata 0 sigma 45 troncata. Età NPC iniziali nelle fasce già indicate, uniforme per anno e giorno valido all'interno. Giocatore sceglie età 18..65, data nascita coerente.

### Formazione e lavoro
Licenza media 11–14, diploma 14–19; percorso base generato una volta. A 18 anni è possibile essere ancora studente; nessun titolo futuro. Lauree dopo diploma; triennale 3 anni (magistrale compatibile 2, master 1 dopo laurea, dottorato 3 dopo magistrale/ciclo unico); Giurisprudenza 5, Medicina 6, Infermieristica 3. Qualificazioni: avvocato/commercialista 18 mesi dopo titolo compatibile, consulente finanziario 6 mesi dopo titolo economico, insegnante 1 anno dopo titolo compatibile, medico/infermiere 0 mesi aggiuntivi (qualificazione contestuale al titolo completato), tecnico/operatore sociale corso 6 mesi, addetto stampa corso 6 mesi. Regole di scenario, non norme italiane reali. Corso professionale 3..12 mesi, autonoma da 1 mese; materia selezionata tra catalogo, riusa matrice. Full-time formazione 40h/settimana (scuola 30), corso 20, autonoma 5, qualificazione 30, dottorato 40; Q=0.70 formazione ordinaria/corso/master/magistrale, 0.85 dottorato/qualifica, 0.50 autonoma; lavoro e politica Q=0.85. I=Q*min(1,H/40). Esperienza incompleta contribuisce giorni effettivi ma non qualifica. Studente solo stato, non pratica duplicata; disoccupazione zero pratica.
Requisiti (formazione base=licenza media; titolo compatibile indicato):
- Operaio, commerciante, imprenditore, agricoltore: base; tecnico: diploma tecnico o corso pertinente; ingegnere: Ingegneria; dirigente industriale: 5 anni equivalenti in industria (operaio/tecnico/ingegnere); manager: 3 anni equivalenti in industria/impresa/amministrazione; impiegato amministrativo/bancario: diploma; funzionario pubblico: laurea; dirigente pubblico: laurea e 5 anni equivalenti impiegato amministrativo/funzionario.
- Avvocato: Giurisprudenza+qualifica; consulente legale: Giurisprudenza; economista: Economia; commercialista: Economia+qualifica; consulente finanziario: Economia+qualifica.
- Giornalista: Comunicazione o 1 anno pratica pertinente (formazione professionale o addetto stampa); addetto stampa: diploma+corso Comunicazione; specialista comunicazione: Comunicazione o 2 anni giornalista/addetto stampa/designer.
- Insegnante: laurea+qualifica; professore universitario: dottorato+3 anni equivalenti attività accademica (insegnamento o ricerca documentata); medico: Medicina+qualifica; infermiere: Infermieristica+qualifica.
- Informatico: Informatica/Ingegneria o corso pertinente + 1 anno pratica autonoma documentata; designer: Comunicazione o corso pertinente + 1 anno pratica autonoma; sindacalista: 1 anno attività sindacale documentata (categoria esperienza politica, nessun incarico attuale implicito); operatore sociale: corso Sociologia; studente: formazione in corso; disoccupato: nessuno.
Anni equivalenti requisito lavoro = giorni/365.2425 * min(1,H/Hfulltime), conteggiare unione periodi compatibili senza superare 1 per anno; nessun requisito soddisfatto tramite la professione ancora da iniziare. Attività preparatorie non retribuite, usano matrice pertinente e ore esplicite; non generano titolo se incomplete. Politica: ore default 2/8/12/20/40 per iscritto/attivista/organizzatore/dirigente part-time/full-time. Organizzazione storica e date richieste; se scenario non offre storia verificabile, usare solo esperienza generica di attivismo non attribuita a cariche fittizie. Incarichi presenti decisi da MEC-003 e configurazione scenario.

### Generazione NPC
Fasce istruzione [media,diploma,laurea,post-laurea]: membri [20,45,30,5], dirigenti [5,30,50,15]. Settori [industria,impresa,amministrazione,giuridico,economia,comunicazione,istruzione,sanità,digitale,sociale,altro]: membri [20,10,10,4,7,5,12,7,8,7,10], dirigenti [10,15,20,15,12,8,8,4,3,4,1], normalizzare somma (membri 100, dirigenti 100). Associazioni: industria operaio/tecnico/ingegnere/dirigente industriale; impresa commerciante/imprenditore/manager; amministrazione impiegato amministrativo/funzionario/dirigente pubblico; giuridico avvocato/consulente legale; economia economista/commercialista/impiegato bancario/consulente finanziario; comunicazione giornalista/addetto stampa/specialista comunicazione; istruzione studente/insegnante/professore; sanità medico/infermiere; digitale informatico/designer; sociale sindacalista/operatore sociale; altro agricoltore/disoccupato. Campionare fascia compatibile con età poi percorso uniforme compatibile; settore con professioni raggiungibili e professione uniforme tra candidati; costruire prerequisiti in ordine cronologico, usare periodi minimi e impiego corrente fino allo scenario; se spazio residuo, periodo studio/lavoro precedente compatibile, altrimenti inattività esplicita. Per ogni tentativo validare; massimo 64 tentativi deterministici, fallback biografia minima valida (formazione base, eventuale diploma in corso, disoccupato, sostegno esplicito) senza modificare ID, età, ruolo assegnato. Fallback non assegna prerequisiti fittizi. Se fallback impossibile, errore scenario senza creare mondo parziale. Dirigenti possono essere disoccupati, non condizionare carica a skill. Inizialmente fino a 10 iscritti ordinari oltre dirigenti per partito, sempre dentro totale esistente; giocatore conta una volta, cariche vacanti rimangono tali.

### Finanze biografiche
Inizio 18esimo compleanno, cash=debt=0. Ricostruzione annuale con sottoperiodi in ordine cronologico ai cambi di lavoro/abitazione e confini mensili; importi mensili pro-rata giorni/giorni mese, reddito calcolato all'inizio di ogni mese usando esperienza equivalente nella professione già maturata (F_h=min(1,H/Hfulltime), 0 se inattivo); annualità somma dei movimenti, prezzi costanti, nessuna inflazione. Arrotondare ogni movimento a centesimi nearest half-up per importi non negativi; sommare interi safe integer. Costi essenziali 450/850/1250 EUR al mese (famiglia/condivisa/indipendente), variabili 25% delle entrate professionali e di sostegno, escluse erogazioni prestito. Sostegno familiare, borse, sussidi sono eventi sintetici espliciti da scenario con inizio/fine e importo; proposta limiti mensili rispettivamente 600/500/600 EUR, borse solo in formazione, sussidi solo disoccupati per massimo 12 mesi cumulativi biografici; nessun diritto reale implicito. Generatore prova prima copertura tramite risparmi e abitazione più economica compatibile, poi sostegni disponibili esplicitamente scelti con seed; supporto di fallback familiare 600 EUR/mese copre 450+150 variabili, solo se dichiarato nel profilo sintetico; non aggiungerlo silenziosamente a input manuale. Non modificare dati espliciti del giocatore; segnalare deficit e consentire rigenerazione dei soli periodi non bloccati, stesso seed. Prestito biografico opzionale esplicito con creditore sintetico, data, capitale, rimborso mensile, durata; modello semplificato senza interessi per v0.0.3, capitale massimo 12 volte reddito mensile netto professionale al momento del prestito, rata <=20% di reddito e non superiore al surplus dopo spese, durata 1..120 mesi, nessun prestito senza reddito; ultima rata limitata al residuo. Pagamenti solo se coperti. Nessun disavanzo trasformato in prestito o arretrato automaticamente; biografia con obbligazione non coperta invalida in v0.0.3, correzione o errore. Debiti dinamici e arretrati futuri separati. Patrimonio netto cash-debt, entrate/spese previste ultimo stato non movimenti effettivi durante partita. Mostrare etichetta condizioni iniziali, nessun pulsante operativo. Il capitale iniziale del partito rimane indipendente secondo D02/D08; provenienza del finanziamento di partenza non simulata in MEC-002, non addebitare automaticamente il patrimonio personale.

### Stime e permessi
Projection di profilo distinta dallo stato reale. Proprietario vede valori propri; NPC/player osservatore solo campi pubblici o autorizzati. Per skill s: Eknown = somma contributi di soli periodi divulgati e pertinenti (durata/ore/qualità/matrice noti; se incompleti non usare valori privati). Se Eknown=0, unknown. Emax = Eknown + anni dal compimento 11 fino a data scenario * 70/40 * 0.85 (limite conservativo; sottrarre ore già documentate tramite segmenti per restringere, non accedere a dati nascosti); per ciascun segmento non noto, massimo pratica aggiuntiva = giorni/365.2425 * 0.85 * max(0,70-Hknown)/40. Applicare limite storico a data creazione, non inventare esperienza durante gioco nella v0.0.3. Intervallo = [max(0,floor(100-85*exp(-.12*Eknown)-5)),min(100,ceil(100-85*exp(-.12*Emax)+5))]. Conservativo, non intervallo probabilistico; restringimento con evidenze nuove ammissibili. Età pubblica e biografia pubblicata (titoli completati e professione corrente con date e orario se dichiarati), storico incarichi pubblici. Nessun tratto/ideologia privata/finanza NPC rivelati dal calcolo. Nessun accesso al seed altrui o ai valori effettivi tramite DTO/UI; MEC-004 valida accessi. Non inventare osservazioni precedenti. In futuro apprendimento/decadimento richiede aggiornamento delle stime.

### Fixture matematiche
Calcolo con delta=0 e E=[0,5,10,20]: 15.00, 53.35, 74.40, 92.29. R base 1500, Y=10, F_h=1: 1995.60 EUR; 50% orario: 997.80. Cash 500000 cent, debt 800000 -> -300000. Studente presso famiglia con sostegno 600 mensile: 450+150 spese, zero risparmio; senza sostegno e cash zero, errore. Prestito 1200, rimborso 100, 3 rate pagate: residuo 900; capitale e rimborso non sono reddito/spesa di consumo. Lavoro 40 + politica 20 valido se prerequisiti rispettati; 40+40 invalido. Età 18 con diploma futuro non valido. Stima senza evidenza pertinente unknown, cambiando skill privata/seed del soggetto a biografia pubblica identica l'intervallo resta identico. Verificare anche bisestili, intervalli parziali, monotonicità, limiti, seed invariato, replay, errori atomici, nessun doppio conteggio, privacy e regressioni. Questi sono calcoli di riferimento, non test del codice.

## Stato revisione formale
57 preferenze condivise; le nuove chiusure tecniche della revisione 10 (matrice infermieristica, algoritmi seed, regole cronologiche, qualificazioni, fallback, priorità, sostegni, credito, stime conservative, arrotondamenti) sono candidate sottoposte al responsabile. Le fonti economiche aggregate sono state verificate ma i valori professionali restano adattamenti di scenario, non validazione empirica. Dipendenze MEC-003/004/006/007 devono essere approvate e integrate prima delle rispettive funzionalità; nessuna implementazione autorizzata oggi. Registry proposed, approval null. Nessun test motore eseguito. 
