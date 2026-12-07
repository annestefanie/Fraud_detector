# ADR-004: Estratégia Dual de Testes Automatizados e Pipeline CI no GitHub Actions

- **Status:** Aceito
- **Data:** 2026-12-06
- **Autores:** Beatriz Amaral Carneiro, Anne Stefanie Fernandes da Cruz

## Contexto
A rubrica exige suíte de testes passando em pipeline CI (`pytest`, GitHub Actions ou similar), cobertura medida e registro formal de defeitos como issues.

## Decisão
Adotar estratégia complementar em `.github/workflows/ci.yml`:
1. **Python (`pytest` / `unittest` + `pytest-cov`):** auditoria estrutural de HTML, links CSS/JS, conformidade de acessibilidade, contrato do motor de fraude, validação do BPMN XML e geração/verificação do Kit XLSX.
2. **Node.js (`node --test --experimental-test-coverage`):** testes unitários diretos do módulo ES `js/services/fraudEngine.js`.

## Consequências
- **Positivas:** Cobertura real tanto das regras de negócio em JavaScript quanto da integridade estrutural, documentação e acessibilidade do sistema; executa localmente via `python3 -m unittest` mesmo sem pacotes externos.
- **Negativas / Mitigação:** Exige manter sincronizados os contratos entre testes Python e JS, cobertos por `test_fraud_rules_contract.py`.

## Referência Teórica
**BECK, Kent.** *Test-Driven Development: By Example* (2002) e **HUMBLE, Jez; FARLEY, David.** *Continuous Delivery* (2010).
