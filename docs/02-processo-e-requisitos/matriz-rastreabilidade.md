# Matriz de Rastreabilidade Bidirecional — Fraud Detector

> Referência teórica: **WIEGERS, Karl; BEATTY, Joy.** *Software Requirements* (3ª ed., Cap. 19): a matriz de rastreabilidade garante que nenhum requisito fique sem implementação/teste e nenhuma funcionalidade exista sem justificativa de negócio.

| Requisito | História (US) | Processo (BPMN) | Módulo / Arquivo Implementado | Caso de Teste Automatizado | Critério / Etapa |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **RF-01** | US-07 | Raia 1 · Autenticar | `js/pages/login.js`, `js/main.js` | `test_all_html_pages_exist_and_are_valid` (`#login-container`) | U3–U5 |
| **RF-02** | US-02 | Raia 1/2 · Cadastrar e persistir conta | `js/components/addAccount.js`, `js/pages/accounts.js`, `js/services/storage.js` | `test_storage_service_exports_and_persists_state`, `generateMaskedAccountNumber` (`fraudEngine.test.mjs`) | U3–U6 |
| **RF-03** | US-02 | Raia 2 · Exibir contas | `js/pages/accounts.js`, `js/components/infoCard.js`, `js/components/statsCard.js` | `calculateAccountStats` (`fraudEngine.test.mjs`), `test_all_html_pages_exist_and_are_valid` | U3–U6 |
| **RF-04** | US-03 | Raia 1/2 · Registrar transação | `js/components/addTransaction.js`, `js/main.js`, `js/services/storage.js` | `test_storage_service_exports_and_persists_state`, `formatSignedAmount` | U3–U6 |
| **RF-05** | US-04 | Raia 3 · Avaliar regras heurísticas | `js/services/fraudEngine.js` (`evaluateTransactionFraud`) | `fraudEngine.test.mjs` (4 testes das 4 regras) + `test_all_four_detection_rules_are_implemented` | U3–U6 |
| **RF-06** | US-04 / US-06 | Raia 3 · Gerar alerta | `js/pages/alerts.js`, `js/components/searchResult.js`, `js/components/pagination.js` | `calculateAlertStats` (`fraudEngine.test.mjs`) | U3–U6 |
| **RF-07** | US-05 | Raia 1/2 · Inspecionar e atualizar alerta | `js/components/filters.js`, `js/components/infoCard.js`, `js/pages/alerts.js` | `filterAlerts` (`fraudEngine.test.mjs`), `updateAlertStatus` (`test_fraud_rules_contract.py`) | U3–U6 |
| **RF-08** | US-06 | Raia 1 · Consultar transações | `js/pages/transactions.js`, `js/components/searchBar.js`, `js/components/pagination.js` | `filterTransactions`, `calculateTransactionStats` (`fraudEngine.test.mjs`) | U3–U6 |
| **RF-09** | US-01 | Preferências de UI | `js/main.js`, `css/global.css`, `css/components.css` | `test_js_module_imports_resolve` | U4–U5 |
| **RF-10** | US-01 | Acessibilidade | `pages/accessibility.html`, `js/pages/accessibility.js`, `js/components/accessibility.js` | `test_accessibility_page_controls_have_labels` | U3–U6 |
| **RNF-01..06** | Todas | Transversal | `css/`, `js/services/`, `.github/workflows/ci.yml`, `package.json` | `tests/test_pages_and_accessibility.py`, `tests/test_fraud_rules_contract.py` | U4–U7 |
