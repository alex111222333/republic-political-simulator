# MEC-002 — Personaggi persistenti

Stato: proposed. Target: v0.0.3. Revisione di lavoro 8, 2026-12-08.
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

## Rules
Identità separata da Membership, Appointment, CharacterBiography, CharacterSkills, CharacterPersonality, CharacterIdeology, CharacterEmployment e PersonalFinances. In futuro Relationship, CharacterKnowledge, CharacterGoal, CharacterEvent, Reputation. Il mondo conserva controlledCharacterId; nessuna rigenerazione al tick/caricamento. Età da birthDate e data di gioco. Omonimi ammessi. Incarichi referenziano characterId, non nomi; nessun potere automatico dalle skill. Successione futura non trasferisce patrimonio, incarichi o conoscenze del predecessore.
Flusso: identità, biografia, personalità, ideologia, riepilogo, ingresso in politica (rispettare ruoli disponibili, D02). Stesso generatore e validatore per NPC e giocatore. Seed persistente; proposta +/-5 punti per skill, non rigenerabile nella creazione normale; precisione interna due decimali, UI interi. Fino a 10 iscritti individualizzati aggiuntivi per partito, compatibilmente con totale già esistente e senza duplicare il giocatore/dirigenti. Nessuna crescita artificiale del totale. Distribuzioni iniziali età proposte (18–24,25–34,35–44,45–54,55–65): membri [15,25,25,20,15]%, dirigenti [2,12,28,33,25]%; non requisiti di nomina.
Tratti 0–100: ambition, integrity, riskTolerance, flexibility, sociability, competitiveness, discipline, empathy, assertiveness, patience. NPC distribuzione normale troncata, media 50; deviazione standard parametrica 20, troncamento 0..100. Giocatore configurazione libera, non impone azioni o abilità esclusive.
Ideologia 7 assi -100..100, priorità 0..100: intervento pubblico/libero mercato, redistribuzione/bassa imposizione, progressismo/conservatorismo, libertà individuali/autorità, centralismo/autonomia, sovranismo/integrazione internazionale, tutela ambientale/priorità produttiva. Posizioni private, pubbliche e programma distinti. NPC inizialmente correlati a programma con deviazione standard parametrica 25 per asse, troncamento -100..100. Compatibilità proposta = 100*(1-sum(priority*abs(position-partyPosition)/200)/sum(priority)); se somma zero N/D. Non è consenso né requisito automatico.
Biografia: periodi datati, ore settimanali, categoria, prerequisiti; fine non oltre data scenario, niente doppio conteggio, sovrapposizioni compatibili. Limite totale 70 ore/settimana (studio/lavoro/politica), condiviso. Nessuna esperienza inattiva genera pratica. Formazione obbligatoria di base ricostruita, titolo incompleto non soddisfa prerequisiti. Specializzazioni per materia: magistrale 2 anni, master 1, dottorato 3, corso 3–12 mesi, autonoma variabile; prerequisiti e matrici da completare.
Competenze nell'ordine LEA, ORA, NEG, ORG, ECO, LEG, COM, AMM, DIP, STR: leadership, publicSpeaking, negotiation, organization, economics, legislation, communication, administration, diplomacy, strategicAnalysis.
Formula candidata: E_s=sum(durationYears*intensity*relevance_s), con pertinenza normalizzata 0..1; S_s=clamp(100-85*exp(-0.12*E_s)+delta_s,0,100). Proposta revisione 6: intensity=Q*min(1,hoursPerWeek/40), Q=0.70 formazione, 0.85 lavoro e politica, sostituisce intensità fisse illustrative precedenti; confermare. Decadimento futuro condiviso: per S>15, 15+(S-15)*exp(-0.02*max(0,inactiveYears-2)); per S<=15 lasciare invariato il valore; fuori scope v0.0.3.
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
| Informatica |3|15|10|15|60|10|5|20|20|0|95|
| Lettere e filosofia |3|20|75|35|35|10|20|70|15|10|80|
| Sociologia |3|30|50|40|40|30|30|65|20|25|80|
| Relazioni internazionali |3|30|55|85|45|40|65|65|35|100|80|
| Management |3|90|45|70|90|75|20|55|95|20|80|

