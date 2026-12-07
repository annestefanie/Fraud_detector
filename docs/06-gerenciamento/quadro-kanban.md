# Quadro Kanban — Fraud Detector

**Referência:** Coerente com os commits em `git log` (`6479361` até `v1.0.0`), Backlog MoSCoW e Registro de Defeitos/Issues.  
**Limite de WIP (Work In Progress):** Máximo de 3 itens simultâneos em *In Progress* e 2 em *In Review*.

---

## Visão do Quadro (Estado na Release `v1.0.0`)

| Backlog (Ciclo Futuro) | Ready (Próximo) | In Progress (WIP <= 3) | In Review / QA (WIP <= 2) | Done (Concluído e Validado) |
| :--- | :--- | :--- | :--- | :--- |
| **[US-09]** Exportar relatórios PDF/CSV *(Won't Have neste ciclo)* | — | — | — | **[EPIC-01]** Concepção, BPMN 2.0, MoSCoW e Matriz de Rastreabilidade |
| **[FEAT-FUT]** Integração real com API Open Finance | | | | **[EPIC-02]** Arquitetura, DER, UML, ADRs 001–005 e Protótipo |
| | | | | **[US-01]** Modo Claro/Escuro e Acessibilidade WCAG (`50e694e`, `1c9737f`) |
| | | | | **[US-08]** Landing Page e seção *How to use* (`21189ee`) |
| | | | | **[US-07]** Modal de Login/Sign Up (`9df04b4`, `9c8fff0`) |
| | | | | **[US-02]** Cadastro/Listagem de Contas + `storage.js` (`107a15f`, `#BUG-01`) |
| | | | | **[US-03 / US-04]** Lançamento de Transações + Motor `fraudEngine.js` (`#BUG-02`, `#BUG-03`) |
| | | | | **[US-05 / US-06]** Busca, Filtros Funcionais e Gestão de Alertas (`#BUG-04`) |
| | | | | **[QA-01]** Suíte `pytest` + `node --test` + GitHub Actions CI (`#BUG-05`) |
| | | | | **[DOC-01]** Plano A01–A12, Kit XLSX, Handover, Aceite e Fichas 1–10 |

---

## Histórico de Fluxo (Coerência com o Repositório)

| Card / Issue | Commit / Evidência | Coluna Atual | Responsável |
| :--- | :--- | :---: | :--- |
| Estrutura inicial, caminhos relativos e README | `6479361` .. `b6179d8` | Done | Anne Cruz |
| Modais `addTransaction` e `addAccount`, `infoCard` e `pagination` | `a01640e` .. `a37275e` | Done | Anne Cruz |
| Responsividade, Dark/Light Mode e Acessibilidade | `72b8aaa` .. `1c9737f` | Done | Anne Cruz |
| Integração inicial + Pull Request | `eea3824`, `132e458` | Done | Beatriz Carneiro |
| Motor `fraudEngine.js`, `storage.js`, correção de `#BUG-01`..`#BUG-05`, CI e Docs | Iteração 3 (`v1.0.0`) | Done | Beatriz Carneiro |
