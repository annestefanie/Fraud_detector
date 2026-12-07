# Plano e Relatório de Testes e Qualidade — Fraud Detector

**Pipeline CI:** [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml)  
**Estratégia:** [`ADR-004`](../03-arquitetura-projeto/adrs/ADR-004-estrategia-testes-ci.md)

---

## 1. Escopo e Camadas de Teste

| Camada | Ferramenta / Executor | Arquivo(s) de Teste | O que Valida |
| :--- | :--- | :--- | :--- |
| **1. Domínio / Regras de Fraude (Unitário JS)** | `node --test --experimental-test-coverage` (CI) | `tests/fraudEngine.test.mjs` | Formatação BRL, geração de número mascarado, 4 regras heurísticas (`Amount above limit`, `Duplicate transaction`, `High frequency burst`, `Spending pattern deviation`), cálculos de métricas e filtros. |
| **2. Auditoria HTML, Links e Acessibilidade** | `python3 -m unittest` / `pytest` (Local + CI) | `tests/test_pages_and_accessibility.py` | `lang`, `viewport`, `<title>`, `<main>`, landmarks, links CSS/JS válidos, imports ES Module, controles WCAG e `package.json`. |
| **3. Contrato do Motor de Fraude** | `python3 -m unittest` / `pytest` (Local + CI) | `tests/test_fraud_rules_contract.py` | Assinatura de exports e presença das 4 regras e persistência em `storage.js`. |
| **4. Artefatos BPMN, Docs e Gerador XLSX** | `python3 -m unittest` / `pytest --cov=tools` (Local + CI) | `tests/test_artifacts_and_xlsx.py` | Validade XML do BPMN 2.0, geração e integridade OOXML de todas as 9 abas do `Kit_Artefatos_Fraud_Detector.xlsx` e presença de todos os entregáveis. |

---

## 2. Como Executar Localmente e Medir Cobertura

### Execução padrão (zero dependências externas — Python stdlib)
```bash
python3 -m unittest discover -s tests -p "test_*.py" -v
```

### Medição de cobertura em Python (com `trace` nativo ou `pytest-cov`)
```bash
# Com pytest + pytest-cov (como no GitHub Actions):
pytest --cov=tools --cov-report=term-missing tests/ -v

# Ou com Python stdlib trace:
python3 -m trace --count -C /tmp/cov -m unittest discover -s tests -p "test_*.py"
```

### Testes unitários do motor JavaScript (Node 20+ / CI)
```bash
node --test --experimental-test-coverage tests/fraudEngine.test.mjs
```

---

## 3. Critérios de Saída (Definition of Done de QA)
1. Todos os casos de teste em `tests/` executando sem falhas ou *skips*.
2. Cobertura medida no módulo gerador Python (`tools/generate_kit_xlsx.py`) e no motor JS (`js/services/fraudEngine.js`).
3. Todos os defeitos críticos e altos de `#BUG-01` a `#BUG-06` encerrados e rastreados.
