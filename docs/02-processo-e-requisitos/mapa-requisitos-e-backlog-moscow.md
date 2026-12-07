# Mapa de Requisitos e Backlog Priorizado (MoSCoW) — Fraud Detector

## 1. Requisitos Funcionais (RF)

| ID | Requisito Funcional | Prioridade MoSCoW | Origem BPMN |
| :--- | :--- | :---: | :--- |
| **RF-01** | Permitir autenticação/cadastro de usuário via modal de Login (`Sign In` / `Sign Up`). | **Should** | Raia 1 · Autenticar |
| **RF-02** | Cadastrar novas contas bancárias com titular, banco, tipo, agência, saldo inicial e geração automática de número mascarado (`•••• XXXX`). | **Must** | Raia 1/2 · Cadastrar e persistir conta |
| **RF-03** | Listar contas monitoradas com cartões de resumo (contas, alertas ativos, saldo total) e painel lateral de detalhes (`InfoCard`). | **Must** | Raia 2 · Exibir contas |
| **RF-04** | Registrar novas transações (crédito, débito ou transferência) vinculadas a uma conta cadastrada, atualizando automaticamente seu saldo. | **Must** | Raia 1/2 · Registrar transação e atualizar saldo |
| **RF-05** | Avaliar automaticamente cada nova transação contra regras heurísticas de fraude (valor limite, duplicidade, rajada em curto intervalo, desvio de padrão). | **Must** | Raia 3 · Avaliar regras heurísticas |
| **RF-06** | Gerar e listar alertas de inconsistência com classificação de risco (`High`, `Medium`, `Low`), paginação e busca textual. | **Must** | Raia 3 · Gerar alerta |
| **RF-07** | Filtrar alertas por `Status`, `Risk`, `Rule` e `Period`, além de alterar o status do alerta (`Under review`, `Resolved`, `Dismissed`) no painel de detalhes. | **Must** | Raia 1/2 · Inspecionar e atualizar alerta |
| **RF-08** | Buscar transações por descrição, conta, categoria, canal ou ID, com paginação automática. | **Should** | Raia 1 · Consultar transações |
| **RF-09** | Alternar entre tema escuro e tema claro (`Dark/Light Mode`) com persistência em `localStorage`. | **Should** | Preferências de UI |
| **RF-10** | Configurar preferências de acessibilidade: tamanho de fonte, alto contraste, redução de movimento e leitura em voz alta (Web Speech API). | **Must** | Inclusão e Acessibilidade |
| **RF-11** | Exportar relatórios PDF/CSV e conectar API Open Finance real. | **Won't (neste ciclo)** | Evolução futura (Ciclo 3+) |

---

## 2. Requisitos Não Funcionais (RNF)

| ID | Categoria | Requisito Não Funcional | Critério Mensurável | Prioridade |
| :--- | :--- | :--- | :--- | :---: |
| **RNF-01** | Usabilidade / Acessibilidade | Conformidade com WCAG 2.1 nível AA (skip link, landmarks, `aria-*`, contraste). | 100% das páginas auditadas com `lang`, `viewport`, `<main>` e controles rotulados. | **Must** |
| **RNF-02** | Responsividade | Adaptação fluida para desktop, tablet e mobile (`<= 800px` e `<= 560px`). | Sem overflow horizontal em viewports de 360px a 1440px. | **Must** |
| **RNF-03** | Portabilidade / Ambiente | Execução zero-dependência no navegador sem etapa obrigatória de build. | Execução funcional via Live Server ou `python3 -m http.server`. | **Must** |
| **RNF-04** | Segurança / Privacidade | Mascaramento de números de conta (`•••• XXXX`) e ausência de dados bancários reais. | Nenhum dado real ou credencial armazenada em código-fonte. | **Must** |
| **RNF-05** | Manutenibilidade | Separação modular entre apresentação (`pages/`, `components/`) e domínio (`services/`). | Motor de fraude testável de forma isolada sem DOM. | **Should** |
| **RNF-06** | Confiabilidade / Qualidade | Pipeline CI executando testes automatizados a cada push/PR. | 100% dos testes passando no GitHub Actions. | **Must** |

