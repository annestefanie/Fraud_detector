# Diagramas UML — Fraud Detector

**Arquivo-fonte PlantUML (importável em PlantUML / StarUML / VS Code):** [`diagramas-uml.puml`](./diagramas-uml.puml)

---

## 1. Diagrama de Casos de Uso (UML Use Case)

```mermaid
flowchart LR
    U(["Usuário / Analista Financeiro"])
    M(["Motor Heurístico de Fraude"])

    subgraph Sistema["Sistema Fraud Detector"]
        UC1(["UC01: Autenticar / Cadastrar Usuário"])
        UC2(["UC02: Cadastrar e Consultar Contas"])
        UC3(["UC03: Registrar e Buscar Transações"])
        UC4(["UC04: Avaliar Regras de Fraude"])
        UC5(["UC05: Filtrar e Tratar Alertas"])
        UC6(["UC06: Configurar Acessibilidade e Tema"])
    end

    U --> UC1
    U --> UC2
    U --> UC3
    U --> UC5
    U --> UC6
    UC3 -. "<<include>>" .-> UC4
    UC4 --> M
```

---

## 2. Diagrama de Classes (UML Class Diagram)

```mermaid
classDiagram
    class ContaBancaria {
        +String id
        +String bank
        +String accountNumber
        +String holder
        +Number numericBalance
        +String status
        +formatBRL() String
    }

    class Transacao {
        +String id
        +String description
        +Number numericAmount
        +String type
        +String rawDate
        +String account
        +String category
        +String channel
        +String status
    }

    class AlertaFraude {
        +String id
        +String title
        +String risk
        +String account
        +String rule
        +String status
        +String detectedAt
        +Number relatedTransactions
    }

    class FraudEngine {
        +HIGH_AMOUNT_THRESHOLD: Number
        +MEDIUM_AMOUNT_THRESHOLD: Number
        +BURST_COUNT_THRESHOLD: Number
        +SPENDING_DEVIATION_FACTOR: Number
        +evaluateTransactionFraud(tx, existingTxs) AlertaFraude[]
        +calculateAccountStats(accounts, alerts) Object
        +calculateTransactionStats(txs, accounts) Object
        +calculateAlertStats(alerts) Object
        +filterTransactions(txs, query) Transacao[]
        +filterAlerts(alerts, filters) AlertaFraude[]
    }

    class StorageService {
        +getAccounts() ContaBancaria[]
        +getTransactions() Transacao[]
        +getAlerts() AlertaFraude[]
        +addAccount(input) ContaBancaria
        +addTransaction(input) Object
        +updateAlertStatus(alertId, nextStatus) AlertaFraude[]
    }

    ContaBancaria "1" --> "0..*" Transacao : registra
    Transacao "1" --> "0..*" AlertaFraude : gera
    StorageService ..> FraudEngine : usa
    StorageService --> ContaBancaria : persiste
    StorageService --> Transacao : persiste
    StorageService --> AlertaFraude : persiste
```

---

## 3. Diagrama de Sequência — Registro de Transação e Detecção de Fraude

```mermaid
sequenceDiagram
    actor Usuario as Usuário
    participant Modal as AddTransaction (UI)
    participant Storage as StorageService
    participant Engine as FraudEngine
    participant LS as localStorage
    participant AlertsUI as AlertsPage / Stats

    Usuario->>Modal: Preenche valor, conta, tipo, data e envia
    Modal->>Storage: addTransaction(dados)
    Storage->>LS: getTransactions() / getAccounts()
    Storage->>Engine: evaluateTransactionFraud(novaTx, historico)
    Engine-->>Storage: lista de AlertaFraude (0..N)
    alt Alerta(s) gerado(s)
        Storage->>Storage: Marca transação como "Flagged"
    else Sem inconsistências
        Storage->>Storage: Mantém transação como "Completed"
    end
    Storage->>LS: Atualiza saldo, transações e alertas
    Storage-->>AlertsUI: Dispara evento "fraud-detector:data-updated"
    AlertsUI-->>Usuario: Atualiza cartões de métricas e listas paginadas
```

---

## 4. Diagrama de Estados — Ciclo de Vida do Alerta de Fraude

```mermaid
stateDiagram-v2
    [*] --> New : Regra heurística violada
    New --> UnderReview : Analista inicia investigação
    New --> Resolved : Fraude confirmada diretamente
    New --> Dismissed : Falso positivo imediato
    UnderReview --> Resolved : Inconsistência confirmada e tratada
    UnderReview --> Dismissed : Operação legítima confirmada
    Resolved --> [*]
    Dismissed --> [*]
```
