# Stato operativo del Design Approval Gate

Verifica: 8 dicembre 2026. Repository pubblica; protezione main attiva e riletta dopo il salvataggio.

## Protezione verificata

| Impostazione | Stato ed evidenza |
|---|---|
| Visibilità | API repository: private false, visibility public |
| Regola | Classic branch protection main, ID 87576086, applicata a 1 ramo |
| PR prima del merge | Attiva; riletta nel modulo salvato |
| Review di secondo collaboratore | Non richiesta; Require approvals disabilitato per maintainer singolo |
| Check obbligatorio | design-check, sorgente GitHub Actions (app_id 15368) |
| Ramo aggiornato prima del merge | Attivo, configurato insieme al required check |
| Amministratori | Do not allow bypassing selezionato e riletto dopo salvataggio |
| Force push / cancellazione | Non consentiti; entrambe le opzioni disabilitate nel modulo salvato |
| Conferma API ramo | protected true, protection.enabled true, enforcement_level everyone, contexts [design-check] |
| API protezione dettagliata | HTTP 403 Resource not accessible by integration; verifica delle altre opzioni effettuata nell'interfaccia autenticata |

[Regola salvata](https://github.com/alex111222333/republic-political-simulator/settings/branch_protection_rules/87576086).
È una protezione classica: non serve un ruleset separato. Non è stato eseguito un push distruttivo
o un tentativo di cancellazione per provarla; le evidenze sono configurazione persistita e risposta API.
Il proprietario può comunque modificare le regole amministrative in futuro.

## Implementazione e verifiche

- [PR #1](https://github.com/alex111222333/republic-political-simulator/pull/1): registro MEC, specifiche,
  template, checker, workflow e documentazione. L'esito del merge è consultabile nella PR.
- Commit implementazione: 85f51bffd56ddb48f9ae29cd38c4d262cc6d02c3.
- Commit prime evidenze: e57c575c097c254c804f5ac93b65e61e8ee46bf6.
- npm test: 20/20 superati localmente (Windows, Node 26) e in CI (Ubuntu, Node 22).
- [CI iniziale](https://github.com/alex111222333/republic-political-simulator/actions/runs/48133961807)
  e [CI secondo commit](https://github.com/alex111222333/republic-political-simulator/actions/runs/48134546111):
  design-check success; test e confronto base/head superati.
- Gameplay, versione e configurazione v0.0.2 invariati. Sette schede MEC ancora proposed con approval null.
  Nessuna build APK avviata.

## Cronologia amministrativa

Inizialmente main non era protetto; la repository privata impediva l'uso dei ruleset sul piano disponibile.
L'utente ha autorizzato pubblicazione e protezione; dopo la pubblicazione, la configurazione è stata
completata nell'interfaccia GitHub autenticata. La conferma mostrata è stata Branch protection rule created.
Le indicazioni precedenti di protezione ancora assente sono superate dalle verifiche riportate sopra.

## Limiti del gate

Il required check blocca merge privi di esito positivo. Il checker verifica struttura, hash e tracciabilità;
non autentica da solo l'approvazione umana e non valuta la qualità del design o dei test.
L'approvazione di una PR non approva automaticamente una meccanica: valgono le prove esplicite
e la revisione già sul base descritte in [docs/mechanics/README.md](mechanics/README.md).
La revisione umana deve anche controllare modifiche al workflow e al checker stesso.
