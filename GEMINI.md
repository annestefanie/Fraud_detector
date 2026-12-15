# GEMINI.md — Regras Obrigatórias de UI, Acessibilidade & QA (`Fraud Detector`)

Estas diretrizes são obrigatórias para qualquer agente ou desenvolvedor que modifique este repositório.

## 1. Fidelidade Visual & Design Tokens (`ui-guardian`)
- **Nunca alterar layout, proporções, tipografia ou cores** sem antes consultar `./referencia-ui.png` (se disponível) e os snapshots visuais aprovados em `tests/`.
- **Proibido usar cores hardcoded (`#hex`, `rgb()`, `rgba()`)** diretamente em regras de componentes ou páginas.
- **Sempre usar variáveis semânticas** definidas em `css/global.css` (`--bg-primary`, `--bg-surface`, `--bg-elevated`, `--bg-card`, `--text-primary`, `--text-secondary`, `--border-color`, `--border-subtle`, `--accent-color`, `--accent-primary`, `--accent-secondary`, `--accent-contrast`, `--focus-ring`) com contraste validado WCAG 2.1 AA (**4.5:1** para texto normal, **3:1** para texto grande, bordas e ícones) tanto em **Light Mode** (`html.light-theme` / `[data-theme="light"]`) quanto em **Dark Mode** (`:root` / `[data-theme="dark"]`).
- **Consistência estrutural obrigatória:**
  - Nenhuma seção das páginas internas (`#page-header`, `#cards-container`, `#toolbar-container`, `#search-results`) pode ser mais larga que `#search-results`; todas acompanham a mesma largura do container.
  - Listagens de resultados usam **scroll padrão** (`overflow-y: auto`), sem paginação.
  - Cards estatísticos usam tipografia responsiva (`clamp`) para impedir truncamento de valores monetários.
  - Todo texto visível e acessível da interface deve suportar alternância global de idioma (**EN / PT-BR**) via `js/services/i18n.js`.

## 2. Gatekeeper de Testes & Acessibilidade (`deep-a11y-qa`)
- **Nenhuma tarefa pode ser marcada como concluída** se qualquer teste da skill `deep-a11y-qa` falhar.
- Sempre executar após qualquer modificação de front-end e corrigir **100% das falhas** antes de finalizar:
  ```bash
  npx playwright test
  ```
- Executar também a suíte completa de validação (unitários Python + Node.js + Playwright + Lighthouse):
  ```bash
  npm run qa:audit
  ```
- Só atualizar snapshots (`npx playwright test --update-snapshots`) após validação visual no navegador confirmando que as alterações de layout são intencionais e sem regressões.
