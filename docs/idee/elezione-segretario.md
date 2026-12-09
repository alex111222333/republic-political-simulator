# Idea — Elezione del segretario nazionale e primarie

Autore: Halfox97 — 9 dicembre 2026
Stato: **idea informale da valutare**, nessuna approvazione. Non è una scheda MEC e non autorizza implementazione.
Obiettivo indicativo: v0.0.5 («Carriera, nomine, congressi, elezioni interne» nella ROADMAP).

## Idea
Definire come un partito sceglie il proprio segretario nazionale: quando si vota, chi si può candidare, chi vota, con quale sistema e come si forma la decisione di ogni elettore. Includere la possibilità di **primarie**, chiuse agli iscritti o aperte anche ai simpatizzanti, come procedura prevista dallo statuto.

## Perché
- **Risolve lo stallo della v0.0.3.** MEC-003 rende il segretario nazionale sempre elettivo, ma le elezioni non esistono ancora. Alla scadenza del mandato, o dopo la reggenza di 90 giorni (30–180), il posto resta vacante senza modo di coprirlo. La scheda MEC-003 stessa avverte che la reggenza non risolve la mancanza di elezioni.
- **È il cuore della carriera interna.** Conquistare la segreteria è il primo grande traguardo del giocatore che non fonda un partito.
- **Rende diversi i quattro modelli statutari.** Oggi differiscono soprattutto sulla carta. Le procedure di elezione sono il punto in cui si sentono davvero.

## Cosa è già deciso e va rispettato
Da MEC-003 (approvata):
- Segretario nazionale sempre elettivo: niente nomina né revoca diretta.
- Mandato elettivo da 1 a 6 anni, default 4, fissato dallo statuto alla fondazione. Lo statuto non si modifica in partita finché non esistono procedure congressuali approvate.
- Organo elettore per modello:

  | Modello | Elegge il segretario |
  |---|---|
  | Leaderistico | Congresso |
  | Collegiale | Direzione |
  | Assembleare | Iscritti |
  | Federale | Congresso federale |

- Il congresso in v0.0.3 è «non costituito»: nessun delegato inventato, nessuna votazione fittizia.
- Le masse di iscritti sono aggregate: un'assemblea di migliaia di persone non equivale a migliaia di personaggi.
- Direzione nazionale = segreteria + segretari regionali in carica (membri ex officio).

Da principi e documenti generali:
- Voti e congressi dipendono da regole, delegati, preferenze, risultati e relazioni (GAMEPLAY_SYSTEMS). Niente promozione automatica.
- Nessuna competenza assegna da sola una carica (MEC-002). Niente XP, bonus arbitrari o game over per una sconfitta.
- Stesse regole per giocatore e NPC.

## Punti da approfondire

### 1. Calendario: quando si vota
- **Elezione ordinaria:** a quanto tempo dalla scadenza del mandato si convoca? (proposta: 90 giorni prima, così il voto avviene prima della scadenza e non si apre una vacanza)
- **Elezioni straordinarie:** quali eventi le avviano?
  - dimissioni del segretario;
  - vacanza a fine reggenza;
  - mozione di sfiducia (con quale soglia, da parte di chi?);
  - richiesta di una quota di iscritti o di delegati.
- Il nuovo segretario eletto in via straordinaria fa un mandato **pieno** o **completa** quello del predecessore?
- Esiste un limite di mandati consecutivi? (MEC-003 esclude un limite universale al numero di cariche, ma non parla di rielezioni)
- Cosa succede alla reggenza mentre è in corso l'elezione?

### 2. Procedura: candidature, campagna, voto
- **Requisiti per candidarsi:** iscrizione da almeno N mesi? Firme di sostegno (quante, di chi: iscritti, delegati, membri della direzione)? Incompatibilità con altre cariche?
- **Tempi:** durata della finestra per le candidature e della campagna, in giorni di gioco.
- **Sistema di voto:** maggioranza semplice, maggioranza assoluta con **ballottaggio** tra i primi due, o altro?
- **Quorum:** serve una partecipazione minima? Cosa succede se non viene raggiunta?
- **Caso limite:** se c'è un solo candidato, si vota comunque (sì/no) o è eletto direttamente?
- **Pareggi:** come si risolvono senza introdurre casualità arbitraria?
- **Accettazione:** l'eletto deve accettare come per le nomine (MEC-003)? Cosa succede se rinuncia?

