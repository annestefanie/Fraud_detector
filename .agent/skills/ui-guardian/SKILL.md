---
name: ui-guardian
description: Guardião de Fidelidade Visual e Design Tokens para o projeto Fraud Detector. Ative sempre que houver criação ou edição de componentes visuais, CSS, estilos ou temas (Claro/Escuro).
---

# UI Guardian — Fidelidade Visual & Design Tokens

## Quando ativar (Gatilho)
Sempre que houver criação, refatoração ou edição de:
- Arquivos CSS (`css/global.css`, `css/components.css`, `css/pages/pages.css`)
- Páginas HTML (`index.html`, `pages/*.html`)
- Componentes visuais em `js/components/` ou `js/pages/`
- Temas Light/Dark, High Contrast ou tokens de design

## Regras Obrigatórias

1. **Referência Visual Primeiro**
   - Antes de qualquer alteração de layout, espaçamento, proporção ou tipografia, consulte `./referencia-ui.png` (caso presente na raiz) e os snapshots aprovados em `tests/`.
   - Não altere estruturas e hierarquias visuais já aprovadas sem justificativa explícita.

2. **Proibição de Cores Hardcoded**
   - É **proibido** usar valores hex (`#hex`), `rgb()` ou `rgba()` soltos diretamente em regras de componentes ou páginas.
   - Toda cor deve vir de **variáveis semânticas** definidas no sistema de tokens em `css/global.css`:
     - `--bg-primary` (fundo principal da página)
     - `--bg-surface` (superfície de cards, painéis e modais)
     - `--bg-elevated` (superfície elevada / containers secundários)
     - `--text-primary` (texto principal)
     - `--text-secondary` (texto de apoio, eyebrows, subtítulos)
     - `--border-subtle` / `--border-color` (bordas sutis e divisores)
     - `--accent-primary` / `--accent-color` (ações principais e destaques)
     - `--accent-contrast` (texto sobre a cor de destaque)
     - `--focus-ring` (anel de foco `:focus-visible`)
   - Mapeie os tokens claramente para `:root` / `[data-theme="dark"]` (Dark Mode) e `html.light-theme` / `[data-theme="light"]` (Light Mode), evitando tanto "preto chapado" sem profundidade no Dark Mode quanto "branco estourado" sem bordas no Light Mode.

3. **Contraste WCAG 2.1 AA Obrigatório**
   - Texto normal: contraste mínimo de **4.5:1**.
   - Texto grande (`>= 18pt` ou `>= 14pt bold`), bordas interativas e ícones funcionais: contraste mínimo de **3:1**.
   - Valide ambos os temas (Light e Dark) e as variantes de Alto Contraste (`html.high-contrast`).

4. **Layout, Alinhamento e Navegação**
   - Todas as seções das páginas internas (`#page-header`, `#cards-container`, `#toolbar-container`, `#search-results`) devem acompanhar exatamente a mesma largura do bloco `#search-results` (nenhuma seção deve ultrapassar sua largura).
   - Listagens usam **scroll padrão** (`overflow-y: auto`), nunca paginação por botões.
   - Cards de estatísticas (`#cards-container`) devem usar tipografia fluida (`clamp`) para nunca truncar valores monetários (`R$ ...`).
   - Todo texto da interface deve suportar alternância global de idioma (**Inglês / Português**) via `js/services/i18n.js`.
