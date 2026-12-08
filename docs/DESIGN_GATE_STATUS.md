# Stato operativo del Design Approval Gate

Verifica iniziale: 8 dicembre 2026. Non confondere il workflow proposto con un blocco server attivo.

| Verifica | Evidenza iniziale |
|---|---|
| Repository | Privato, main predefinito; API consente PR (`has_pull_requests: true`) |
| main | `/branches/main`: protected false, enforcement off, nessun required check |
| Dettaglio branch protection | HTTP 403 Resource not accessible by integration: connessione senza accesso amministrativo a questo endpoint |
| Ruleset | HTTP 403: Upgrade to GitHub Pro or make this repository public to enable this feature |
| Modifiche amministrative | Il connettore disponibile non espone modifica visibilità o protezione |

L'utente ha autorizzato esplicitamente pubblicazione e protezione nella chat di implementazione.
L'esito effettivo delle operazioni va verificato e registrato; finché manca evidenza di salvataggio,
non dichiarare repository pubblica, PR obbligatorie o design-check required.

## Configurazione da verificare dopo la prima esecuzione CI

In Settings rendere pubblica la repository come autorizzato; poi Branches/Rules impostare main,
richiedere PR prima del merge, check **design-check**, ramo aggiornato, bloccare force push e
cancellazione e includere amministratori senza bypass ordinario. La validazione del design resta
esplicita e separata dalla review tecnica: l'approvazione di una PR non approva automaticamente
una meccanica. Non imporre una review di un secondo collaboratore se il progetto ha un solo maintainer.

Rileggere la configurazione salvata e gli endpoint accessibili. Annotare commit/PR, esecuzione CI,
controlli richiesti e ogni limite ancora presente. Non pubblicare né modificare piano a pagamento
senza autorizzazione. L'autorizzazione alla pubblicazione è già stata ricevuta per questo intervento.
