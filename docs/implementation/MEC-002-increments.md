# MEC-002 — implementazione incrementale

## Incremento 2 — 2026-12-09

[Cataloghi e biografia](MEC-002-biography.md): 16 percorsi, 30 professioni, ricostruzione scolastica, validazione cronologica/professionale e collegamento della pratica alle competenze. 47/47 test locali superati. Stato implementing; finanze biografiche, generazione NPC e integrazione nell'app ancora da completare. Le parti mancanti elencate nell'incremento 1 sono una fotografia precedente a questo incremento.


## Incremento 1 — 2026-12-09

Base verificato: b9b118c324d773701a4c64254bfb6287ec3e848a (main, PR design #2 e #5 integrate).
Revisione 10 rettificata, SHA-256 `1c2c81d8e36ea8debaaa2dd4b30fdcbe71d8b32dfa9c9e0c5251e57708fd2982`, invariata.
Stato della meccanica: implementing, non implemented/tested/validated nel suo complesso.

### Regole applicate e codice presente

- `dates.mjs`: date gregoriane ISO, giorni UTC, intervalli e anni /365.2425, età compiuta, anniversario bisestile il 1 marzo.
- `character-random.mjs`: FNV-1a su UTF-8, Mulberry32, substream per dominio e chiave, Box-Muller con rejection sampling nei limiti. Nessuna lettura del clock o casualità globale.
- `characters.mjs`: archivio di sole identità, ID worldId + contatore monotono, omonimi, seed/catalogVersion persistiti e controlledCharacterId separato. Inserimento puro e atomico; nessuna cancellazione o selezione di un successore. Limite 18–65 solo per creazione giocatore; per NPC minimo 18, nessun tetto futuro di età introdotto.
- Primitive interne: calcolo skill da esposizione pertinente già validata, dieci tratti senza budget punti, generazione tratti/ideologia NPC e priorità, compatibilità ideologica con N/D a priorità zero, reddito mensile professionale previsto in centesimi. Non sono un validatore biografico o movimenti finanziari.

### Scelte tecniche (non nuove regole di gioco)

Namespace ID: `${worldId}:character:${counter}`. Archivio append-only che verifica sequenza e riferimento controllato: non cancellare record per riutilizzare ID. Nessuna API cambia un'identità già creata. Stato serializzabile senza funzioni.
Composizione non ambigua delle chiavi seed con JSON: `[worldSeed,characterId]`, poi `[characterSeed,domain,key]`, hash FNV-1a. Identificatori skill/tratto stabili, assi ideologici nell'ordine della specifica. CatalogVersion `mec002-r10`; modifiche future alla generazione richiedono versionamento e migrazione, non ricalcolo silenzioso.
Un limite difensivo di 10.000 tentativi nel campionatore produce errore, mai un valore forzato fuori dalla distribuzione.
Questi moduli sono stato interno: nessun export di DTO autorizza una vista privata, nessuna query UI espone seed/skill NPC. Integrazione e proiezioni attendono MEC-004. Nessun comando di nomina o potere da skill.

### Prove effettive

`npm test`: 27/27 superati localmente (Node 26.13.1), incluse 20 regressioni precedenti. Test nuovi: date invalide/bisestili/limiti, 18/65 vs 17/66, omonimi e ID monotoni, input congelati, errori senza mutazione, vettori FNV UTF-8 e Mulberry32, substream indipendenti, fixture 15/53.35/74.40/92.29 e redditi 1995.60/997.80 EUR, valori non finiti, tratti tutti a 100, priorità zero, hash specifiche invariati. Round-trip JSON e conservazione dello stato aggiuntivo attraverso il tick v0.0.2; non sono un salvataggio su dispositivo.
Design-check confrontato con la base Git della PR prima della pubblicazione. [PR #6](https://github.com/alex111222333/republic-political-simulator/pull/6) integrata: head `86a9c99ee50a558a337e45228f0e6f75e95d614d`, merge `5c433be674beebe5d8a0bee3030f47a93c2db30a`. [CI #30](https://github.com/alex111222333/republic-political-simulator/actions/runs/48187851879) riuscita: test e design-check, Node 22. Albero pubblicato confrontato con quello locale testato: identico, `b7b2f6f98918c27d43a7d11841d1c2e9c35ce95f`. Nessuna build APK o playtest effettuati.

### Lavoro ancora necessario

Non integrato in createWorld/App: la versione giocabile resta 0.0.2. Mancano cataloghi completi, generazione e validazione cronologica/professionale della biografia, competenze da periodi, finanze biografiche annuali con prestiti e coperture esplicite, generazione popolazione, proiezioni/stime e flusso creazione/profili. L'incremento non soddisfa tutti i criteri MEC-002.
Dipendenze operative: MEC-003 per incarichi; MEC-004 proposed per permessi/proiezioni; MEC-006 proposed per salvataggi/caricamento/migrazioni; MEC-007 proposed per navigazione. Non introdurre queste funzionalità finché le rispettive revisioni non sono approvate sul base. Nessuna autorizzazione dedotta da roadmap o da questo documento.
