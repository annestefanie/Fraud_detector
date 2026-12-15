# Modelo de Dados — Fraud Detector

Este documento apresenta a modelagem de dados concebida a partir das especificações funcionais e estruturais do protótipo acadêmico **Fraud Detector**, um sistema voltado à simulação de gerenciamento de contas bancárias, monitoramento de transações financeiras e detecção de inconsistências.

---

## 1. Visão Geral das Entidades

Com base nas páginas e funcionalidades do sistema (`Accounts`, `Transactions`, `Alerts` e `Login`), o domínio da aplicação é estruturado em torno de **quatro entidades principais**:

1. **Usuario (Operador / Analista):** Representa o usuário que interage com a interface por meio do modal de autenticação (`Login`) e configura preferências de visualização (como o tema claro/escuro).
2. **ContaBancaria (`Accounts`):** Representa as contas bancárias fictícias cadastradas no sistema, sobre as quais as operações financeiras são realizadas.
3. **Transacao (`Transactions`):** Representa as movimentações financeiras registradas, contendo valores, datas/horários, tipos de operação e vínculos com as contas envolvidas.
4. **Alerta (`Alerts`):** Representa as possíveis inconsistências detectadas automaticamente a partir de regras de negócio aplicadas às transações (duplicidade, limite excedido ou alta frequência).

---

## 2. Modelo Conceitual (Diagrama Entidade-Relacionamento — DER)

```
+-------------------+          +-----------------------+
|      USUARIO      |          |    CONTA_BANCARIA     |
+-------------------+          +-----------------------+
| PK id_usuario     |          | PK id_conta           |
|    nome           |          |    numero_conta       |
|    email          |          |    agencia            |
|    senha_hash     |          |    titular            |
|    preferencia_tema|         |    documento_titular  |
+-------------------+          |    tipo_conta         |
                               |    saldo_atual        |
                               |    limite_operacional |
                               |    status_conta       |
                               |    data_abertura      |
                               +-----------------------+
                                           | 1
                                           | realiza / recebe
                                           |
                                           | 0..*
                               +-----------------------+
                               |       TRANSACAO       |
                               +-----------------------+
                               | PK id_transacao       |
                               | FK id_conta_origem    |
                               | FK id_conta_destino   |
                               |    codigo_operacao    |
                               |    tipo_transacao     |
                               |    valor              |
                               |    data_hora          |
                               |    estabelecimento    |
                               |    categoria          |
                               |    status_transacao   |
                               +-----------------------+
                                           | 1
                                           | origina
                                           |
                                           | 0..*
                               +-----------------------+
                               |        ALERTA         |
                               +-----------------------+
                               | PK id_alerta          |
                               | FK id_transacao       |
                               | FK id_conta           |
                               |    tipo_inconsistencia|
                               |    nivel_prioridade   |
                               |    situacao_alerta    |
                               |    descricao          |
                               |    regra_disparada    |
                               |    data_geracao       |
                               +-----------------------+
```

### Cardinalidades e Relacionamentos

* **ContaBancaria (1) — (0..N) Transacao:** Uma conta bancária pode estar vinculada a zero ou muitas transações (como conta de origem e, opcionalmente, conta de destino em transferências internas). Cada transação pertence obrigatoriamente a uma conta de origem.
* **Transacao (1) — (0..N) Alerta:** Uma transação normal não gera alertas (`0`), enquanto uma transação suspeita pode disparar um ou mais alertas (`1..N`) caso infrinja múltiplas regras simultaneamente (por exemplo, valor acima do limite e duplicidade).
* **ContaBancaria (1) — (0..N) Alerta:** Uma conta bancária pode acumular zero ou vários alertas associados ao seu histórico de movimentações, facilitando a consulta detalhada na página `Accounts`.

---

## 3. Modelo Lógico e Dicionário de Dados

Como o **Fraud Detector** é uma aplicação front-end construída com HTML5, CSS3 e JavaScript puro (utilizando estruturas de dados em memória/JSON/LocalStorage), a modelagem lógica abaixo serve tanto para a organização dos objetos JavaScript quanto para uma futura persistência em banco de dados relacional.

