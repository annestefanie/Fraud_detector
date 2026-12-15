# Caderno de Dinâmicas — Fichas 1 a 10 Preenchidas (Fraud Detector)

**Disciplina:** Engenharia de Software · CEUB · Turma B (2026/2)  
**Professor:** Uender Amaral  
**Opção:** Opção B · Projeto Pessoal (`Fraud Detector`)  
**Integrantes:** Anne Stefanie Fernandes da Cruz e Beatriz Amaral Carneiro

---

## Ficha 1 — Linha do Tempo da Jornada (Critério 1 · U1 a U7)

| Marco / Etapa | Data | O que foi feito | Evidência Verificável | Conexão com Próxima Etapa |
| :--- | :---: | :--- | :--- | :--- |
| **U1 · Problema e Visão** | 19–25/10/2026 | Definição do problema de inconsistências bancárias e escopo do protótipo acessível. | `README.md`, TAP A01 (`plano-simplificado-a01-a12.md`) | Base para modelar o processo em U2 |
| **U2 · Processo e Método** | 26/10–01/11/2026 | Modelagem BPMN 2.0 (3 raias) e justificativa do modelo Iterativo-Incremental. | `fraud-detector-processo.bpmn`, `modelo-desenvolvimento.md` | Atividades BPMN originam requisitos em U3 |
| **U3 · Requisitos e MoSCoW** | 02–08/11/2026 | Levantamento de RF-01..RF-11, RNF-01..RNF-06, US-01..US-09 e Matriz. | `mapa-requisitos-e-backlog-moscow.md`, `matriz-rastreabilidade.md` | Must Haves guiam arquitetura em U4 |
| **U4 · Projeto do Sistema** | 09–18/11/2026 | Arquitetura modular, DER, UML (Casos de Uso, Classes, Sequência, Estados) e ADRs. | `docs/03-arquitetura-projeto/` | Especifica módulos codificados em U5 |
| **U5 · Implementação e Git** | 23/11–05/12/2026 | Construção das 5 páginas, temas, acessibilidade, `fraudEngine.js` e `storage.js`. | `index.html`, `pages/`, `js/`, `css/` (`git log`) | Código implementado segue para QA em U6 |
| **U6 · Qualidade e Testes** | 04–06/12/2026 | Suíte `pytest` + `node --test`, CI no GitHub Actions e registro `#BUG-01`..`#BUG-06`. | `tests/`, `.github/workflows/ci.yml`, `docs/05-*` | Sistema validado segue para release em U7 |
| **U7 · Sustentação e Entrega** | 06/12/2026 | Release `v1.0.0`, `docs/07-sustentacao-encerramento/CHANGELOG.md`, Handover, Aceite, Lições e Fichas 1–10. | `docs/07-*`, `docs/08-*`, `Kit_Artefatos_Fraud_Detector.xlsx` | Submissão e Defesa Final |

---

## Ficha 2 — Modelagem de Processo e Ciclo de Vida (U2)

- **Processo Modelado (BPMN 2.0):** 3 raias (*Usuário/Analista*, *Sistema Web*, *Motor Heurístico*), cobrindo desde o cadastro da conta até o tratamento final do alerta (`Under review` / `Resolved` / `Dismissed`). Arquivo: `docs/02-processo-e-requisitos/fraud-detector-processo.bpmn`.
- **Modelo de Desenvolvimento:** Iterativo-Incremental + Práticas Ágeis (Scrum/Kanban) em 3 iterações.
- **Autor e Obra:** **SOMMERVILLE, Ian.** *Engenharia de Software* (10ª ed., Cap. 2); **PRESSMAN, R.; MAXIM, B.** *Engenharia de Software* (9ª ed., Cap. 4).

---

## Ficha 3 — Matriz de Rastreabilidade e Coerência (Critério 1 · U3)

| Origem (Problema/BPMN) | Requisito / US | Arquitetura / Código | Teste / Validação |
| :--- | :--- | :--- | :--- |
| Cadastrar contas com segurança | RF-02, RF-03, RNF-04 / US-02 | `accounts.js`, `addAccount.js`, `storage.js` | `generateMaskedAccountNumber`, `calculateAccountStats` |
| Registrar transação e detectar fraude | RF-04, RF-05 / US-03, US-04 | `main.js`, `fraudEngine.js`, `storage.js` | `evaluateTransactionFraud` (4 regras em `fraudEngine.test.mjs`) |
| Filtrar e tratar alertas | RF-06, RF-07 / US-05 | `alerts.js`, `filters.js`, `infoCard.js` | `filterAlerts`, `calculateAlertStats` |
| Acessibilidade inclusiva | RF-10, RNF-01 / US-01 | `accessibility.html`, `accessibility.js` | `test_accessibility_page_controls_have_labels` |

---

## Ficha 4 — Decisões Arquiteturais (ADRs) e Release (Critério 7 · U4/U7)

- **ADR-001:** Arquitetura modular client-side com ES Modules nativos (zero-build, deploy imediato).
- **ADR-002:** Persistência local via `localStorage` desacoplada por `storage.js`.
- **ADR-003:** Motor heurístico puro `fraudEngine.js` sem acoplamento ao DOM.
- **ADR-004:** Estratégia dual de testes (`pytest` + `node:test`) no GitHub Actions.
- **ADR-005:** Acessibilidade nativa conforme W3C WCAG 2.1 AA + leitura por voz.
- **Release Rastreável:** `v1.0.0` documentada em `docs/07-sustentacao-encerramento/CHANGELOG.md` e `release-notes-v1.0.0.md`.

