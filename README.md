# REPUBLIC

Simulatore politico sandbox single player per Android e iOS. Il giocatore controlla un personaggio politico e ne costruisce la carriera attraverso le decisioni e le autorizzazioni della carica che ricopre.

## Avvio

Servono Node.js 20.19.4 o successivo e npm. Il progetto usa Expo SDK 54, React Native e JavaScript.

```sh
npm ci
npm start
```

Per provare l'app su smartphone, scansiona il QR del terminale con un client Expo Go compatibile con SDK 54. Con un emulatore Android configurato, usa `npm run android`. Su macOS con Xcode e il simulatore iOS configurati, usa `npm run ios`.

Per verificare che Metro produca entrambi i bundle, esegui `npx expo export --platform all`.

## Prototipo v0.0.1

- Fonda un partito con 15.000 € e 100 iscritti, oppure scegli uno dei quattro partiti esistenti.
- Scegli un incarico iniziale. La segreteria nazionale iniziale è riservata a chi fonda un partito e permette di vedere il riepilogo della gestione.
- Consulta gli indicatori economici e di carriera e avanza di un giorno o di una settimana dal 1º gennaio 2027.

Gli indicatori sono valori dimostrativi e la partita è conservata in memoria durante l'esecuzione.

Per una verifica manuale, prova entrambi i percorsi di avvio, controlla il blocco del nome vuoto e della segreteria nei partiti esistenti, e verifica che due avanzamenti consecutivi di uno e sette giorni portino al 9 gennaio 2027.

## Struttura e sviluppo

- `index.js` registra l'app in Expo.
- `App.js` gestisce schermate, stato dell'interfaccia e formattazione della data.
- `src/simulation/career.js` contiene le prime regole indipendenti da React Native per il calendario, gli incarichi e le autorizzazioni.

L'evoluzione procede per versioni documentate e verificabili. Il prossimo incremento può introdurre uno stato di simulazione esplicito, con avanzamento del calendario e regole verificabili da Node.js. La migrazione a TypeScript è prevista dopo aver definito le prime strutture del motore.

La visione include carriere attraverso nomine, congressi ed elezioni interne, personaggi autonomi, correnti e relazioni, finanze e strutture territoriali, e attività con durata, personale e costi. Elezioni, Parlamento, coalizioni e governo si collegano a una simulazione economica e demografica. Il gioco è pensato senza sistemi di energia o XP e senza game over per una singola sconfitta.
