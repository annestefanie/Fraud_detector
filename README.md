# Fraud Detector

> **Projeto Integrador – Ciclo 2 (Engenharia de Software · CEUB · Turma B · 2026/2)**  
> **Professor:** Uender Amaral · **Opção B:** Projeto Pessoal  
> **Integrantes:** Anne Stefanie Fernandes da Cruz e Beatriz Amaral Carneiro

---

## 1. Sobre o projeto

O **Fraud Detector** é uma aplicação web desenvolvida para simular um sistema de **gerenciamento de contas bancárias, monitoramento de transações financeiras e detecção heurística de inconsistências e alertas de fraude**.

Ao cadastrar contas e registrar transações, o motor de domínio (`js/services/fraudEngine.js`) avalia automaticamente quatro regras heurísticas:
1. **Valor acima do limite (`Amount above limit`):** alertas `High` (`>= R$ 5.000,00`) e `Medium` (`>= R$ 2.500,00`) em débitos/transferências.
2. **Transação duplicada (`Duplicate transaction`):** operações repetidas na mesma conta, data, descrição e valor.
3. **Múltiplas operações em curto intervalo (`High frequency burst`):** 3 ou mais operações na mesma conta na mesma data.
4. **Desvio de padrão de gastos (`Spending pattern deviation`):** débito igual ou superior a `2,5x` a média histórica da conta.

O projeto foi desenvolvido como protótipo acadêmico, sem integração com instituições financeiras reais e com mascaramento de contas (`•••• XXXX`).

---

## 2. Tecnologias e Arquitetura

- **HTML5 & CSS3:** Estrutura semântica, responsividade mobile e temas *Dark/Light Mode* + *High Contrast*.
- **JavaScript (ES6+ Modules):** Arquitetura modular separada em:
  - `js/pages/` e `js/components/` (Camada de Apresentação)
  - `js/services/fraudEngine.js` (Camada de Domínio pura, desacoplada do DOM)
  - `js/services/storage.js` (Persistência em `localStorage` com evento reativo `fraud-detector:data-updated`)
- **Acessibilidade (WCAG 2.1 AA):** `pages/accessibility.html` com ajuste de tamanho de fonte, alto contraste, redução de movimento e leitura em voz alta (*Web Speech API*).
- **Qualidade & CI:** `tests/` (`unittest`/`pytest` + `node --test`) e pipeline em `.github/workflows/ci.yml`.

---

## 3. Estrutura do Repositório

```text
Fraud_detector/
├── .github/                  # CI e templates de issues
├── css/                      # Estilos globais, componentes e páginas
├── docs/                     # Documentação acadêmica e técnica
│   ├── 01-jornada-e-visao/
│   ├── 02-processo-e-requisitos/
│   ├── 03-arquitetura-projeto/
│   ├── 05-qualidade-testes/
│   ├── 06-gerenciamento/
│   ├── 07-sustentacao-encerramento/
│   └── 08-fichas-caderno-dinamicas/
├── java/                     # Implementação Java complementar
├── js/                       # Aplicação web modular
│   ├── application/
│   ├── components/
│   ├── data/
│   ├── domain/
│   ├── infrastructure/
│   ├── pages/
│   └── services/
├── pages/                    # Páginas HTML do aplicativo
├── tests/                    # Testes automatizados
├── tools/                    # Geradores e utilitários
├── index.html                # Página inicial
├── package.json              # Metadados e scripts do projeto
└── README.md                 # Guia principal do projeto
```

---

## 4. Como Executar Localmente (Ambiente Reproduzível)

### Pré-requisitos
- Navegador moderno + **VS Code (Live Server)** **ou** **Python 3** (nativo no macOS/Linux).

### Passo a passo
```bash
git clone https://github.com/annestefanie/Fraud_detector.git
cd Fraud_detector

# Opção 1: Servidor HTTP com Python 3 (sem instalar dependências)
python3 -m http.server 8000
# Acesse no navegador: http://localhost:8000/index.html
```
*(Ou abra a pasta no VS Code e clique em **Go Live** no arquivo `index.html` com a extensão Live Server.)*

---

## 5. Como Rodar os Testes Automatizados e Gerar o Kit XLSX

