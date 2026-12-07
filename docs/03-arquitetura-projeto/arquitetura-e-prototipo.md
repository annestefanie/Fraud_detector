# Arquitetura do Sistema e Protótipo de Interface — Fraud Detector

## 1. Visão Arquitetural (Layered Modular Client-Side)

O **Fraud Detector** adota uma **Arquitetura Modular em Camadas no Navegador** baseada em **ES Modules nativos**, separando claramente interface, estado/persistência e regras de negócio (domínio):

```mermaid
flowchart TB
    subgraph UI["Camada de Apresentação (HTML5 + CSS3 + Pages/Components)"]
        Pages["Páginas: index.html, accounts.html, transactions.html, alerts.html, accessibility.html"]
        PageControllers["Controladores: main.js, accounts.js, transactions.js, alerts.js, accessibility.js, login.js"]
        Components["Componentes UI: header, statsCard, searchBar, filters, infoCard, searchResult, pagination, addAccount, addTransaction"]
    end

    subgraph Domain["Camada de Domínio (Regras Puras sem DOM)"]
        Engine["js/services/fraudEngine.js<br/>(evaluateTransactionFraud, stats, filters, formatBRL)"]
    end

    subgraph Persistence["Camada de Estado e Persistência"]
        Storage["js/services/storage.js<br/>(get/add/update + CustomEvent 'fraud-detector:data-updated')"]
        LocalStorage[("Browser localStorage<br/>accounts, transactions, alerts, theme, accessibility")]
    end

    Pages --> PageControllers
    PageControllers --> Components
    PageControllers --> Storage
    PageControllers --> Engine
    Components --> Storage
    Storage --> Engine
    Storage --> LocalStorage
```

### Justificativa da Arquitetura
- **Separação de Preocupações (SoC) e Baixo Acoplamento:** `fraudEngine.js` não acessa `document` nem `window`, permitindo testes unitários diretos e reutilização em qualquer runtime JS (**MARTIN, Robert C.** *Clean Architecture*, 2017; **FOWLER, Martin.** *Patterns of Enterprise Application Architecture*, 2002).
- **Portabilidade Zero-Build:** O uso de ES Modules (`<script type="module">`) elimina a necessidade de bundlers complexos em ambiente acadêmico, mantendo execução imediata via Live Server ou `python3 -m http.server`.
- **Reatividade Leve via Eventos:** O barramento de eventos nativo (`fraud-detector:data-updated`) desacopla modais globais (como `+ New Transaction` em `main.js`) das páginas específicas (`transactions.js`, `accounts.js`, `alerts.js`).

---

## 2. Protótipo de Interface e Fluxo de Telas

O protótipo de interface está **integralmente implementado e navegável** no sistema web, seguindo identidade visual consistente (paleta roxo/lilás/escuro com suporte a *Light Mode* e *High Contrast*):

| Tela / Rota | Componentes Principais | Fluxo de Interação e Wireflow |
| :--- | :--- | :--- |
| **Home (`index.html`)** | `header`, Hero CTA (`Analyse my transactions`), seção *How to use* (4 passos), modais `Login` e `New Transaction`. | Entrada do usuário -> CTA abre modal de transação ou direciona para páginas internas. |
| **Accounts (`pages/accounts.html`)** | `statsCard` (Contas, Alertas Ativos, Saldo Total), lista paginada de contas, modal `+ New Account`, `InfoCard` lateral. | Cadastro de conta -> número mascarado gerado -> clique no card abre `InfoCard` à direita. |
| **Transactions (`pages/transactions.html`)** | `statsCard` (Total, Saldo, Receitas), `searchBar`, botão `+ New Transaction`, lista paginada, `InfoCard`. | Busca em tempo real -> cadastro dispara motor heurístico -> transação marcada como `Completed` ou `Flagged`. |
| **Alerts (`pages/alerts.html`)** | `statsCard` (Total, New, Resolved, Dismissed), `searchBar`, 4 filtros (`Status`, `Risk`, `Rule`, `Period`), `InfoCard` com botões de decisão. | Filtragem combinada -> clique no alerta -> botões `Under review` / `Resolve` / `Dismiss` atualizam estado e métricas. |
| **Accessibility (`pages/accessibility.html`)** | Seletor de tamanho de fonte (`Normal`, `Large`, `Extra large`), toggles `High contrast` e `Reduce motion`, leitura por voz (`Web Speech API`). | Preferências gravadas em `localStorage` (`fraud-detector-accessibility`) e aplicadas globalmente em todas as páginas via `main.js`. |
