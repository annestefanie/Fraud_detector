# ADR-002: Persistência Local no Navegador via `localStorage`

- **Status:** Aceito
- **Data:** 2026-12-03
- **Autores:** Beatriz Amaral Carneiro, Anne Stefanie Fernandes da Cruz

## Contexto
O protótipo acadêmico não possui integração com instituições bancárias reais nem exige servidor de banco de dados dedicado para demonstração funcional.

## Decisão
Centralizar a persistência em `js/services/storage.js` utilizando `localStorage` com carga inicial (*seed*) de contas, transações e alertas fictícios, disparando o evento `fraud-detector:data-updated` a cada mutação.

## Alternativas Consideradas
- Backend REST + SQLite/PostgreSQL: postergado para evolução futura, mantendo o contrato de serviço assíncrono/desacoplado em `storage.js` para facilitar substituição futura por `fetch()`.

## Consequências
- **Positivas:** Dados persistem entre recarregamentos e páginas (`accounts.html`, `transactions.html`, `alerts.html`); zero configuração de banco para o avaliador.
- **Negativas / Mitigação:** Dados isolados por navegador; inclui fallback seguro em memória caso o storage esteja bloqueado.

## Referência Teórica
**FOWLER, Martin.** *Patterns of Enterprise Application Architecture* (2002) — padrão *Repository / Gateway* isolando a camada de armazenamento do domínio.
