# ADR-001: Arquitetura Modular com ES Modules Nativos (Vanilla JS)

- **Status:** Aceito
- **Data:** 2026-11-23
- **Autores:** Anne Stefanie Fernandes da Cruz, Beatriz Amaral Carneiro

## Contexto
O sistema precisa rodar facilmente em ambiente acadêmico (GitHub Pages, VS Code Live Server ou servidor HTTP simples) sem exigir instalação pesada de dependências ou etapas complexas de transpilação/bundling.

## Decisão
Adotar **HTML5 + CSS3 + JavaScript ES6+ Modules nativos** (`<script type="module">`) organizados em `js/components/`, `js/pages/` e `js/services/`.

## Alternativas Consideradas
- React/Next.js com Vite: rejeitado para este ciclo por introduzir overhead de build e maior curva de manutenção para terceiros sem Node configurado localmente.

## Consequências
- **Positivas:** Reprodutibilidade imediata por terceiros (Critério 4); deploy direto no GitHub Pages; baixo acoplamento entre componentes.
- **Negativas / Mitigação:** Exige servir via HTTP (`Live Server` ou `python3 -m http.server`) em vez de `file://` devido à política CORS de módulos ES; documentado no `README.md`.

## Referência Teórica
**MARTIN, Robert C.** *Clean Architecture* (2017) — princípio da separação de fronteiras e independência de frameworks.
