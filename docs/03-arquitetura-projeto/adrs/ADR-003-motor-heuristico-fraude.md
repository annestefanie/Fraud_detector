# ADR-003: Motor Heurístico de Detecção de Fraude Desacoplado do DOM

- **Status:** Aceito
- **Data:** 2026-12-04
- **Autores:** Beatriz Amaral Carneiro, Anne Stefanie Fernandes da Cruz

## Contexto
O sistema precisava executar de forma real e determinística as regras descritas no README (valor acima de limite, duplicidade, múltiplas operações em curto intervalo e desvio de padrão de gasto) e permitir testes unitários automatizados.

## Decisão
Implementar `js/services/fraudEngine.js` como módulo puro (sem referências a `window` ou `document`), expondo `evaluateTransactionFraud`, calculadoras de estatísticas e funções de filtragem.

## Consequências
- **Positivas:** 100% testável em isolamento via `node --test`; lógica única reutilizada por `storage.js`, `transactions.js`, `accounts.js` e `alerts.js`.
- **Negativas / Mitigação:** Limiares (`5000`, `2500`, `3`, `2.5x`) são estáticos nesta versão, mas declarados como constantes exportadas para fácil parametrização futura.

## Referência Teórica
**EVANS, Eric.** *Domain-Driven Design* (2003) — isolamento da camada de domínio (*Domain Service*) livre de dependências de infraestrutura e interface.
