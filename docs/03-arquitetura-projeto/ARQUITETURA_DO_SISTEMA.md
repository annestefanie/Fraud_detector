# Arquitetura do Sistema — Fraud Detector

## 1. Visão arquitetural

O Fraud Detector possui uma arquitetura front-end organizada em três responsabilidades principais: apresentação, lógica da aplicação e dados utilizados pela interface. Essas responsabilidades são executadas no navegador, sem uma camada de backend ou banco de dados integrada na versão atual.

```mermaid
flowchart TB
    USER[Usuário] --> UI[Camada de apresentação<br/>HTML5 e CSS3]
    UI <--> APP[Camada de aplicação<br/>JavaScript]
    APP <--> DATA[Dados simulados]
    APP --> DOM[Manipulação do DOM]
    DOM --> UI
```

## 2. Camadas da aplicação

### 2.1. Camada de apresentação

Responsável pela estrutura e pela exibição das páginas e elementos visuais. É composta por HTML e CSS e apresenta as informações ao usuário, incluindo tabelas, formulários, navegação, filtros e janelas de detalhes.

### 2.2. Camada de lógica da aplicação

Implementada em JavaScript, controla os comportamentos e as interações da interface. Suas responsabilidades incluem tratar eventos, aplicar pesquisas e filtros, controlar a paginação, apresentar detalhes dos registros e atualizar os elementos da página.

### 2.3. Camada de dados

Reúne os dados simulados utilizados para representar transações, contas e alertas. Na versão atual, esses dados são utilizados no próprio contexto da aplicação front-end. Não há integração documentada com API externa ou banco de dados.

## 3. Componentes funcionais

### 3.1. Transações

Apresenta os registros de operações financeiras simuladas. Permite localizar e visualizar operações por meio dos recursos de pesquisa, filtragem, paginação e consulta de detalhes. O painel de detalhes permite confirmar a remoção de uma transação; ao excluir, o saldo é recalculado e os alertas relacionados são removidos.

### 3.2. Alertas

Apresenta ocorrências classificadas como potencialmente suspeitas pela lógica demonstrativa do sistema. Os registros podem ser consultados na interface para visualizar as informações associadas a cada alerta.

### 3.3. Contas

Apresenta os dados das contas fictícias utilizadas na simulação e permite consultar suas informações. O painel de detalhes permite confirmar a remoção em cascata da conta, das transações vinculadas e dos alertas associados.

### 3.4. Navegação e elementos compartilhados

Reúne os elementos comuns às páginas, como cabeçalho, links de navegação, controle de tema e componentes de consulta de detalhes. Esses elementos mantêm a consistência de interação entre as áreas do sistema.

Também inclui a página representativa de recuperação de senha (`pages/forgot-password.html`) com tradução EN/PT, estados de foco, feedback acessível e indicação clara de que o protótipo não envia e-mails.

## 4. Fluxo de processamento

O fluxo abaixo representa a interação entre o usuário, a interface, a lógica JavaScript e os dados simulados.

```mermaid
sequenceDiagram
    actor Usuario
    participant Interface as Interface Web
    participant JS as JavaScript
    participant Dados as Dados simulados

    Usuario->>Interface: Acessa uma área do sistema
    Interface->>JS: Inicializa os scripts e eventos
    JS->>Dados: Consulta os registros necessários
    Dados-->>JS: Retorna os dados simulados
    JS-->>Interface: Atualiza os elementos da página
    Usuario->>Interface: Pesquisa, filtra ou seleciona um registro
    Interface->>JS: Encaminha a interação
    JS->>Dados: Consulta ou processa os registros
    Dados-->>JS: Retorna os resultados
    JS-->>Interface: Atualiza a visualização
```

## 5. Fluxo de identificação de possíveis inconsistências

A aplicação demonstra a identificação de situações que podem representar operações suspeitas. Entre os cenários contemplados estão transações duplicadas, valores acima de limites definidos e concentração de operações em um curto intervalo de tempo.

```mermaid
flowchart TD
    A[Registros de transações simuladas] --> B[Análise pelas regras demonstrativas]
    B --> C{Foi identificada uma condição suspeita?}
    C -->|Sim| D[Registro apresentado como alerta]
    C -->|Não| E[Registro permanece sem alerta]
    D --> F[Exibição na área de alertas]
    E --> G[Exibição na área de transações]
```

As regras representam uma simulação acadêmica. Os critérios, limites e algoritmos específicos dependem da implementação presente no código e não devem ser interpretados como um mecanismo de detecção de fraudes bancárias em produção.

## 6. Limites da arquitetura atual

A arquitetura implementada concentra-se no front-end. Portanto:

- não há comunicação com instituições financeiras;
- não há API de backend integrada descrita nesta arquitetura;
- os dados utilizados são simulados;
- não há persistência centralizada em banco de dados;
- os mecanismos apresentados não substituem sistemas reais de prevenção e detecção de fraudes.

No protótipo atual, cada transação mantém `accountId` para vincular conta, transação e alertas. Remoções são processadas no navegador por meio de `localStorage`, com confirmação na interface e atualização reativa da visualização.

Esses limites definem o escopo arquitetural da versão atual do Fraud Detector.
