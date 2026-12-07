# Registro de Defeitos e Issues — Fraud Detector

**Template oficial no repositório:** [`.github/ISSUE_TEMPLATE/bug_report.md`](../../.github/ISSUE_TEMPLATE/bug_report.md)  
**Rastreabilidade:** Todos os defeitos identificados na auditoria da Iteração 2 para a Iteração 3 foram registrados, reproduzidos, corrigidos e cobertos por testes automatizados.

---

## Tabela Consolidada de Defeitos (Issues)

| ID | Título da Issue | Severidade | Página / Módulo | Requisito Relacionado | Status | Evidência de Correção |
| :--- | :--- | :---: | :--- | :--- | :---: | :--- |
| **#BUG-01** | Formulário `New Account` apenas executava `preventDefault()` sem salvar nem renderizar conta | **Alta** | `js/pages/accounts.js` | RF-02 / US-02 | **Fechado (Resolvido)** | Integração com `addAccount()` em `js/services/storage.js` + re-render reativo |
| **#BUG-02** | Select `#selectAccountType` em `New Transaction` não carregava contas existentes e formulário não persistia | **Crítica** | `js/main.js`, `js/components/addTransaction.js` | RF-04 / US-03 | **Fechado (Resolvido)** | `populateAccountOptions()` + `addTransaction()` acionando `evaluateTransactionFraud()` |
| **#BUG-03** | Botão `#cancel-btn` no modal `New Transaction` não fechava o diálogo | **Média** | `js/main.js` | RF-04 / RNF-01 | **Fechado (Resolvido)** | Verificação `event.target.closest("#cancel-btn")` + restauração de foco |
| **#BUG-04** | Filtros (`Status`, `Risk`, `Rule`, `Period`) e busca de alertas/transações não filtravam registros | **Alta** | `js/components/filters.js`, `js/pages/alerts.js`, `js/pages/transactions.js` | RF-07 / RF-08 / US-05 / US-06 | **Fechado (Resolvido)** | Opções populadas + `filterAlerts()` e `filterTransactions()` em `fraudEngine.js` |
| **#BUG-05** | `package.json` continha objeto vazio `{}` impedindo reprodução e scripts padronizados | **Média** | `package.json` | RNF-03 / RNF-06 | **Fechado (Resolvido)** | `package.json` estruturado + validado por `test_package_json_is_valid_and_complete` |
| **#BUG-06** | Painel `InfoCard` de alertas não permitia alterar status (`Under review`, `Resolved`, `Dismissed`) | **Média** | `js/components/infoCard.js` | RF-07 / US-05 | **Fechado (Resolvido)** | Botões de transição adicionados ao `InfoCard` + `updateAlertStatus()` |

---

## Detalhamento de Reprodução (Exemplo Auditado: `#BUG-02`)

- **Descrição:** Ao clicar em *Analyse my transactions* na Home ou `+ New Transaction` em Transactions, o campo *Account* exibia apenas o placeholder `"Select an account"` sem opções selecionáveis, e o envio não gerava registro nem alerta.
- **Causa Raiz:** Ausência de camada de persistência compartilhada e de acoplamento com o motor heurístico de detecção de fraude.
- **Solução Aplicada:** Criação de `js/services/storage.js` e `js/services/fraudEngine.js`, populando contas dinamicamente e disparando `evaluateTransactionFraud()` no submit.
- **Verificação:** Coberto por `tests/test_fraud_rules_contract.py` e `tests/fraudEngine.test.mjs`.
