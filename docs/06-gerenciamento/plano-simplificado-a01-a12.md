# Plano Simplificado de Gerenciamento do Projeto Integrador (A01 a A12)

**Projeto:** Fraud Detector — Sistema Web de Monitoramento de Contas e Detecção de Inconsistências Bancárias  
**Disciplina:** Engenharia de Software · CEUB · Turma B · 2026/2  
**Professor / Patrocinador Acadêmico:** Prof. Uender Amaral  
**Equipe:** Anne Stefanie Fernandes da Cruz e Beatriz Amaral Carneiro  
**Planilha consolidada:** [`Kit_Artefatos_Fraud_Detector.xlsx`](./Kit_Artefatos_Fraud_Detector.xlsx)

---

## A01 — Termo de Abertura do Projeto (TAP)

| Campo | Descrição |
| :--- | :--- |
| **Nome do Projeto** | Fraud Detector (Projeto Integrador — Ciclo 2 / Opção B) |
| **Objetivo Geral** | Projetar, implementar, testar e entregar um sistema web acessível de gerenciamento de contas, transações e detecção heurística de fraudes financeiras, evidenciando toda a jornada de Engenharia de Software (U1 a U7). |
| **Justificativa** | Usuários finais carecem de ferramentas simples para visualizar transações e identificar anomalias (duplicidade, valores atípicos, alta frequência) sem expor dados bancários reais. |
| **Escopo Resumido (In-Scope)** | Interface responsiva (5 páginas), persistência local, motor heurístico com 4 regras, acessibilidade WCAG 2.1 AA, suíte de testes + CI, documentação técnica, gerenciamento A01–A12, release `v1.0.0` e Fichas 1–10. |
| **Fora de Escopo (Out-of-Scope)** | Integração real com Open Finance/bancos, gateway de pagamento, backend em nuvem e exportação PDF. |
| **Restrições** | Prazo de entrega até Dez/2026 (Ciclo 2); equipe de 2 integrantes; execução reproduzível sem infraestrutura paga. |
| **Orçamento Estimado (Esforço)** | 112 horas-homem acadêmicas (equivalente simulado: R$ 8.960,00 a R$ 80,00/h para cálculo de Valor Agregado). |
| **Patrocinador / Aprovador** | Prof. Uender Amaral (CEUB). |

---

## A02 — Declaração de Escopo e Critérios de Sucesso

1. **Entregável 1 (Jornada & Processo):** Documentação U1–U7, BPMN 2.0 (`.bpmn`), Requisitos MoSCoW e Matriz de Rastreabilidade.
2. **Entregável 2 (Projeto do Sistema):** Arquitetura modular, DER/Dicionário de Dados, UML (Casos de Uso, Classes, Sequência, Estados) e ADRs 001–005.
3. **Entregável 3 (Produto MVP & Qualidade):** Aplicação web funcionando (Home, Accounts, Transactions, Alerts, Accessibility), suíte de testes no CI (`pytest` + `node --test`), cobertura medida e issues registradas.
4. **Entregável 4 (Gestão & Sustentação):** Plano A01–A12, Kit XLSX, Kanban atualizado, Release `v1.0.0`, Handover, Aceite, Lições Aprendidas e Fichas 1–10.

**Critérios de Sucesso:** 100% dos testes automatizados passando no pipeline, zero bugs críticos abertos na entrega, conformidade com os 8 critérios da rubrica.

---

## A03 — Estrutura Analítica do Projeto (EAP / WBS)

