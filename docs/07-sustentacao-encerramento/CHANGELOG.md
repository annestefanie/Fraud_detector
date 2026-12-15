# Changelog — Fraud Detector

Todas as mudanças notáveis deste projeto estão documentadas neste arquivo seguindo o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/) e [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Adicionado
- Página representativa de recuperação de senha com tradução EN/PT e feedback acessível.
- Exclusão funcional de contas e transações com confirmação, atualização de saldo e remoção de alertas vinculados.
- Testes Node para remoção segura de conta e transação.

### Corrigido
- Tema claro unificado com a paleta definida, contraste WCAG e estados de foco consistentes.
- Filtros de alertas alinhados sem fundo adicional no container.
- Paginação com Anterior/Próxima, estado de página e comportamento móvel consistente.
- Scrollbars, modais, formulários e animações padronizados, respeitando redução de movimento.
- Seleção de conta no modal de nova transação e retorno de foco após fechamento.

## [1.0.0] - 2026-12-06

### Adicionado
- Motor heurístico de detecção de fraude em `js/services/fraudEngine.js` (regras de valor acima do limite, duplicidade, rajada em curto intervalo e desvio de padrão).
- Camada de persistência reativa em `js/services/storage.js` com `localStorage`, carga inicial (*seed*) e evento `fraud-detector:data-updated`.
- Filtragem funcional em `pages/alerts.html` (`Status`, `Risk`, `Rule`, `Period`), busca em tempo real em `pages/transactions.html` e alteração de status de alertas (`Under review`, `Resolved`, `Dismissed`) no `InfoCard`.
- Suíte de testes automatizados (`tests/test_pages_and_accessibility.py`, `tests/test_fraud_rules_contract.py`, `tests/test_artifacts_and_xlsx.py`, `tests/fraudEngine.test.mjs`) e pipeline CI (`.github/workflows/ci.yml`).
- Templates de Issues em `.github/ISSUE_TEMPLATE/`.
- Documentação completa do Projeto Integrador em `docs/`: Jornada U1–U7, BPMN 2.0 (`.bpmn` + `.md`), Requisitos MoSCoW, Matriz de Rastreabilidade, Arquitetura, DER, UML (`.puml` + `.md`), ADRs 001–005, Plano A01–A12, `Kit_Artefatos_Fraud_Detector.xlsx`, Handover, Aceite, Lições Aprendidas e Fichas 1–10.

### Corrigido
- `#BUG-01`: Formulário de criação de conta agora persiste e atualiza estatísticas/lista.
- `#BUG-02`: Select de contas no modal de nova transação agora carrega contas cadastradas e dispara avaliação de fraude.
- `#BUG-03`: Botão Cancelar do modal de nova transação fecha o diálogo e restaura o foco.
- `#BUG-04`: Filtros e busca nas páginas de alertas e transações agora filtram registros dinamicamente.
- `#BUG-05`: `package.json` corrigido com metadados e scripts válidos.
- `#BUG-06`: Ações de transição de status adicionadas ao painel lateral de detalhes de alertas.

## [0.2.0] - 2026-12-02

### Adicionado
- Página e preferências globais de acessibilidade (`pages/accessibility.html`, leitura por voz, alto contraste, redução de movimento, tamanho de texto).
- Alternância entre modo escuro e modo claro (`dark/light mode`) persistida em `localStorage`.
- Seção *How to use* na página inicial, responsividade mobile e componente de paginação.

## [0.1.0] - 2026-11-23

### Adicionado
- Estrutura inicial HTML/CSS/JS das páginas `index.html`, `accounts.html`, `transactions.html`, `alerts.html` e componentes base (`header`, `statsCard`, `infoCard`, `searchBar`, `login`).
