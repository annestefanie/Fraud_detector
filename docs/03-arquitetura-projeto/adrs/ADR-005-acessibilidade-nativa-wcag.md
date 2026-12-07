# ADR-005: Acessibilidade Nativa e Inclusiva (WCAG 2.1 AA)

- **Status:** Aceito
- **Data:** 2026-12-02
- **Autores:** Anne Stefanie Fernandes da Cruz, Beatriz Amaral Carneiro

## Contexto
Aplicações financeiras frequentemente negligenciam usuários com baixa visão, daltonismo, sensibilidade a movimento ou necessidade de leitura assistiva.

## Decisão
Implementar página dedicada (`pages/accessibility.html`) e módulo global (`js/components/accessibility.js`) com:
- `skip-link` para conteúdo principal e landmarks semânticos (`<header>`, `<main>`, `<footer>`);
- Ajuste de tamanho de fonte (`Normal`, `Large`, `Extra large`), modo `High contrast` e `Reduce motion`;
- Leitura da página em voz alta via `Web Speech API` (`speechSynthesis`).

## Consequências
- **Positivas:** Conformidade com boas práticas da W3C WCAG 2.1 AA e diferenciação de usabilidade sem bibliotecas externas.
- **Negativas / Mitigação:** `speechSynthesis` depende de suporte do navegador; tratado com checagem defensiva e mensagem acessível em `role="status"`.

## Referência Teórica
**W3C.** *Web Content Accessibility Guidelines (WCAG) 2.1* (2018) e **KRUG, Steve.** *Don't Make Me Think* (3ª ed., 2014).
