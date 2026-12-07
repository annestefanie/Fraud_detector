# Modelo de Dados e Dicionário de Dados — Fraud Detector

## 1. Diagrama Entidade-Relacionamento (DER)

```mermaid
erDiagram
    USUARIO ||--o{ CONTA_BANCARIA : possui
    USUARIO ||--|| PREFERENCIA_ACESSIBILIDADE : configura
    CONTA_BANCARIA ||--o{ TRANSACAO : registra
    TRANSACAO ||--o{ ALERTA_FRAUDE : dispara
    REGRA_DETECCAO ||--o{ ALERTA_FRAUDE : classifica

    USUARIO {
        string id PK
        string nome
        string email UK
        string senhaHash
        datetime criadoEm
    }

    CONTA_BANCARIA {
        string id PK
        string usuarioId FK
        string banco
        string numeroMascarado
        string titular
        string tipoConta
        string agencia
        decimal saldoNumerico
        string status
        string ultimaSincronizacao
    }

    TRANSACAO {
        string id PK
        string contaId FK
        string descricao
        decimal valorNumerico
        string tipo "credit | debit | transfer"
        string categoria
        string canal
        string beneficiario
        date dataISO
        string hora
        string status "Completed | Flagged"
    }

    ALERTA_FRAUDE {
        string id PK
        string transacaoId FK
        string regraId FK
        string titulo
        string risco "High | Medium | Low"
        string contaNome
        string status "New | Under review | Resolved | Dismissed"
        string detectadoEm
        int transacoesRelacionadas
    }

    REGRA_DETECCAO {
        string id PK
        string nome
        string descricao
        decimal limiteConfigurado
        string severidadePadrao
    }

    PREFERENCIA_ACESSIBILIDADE {
        string chaveStorage PK
        string tamanhoTexto "normal | large | extra-large"
        boolean altoContraste
        boolean reduzirMovimento
        string tema "dark | light"
    }
```

---

## 2. Dicionário de Dados (Mapeamento Lógico <-> `localStorage`)

| Entidade | Chave em `localStorage` | Campo | Tipo | Restrições / Regras |
| :--- | :--- | :--- | :--- | :--- |
| **ContaBancaria** | `fraud-detector-accounts-v1` | `id` | `string` | Obrigatório, único (`ACC-...`) |
| | | `bank` | `string` | Obrigatório (ex.: `Nubank`, `Itaú`) |
| | | `accountNumber` | `string` | Mascarado `•••• XXXX` (RNF-04) |
| | | `holder` | `string` | Obrigatório |
| | | `numericBalance` | `number` | `>= 0.00` |
| | | `details.accountType` | `string` | `Checking`, `Savings`, `Payment`, `Business` |
| **Transacao** | `fraud-detector-transactions-v1` | `id` | `string` | Obrigatório, único (`TXN-2026-XXXXX`) |
| | | `description` | `string` | Obrigatório |
| | | `numericAmount` | `number` | `> 0.00` |
| | | `type` | `enum` | `credit`, `debit`, `transfer` |
| | | `rawDate` | `string` | Formato ISO `YYYY-MM-DD` |
| | | `details.status` | `enum` | `Completed` ou `Flagged` |
| **AlertaFraude** | `fraud-detector-alerts-v1` | `id` | `string` | Obrigatório, único (`ALT-...`) |
| | | `risk` | `enum` | `High`, `Medium`, `Low` |
| | | `details.rule` | `string` | Regra disparada (`Amount above limit`, `Duplicate transaction`, `High frequency burst`, `Spending pattern deviation`) |
| | | `details.status` | `enum` | `New`, `Under review`, `Resolved`, `Dismissed` |
| **Preferencias** | `fraud-detector-accessibility` / `-theme` | `textSize`, `highContrast`, `reduceMotion`, `theme` | `object / string` | Persistência imediata no cliente |