### 3.1. Tabela / Coleção: `USUARIO`
Armazena os dados utilizados no componente de modal de `Login` e preferências de interface.

| Atributo | Tipo Lógico | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id_usuario` | INT / STRING | PK, NOT NULL | Identificador único do usuário/analista. |
| `nome` | VARCHAR(100) | NOT NULL | Nome de exibição do operador no sistema. |
| `email` | VARCHAR(120) | UNIQUE, NOT NULL | Credencial de e-mail informada no modal de Login. |
| `senha` | VARCHAR(255) | NOT NULL | Senha de acesso ao protótipo de autenticação. |
| `tema_preferido` | VARCHAR(10) | DEFAULT 'light' | Preferência visual selecionada (`light` ou `dark`). |

### 3.2. Tabela / Coleção: `CONTA_BANCARIA` (`Accounts`)
Armazena as contas bancárias fictícias exibidas na página `Accounts` e detalhadas em seu modal informativo.

| Atributo | Tipo Lógico | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id_conta` | INT / STRING | PK, NOT NULL | Identificador único da conta bancária. |
| `numero_conta` | VARCHAR(20) | UNIQUE, NOT NULL | Número da conta fictícia (ex.: `001458-9`). |
| `agencia` | VARCHAR(10) | NOT NULL | Código da agência bancária (ex.: `0001`). |
| `titular` | VARCHAR(120) | NOT NULL | Nome completo do titular da conta. |
| `documento_titular` | VARCHAR(18) | NOT NULL | CPF ou CNPJ fictício do titular. |
| `tipo_conta` | VARCHAR(30) | NOT NULL | Modalidade da conta (`Corrente`, `Poupança`, `Empresarial`). |
| `saldo_atual` | DECIMAL(12,2) | NOT NULL | Saldo disponível na conta fictícia. |
| `limite_transacao` | DECIMAL(12,2) | NOT NULL | Limite máximo estipulado por operação para esta conta. |
| `status_conta` | VARCHAR(20) | NOT NULL | Estado cadastral (`Ativa`, `Em Análise`, `Bloqueada`). |
| `data_abertura` | DATE | NOT NULL | Data de criação da conta no sistema. |

### 3.3. Tabela / Coleção: `TRANSACAO` (`Transactions`)
Armazena as operações financeiras exibidas com pesquisa, filtros, paginação e modal lateral de detalhes.