```mermaid
flowchart TD
    P["1.0 Fraud Detector"] --> E1["1.1 Iniciação e Planejamento"]
    P --> E2["1.2 Processo, Requisitos e Projeto"]
    P --> E3["1.3 Implementação do MVP"]
    P --> E4["1.4 Qualidade, Testes e Correções"]
    P --> E5["1.5 Sustentação e Encerramento"]

    E1 --> E11["1.1.1 TAP e Escopo (A01-A02)"]
    E1 --> E12["1.1.2 EAP, Cronograma CPM e RACI"]
    E1 --> E13["1.1.3 Riscos, Kanban e Fichas 1-2"]

    E2 --> E21["1.2.1 Processo BPMN 2.0"]
    E2 --> E22["1.2.2 Requisitos MoSCoW e Rastreabilidade"]
    E2 --> E23["1.2.3 Arquitetura, DER, UML e ADRs"]

    E3 --> E31["1.3.1 HTML/CSS Responsivo e Temas"]
    E3 --> E32["1.3.2 Acessibilidade WCAG + Voz"]
    E3 --> E33["1.3.3 Motor fraudEngine.js e storage.js"]

    E4 --> E41["1.4.1 Suíte pytest + node:test"]
    E4 --> E42["1.4.2 Pipeline GitHub Actions e Cobertura"]
    E4 --> E43["1.4.3 Registro e Correção de Issues"]

    E5 --> E51["1.5.1 Release v1.0.0 e README"]
    E5 --> E52["1.5.2 Handover, Aceite e Lições"]
    E5 --> E53["1.5.3 Fichas 1-10 e Defesa Final"]
```

---

## A04 — Cronograma, Rede de Precedência e Caminho Crítico (CPM)

| ID | Atividade | Predecessora | Duração (dias) | ES | EF | LS | LF | Folga | Crítica? |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **T1** | Concepção, TAP e Escopo (U1) | — | 5 | 0 | 5 | 0 | 5 | 0 | **Sim** |
| **T2** | Modelagem BPMN e Método (U2) | T1 | 5 | 5 | 10 | 5 | 10 | 0 | **Sim** |
| **T3** | Requisitos, MoSCoW e Rastreabilidade (U3) | T2 | 6 | 10 | 16 | 10 | 16 | 0 | **Sim** |
| **T4** | Arquitetura, DER, UML e ADRs (U4) | T3 | 6 | 16 | 22 | 16 | 22 | 0 | **Sim** |
| **T5** | Estrutura HTML/CSS, Temas e Responsividade | T3 | 10 | 16 | 26 | 20 | 30 | 4 | Não |
| **T6** | Acessibilidade WCAG e Componentes UI | T4 | 8 | 22 | 30 | 22 | 30 | 0 | **Sim** |
| **T7** | Motor `fraudEngine.js`, `storage.js` e Integração MVP | T5, T6 | 8 | 30 | 38 | 30 | 38 | 0 | **Sim** |
| **T8** | Suíte de Testes, CI/CD e Correção de Bugs | T7 | 5 | 38 | 43 | 38 | 43 | 0 | **Sim** |
| **T9** | Release `v1.0.0`, Handover, Fichas e Defesa | T8 | 5 | 43 | 48 | 43 | 48 | 0 | **Sim** |

**Caminho Crítico (CPM):** `T1 -> T2 -> T3 -> T4 -> T6 -> T7 -> T8 -> T9` = **48 dias corridos** (19/10/2026 a 06/12/2026).  
*Nota:* `T5` possui folga total de 4 dias por rodar em paralelo a `T4/T6`.

---

## A05 — Matriz RACI

Legenda: **R** = Responsável (Executa) | **A** = Aprovador (Responde pelo resultado) | **C** = Consultado | **I** = Informado

| Pacote de Trabalho / Entregável | Anne Cruz | Beatriz Carneiro | Prof. Uender Amaral |
| :--- | :---: | :---: | :---: |
| A01–A12 Plano de Gerenciamento e Kit XLSX | C | **R/A** | I |
| BPMN, Requisitos MoSCoW e UML | **R** | **R/A** | C |
| UI HTML/CSS, Dark Mode e Acessibilidade | **R/A** | C | I |
| Motor Heurístico (`fraudEngine.js`) e `storage.js` | C | **R/A** | I |
| Suíte de Testes, Pipeline CI e Issues | C | **R/A** | I |
| Release `v1.0.0`, Handover e Fichas 1–10 | **R** | **R/A** | I |
| Avaliação das Iterações e Defesa Final | C | C | **A** |

