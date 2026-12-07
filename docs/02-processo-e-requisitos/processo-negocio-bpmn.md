# Modelagem do Processo de Negócio (BPMN 2.0) — Fraud Detector

**Arquivo BPMN 2.0 XML importável (Bizagi / Camunda / bpmn.io):** [`fraud-detector-processo.bpmn`](./fraud-detector-processo.bpmn)

---

## 1. Objetivo do Processo

Descrever o fluxo ponta a ponta de **monitoramento de transações e tratamento de alertas de inconsistência financeira** no sistema **Fraud Detector**, evidenciando as responsabilidades de cada ator/componente (raias) e os pontos de decisão que geram alertas de risco.

## 2. Diagrama do Processo (To-Be em BPMN / Mermaid)

```mermaid
flowchart TD
    Start((Início:<br/>Usuário acessa<br/>o sistema)) --> Login["[Usuário] Autenticar ou acessar conta"]
    Login --> HasAcc{"Possui conta<br/>cadastrada?"}
    HasAcc -- Não --> AddAcc["[Usuário] Cadastrar conta bancária<br/>(Titular, Banco, Tipo, Agência, Saldo)"]
    AddAcc --> SaveAcc["[Sistema] Gerar número mascarado<br/>e persistir conta"]
    SaveAcc --> AddTx
    HasAcc -- Sim --> AddTx["[Usuário] Registrar nova transação<br/>(Conta, Tipo, Valor, Data, Descrição, Canal)"]

    AddTx --> UpdateBal["[Sistema] Atualizar saldo da conta<br/>e salvar transação"]
    UpdateBal --> Engine["[Motor Heurístico] Avaliar regras de fraude:<br/>1) Valor acima do limite<br/>2) Transação duplicada<br/>3) Rajada em curto intervalo<br/>4) Desvio de padrão"]

    Engine --> RiskCheck{"Alguma regra<br/>foi violada?"}
    RiskCheck -- Não --> StatusOk["[Sistema] Marcar transação<br/>como 'Completed'"]
    StatusOk --> EndOk((Fim:<br/>Registro seguro))

    RiskCheck -- Sim --> CreateAlert["[Motor Heurístico] Gerar alerta(s)<br/>com nível High/Medium e status 'New'"]
    CreateAlert --> Review["[Analista/Usuário] Abrir página Alerts<br/>e filtrar/inspecionar detalhes no InfoCard"]
    Review --> Decision{"Inconsistência<br/>confirmada?"}
    Decision -- "Em análise" --> UnderRev["[Usuário] Marcar como 'Under review'"]
    UnderRev --> Review
    Decision -- "Sim (Fraude/Erro)" --> Resolve["[Usuário] Marcar como 'Resolved'"]
    Decision -- "Não (Falso positivo)" --> Dismiss["[Usuário] Marcar como 'Dismissed'"]
    Resolve --> EndAlert((Fim:<br/>Alerta tratado))
    Dismiss --> EndAlert
```

## 3. Especificação das Raias (Pools & Lanes)

| Raia | Responsável | Atividades Principais | Artefatos / Telas Associadas |
| :--- | :--- | :--- | :--- |
| **Raia 1 — Usuário / Analista Financeiro** | Usuário final | Autenticação, cadastro de contas, lançamento de transações, busca/filtragem e decisão sobre alertas. | `index.html`, `pages/accounts.html`, `pages/transactions.html`, `pages/alerts.html` |
| **Raia 2 — Sistema Web (UI & Storage)** | Frontend (`main.js`, `storage.js`, `infoCard.js`) | Validação de formulários, atualização de saldo, persistência no `localStorage` e atualização de estatísticas. | `js/main.js`, `js/services/storage.js`, `js/components/infoCard.js` |
| **Raia 3 — Motor Heurístico de Fraude** | Domínio (`fraudEngine.js`) | Execução das 4 regras de detecção, cálculo do grau de risco (`High`, `Medium`, `Low`) e emissão dos alertas. | `js/services/fraudEngine.js` |

## 4. Regras de Negócio Vinculadas ao Processo

1. **RN-01 (Limite de Valor):** Operações de débito/transferência com valor `>= R$ 5.000,00` disparam alerta `High`; entre `R$ 2.500,00` e `R$ 4.999,99` disparam alerta `Medium`.
2. **RN-02 (Duplicidade):** Operação na mesma conta, mesma data, mesma descrição (case-insensitive) e mesmo valor dispara alerta `High` (`Duplicate transaction`).
3. **RN-03 (Frequência Elevada):** 3 ou mais operações na mesma conta e mesma data disparam alerta `Medium` (`High frequency burst`).
4. **RN-04 (Desvio de Padrão):** Débito igual ou superior a `2,5x` a média histórica de débitos da conta (havendo ao menos 2 débitos anteriores) dispara alerta `Medium` (`Spending pattern deviation`).