### 3. Chi vota, per ciascun modello
- **Leaderistico e federale (congresso):** come si eleggono i **delegati**? In quanti, con quale ripartizione territoriale (unità effettivamente costituite), con quali regole? Il congresso è un'unica assise o ci sono congressi locali prima?
- **Collegiale (direzione):** la direzione è piccola e formata da titolari di cariche. Il voto è individuale e trasparente tra personaggi veri. Va bene che pochi dirigenti decidano tutto?
- **Assembleare (iscritti):** sono **primarie chiuse**. Come votano migliaia di iscritti aggregati?
- **Primarie aperte:** introdurle come quinta opzione o come variante di un modello? Chi può votare (simpatizzanti, elettori registrati), con quale costo o registrazione? Collegamento futuro con la popolazione simulata.
- **Diritto di voto:** anzianità minima di iscrizione per votare? Quote associative in arretrato (già simulate in v0.0.2) tolgono il diritto di voto?

### 4. Come si forma il voto
- **Personaggi individualizzati** (dirigenti, delegati, NPC con ID): votano in base a cosa?
  - ideologia (7 assi MEC-002);
  - tratti di personalità;
  - competenze del candidato, come stima e non come valore esatto;
  - relazioni e memoria delle interazioni (MEC-008, proposta);
  - risultati del mandato precedente.
- **Iscritti aggregati:** voto per gruppi con distribuzioni di preferenze? Su quali dati, considerando che oggi gli iscritti sono un solo numero per partito?
- **Effetto della campagna:** quali attività della campagna (assemblee, incontri, comunicazione) spostano voti, con quale costo e tempo? Dipende dalle «Attività operative» previste per la v0.0.4.
- **Informazione imperfetta:** il giocatore vede sondaggi interni, stime o nulla? Con quale precisione?
- **Determinismo:** come evitare dadi arbitrari mantenendo un risultato non scontato? (es. seed riproducibile come in MEC-002, variabilità dichiarata)

### 5. Dopo il voto
- **Insediamento:** da quale data decorre il mandato? Si chiude la reggenza?
- **Sconfitta:** il segretario uscente sconfitto mantiene le altre cariche compatibili? Effetti su relazioni e reputazione (solo tramite MEC-008, niente malus fissi)?
- **Correnti:** i candidati sconfitti possono formare una corrente? (correnti fuori scope finora)
- **Ricorsi:** il collegio di garanzia, oggi «futuro, non istanziato», gestisce contestazioni?
- **Storico:** cosa si registra (candidati, voti per candidato, affluenza, turni) e cosa è pubblico o riservato?

## Collegamenti e possibili conflitti
| Meccanica | Rapporto |
|---|---|
| MEC-003 Organigramma (approvata) | Da rispettare: matrice dei modelli, mandati 1–6 anni, segretario sempre elettivo, congresso non costituito. Ogni modifica va proposta esplicitamente. |
| MEC-002 Personaggi (approvata) | Ideologia, tratti e competenze influiscono ma non decidono da soli. Stime NPC solo da informazioni note. |
| MEC-004 Autorizzazioni (proposta, PR #11) | Chi può convocare, candidarsi, vedere i risultati riservati. |
| MEC-005 Contabilità (proposta) | Costi della campagna e dell'organizzazione del voto. |
| MEC-008 Relazioni e memoria (proposta, v0.0.4) | Già indicata per «candidature e rivalità» in v0.0.5: la base del voto dei personaggi. |
| MEC-007 Interfaccia (proposta, PR #9) | Dove compaiono calendario elettorale, candidature e risultati (probabilmente sezioni Partito e Carriera). |
| Principi | Niente voti fittizi, niente bonus arbitrari, nessun game over per una sconfitta. |

## Proposta di suddivisione
Il tema è ampio. Se il responsabile lo accoglie, conviene dividerlo in schede MEC separate, approvabili una alla volta:
1. **Calendario e procedura elettorale interna** (blocchi 1, 2 e 5): può partire per primo e chiude lo stallo della v0.0.3.
2. **Congresso e delegati** (blocco 3 per i modelli leaderistico e federale).
3. **Formazione del voto e campagna** (blocco 4): dipende da MEC-008 e dalle attività della v0.0.4.
4. **Primarie aperte** (eventuale): dipende dalla futura simulazione della popolazione.