---

## A06 — Plano de Comunicação e Partes Interessadas

| Parte Interessada | Interesse / Papel | Canal | Frequência | Conteúdo |
| :--- | :--- | :--- | :--- | :--- |
| **Anne Cruz & Beatriz Carneiro** | Equipe de Desenvolvimento | GitHub (PRs/Issues) + WhatsApp/Discord | Diária / por commit | Alinhamento de branches, bugs, revisões de PR |
| **Prof. Uender Amaral** | Avaliador / Patrocinador | Sala de aula / Repositório GitHub / Defesa | Por iteração (3x + Defesa) | Evolução do MVP, Kit XLSX, Fichas 1–10 e testes |
| **Usuários / Terceiros Avaliadores** | Operadores / Mantenedores | `README.md` + `roteiro-retomada-handover.md` | Sob demanda (Release) | Instruções de execução, testes e manutenção |

---

## A07 — Matriz de Riscos (com Responsável e Indicador-Gatilho)

| ID | Risco | Prob. (1–5) | Imp. (1–5) | Severidade | Resposta (Estratégia) | Plano de Ação / Mitigação | Responsável | Indicador-Gatilho (Trigger) |
| :--- | :--- | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| **R-01** | Quebra de caminhos relativos entre `index.html` e `pages/*.html` | 4 | 3 | **12 (Alto)** | Mitigar | Centralizar cálculo de `pagePrefix` em `header.js` e validar links no teste automatizado `test_pages_and_accessibility.py`. | Anne Cruz | Falha de 404 no DevTools ou falha no teste de links |
| **R-02** | Formulários de UI sem persistência real ou desconectados do motor de fraude | 4 | 5 | **20 (Crítico)** | Mitigar | Criar `storage.js` e `fraudEngine.js` com `localStorage` e evento `fraud-detector:data-updated`. | Beatriz Carneiro | Issue aberta de formulário estático sem efeito |
| **R-03** | Divergência entre quadro Kanban, código e documentos de gestão | 3 | 4 | **12 (Alto)** | Prevenir | Atualizar `quadro-kanban.md` e `Kit_Artefatos_Fraud_Detector.xlsx` a cada marco de commit/PR. | Beatriz Carneiro | Mais de 3 commits sem atualização de status no Kanban |
| **R-04** | Perda de compatibilidade em telas móveis (`<= 560px`) | 3 | 3 | **9 (Médio)** | Mitigar | Media queries em `components.css` e `pages.css` + teste de layout responsivo em 360px. | Anne Cruz | Overflow horizontal detectado na inspeção mobile |
| **R-05** | Ambiente local sem Node/pytest impede execução de testes por terceiros | 3 | 4 | **12 (Alto)** | Mitigar | Suíte Python usando `unittest` nativo (100% compatível com `pytest`) + CI no GitHub Actions executando ambos. | Beatriz Carneiro | Erro `command not found` em setup limpo |

---

## A08 — Plano de Qualidade e Métricas

| Métrica | Meta | Ferramenta / Forma de Medição | Frequência |
| :--- | :--- | :--- | :--- |
| **Taxa de aprovação da suíte de testes** | `100%` dos testes passando | `python3 -m unittest` / `pytest` e `node --test` (CI) | A cada push/PR |
| **Cobertura de código do motor/ferramentas** | `>= 85%` | `pytest --cov` e `node --test --experimental-test-coverage` | A cada push/PR |
| **Defeitos críticos abertos na entrega** | `0` defeitos críticos/altos abertos | `registro-defeitos-issues.md` e GitHub Issues | Por iteração |
| **Conformidade WCAG básica (HTML audit)** | `100%` das páginas aprovadas | `tests/test_pages_and_accessibility.py` | Contínua |