```bash
# Suíte estrutural, acessibilidade, contratos, BPMN e XLSX (zero dependências externas)
python3 -m unittest discover -s tests -p "test_*.py" -v

# Com pytest e relatório de cobertura (como no GitHub Actions)
pytest --cov=tools --cov-report=term-missing tests/ -v

# Testes unitários diretos do motor de fraude JS (Node.js 20+)
node --test --experimental-test-coverage tests/fraudEngine.test.mjs

# Testes de persistência e remoção
node --test tests/storage.test.mjs

# Regenerar planilha do Kit de Artefatos (XLSX)
python3 tools/generate_kit_xlsx.py
```

---

## 6. Melhorias recentes de interface e experiência

- Tema claro unificado com a paleta fornecida, contraste WCAG, estados de foco e variantes de alto contraste.
- Scrollbars compartilhados, animações sutis de interação e respeito à preferência de redução de movimento.
- Paginação com controles Anterior/Próxima, estado de página e comportamento consistente em desktop/mobile.
- Filtros de alertas alinhados e sem fundo adicional no container.
- Página representativa `pages/forgot-password.html`, com alternância EN/PT e indicação explícita de que nenhum e-mail será enviado.
- Exclusão funcional de contas e transações, com confirmação, atualização de saldo e remoção de alertas vinculados.

---

## 7. Documentação Completa do Projeto Integrador (`docs/`)

| Critério / Entrega | Artefato Principal | Caminho |
| :--- | :--- | :--- |
| **Jornada Evidenciada (U1–U7)** | Linha do tempo e ligação entre etapas | [jornada-u1-u7.md](docs/01-jornada-e-visao/jornada-u1-u7.md) |
| **Processo BPMN 2.0** | Diagrama documentado e XML BPMN importável | [processo-negocio-bpmn.md](docs/02-processo-e-requisitos/processo-negocio-bpmn.md) · [fraud-detector-processo.bpmn](docs/02-processo-e-requisitos/fraud-detector-processo.bpmn) |
| **Modelo de Desenvolvimento** | Justificativa Iterativo-Incremental + Ágil | [modelo-desenvolvimento.md](docs/02-processo-e-requisitos/modelo-desenvolvimento.md) |
| **Requisitos, MoSCoW e Rastreabilidade** | Histórias BDD e matriz bidirecional | [mapa-requisitos-e-backlog-moscow.md](docs/02-processo-e-requisitos/mapa-requisitos-e-backlog-moscow.md) · [matriz-rastreabilidade.md](docs/02-processo-e-requisitos/matriz-rastreabilidade.md) |
| **Arquitetura, Dados, UML e ADRs** | Camadas, DER, UML (`.puml` + `.md`) e ADRs 001–005 | [arquitetura-e-prototipo.md](docs/03-arquitetura-projeto/arquitetura-e-prototipo.md) · [modelo-dados.md](docs/03-arquitetura-projeto/modelo-dados.md) · [diagramas-uml.md](docs/03-arquitetura-projeto/diagramas-uml.md) |
| **Qualidade, Testes e Defeitos** | Plano de testes, CI e registro de issues `#BUG-01..06` | [plano-e-relatorio-testes.md](docs/05-qualidade-testes/plano-e-relatorio-testes.md) · [registro-defeitos-issues.md](docs/05-qualidade-testes/registro-defeitos-issues.md) |
| **Gerenciamento (A01–A12) e XLSX** | Plano A01–A12, CPM, Riscos, EVM, Kanban e Excel | [plano-simplificado-a01-a12.md](docs/06-gerenciamento/plano-simplificado-a01-a12.md) · [quadro-kanban.md](docs/06-gerenciamento/quadro-kanban.md) · [Kit_Artefatos_Fraud_Detector.xlsx](docs/06-gerenciamento/Kit_Artefatos_Fraud_Detector.xlsx) |
| **Sustentação e Encerramento** | Release `v1.0.0`, Handover, Aceite e Lições | [CHANGELOG.md](docs/07-sustentacao-encerramento/CHANGELOG.md) · [release-notes-v1.0.0.md](docs/07-sustentacao-encerramento/release-notes-v1.0.0.md) · [roteiro-retomada-handover.md](docs/07-sustentacao-encerramento/roteiro-retomada-handover.md) · [termo-aceite-licoes-aprendidas.md](docs/07-sustentacao-encerramento/termo-aceite-licoes-aprendidas.md) |
| **Fichas 1–10 e Defesa Final** | Caderno de Dinâmicas + Guia de Arguição | [fichas-01-a-10.md](docs/08-fichas-caderno-dinamicas/fichas-01-a-10.md) · [roteiro-apresentacao-e-defesa.md](docs/08-fichas-caderno-dinamicas/roteiro-apresentacao-e-defesa.md) |
