# MEC-007 r7 · Date Picker · QA-001-A

Il riferimento [HTML](../design/references/MEC-007/date-picker-r7.html) e la [conferma UI/UX](../design/references/MEC-007/date-picker-r7.md) sono su `main` dalla [PR #23](https://github.com/alex111222333/republic-political-simulator/pull/23), merge `215fbc6131a601f257a4859a8a983080e3c52349`. Il mockup è fissato al commit `8e5e2bb6a518cb69de98b606d4c6ad2a5e74d12f`. La specifica approvata mantiene lo SHA-256 `4d998dac18591cb1bc771812669c00b3cea221a626ed4fe485ae460a07e82bc8`.

Il componente `DateField` incorpora lo stesso input HTML `type=date` del riferimento in una WebView locale, così il tap apre il selettore della piattaforma. La WebView invia al creator la data civile ISO, il campo mostra `GG/MM/AAAA` e il creator ricalcola l'età con `ageOn`. Il controllo gestisce i limiti di ogni campo, conserva le date diventate incompatibili e mantiene gli errori contestuali. Per formazione, periodi lavorativi e altre attività, abitazioni, sostegni e prestiti si usa lo stesso componente. La validazione delle relazioni tra campi continua a spettare al motore. `expo-system-ui` dichiara il tema dark all'host Android, mentre l'input dichiara `color-scheme: dark`. Il meccanismo di apertura, i comandi e l'aspetto del popup possono variare con WebView, sistema operativo e locale.

## Confronto e prove

Desktop Windows, Chrome 158.0.8127.108, tema dark, locale it-IT, device scale e font scale 1. Le coppie confrontano il riferimento e il documento HTML eseguito dal componente alla stessa larghezza, con fixture dichiarata. Il documento del campo è stato eseguito in Chromium dentro un iframe da 48 px, con bridge simulato. Il log riporta il tap e la chiamata nativa a `showPicker`, Escape e il commit ISO. Le immagini rappresentano il campo chiuso. L'acquisizione del popup e la verifica dell'integrazione React Native richiedono un ambiente mobile avviabile.

| Viewport | Riferimento | Documento del campo | Interazione |
| --- | --- | --- | --- |
| 320 × 700 | [Identità e biografia](evidence/QA-001-A/reference-320.png) | [Campo chiuso](evidence/QA-001-A/field-320.png) | [Sequenza Chromium](evidence/QA-001-A/chromium.txt) |
| 390 × 700 | [Identità e biografia](evidence/QA-001-A/reference-390.png) | [Campo chiuso](evidence/QA-001-A/field-390.png) | [Sequenza Chromium](evidence/QA-001-A/chromium.txt) |

### Matrice D13

| Criterio | Evidenza | Esito |
| --- | --- | --- |
| Apertura dal campo, popup aperto/chiuso, scelta di giorno/mese/anno e navigazione ad anni lontani | Il documento del campo apre `showPicker` e conserva il valore dopo Escape su Chromium. Mancano screenshot e navigazione del popup nell'app. | NOT RUN sul runtime mobile |
| Nascita, età immediata e soglie 18/65 | Test su limiti e bisestili, aggiornamento del mockup da 28 a 26 anni, binding del creator da provare nell'app. | NOT RUN sul runtime mobile |
| Riuso in biografia e finanze, conservazione delle date e dei periodi | Componente condiviso, test di motore di QA-002-A. Verifica delle schermate pendente. | NOT RUN sul runtime mobile |
| Date civili e limiti | Test Node per ISO, bisestili, range vuoto e intervallo economico di durata zero. Chromium scarta il valore fuori range e lo svuotamento. | PASS automatico |
| Errori e accessibilità | Campo 48 px in Chromium. TalkBack/VoiceOver, tastiera, scroll, safe area, font maggiorato e schermi mobili ancora da provare. | NOT RUN sul runtime mobile |
| Regressioni del riepilogo, conferma atomica e Design Approval Gate | `npm test` con 91 test superati e bundle JS Android esportato. CI collegata alla PR. | PASS automatico |

L'emulatore Android API 35 ha rifiutato l'avvio accelerato e il tentativo software non ha prodotto un dispositivo utilizzabile. Le prove Chromium sono parziali. D13 resta **NOT RUN** per la parte mobile e blocca il merge. La review UI/UX deve indicare esito e SHA dell'head della PR. Il playtest fisico resta nella [issue #17](https://github.com/alex111222333/republic-political-simulator/issues/17). Nessuna build APK di release avviata.

## QA Android automatizzata (GitHub Actions)

La issue [#25](https://github.com/alex111222333/republic-political-simulator/issues/25) registra le verifiche manuali del 14 dicembre, inclusa la difformità cromatica del popup nativo e i casi pendenti. Su richiesta del responsabile, il workflow `Android UI QA` avvia un emulatore Android API 35 x86_64 su runner GitHub, compila un APK di test dal commit esatto della PR e interagisce con i controlli reali tramite ADB/UIAutomator. I test in `tests/android/date_picker_qa.py` usano dati fittizi; acquisiscono PNG, gerarchie UI, risultati, versione WebView e log di supporto nell'artefatto del run, anche in caso di errore.

Prima esecuzione remota da verificare. Il risultato automatico copre solo i casi realmente eseguiti, e non sostituisce la review di fedeltà visiva, accessibilità e il playtest fisico F05. Nessun cambiamento al gameplay, alle regole o alla specifica approvata. La build è destinata alla QA CI; il workflow manuale di rilascio APK resta distinto.