---

## A09 — Gestão de Mudanças e Configuração

- **Controle de Versão:** Git com branch principal `main` protegida por Pull Requests e convenção de commits semânticos (`feat:`, `fix:`, `style:`, `docs:`, `refactor:`, `test:`).
- **Versionamento de Release:** Semantic Versioning (`MAJOR.MINOR.PATCH`) -> Release `v1.0.0`.
- **Fluxo de Mudanças:** Toda alteração de escopo ou correção passa por registro em Issue -> branch dedicada -> testes automatizados no CI -> revisão e merge -> atualização da Matriz de Rastreabilidade.

---

## A10 — Acompanhamento de Progresso: Burndown e Valor Agregado (EVM)

### 10.1 Burndown (Story Points — Total Planejado: 42 SP em US-01 a US-08)

| Semana / Marco | SP Restante Planejado | SP Restante Real | Observação |
| :--- | :---: | :---: | :--- |
| Início (19/10) | 42 | 42 | Backlog MoSCoW definido |
| Semana 2 (02/11) | 35 | 37 | Planejamento/BPMN/UML concluídos |
| Semana 4 (16/11) | 25 | 28 | Estrutura inicial + CSS |
| Semana 5 (25/11) | 15 | 14 | Componentes modais, tema e acessibilidade (commits `6479361`–`1c9737f`) |
| Semana 6 (02/12) | 6 | 8 | PRs de integração na `main` |
| Entrega (06/12) | 0 | 0 | Motor `fraudEngine.js`, filtros, testes, CI, XLSX e docs 100% concluídos |

### 10.2 Análise de Valor Agregado (EVM — Base 100% = R$ 8.960,00 / 112h)

| Iteração | Valor Planejado (VP) | Valor Agregado (VA) | Custo Real (CR) | IDP (VA/VP) | IDC (VA/CR) | Situação |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Iteração 1** | R$ 2.560,00 | R$ 2.560,00 | R$ 2.480,00 | **1,00** | **1,03** | No prazo e abaixo do orçamento |
| **Iteração 2** | R$ 6.400,00 | R$ 6.160,00 | R$ 6.320,00 | **0,96** | **0,97** | Leve desvio corrigido na Iteração 3 |
| **Iteração 3 (Final)** | R$ 8.960,00 | R$ 8.960,00 | R$ 8.800,00 | **1,00** | **1,02** | **Escopo 100% entregue no prazo e dentro do esforço** |

---

## A11 — Quadro Kanban

Detalhado em [`quadro-kanban.md`](./quadro-kanban.md) e na aba `A11_Kanban` do arquivo [`Kit_Artefatos_Fraud_Detector.xlsx`](./Kit_Artefatos_Fraud_Detector.xlsx), refletindo exatamente os commits e issues do repositório.

---

## A12 — Abordagem de Gerenciamento Justificada

O projeto utilizou uma **Abordagem Híbrida (Preditiva-Estruturada na governança + Ágil Iterativa na execução)** combinando artefatos clássicos do **PMBOK** (TAP, EAP, CPM, RACI, Matriz de Riscos e EVM) com cadência de iterações, **MoSCoW** e fluxo **Kanban** na entrega de software.

- **Por que Híbrida e não Ágil Puro ou Preditiva Pura?**
  - **PMBOK (PMI, *Um Guia do Conhecimento em Gerenciamento de Projetos*, 7ª ed., 2021):** fornece previsibilidade para marcos acadêmicos fixos (Iterações 1, 2 e 3), controle de riscos com gatilhos e visibilidade de caminho crítico (CPM) e EVM.
  - **Scrum & Kanban (SCHWABER; SUTHERLAND, 2020; KNIBERG, *Kanban and Scrum — Making the Most of Both*, 2010):** permitem adaptar detalhes de UI, acessibilidade e regras de negócio sem burocracia excessiva entre commits e Pull Requests.
