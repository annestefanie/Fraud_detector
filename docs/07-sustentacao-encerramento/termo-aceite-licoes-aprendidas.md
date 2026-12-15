# Termo de Aceite e Lições Aprendidas — Fraud Detector

## 1. Termo de Aceite da Entrega (`v1.0.0`)

| Item Verificado | Critério de Aceitação | Evidência | Status |
| :--- | :--- | :--- | :---: |
| Jornada U1–U7 e Rastreabilidade | Etapas documentadas e ligadas bidirecionalmente | `docs/01-*`, `docs/02-*/matriz-rastreabilidade.md`, Fichas 1 e 3 | **Aceito** |
| Processo BPMN e Requisitos MoSCoW | BPMN 2.0 válido + Histórias com critérios | `fraud-detector-processo.bpmn`, `mapa-requisitos-e-backlog-moscow.md` | **Aceito** |
| Arquitetura, Dados, UML e ADRs | Camadas justificadas, DER, UML e 5 ADRs | `docs/03-arquitetura-projeto/` | **Aceito** |
| MVP Funcional e Reprodutível | Contas, transações, 4 regras de fraude, filtros e acessibilidade | `index.html`, `pages/*.html`, `js/services/*` | **Aceito** |
| Qualidade, Testes CI e Issues | Suíte passando, cobertura medida e 6 issues tratadas | `tests/`, `.github/workflows/ci.yml`, `docs/05-*` | **Aceito** |
| Gerenciamento A01–A12 e XLSX | Plano completo, CPM, Riscos, EVM, Kanban e XLSX | `docs/06-gerenciamento/` | **Aceito** |
| Sustentação e Fichas 1–10 | Release, Handover, Aceite, Lições e Fichas 1–10 | `docs/07-sustentacao-encerramento/CHANGELOG.md`, `docs/07-*`, `docs/08-*` | **Aceito** |

**Responsáveis pela entrega:** Anne Stefanie Fernandes da Cruz e Beatriz Amaral Carneiro  
**Avaliador / Patrocinador:** Prof. Uender Amaral (CEUB — Engenharia de Software 2026/2)  
**Data:** 06/12/2026

---

## 2. Lições Aprendidas

### O que funcionou bem
1. **Componentização precoce em ES Modules:** separar `header.js`, `infoCard.js`, `searchResult.js` e `pagination.js` acelerou muito o reaproveitamento entre páginas.
2. **Design inclusivo desde a Iteração 2:** construir o módulo `accessibility.js` cedo evitou retrabalho de CSS no modo claro/escuro e no alto contraste.
3. **Desacoplamento tardio corrigido a tempo (`fraudEngine.js`):** extrair regras puras de negócio permitiu testar o motor de fraude sem depender de navegador/DOM.

### Pontos de melhoria e aprendizados para próximos ciclos
1. **Conectar formulários à camada de estado desde o primeiro sprint:** na Iteração 2, `addAccount` e `addTransaction` existiam apenas visualmente (`#BUG-01`, `#BUG-02`), exigindo integração concentrada na Iteração 3.
2. **Manter `package.json` e testes automatizados desde o início (TDD / Test-First):** validar links relativos e contratos cedo evita regressões como os múltiplos commits de ajuste de caminho vistos na fase inicial (`53ce9e0`–`a2b6fa5`).
3. **Sincronização contínua entre Kanban, Issues e Código:** registrar cada defeito imediatamente como Issue reduz risco de esquecimento na entrega final.
