## Arquitetura do sistema

A aplicação web utiliza uma arquitetura modular em camadas, organizada por responsabilidade. A interface é dividida em páginas e componentes reutilizáveis; a camada de dados concentra o acesso ao armazenamento do navegador; e o registro de transações passa por um serviço de aplicação que aciona as regras de domínio antes de concluir a geração de alertas.

### Diagrama arquitetural

```mermaid
flowchart TB
    U[Usuário]

    subgraph UI[Camada de apresentação — HTML e CSS]
        HOME[index.html]
        PAGES[Páginas: Accounts, Transactions, Alerts e Accessibility]
        COMP[Componentes reutilizáveis: Header, formulários, cards, busca, filtros e paginação]
    end

    subgraph APP[Camada de aplicação — JavaScript ES Modules]
        MAIN[js/main.js — inicialização e eventos globais]
        PAGECTRL[Controladores das páginas — js/pages]
        STORE[js/data/store.js — fachada de acesso aos dados]
        SERVICE[js/application/transactionService.js]
    end

    subgraph DOMAIN[Camada de domínio]
        RULES[js/domain/fraudRules.js — regras e classificação de risco]
    end

    subgraph INFRA[Camada de infraestrutura]
        REPO[js/infrastructure/jsonRepository.js — repositórios JSON]
        LS[(localStorage do navegador)]
    end

    U --> UI
    HOME --> MAIN
    PAGES --> MAIN
    UI --> COMP
    MAIN --> PAGECTRL
    COMP --> PAGECTRL
    PAGECTRL --> STORE
    STORE --> SERVICE
    SERVICE --> RULES
    SERVICE --> REPO
    STORE --> REPO
    REPO <--> LS
    STORE <--> LS
```

### Fluxo de registro e análise de uma transação

```mermaid
sequenceDiagram
    actor Usuario
    participant Tela as Página Transactions
    participant Main as js/main.js
    participant Store as js/data/store.js
    participant Service as transactionService.js
    participant Repo as jsonRepository.js
    participant Rules as fraudRules.js
    participant Browser as localStorage

    Usuario->>Tela: Preenche e envia o formulário
    Tela->>Main: Evento submit-transaction-form
    Main->>Tela: Encaminha evento submit-transaction
    Tela->>Store: saveTransaction(dados)
    Store->>Repo: findAll() — consulta histórico anterior
    Repo->>Browser: Lê transações armazenadas
    Store->>Service: register(novaTransacao)
    Service->>Repo: save(novaTransacao)
    Service->>Rules: buildAlert(novaTransacao, histórico anterior)
    Rules-->>Service: Alerta ou null
    opt Regra acionada
        Service->>Repo: save(alerta)
    end
    Service-->>Store: Resultado do registro e possível alerta
    Store->>Browser: Persiste transações e alertas em JSON
    Store-->>Tela: Retorna resultado
    Tela->>Tela: Atualiza listagem e indicadores
```

### Responsabilidades e dependências

| Parte | Responsabilidade arquitetural |
|---|---|
| `js/main.js` | Inicializa elementos compartilhados, tema, navegação, login e formulários globais; encaminha eventos entre a interface e os controladores. |
| `js/pages/` | Controla o comportamento específico de cada página, consulta dados, coordena componentes e atualiza a interface. |
| `js/components/` | Fornece elementos de interface reutilizáveis, criados por funções JavaScript e inseridos no DOM. |
| `js/data/store.js` | Centraliza operações de leitura e gravação de contas, transações, alertas, usuário e sessão; também instancia o serviço de transações. |
| `js/application/transactionService.js` | Coordena o registro: recupera o histórico anterior, salva a transação, solicita a análise das regras e salva um alerta quando necessário. |
| `js/domain/fraudRules.js` | Avalia as condições de inconsistência e determina o nível de risco do alerta. Não manipula elementos da interface. |
| `js/infrastructure/jsonRepository.js` | Encapsula a leitura e a gravação de transações e alertas no armazenamento local em formato JSON. |
| `localStorage` | Mantém os dados no navegador e no dispositivo em que a aplicação é utilizada. |

A comunicação entre os controladores e a inicialização global também utiliza eventos personalizados do navegador, como `submit-transaction-form`, `submit-transaction` e `finance-data-changed`. Isso permite notificar outras partes da aplicação sobre operações concluídas sem acoplar diretamente todos os módulos.

## Decisões arquiteturais

As decisões abaixo registram as escolhas observadas na implementação atual e seus motivos técnicos.

### DA-01 — Aplicação web executada no navegador

**Decisão:** manter a interface e a lógica da aplicação web no lado do cliente, utilizando HTML, CSS e módulos JavaScript nativos.

