# Jornada Evidenciada do Projeto Integrador (U1 a U7) — Fraud Detector

**Instituição:** Centro Universitário de Brasília (CEUB)  
**Disciplina:** Engenharia de Software — Turma B (2026/2)  
**Professor:** Uender Amaral  
**Opção escolhida:** **Opção B · Projeto Pessoal** (`Fraud Detector`)  
**Integrantes:** Anne Stefanie Fernandes da Cruz e Beatriz Amaral Carneiro  
**Repositório:** `https://github.com/beatrizamc/Fraud_detector`

---

## 1. Visão Geral da Jornada (Problema ao Sistema Funcionando)

O **Fraud Detector** nasceu da necessidade de oferecer a usuários e pequenos gestores financeiros uma interface clara, acessível e educativa para **centralizar contas bancárias, registrar transações financeiras e identificar inconsistências/suspeitas de fraude** (como valores acima do limite, transações duplicadas, múltiplas operações em curto intervalo e desvios de padrão de consumo) antes que causem prejuízos.

Ao longo do Ciclo 2 (Outubro–Dezembro de 2026), o projeto percorreu integralmente as **7 etapas da jornada (U1 a U7)**, produzindo artefatos verificáveis e encadeados entre si:

```mermaid
flowchart LR
    U1["U1: Problema e Visão"] --> U2["U2: Processo BPMN e Método"]
    U2 --> U3["U3: Requisitos, MoSCoW e Rastreabilidade"]
    U3 --> U4["U4: Arquitetura, Dados, UML e Protótipo"]
    U4 --> U5["U5: Ambiente, Git/GitHub e MVP"]
    U5 --> U6["U6: Testes, Cobertura e Issues"]
    U6 --> U7["U7: Release, Handover e Defesa"]
```

---

## 2. Detalhamento Rastreável das Etapas (U1 a U7)

| Etapa | Foco / Objetivo | Decisão Fundamentada | Artefato Verificável | Ligação com a Etapa Seguinte |
| :--- | :--- | :--- | :--- | :--- |
| **U1 · Concepção e Problema** | Identificar a dor de falta de visibilidade sobre lançamentos atípicos e padronizar um sistema protótipo web acessível. | Optar por protótipo web modular sem dependência bancária real, priorizando segurança, clareza visual e acessibilidade. | `README.md` (Seções 1–2), TAP A01 (`docs/06-gerenciamento/plano-simplificado-a01-a12.md`), **Ficha 1** | Define o escopo de negócio que alimenta a modelagem de processos em **U2**. |
| **U2 · Processo e Modelo de Ciclo de Vida** | Mapear o fluxo operacional de análise de transações e justificar o modelo de desenvolvimento. | Modelagem BPMN 2.0 em 3 raias (Usuário, Sistema Web, Motor Heurístico) e processo Iterativo-Incremental (3 iterações). | `docs/02-processo-e-requisitos/processo-negocio-bpmn.md`, `fraud-detector-processo.bpmn`, `modelo-desenvolvimento.md`, **Ficha 2** | Cada atividade das raias BPMN origina requisitos funcionais e regras em **U3**. |
| **U3 · Engenharia de Requisitos** | Levantar requisitos funcionais/não funcionais, escrever histórias de usuário e priorizar backlog. | Priorização **MoSCoW** para garantir MVP entregável na Iteração 2 sem comprometer acessibilidade e motor de regras. | `docs/02-processo-e-requisitos/mapa-requisitos-e-backlog-moscow.md`, `matriz-rastreabilidade.md`, **Ficha 3** | Requisitos Must Have orientam diretamente a arquitetura, dados e UML em **U4**. |
| **U4 · Projeto do Sistema** | Definir arquitetura modular, modelo de dados, diagramas UML e protótipo de interface. | Arquitetura em camadas no navegador (ES Modules: Apresentação, Serviços/Domínio, Persistência) + WCAG 2.1 AA. | `docs/03-arquitetura-projeto/arquitetura-e-prototipo.md`, `modelo-dados.md`, `diagramas-uml.md`, `.puml`, **ADRs 001–005** | Especifica módulos (`fraudEngine.js`, `storage.js`, `pages/`) implementados em **U5**. |
| **U5 · Ambiente e Implementação** | Configurar repositório Git/GitHub, ambiente reproduzível e implementar o MVP funcional. | Uso de HTML5, CSS3, JavaScript ES Modules e `localStorage`, executável com Live Server ou `python3 -m http.server`. | `index.html`, `pages/*.html`, `js/**/*.js`, `css/**/*.css`, `package.json`, histórico Git | Código versionado e executável é submetido à verificação automatizada em **U6**. |
| **U6 · Qualidade e Testes** | Construir suíte de testes automatizados, medir cobertura e registrar/corrigir defeitos como issues. | Pipeline GitHub Actions rodando `pytest --cov` (auditoria estrutural/HTML/acessibilidade) e `node --test` (motor de fraude). | `tests/`, `.github/workflows/ci.yml`, `.github/ISSUE_TEMPLATE/`, `docs/05-qualidade-testes/` | Sistema validado e com defeitos críticos corrigidos segue para empacotamento em **U7**. |
| **U7 · Sustentação e Encerramento** | Publicar release rastreável, roteiro de retomada (handover), aceite e lições aprendidas. | Versionamento semântico (`v1.0.0`), CHANGELOG, checklist de handover e preparação para arguição teórica. | `docs/07-sustentacao-encerramento/CHANGELOG.md`, `docs/07-sustentacao-encerramento/`, **Fichas 4–10**, `roteiro-apresentacao-e-defesa.md` | Fecha o ciclo com evidências completas para a **Defesa Final**. |

---

## 3. Linha do Tempo Consolidada (Out–Dez/2026)

| Período | Iteração / Marco | Atividades Executadas | Evidências no Repositório |
| :--- | :--- | :--- | :--- |
| **19/10 – 08/11/2026** | **Iteração 1 · Jornada e Planejamento** | Definição do problema (U1), modelagem BPMN (U2), levantamento de requisitos MoSCoW (U3), projeto arquitetural/UML (U4), TAP, EAP, cronograma e riscos. | `docs/01-*`, `docs/02-*`, `docs/03-*`, `docs/06-*` |
| **09/11 – 02/12/2026** | **Iteração 2 · Construção e Qualidade** | Implementação da interface, responsividade, dark/light mode, acessibilidade, componentes JS, PRs e testes iniciais (`git log`: commits `6479361` a `132e458`). | `index.html`, `pages/`, `css/`, `js/`, `README.md` |
| **03/12 – 06/12/2026** | **Iteração 3 · Entrega, Testes e Sustentação** | Integração completa do motor `fraudEngine.js` e `storage.js`, filtros funcionais, suíte automatizada + CI, Kit XLSX, ADRs, release `v1.0.0`, handover e Fichas 1–10. | `js/services/`, `tests/`, `.github/`, `docs/`, `docs/07-sustentacao-encerramento/CHANGELOG.md` |
| **Dez/2026** | **Defesa Final** | Apresentação de 15–20 min com demonstração do sistema ao vivo e arguição individual fundamentada em autores e obras. | `docs/08-fichas-caderno-dinamicas/roteiro-apresentacao-e-defesa.md` |
