# Release Notes — Fraud Detector `v1.0.0`

**Tag Git recomendada:** `v1.0.0`  
**Data da Release:** 06/12/2026  
**Branch de origem:** `main`  
**Repositório:** `https://github.com/beatrizamc/Fraud_detector`

---

## 1. Resumo da Entrega

A release **`v1.0.0`** consolida o MVP funcional do **Fraud Detector** juntamente com todos os artefatos de Engenharia de Software exigidos no Ciclo 2 (U1 a U7, BPMN, Requisitos MoSCoW, Arquitetura/UML/ADRs, Testes Automatizados + CI, Gerenciamento A01–A12 + Kit XLSX, Handover e Fichas 1–10).

## 2. Como Publicar a Tag / Release Rastreável no GitHub

```bash
git add .
git commit -m "release: v1.0.0 MVP funcional, testes, CI e documentação Projeto Integrador"
git tag -a v1.0.0 -m "Release v1.0.0 - Projeto Integrador CEUB 2026/2"
git push origin main --tags
```

No GitHub (`Releases -> Draft a new release`), selecione a tag `v1.0.0`, anexe o conteúdo deste documento e o arquivo `docs/06-gerenciamento/Kit_Artefatos_Fraud_Detector.xlsx`.

## 3. Conteúdo da Release `v1.0.0`
- **Sistema Web Funcional:** `index.html`, `pages/accounts.html`, `pages/transactions.html`, `pages/alerts.html`, `pages/accessibility.html`.
- **Motor Heurístico & Persistência:** `js/services/fraudEngine.js` e `js/services/storage.js`.
- **Qualidade & CI:** `.github/workflows/ci.yml`, `tests/*`, `docs/05-qualidade-testes/*`.
- **Documentação Completa:** Pasta `docs/` estruturada da etapa `01` à `08`.