**Justificativa:** atende ao escopo de protótipo acadêmico, permite execução direta no navegador e evita a necessidade de servidor de aplicação ou processo de build. Os módulos ES permitem separar responsabilidades sem introduzir um framework adicional.

**Consequência:** a aplicação não possui API própria nem processamento centralizado. A lógica e os dados ficam sujeitos ao ambiente do navegador.

### DA-02 — Separação por responsabilidade

**Decisão:** organizar o código JavaScript em `components`, `pages`, `data`, `application`, `domain` e `infrastructure`.

**Justificativa:** separar apresentação, coordenação dos casos de uso, regras de negócio e persistência reduz dependências indevidas. Por exemplo, `fraudRules.js` recebe dados e devolve o resultado da análise sem precisar conhecer o DOM ou o `localStorage`.

**Consequência:** alterações nas regras podem ser feitas sem reescrever os componentes visuais; mudanças na persistência podem ser concentradas na infraestrutura e na fachada de dados.

### DA-03 — Regras de inconsistência isoladas no domínio

**Decisão:** implementar a detecção em funções específicas de domínio, chamadas pelo serviço de transações.

**Justificativa:** mantém os critérios de análise independentes da interface e permite avaliar mais de uma condição para a mesma transação.

**Regras implementadas na versão web:**

- **Duplicidade:** procura, na mesma conta, uma transação anterior com valor, tipo, data e descrição iguais.
- **Valor elevado:** considera suspeito um valor maior ou igual a `5000`.
- **Operações em sequência:** considera a regra acionada quando já existem pelo menos três transações anteriores da mesma conta dentro dos cinco minutos anteriores à nova operação.
- **Classificação:** uma regra acionada gera risco `Medium`; duas, `High`; três, `Critical`. Sem regras acionadas, não é criado alerta.

**Consequência:** os critérios são explícitos e fáceis de localizar, mas os limites são fixos no código e precisam ser alterados manualmente. São critérios demonstrativos, não um modelo validado de prevenção a fraudes.

### DA-04 — Persistência local em JSON

**Decisão:** utilizar `localStorage` como mecanismo de persistência e serializar os registros com JSON.

**Justificativa:** é uma solução simples, sem infraestrutura adicional, adequada para demonstrar cadastro, consulta e atualização de dados em um protótipo.

**Consequência:** os dados permanecem no navegador após recarregamento, mas não são compartilhados entre dispositivos ou usuários, não possuem sincronização e podem ser apagados pelo usuário ou pelo navegador. O mecanismo não oferece as garantias de segurança, concorrência, auditoria e integridade de um banco de dados de produção.

### DA-05 — Repositórios e serviço de aplicação

**Decisão:** encapsular a leitura e gravação de transações e alertas em repositórios e concentrar a sequência de registro no `transactionService`.

**Justificativa:** o serviço coordena o caso de uso sem incorporar detalhes de armazenamento ou de apresentação. Os repositórios oferecem uma interface simples para recuperar e salvar registros.

**Consequência:** a persistência pode ser substituída futuramente por uma API ou banco de dados com impacto menor nas regras e nos controladores. Na implementação atual, os repositórios utilizam diretamente `localStorage`.

### DA-06 — Interface modular com componentes reutilizáveis e eventos

**Decisão:** construir elementos recorrentes por funções em `js/components/` e utilizar eventos do navegador para comunicar ações entre módulos.

**Justificativa:** evita duplicar a implementação de elementos comuns e reduz a necessidade de um controlador conhecer detalhes internos de outro módulo.

**Consequência:** os módulos podem ser reutilizados entre páginas; por outro lado, os nomes e formatos dos eventos personalizados precisam ser mantidos consistentes para que os fluxos continuem funcionando.

### DA-07 — Implementação Java mantida separada da aplicação web

**Decisão:** manter o código localizado em `java/src/` como implementação independente, organizada em modelos, repositórios, regras e serviço, sem tratá-lo como backend integrado à interface web.

**Justificativa:** os arquivos Java representam uma implementação separada dos conceitos de domínio e detecção. A aplicação web não faz chamadas HTTP, não inicia a JVM e não importa classes Java; portanto, não existe comunicação entre as duas implementações no fluxo atual.

**Consequência:** o diagrama principal representa somente a arquitetura executada pelo navegador. Para integrar a implementação Java futuramente, será necessário criar uma API/backend e definir o contrato de comunicação com o frontend. As regras e os mecanismos de armazenamento das duas implementações também deverão ser alinhados antes dessa integração.

> **Limite arquitetural atual:** o Fraud Detector é um protótipo demonstrativo. Não deve ser utilizado para monitorar contas reais ou tomar decisões financeiras. A autenticação apresentada é simulada/local, e o armazenamento no navegador não substitui controles de segurança de um sistema bancário.
