import { t, translateValue } from "../services/i18n.js";

function createResultButton(className, content, details = {}) {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = `search-result-button ${className}`;
    button.dataset.details = JSON.stringify(details);
    button.innerHTML = content;

    return button;
}

export function createAccountResult({ id, bank, accountNumber, holder, balance, status = 'Active', details = {} }) {
    const statusLabel = translateValue(status);
    return createResultButton('account-result', `
        <span class="result-icon" aria-hidden="true"><i class="bi bi-wallet2"></i></span>
        <span class="result-content">
            <strong>${bank} ${accountNumber}</strong>
            <span>${holder}</span>
            <small>${t('accounts.balancePrefix')}: ${balance}</small>
        </span>
        <span class="result-status status-active">${statusLabel}</span>
        <i class="bi bi-chevron-right result-arrow" aria-hidden="true"></i>
    `, { type: 'account', id, bank, accountNumber, holder, balance, status, ...details });
}

export function createTransactionResult({ id, description, amount, date, account, accountId, category, type = 'debit', details = {} }) {
    const amountClass = type === 'credit' ? 'amount-positive' : 'amount-negative';
    const dateLabel = translateValue(date);

    return createResultButton('transaction-result', `
        <span class="result-icon transaction-icon" aria-hidden="true"><i class="bi bi-arrow-left-right"></i></span>
        <span class="result-content">
            <strong>${description}</strong>
            <span>${dateLabel} • ${account} • ${category}</span>
        </span>
        <strong class="transaction-amount ${amountClass}">${amount}</strong>
        <i class="bi bi-chevron-right result-arrow" aria-hidden="true"></i>
    `, { type: 'transaction', id, description, amount, date, account, accountId, category, transactionType: type, ...details });
}

export function createAlertResult({ id, title, risk, account, date, details = {} }) {
    const riskClass = `risk-${risk.toLowerCase()}`;
    const riskLabel = translateValue(risk);
    const dateLabel = translateValue(date);

    return createResultButton('alert-result', `
        <span class="result-icon alert-icon" aria-hidden="true"><i class="bi bi-exclamation-triangle"></i></span>
        <span class="result-content">
            <strong>${title}</strong>
            <span>${riskLabel} ${t('alerts.riskSuffix')} • ${account} • ${dateLabel}</span>
        </span>
        <span class="risk-badge ${riskClass}">${riskLabel}</span>
        <i class="bi bi-chevron-right result-arrow" aria-hidden="true"></i>
    `, { type: 'alert', id, title, risk, account, date, ...details });
}
