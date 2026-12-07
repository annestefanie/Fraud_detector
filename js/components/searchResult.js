function createResultButton(className, content, details = {}) {
    const button = document.createElement('button')

    button.type = 'button'
    button.className = `search-result-button ${className}`
    button.dataset.details = JSON.stringify(details)
    button.innerHTML = content

    return button
}

export function createAccountResult({ bank, accountNumber, holder, balance, status = 'Active', details = {} }) {
    return createResultButton('account-result', `
        <span class="result-icon"><i class="bi bi-wallet2"></i></span>
        <span class="result-content">
            <strong>${bank} ${accountNumber}</strong>
            <span>${holder}</span>
            <small>Balance: ${balance}</small>
        </span>
        <span class="result-status status-active">${status}</span>
        <i class="bi bi-chevron-right result-arrow"></i>
    `, { type: 'account', bank, accountNumber, holder, balance, status, ...details })
}

export function createTransactionResult({ description, amount, date, account, category, type = 'debit', details = {} }) {
    const amountClass = type === 'credit' ? 'amount-positive' : 'amount-negative'

    return createResultButton('transaction-result', `
        <span class="result-icon transaction-icon"><i class="bi bi-arrow-left-right"></i></span>
        <span class="result-content">
            <strong>${description}</strong>
            <span>${date} • ${account} • ${category}</span>
        </span>
        <strong class="transaction-amount ${amountClass}">${amount}</strong>
        <i class="bi bi-chevron-right result-arrow"></i>
    `, { type: 'transaction', description, amount, date, account, category, transactionType: type, ...details })
}

export function createAlertResult({ id, title, risk, account, date, details = {} }) {
    const riskClass = `risk-${risk.toLowerCase()}`

    return createResultButton('alert-result', `
        <span class="result-icon alert-icon"><i class="bi bi-exclamation-triangle"></i></span>
        <span class="result-content">
            <strong>${title}</strong>
            <span>${risk} Risk • ${account} • ${date}</span>
        </span>
        <span class="risk-badge ${riskClass}">${risk}</span>
        <i class="bi bi-chevron-right result-arrow"></i>
    `, { type: 'alert', id, title, risk, account, date, ...details })
}
