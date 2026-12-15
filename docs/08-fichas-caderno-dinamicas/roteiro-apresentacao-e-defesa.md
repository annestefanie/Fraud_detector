# Roteiro de Apresentação (15–20 min) e Guia de Arguição Individual

**Objetivo:** Preparar todos os integrantes para apresentar o Projeto Integrador com clareza e responder a qualquer pergunta da banca fundamentando com **Autor e Obra** (Critério 8 — nível Excelente).

---

## 1. Divisão da Apresentação (18 minutos)

| Bloco | Tempo | Conteúdo Apresentado | Evidência Exibida |
| :--- | :---: | :--- | :--- |
| **1. Problema e Jornada U1–U7** | 3 min | Dor inicial, Opção B (Fraud Detector), linha do tempo e matriz de rastreabilidade. | `jornada-u1-u7.md`, Ficha 1 e Ficha 3 |
| **2. Processo, Requisitos e Projeto** | 4 min | BPMN 2.0 (3 raias), Modelo Iterativo-Incremental, MoSCoW, Arquitetura, DER, UML e ADRs. | `fraud-detector-processo.bpmn`, `diagramas-uml.md`, ADRs |
| **3. Demonstração ao Vivo do MVP** | 5 min | Criar conta em `accounts.html` -> lançar transação de alto valor ou duplicada -> mostrar alerta gerado em `alerts.html` -> filtrar e resolver alerta no `InfoCard` -> mostrar `accessibility.html` e Dark/Light mode. | Navegador rodando `http://localhost:8000` |
| **4. Qualidade, Testes e Gestão** | 4 min | Rodar `unittest` / mostrar CI `.github/workflows/ci.yml`, issues `#BUG-01..06`, Plano A01–A12, CPM, Riscos, Burndown/EVM (`IDP=1.00`, `IDC=1.02`) e `Kit_Artefatos_Fraud_Detector.xlsx`. | Terminal + GitHub Actions + Excel |
| **5. Sustentação e Encerramento** | 2 min | Release `v1.0.0`, `docs/07-sustentacao-encerramento/CHANGELOG.md`, roteiro de handover e lições aprendidas. | `docs/07-sustentacao-encerramento/` |

---

## 2. Perguntas Prováveis da Arguição Individual (com Respostas e Citações)

### P1. Por que vocês escolheram o modelo Iterativo-Incremental com práticas Ágeis em vez de Cascata?
> **Resposta:** Porque o projeto tinha janela curta (Ciclo 2, ~7 semanas) e forte componente visual/interativo. No cascata, erros de interface ou integração só apareceriam no final. Como explica **Ian Sommerville** (*Engenharia de Software*, 10ª ed., Cap. 2), o desenvolvimento incremental permite validar cada incremento com feedback rápido; **Roger Pressman e Bruce Maxim** (*Engenharia de Software*, 9ª ed., Cap. 4) reforçam que entregar software funcional por iteração reduz drasticamente o risco de falha tardia.

### P2. Como garantiram que todas as funcionalidades implementadas realmente atendem ao problema?
> **Resposta:** Pela **Matriz de Rastreabilidade Bidirecional** (Ficha 3), ligando cada atividade do BPMN aos requisitos RF/RNF, às histórias MoSCoW, aos arquivos JS implementados e aos testes automatizados. **Karl Wiegers e Joy Beatty** (*Software Requirements*, 3ª ed., Cap. 19) destacam que a rastreabilidade impede requisitos órfãos ou escopo não solicitado (*gold plating*).

### P3. Por que isolar `fraudEngine.js` sem usar `document` ou `localStorage` dentro dele?
> **Resposta:** Aplicando separação de responsabilidades e isolamento da camada de domínio. Segundo **Robert C. Martin** (*Clean Architecture*, 2017) e **Eric Evans** (*Domain-Driven Design*, 2003), regras de negócio puras devem ser independentes de infraestrutura e interface. Isso permitiu testar as 4 regras de fraude diretamente no Node (`fraudEngine.test.mjs`) e reutilizá-las em qualquer página.

### P4. Por que adotar abordagem híbrida (PMBOK + Kanban/Scrum) no gerenciamento?
> **Resposta:** Porque as entregas acadêmicas têm marcos preditivos rígidos (Iterações 1, 2, 3 e Defesa), exigindo TAP, EAP, Caminho Crítico (CPM = 48 dias), Matriz de Riscos com gatilhos e Valor Agregado (EVM), conforme o **PMI** (*Guia PMBOK*, 7ª ed., 2021). Já a execução diária do código se beneficia do fluxo visual e limite de WIP do Kanban, conforme **Henrik Kniberg** (*Kanban and Scrum — Making the Most of Both*, 2010).

### P5. Qual a importância da suíte de testes e do registro de defeitos no fluxo de vocês?
> **Resposta:** **Kent Beck** (*Test-Driven Development*, 2002) e **Jez Humble & David Farley** (*Continuous Delivery*, 2010) mostram que testes automatizados em pipeline CI dão segurança contra regressões a cada commit. No nosso projeto, a auditoria da Iteração 2 revelou 6 defeitos reais (`#BUG-01` a `#BUG-06`), todos documentados como issues, corrigidos e protegidos por testes.

### P6. Como a acessibilidade foi tratada como requisito de engenharia e não apenas estética?
> **Resposta:** Seguindo as diretrizes **WCAG 2.1 nível AA (W3C, 2018)** e princípios de usabilidade de **Steve Krug** (*Don't Make Me Think*, 3ª ed., 2014): adicionamos *skip-link*, landmarks semânticos, ajustes de fonte, alto contraste, redução de movimento e leitura em voz alta via Web Speech API, validados automaticamente em `test_pages_and_accessibility.py`.
