---
name: deep-a11y-qa
description: Auditoria Profunda de Acessibilidade, Interação, Teclado, Lighthouse e Regressão Visual. Ative sempre que finalizar uma alteração de front-end ou antes de concluir qualquer tarefa.
---

# Deep A11y QA — Testes Profundos, Acessibilidade & Gatekeeper

## Quando ativar (Gatilho)
Sempre que finalizar qualquer modificação de front-end (HTML, CSS, JS de UI) ou antes de declarar qualquer tarefa como concluída.

## Procedimento Obrigatório

1. **Execução da Suíte Completa**
   - Execute os testes automatizados E2E + acessibilidade + regressão visual:
     ```bash
     npx playwright test
     ```
   - Execute também os testes unitários do domínio e contratos:
     ```bash
     node --test tests/fraudEngine.test.mjs tests/storage.test.mjs
     python -m unittest discover -s tests -p "test_*.py" -v
     ```
   - Execute a auditoria Lighthouse (Acessibilidade, Boas Práticas e Performance) via script configurado (`npm run qa:lighthouse` ou integrado ao pipeline de QA).

2. **Auditoria WCAG 2.1 A/AA & Best Practices (Axe-core)**
   - Em **todas as rotas** (`index.html`, `pages/accounts.html`, `pages/transactions.html`, `pages/alerts.html`, `pages/accessibility.html`, `pages/forgot-password.html`).
   - Em **Light Mode** (`colorScheme: 'light'`) e **Dark Mode** (`colorScheme: 'dark'`).
   - Tag obrigatória: `['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']`.
   - Zero violações permitidas (contraste, hierarquia de headings, rótulos `aria-label`, landmarks e nomes acessíveis).

3. **Crawler de Interação & Bounding Boxes (Desktop `1280x720` e Mobile `390x844`)**
   - Verifique todos os `button`, `[role="button"]`, `a[href]`, `input`, `select`, toggles, abas e gatilhos de modais/painéis.
   - Falhe se qualquer elemento interativo estiver:
     - Fora da viewport (overflow horizontal indevido)
     - Sobreposto a outro controle/texto clicável
     - Cortado por `overflow: hidden`
     - Menor que a área mínima clicável (`32x32px` em mobile para controles/botões de ação)
   - Valide mudança de estado no DOM/ARIA (`aria-expanded`, `aria-selected`, `aria-pressed`, `aria-hidden`, abertura de modais, alternância de tema e alternância global EN/PT-BR).
   - Valide **zero** `console.error` e **zero** `pageerror`.

4. **Navegação Cega por Teclado & Estados**
   - Percorra a página sequencialmente com `Tab` e `Shift+Tab`, testando `Enter`, `Space` e `Esc` (para fechar modais e o painel Info Card).
   - Garanta ordem lógica de foco, ausência de "keyboard trap" e anel `:focus-visible` claramente visível em todos os controles.
   - Verifique estados `default`, `hover`, `focus-visible`, `active`, `disabled`, `loading` e `error` (ex.: login inválido, formulários obrigatórios).

5. **Trava de Regressão Visual (`toHaveScreenshot`)**
   - Confirme os snapshots em Desktop (`1280x720`) e Mobile (`390x844`) nos modos Light e Dark.
   - Só atualize snapshots (`npx playwright test --update-snapshots`) após validação visual no navegador quando uma mudança de UI for intencional e aprovada.
