# Roteiro de Retomada e Transição (Handover) — Fraud Detector

**Objetivo:** Garantir que qualquer desenvolvedor ou avaliador terceiro consiga **clonar, executar, testar, depurar e evoluir** o sistema de forma autônoma (Critério 4 e Critério 7).

---

## 1. Pré-requisitos e Ambiente Reproduzível

- **Obrigatório para executar o sistema web:** Navegador moderno (Chrome, Firefox, Edge ou Safari) + servidor HTTP local simples:
  - **Opção A (VS Code):** Extensão *Live Server* -> `Open with Live Server` em `index.html`.
  - **Opção B (Python 3 — já nativo no macOS/Linux):**
    ```bash
    python3 -m http.server 8000
    # Acesse: http://localhost:8000/index.html
    ```
- **Obrigatório para testes locais:** `Python 3.10+` (para `unittest` / `pytest`) e opcionalmente `Node.js 20+` (para `node --test`).

---

## 2. Passo a Passo para Retomada por Terceiros

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/beatrizamc/Fraud_detector.git
   cd Fraud_detector
   ```
2. **Rodar a suíte de testes de integridade e artefatos:**
   ```bash
   python3 -m unittest discover -s tests -p "test_*.py" -v
   ```
3. **Executar os testes unitários do motor de fraude (com Node 20+):**
   ```bash
   node --test --experimental-test-coverage tests/fraudEngine.test.mjs
   ```
4. **Regenerar o Kit de Artefatos (`.xlsx`), caso altere a gestão:**
   ```bash
   python3 tools/generate_kit_xlsx.py
   ```
5. **Resetar dados de demonstração no navegador (se necessário):**
   Abrir DevTools -> *Application* -> *Local Storage* e limpar as chaves `fraud-detector-accounts-v1`, `fraud-detector-transactions-v1` e `fraud-detector-alerts-v1`. Ao recarregar, a carga inicial (*seed*) é recriada automaticamente.

---

## 3. Mapa Rápido para Manutenção e Evolução

| Quero alterar... | Onde mexer | Impacto / Cuidados |
| :--- | :--- | :--- |
| Limites ou novas regras de fraude | `js/services/fraudEngine.js` | Atualizar testes em `tests/fraudEngine.test.mjs` e `ADR-003`. |
| Persistência (trocar `localStorage` por API REST) | `js/services/storage.js` | Manter assinatura das funções exportadas e evento `fraud-detector:data-updated`. |
| Filtros ou opções de status de alerta | `js/components/filters.js`, `js/components/infoCard.js` | Validar correspondência com `filterAlerts()` em `fraudEngine.js`. |
| Estilos, temas Dark/Light e contraste | `css/global.css`, `css/components.css`, `css/pages/pages.css` | Verificar contraste WCAG AA e breakpoints `800px` e `560px`. |
| Documentação de gestão ou planilha XLSX | `tools/generate_kit_xlsx.py`, `docs/06-gerenciamento/` | Rodar `generate_kit_xlsx.py` e `test_artifacts_and_xlsx.py` após editar. |