---

## Ficha 5 — Fundamentação Teórica das Decisões (Critério 8 · Arguição)

| Decisão do Projeto | Autor e Obra Citada | Aplicação Prática no Fraud Detector |
| :--- | :--- | :--- |
| Separação de domínio sem DOM (`fraudEngine.js`) | **MARTIN, Robert C.** *Clean Architecture* (2017); **EVANS, Eric.** *Domain-Driven Design* (2003) | Regras de fraude isoladas e testadas unitariamente sem navegador. |
| Entrega incremental com feedback rápido | **PRESSMAN, R.; MAXIM, B.** *Engenharia de Software* (9ª ed.); **SOMMERVILLE, I.** *Engenharia de Software* (10ª ed.) | Evolução em 3 iterações verificáveis da UI estática ao MVP funcional. |
| Priorização MoSCoW e Histórias BDD | **COHN, Mike.** *User Stories Applied* (2004); **WIEGERS, K.; BEATTY, J.** *Software Requirements* (3ª ed.) | Foco nos *Must Haves* (regras de fraude, filtros, acessibilidade) e postergação de PDF/Open Finance (*Won't*). |
| Testes automatizados e CI | **BECK, Kent.** *TDD: By Example* (2002); **HUMBLE, J.; FARLEY, D.** *Continuous Delivery* (2010) | Pipeline automático em `.github/workflows/ci.yml` executando a cada commit/PR. |
| Usabilidade e acessibilidade | **KRUG, Steve.** *Don't Make Me Think* (3ª ed., 2014); **W3C.** *WCAG 2.1* (2018) | Skip-link, alto contraste, redução de movimento e Web Speech API. |
| Gerenciamento Híbrido (PMBOK + Kanban) | **PMI.** *PMBOK Guide* (7ª ed., 2021); **KNIBERG, H.** *Kanban and Scrum* (2010) | TAP/EAP/CPM/EVM/Riscos integrados ao fluxo Kanban conectado ao Git. |

---

## Ficha 6 — Roteiro de Apresentação e Defesa Individual (Critério 8)

- **Estrutura de 15–20 min:** (1) Problema e Jornada U1–U7 (3 min) -> (2) BPMN, MoSCoW e Arquitetura/UML (4 min) -> (3) Demonstração ao vivo do MVP funcionando (5 min) -> (4) Testes, Cobertura, Issues e Gestão A01–A12/EVM (4 min) -> (5) Handover, Lições Aprendidas e Arguição (4 min).
- **Domínio da Equipe:** Tanto Anne quanto Beatriz dominam todas as etapas, com roteiro completo de perguntas/respostas em [`roteiro-apresentacao-e-defesa.md`](./roteiro-apresentacao-e-defesa.md).

---

## Ficha 7 — Gestão de Riscos e Caminho Crítico (Critério 6)

- **Caminho Crítico (CPM):** `T1 -> T2 -> T3 -> T4 -> T6 -> T7 -> T8 -> T9` = **48 dias** (sem folga). Apenas `T5` (CSS/responsividade paralela) possui folga de 4 dias.
- **Top 2 Riscos Tratados:**
  1. `R-02` (Sev. 20 — Formulários sem persistência/regras): mitigado com `storage.js` e `fraudEngine.js`; gatilho: issue `#BUG-01`/`#BUG-02`.
  2. `R-01` (Sev. 12 — Quebra de caminhos relativos): mitigado com `pagePrefix` e teste automático HTML; gatilho: erro 404 ou falha no CI.

---

## Ficha 8 — Roteiro de Retomada / Handover (Critério 7)

- **Resumo:** Terceiros reproduzem o sistema em 3 comandos (`git clone`, `python3 -m http.server 8000`, `python3 -m unittest discover -s tests -p "test_*.py" -v`). Documentado integralmente em [`roteiro-retomada-handover.md`](../07-sustentacao-encerramento/roteiro-retomada-handover.md).

---

## Ficha 9 — Qualidade, Testes e Métricas (Critério 5 e 6)

- **Suíte:** 3 módulos de teste Python (`unittest`/`pytest`) + 1 suíte JS (`node --test` com 8 casos unitários).
- **Defeitos:** 6 bugs catalogados (`#BUG-01` a `#BUG-06`), todos reproduzidos, corrigidos e verificados.
- **Indicadores EVM finais:** `VP = R$ 8.960,00`, `VA = R$ 8.960,00`, `CR = R$ 8.800,00`, `IDP = 1,00`, `IDC = 1,02`.

---

## Ficha 10 — Aceite Final e Lições Aprendidas (Critério 7)

- **Conclusão:** Entrega `v1.0.0` completa, rastreável e validada em pipeline.
- **Principal Lição:** Conectar formulários de interface à camada de domínio e testes automatizados desde a primeira iteração evita retrabalho de integração e regressões de caminho. Documentado em [`termo-aceite-licoes-aprendidas.md`](../07-sustentacao-encerramento/termo-aceite-licoes-aprendidas.md).