| Atributo | Tipo Lógico | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id_transacao` | INT / STRING | PK, NOT NULL | Identificador único da transação. |
| `codigo_operacao` | VARCHAR(30) | UNIQUE, NOT NULL | Código de rastreio exibido na listagem (ex.: `TRX-2026001`). |
| `id_conta_origem` | INT / STRING | FK, NOT NULL | Referência à `CONTA_BANCARIA` que originou a operação. |
| `id_conta_destino` | INT / STRING | FK, NULLABLE | Referência à `CONTA_BANCARIA` favorecida (quando aplicável). |
| `favorecido_externo` | VARCHAR(120) | NULLABLE | Nome do estabelecimento ou destinatário externo. |
| `tipo_transacao` | VARCHAR(30) | NOT NULL | Tipo de movimentação (`PIX`, `TED`, `Cartão de Crédito`, `Débito`, `Boleto`). |
| `valor` | DECIMAL(12,2) | NOT NULL | Valor monetário da operação financeira. |
| `data_hora` | DATETIME | NOT NULL | Data e hora exatas da realização da transação. |
| `localizacao` | VARCHAR(100) | NULLABLE | Cidade/UF ou canal digital onde a operação ocorreu. |
| `status_transacao` | VARCHAR(25) | NOT NULL | Situação da operação (`Concluída`, `Suspeita`, `Bloqueada`, `Em Revisão`). |

### 3.4. Tabela / Coleção: `ALERTA` (`Alerts`)
Armazena as inconsistências identificadas pelas regras de detecção do sistema, classificadas por prioridade e situação.

| Atributo | Tipo Lógico | Restrições | Descrição |
| :--- | :--- | :--- | :--- |
| `id_alerta` | INT / STRING | PK, NOT NULL | Identificador único do alerta gerado. |
| `codigo_alerta` | VARCHAR(30) | UNIQUE, NOT NULL | Código de referência do alerta (ex.: `ALT-904`). |
| `id_transacao` | INT / STRING | FK, NOT NULL | Referência à `TRANSACAO` que motivou o alerta. |
| `id_conta` | INT / STRING | FK, NOT NULL | Referência à `CONTA_BANCARIA` envolvida na inconsistência. |
| `tipo_inconsistencia` | VARCHAR(40) | NOT NULL | Categoria da anomalia: `Transação Duplicada`, `Valor Acima do Limite` ou `Alta Frequência (Curto Intervalo)`. |
| `nivel_prioridade` | VARCHAR(15) | NOT NULL | Grau de criticidade para ordenação e filtro (`Alta`, `Média`, `Baixa`). |
| `situacao_alerta` | VARCHAR(25) | NOT NULL | Estado do acompanhamento (`Pendente`, `Em Análise`, `Confirmado`, `Descartado`). |
| `descricao` | TEXT | NOT NULL | Detalhamento técnico do motivo que disparou o alerta. |
| `data_geracao` | DATETIME | NOT NULL | Data e hora em que o sistema identificou a inconsistência. |

---

## 4. Regras de Detecção de Inconsistências (Lógica de Negócio)

As três condições de detecção descritas no escopo do projeto refletem-se diretamente nos atributos das entidades:

1. **Transações Duplicadas:**
   * **Condição:** Duas ou mais ocorrências na entidade `TRANSACAO` com o mesmo `id_conta_origem`, mesmo `valor`, mesmo destinatário (`id_conta_destino` ou `favorecido_externo`) e diferença mínima entre seus campos `data_hora`.
   * **Resultado:** Gera um registro em `ALERTA` com `tipo_inconsistencia = 'Transação Duplicada'`.
2. **Valores Acima de Determinados Limites:**
   * **Condição:** O campo `TRANSACAO.valor` ultrapassa o valor definido em `CONTA_BANCARIA.limite_transacao` (ou um teto global configurado no protótipo).
   * **Resultado:** Gera um registro em `ALERTA` com `tipo_inconsistencia = 'Valor Acima do Limite'` e `nivel_prioridade = 'Alta'`.
3. **Várias Operações em Curto Intervalo de Tempo:**
   * **Condição:** Contagem de registros em `TRANSACAO` para um mesmo `id_conta_origem` excede um limite máximo $N$ dentro de uma janela temporal $\Delta t$ (avaliada pelo campo `data_hora`).
   * **Resultado:** Gera um registro em `ALERTA` com `tipo_inconsistencia = 'Alta Frequência (Curto Intervalo)'`.

---

## 5. Exemplo de Estrutura JSON (Representação em JavaScript)

```json
{
  "conta": {
    "id_conta": "ACC-001",
    "numero_conta": "45892-1",
    "agencia": "0001",
    "titular": "Mariana Costa Silva",
    "documento_titular": "123.456.789-00",
    "tipo_conta": "Corrente",
    "saldo_atual": 18450.00,
    "limite_transacao": 5000.00,
    "status_conta": "Em Análise",
    "data_abertura": "2024-03-15"
  },
  "transacao": {
    "id_transacao": "TRX-1042",
    "codigo_operacao": "OP-99812",
    "id_conta_origem": "ACC-001",
    "id_conta_destino": null,
    "favorecido_externo": "Eletrônicos Express LTDA",
    "tipo_transacao": "PIX",
    "valor": 8500.00,
    "data_hora": "2026-12-07T14:22:10",
    "localizacao": "Brasília - DF",
    "status_transacao": "Suspeita"
  },
  "alerta": {
    "id_alerta": "ALT-309",
    "codigo_alerta": "AL-2026-309",
    "id_transacao": "TRX-1042",
    "id_conta": "ACC-001",
    "tipo_inconsistencia": "Valor Acima do Limite",
    "nivel_prioridade": "Alta",
    "situacao_alerta": "Pendente",
    "descricao": "Transação PIX de R$ 8.500,00 excede o limite operacional de R$ 5.000,00 da conta.",
    "data_geracao": "2026-12-07T14:22:11"
  }
}
```