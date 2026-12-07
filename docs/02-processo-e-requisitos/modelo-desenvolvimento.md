# Modelo de Desenvolvimento de Software Justificado — Fraud Detector

## 1. Modelo Escolhido

**Modelo Iterativo-Incremental com Práticas Ágeis (Scrum + Kanban / Abordagem Híbrida)** estruturado em **3 Iterações**:
- **Iteração 1 · Jornada e Planejamento:** Concepção (U1), BPMN (U2), Requisitos & MoSCoW (U3), Arquitetura & UML (U4), TAP/EAP/Cronograma/Riscos.
- **Iteração 2 · Construção e Qualidade:** Implementação progressiva das páginas, componentes reutilizáveis, tema claro/escuro, acessibilidade, versionamento por *feature branches/PRs* e testes.
- **Iteração 3 · Entrega e Sustentação:** Integração do motor heurístico, suíte automatizada + CI, registro de defeitos, release `v1.0.0`, handover e lições aprendidas.

---

## 2. Justificativa Técnica e Fundamentação Teórica

| Critério de Decisão | Por que o Iterativo-Incremental + Ágil se aplica | Referência (Autor e Obra) |
| :--- | :--- | :--- |
| **Escopo evolutivo e feedback rápido** | O protótipo começou com telas estáticas e evoluiu em incrementos verificáveis (Home -> Contas -> Transações -> Alertas -> Acessibilidade -> Motor Heurístico). | **SOMMERVILLE, Ian.** *Engenharia de Software* (10ª ed., Cap. 2 e 3): recomenda o desenvolvimento incremental quando requisitos de interface e usabilidade são refinados com feedback contínuo. |
| **Controle de riscos técnicos e prazo curto (Ciclo 2: Out–Dez)** | Em janelas acadêmicas de ~7 semanas, o modelo cascata concentra o risco de integração no fim; entregas incrementais garantem sistema funcional desde a Iteração 2. | **PRESSMAN, Roger S.; MAXIM, Bruce R.** *Engenharia de Software: Uma Abordagem Profissional* (9ª ed., Cap. 4 e 5): destaca que o modelo incremental entrega software operacional a cada ciclo, reduzindo o risco de falha tardia. |
| **Gestão visual de fluxo (Kanban + Sprints)** | Combina cadência de iterações (Scrum) com limite de trabalho em progresso (WIP) e visibilidade contínua no quadro Kanban ligado aos commits/issues. | **SCHWABER, Ken; SUTHERLAND, Jeff.** *The Scrum Guide* (2020) e **ANDERSON, David J.** *Kanban* (2010). |
| **Alternativa descartada (Cascata Puro)** | Exigiria congelamento total de UI e regras antes de codificar, inviabilizando ajustes de responsividade e acessibilidade surgidos na validação visual. | **BOEHM, Barry.** *A Spiral Model of Software Development and Enhancement* (1988): modelos sequenciais puros falham em projetos com alta necessidade de prototipação de interface. |