---

## 3. Backlog Priorizado (MoSCoW) e Histórias de Usuário

> Referência teórica: **COHN, Mike.** *User Stories Applied* (2004) — formato *Como / Quero / Para* com critérios *Dado / Quando / Então* (BDD).

| ID | História de Usuário | MoSCoW | Pontos (SP) | Iteração | Status |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **US-01** | **Como** usuário, **quero** alternar entre modo claro/escuro e ajustar acessibilidade (fonte, contraste, leitura de tela), **para** utilizar o sistema confortavelmente. | **Must** | 5 | Iteração 2 | Done |
| **US-02** | **Como** usuário, **quero** cadastrar contas bancárias e visualizar saldo/detalhes no painel lateral, **para** centralizar meu monitoramento. | **Must** | 5 | Iteração 2–3 | Done |
| **US-03** | **Como** usuário, **quero** lançar transações vinculadas a uma conta, **para** manter histórico atualizado e saldo recalculado. | **Must** | 8 | Iteração 2–3 | Done |
| **US-04** | **Como** analista, **quero** que o sistema avalie automaticamente valor limite, duplicidade, rajada e desvio de padrão ao salvar uma transação, **para** detectar fraudes em tempo real. | **Must** | 8 | Iteração 3 | Done |
| **US-05** | **Como** analista, **quero** buscar e filtrar alertas por status, risco, regra e período e atualizar seu status (`Under review`, `Resolved`, `Dismissed`), **para** tratar ocorrências sem falsos positivos. | **Must** | 8 | Iteração 3 | Done |
| **US-06** | **Como** usuário, **quero** pesquisar transações e navegar com paginação, **para** localizar lançamentos específicos rapidamente. | **Should** | 3 | Iteração 2–3 | Done |
| **US-07** | **Como** usuário, **quero** abrir o modal de Login/Cadastro e alternar entre Sign In e Sign Up, **para** simular autenticação na interface. | **Should** | 3 | Iteração 2 | Done |
| **US-08** | **Como** visitante, **quero** visualizar a página inicial com seção "How to use" em 4 passos, **para** entender rapidamente o funcionamento da ferramenta. | **Could** | 2 | Iteração 2 | Done |
| **US-09** | **Como** gestor, **quero** exportar relatórios em CSV/PDF e integrar Open Finance, **para** auditar dados externamente. | **Won't** | 13 | Backlog Futuro | Won't Have |

### Critérios de Aceitação Detalhados (Principais Histórias)

- **US-02 (Cadastro de Conta):**
  - *Dado* que o usuário está em `pages/accounts.html` e clica em `+ New Account`;
  - *Quando* preenche titular, banco, tipo, agência e saldo inicial `>= 0` e envia;
  - *Então* o sistema gera um número mascarado único `•••• XXXX`, persiste a conta em `localStorage`, fecha o modal e atualiza a lista e os `statsCard`.
- **US-04 (Detecção Automática de Fraude):**
  - *Dado* que existe ao menos uma conta cadastrada;
  - *Quando* o usuário registra um débito/transferência de valor `>= R$ 5.000,00` ou idêntico a outro na mesma conta/data;
  - *Então* `evaluateTransactionFraud()` gera alerta(s) `High` correspondentes, grava na lista de alertas com status `New` e incrementa os contadores de alertas ativos.
- **US-05 (Filtragem e Tratamento de Alertas):**
  - *Dado* que o usuário está em `pages/alerts.html` com alertas carregados;
  - *Quando* seleciona filtros (`Status`, `Risk`, `Rule`, `Period`) ou abre um alerta no `InfoCard` e clica em `Resolve` ou `Dismiss`;
  - *Então* a lista exibida e os cartões superiores (`Total`, `New`, `Resolved`, `Dismissed`) refletem imediatamente a alteração persistida.