Catalogo professionale candidato (reddito netto mensile base in euro, ore full-time, pertinenze). Redditi di prototipo, NON dati osservati; ricalibrare e documentare fonti prima dell'approvazione formale.
| Professione | Netto | Ore | LEA | ORA | NEG | ORG | ECO | LEG | COM | AMM | DIP | STR |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Studente |0|30|10|30|10|30|10|10|30|10|5|45|
| Operaio |1500|40|15|10|20|40|10|5|15|10|0|20|
| Tecnico specializzato |1900|40|25|15|25|65|20|15|20|30|0|60|
| Ingegnere |2500|40|35|25|35|75|35|15|30|45|5|90|
| Dirigente industriale |4200|45|85|55|80|95|80|30|60|90|25|85|
| Commerciante |1900|45|35|40|75|60|65|15|65|55|5|45|
| Imprenditore |3200|50|80|55|85|85|90|35|65|90|25|85|
| Manager |3500|45|90|45|80|95|65|10|60|85|20|80|
| Impiegato amministrativo |1550|40|15|15|25|65|40|30|25|85|0|40|
| Funzionario pubblico |2100|36|40|30|50|70|45|80|35|100|15|70|
| Dirigente pubblico |3800|40|85|55|80|90|65|80|65|100|30|85|
| Avvocato |2700|45|25|75|85|35|20|100|50|35|10|65|
| Consulente legale |2300|40|25|50|75|40|25|95|45|50|15|75|
| Economista |2500|40|20|35|45|40|100|25|40|70|20|90|
| Commercialista |2700|40|20|25|50|65|95|70|35|95|5|75|
| Impiegato bancario |1900|40|20|30|50|45|80|30|50|60|5|45|
| Consulente finanziario |2800|40|25|50|75|55|95|40|65|55|10|80|
| Giornalista |1900|40|25|85|55|45|30|35|100|20|35|80|
| Addetto stampa |1800|40|20|55|50|60|15|25|95|30|25|65|
| Specialista comunicazione |2200|40|45|65|60|75|35|20|100|40|20|80|
| Insegnante |1700|36|60|90|35|60|20|10|85|35|10|50|
| Professore universitario |3200|40|65|95|40|70|35|20|90|45|25|85|
| Medico |3300|40|50|45|35|65|20|20|65|45|5|80|
| Infermiere |1800|38|35|30|35|70|10|15|60|30|0|55|
| Informatico |2200|40|20|15|25|65|15|5|25|30|0|95|
| Designer |1850|40|25|35|45|55|20|5|80|25|5|65|
| Agricoltore |1500|45|30|20|40|70|55|15|25|50|0|45|
| Sindacalista |1900|40|75|85|95|80|50|60|80|35|10|60|
| Operatore sociale |1450|38|40|50|60|55|20|30|75|35|10|50|
| Disoccupato |0|0|0|0|0|0|0|0|0|0|0|0|

Pratica politica candidata (pertinenze): iscritto [15,20,20,30,10,15,25,10,0,15], attivista [45,65,45,75,15,25,80,25,5,35], organizzatore [75,50,65,95,30,35,65,75,10,55], dirigente [95,80,90,85,45,65,85,70,35,85]. Incarichi storici solo se organizzazione esisteva e scenario ammette ruolo; non conferiscono poteri correnti. Non contare studente come esperienza separata quando coincide con lo stesso corso formativo. Prerequisiti professionali completi, qualifiche specifiche, distribuzioni per percorsi e ore ancora da chiudere.

Economia: cashCents, debtCents non negativi, netWorthCents=cashCents-debtCents, reddito/spesa mensile previsti. R=B*(1+0.6*(1-exp(-0.08*Y)))*F_t*F_h; Y anni equivalenti di professione, F_t=1 finché economia territoriale non disponibile, F_h frazione orario rispetto a full-time professionale. Ricostruzione annuale a prezzi costanti, pro-rata periodi parziali, reddito e spese essenziali + variabili; non applicare stipendio attuale retroattivamente. Disavanzi devono avere fonte esplicita, non generare credito illimitato. Condizioni abitative e fonti di sostegno condivise; importi, limiti credito e gestione gap ancora da definire; nessun movimento dinamico in 0.0.3. Fondi personali separati da quelli del partito; non modificare budget iniziale approvato/provvisorio esistente.
Riferimenti verificati per calibrazione, non conversione diretta lordo/netto:
- INPS, 2025, dipendenti privati non agricoli, retribuzione annua media lorda 25.176 EUR: https://www.inps.it/it/it/inps-comunica/notizie/dettaglio-news-page.news.2026.11.online-l-osservatorio-sui-lavoratori-del-settore-privato-non-agricolo.html
- ISTAT, spesa mensile famiglia unipersonale 2025, 2.070 EUR: https://www.istat.it/comunicato-stampa/spese-per-consumi-delle-famiglie-anno-2025/
- ISTAT struttura retribuzioni 2022: https://www.istat.it/comunicato-stampa/la-struttura-delle-retribuzioni-in-italia-anno-2022/
Catalogo versionato offline; mappare professioni, anno, lordo/netto, adattamenti e limiti; mancano ancora calibrazione individuale e fonti specifiche professionali.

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

## Acceptance criteria / Test plan
Test automatici per unicità ID e omonimi; età iniziale 17/66 rifiutate, 18/65 valide se biografia coerente; date/prerequisiti/sovrapposizioni; stessa biografia/seed stessi output; variazione limitata; valori fuori scala/NaN rifiutati; esperienza non pertinente nulla; personalità 100 su tutti i tratti valida; ideologia non riscritta da partito; conteggi iscritti conservati; incarichi referenziano ID; cambio incarico conserva identità; nessuna rigenerazione al tick o load; dati riservati inaccessibili senza permessi; fondi separati e liquidità/debito non negativi; nessun falso storico; stessi validatori AI/player; regressioni v0.0.2. Test normali/limite e round-trip save; npm test e playtest Android per profili e creazione, non eseguiti. Dettagliare fixture numeriche dopo chiusura dei parametri.

## Open decisions before formal approval
Prerequisiti e catalogo specializzazioni completi (incluso infermieristica e qualificazioni), intensità e orari di catalogo, distribuzioni di percorsi/occupazioni e priorità ideologiche, algoritmo delle stime iniziali, calibrazione redditi da dati reali e verifica delle fonti, importi costo vita e sostegno/credito, gestione disavanzi biografici, arrotondamenti e casi limite, fixture. Non dichiarare la revisione implementabile finché questi punti non sono chiusi e il responsabile non approva espressamente la revisione completa.
