# Regras de Arquitetura UI & QA — Fraud Detector

1. Ative `.agent/skills/ui-guardian/SKILL.md` antes de qualquer edição em `css/`, `pages/*.html`, `index.html` ou `js/components/` / `js/pages/`.
2. Ative `.agent/skills/deep-a11y-qa/SKILL.md` antes de concluir qualquer alteração de front-end.
3. Nunca utilize cores hardcoded; utilize exclusivamente tokens semânticos validados para Light e Dark mode com contraste mínimo WCAG 2.1 AA (4.5:1 texto normal / 3:1 texto grande e ícones).
4. Não altere layout ou cores sem consultar `./referencia-ui.png` e os snapshots aprovados em `tests/`.
5. Sempre execute `npx playwright test` após qualquer modificação de front-end. Nenhuma tarefa pode ser concluída se os testes da skill `deep-a11y-qa` falharem.
