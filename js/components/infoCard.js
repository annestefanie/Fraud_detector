import { updateAlertStatus } from "../services/storage.js";

function detailRow(label, value) {
    return `
        <div class="info-detail-row">
            <span>${label}</span>
            <strong>${value || '—'}</strong>
        </div>
    `
}

function createDetails(type, data) {
    if (type === 'account') {
        return `
            <div class="info-highlight">
                <span>Available balance</span>
                <strong>${data.balance}</strong>
            </div>
            <div class="info-detail-list">
                ${detailRow('Account holder', data.holder)}
                ${detailRow('Account number', data.accountNumber)}
                ${detailRow('Bank', data.bank)}
                ${detailRow('Account type', data.accountType)}
                ${detailRow('Agency', data.agency)}
                ${detailRow('Status', data.status)}
                ${detailRow('Last synchronization', data.lastSync)}
                ${detailRow('Transactions', data.transactions)}
                ${detailRow('Related alerts', data.alerts)}
            </div>
        `
    }

    if (type === 'transaction') {
        const amountClass = data.transactionType === 'credit' ? 'amount-positive' : 'amount-negative'

        return `
            <div class="info-highlight ${amountClass}">
                <span>Transaction amount</span>
                <strong>${data.amount}</strong>
            </div>
            <div class="info-detail-list">
                ${detailRow('Description', data.description)}
                ${detailRow('Date', data.date)}
                ${detailRow('Time', data.time)}
                ${detailRow('Account', data.account)}
                ${detailRow('Category', data.category)}
                ${detailRow('Channel', data.channel)}
                ${detailRow('Beneficiary', data.beneficiary)}
                ${detailRow('Status', data.status)}
                ${detailRow('Transaction ID', data.transactionId)}
            </div>
        `
    }

    return `
        <div class="info-alert-summary risk-${String(data.risk).toLowerCase()}">
            <i class="bi bi-exclamation-triangle"></i>
            <span>${data.risk} risk alert</span>
        </div>
        <div class="info-detail-list">
            ${detailRow('Alert', data.title)}
            ${detailRow('Affected account', data.account)}
            ${detailRow('Rule', data.rule)}
            ${detailRow('Status', data.status)}
            ${detailRow('Detected at', data.detectedAt)}
            ${detailRow('Related transactions', data.relatedTransactions)}
            ${detailRow('Transaction ID', data.transactionId)}
        </div>
        <div class="info-alert-actions" role="group" aria-label="Alert status actions">
            <button type="button" class="info-action-btn" data-alert-status="Under review">Under review</button>
            <button type="button" class="info-action-btn" data-alert-status="Resolved">Resolve</button>
            <button type="button" class="info-action-btn" data-alert-status="Dismissed">Dismiss</button>
        </div>
    `
}

export function createInfoCard(type) {
    const infoCard = document.createElement('aside')

    infoCard.className = 'info-card'
    infoCard.setAttribute('role', 'dialog')
    infoCard.setAttribute('aria-labelledby', 'info-card-title')
    infoCard.setAttribute('aria-hidden', 'true')
    infoCard.innerHTML = `
        <div class="info-card-header">
            <div>
                <span class="info-eyebrow">Details</span>
                <h2 id="info-card-title">${type} Information</h2>
            </div>
            <button class="info-card-close" type="button" aria-label="Close information panel">
                <i class="bi bi-x-lg"></i>
            </button>
        </div>
        <div class="info-card-body"></div>
    `

    const closeButton = infoCard.querySelector('.info-card-close')
    let activeAlertData = null

    infoCard.open = (data) => {
        activeAlertData = data.type === 'alert' ? data : null
        const icon = data.type === 'account' ? 'bi-wallet2' : data.type === 'transaction' ? 'bi-arrow-left-right' : 'bi-exclamation-triangle'
        const title = data.type === 'account' ? `${data.bank} ${data.accountNumber}` : data.type === 'transaction' ? data.description : data.title
        const subtitle = data.type === 'account' ? data.holder : data.type === 'transaction' ? `${data.date} • ${data.account}` : `${data.risk} Risk • ${data.date}`

        infoCard.querySelector('.info-card-body').innerHTML = `
            <div class="info-item-heading">
                <span class="info-item-icon"><i class="bi ${icon}"></i></span>
                <div><h3>${title}</h3><p>${subtitle}</p></div>
            </div>
            ${createDetails(data.type, data)}
        `
        infoCard.classList.add('active')
        infoCard.setAttribute('aria-hidden', 'false')
        document.body.classList.add('info-card-open')
    }

    infoCard.close = () => {
        infoCard.classList.remove('active')
        infoCard.setAttribute('aria-hidden', 'true')
        document.body.classList.remove('info-card-open')
    }

    infoCard.addEventListener('click', (event) => {
        const statusBtn = event.target.closest('[data-alert-status]')
        if (!statusBtn || !activeAlertData) return
        const nextStatus = statusBtn.dataset.alertStatus
        const targetId = activeAlertData.id || `${activeAlertData.transactionId}::${activeAlertData.title}`
        updateAlertStatus(targetId, nextStatus)
        activeAlertData = { ...activeAlertData, status: nextStatus }
        infoCard.open(activeAlertData)
    })

    closeButton.addEventListener('click', infoCard.close)

    return infoCard
}

export function connectInfoCard(infoCard, resultsContainer) {
    resultsContainer.addEventListener('click', (event) => {
        const resultButton = event.target.closest('.search-result-button')
        if (!resultButton) return

        const data = JSON.parse(resultButton.dataset.details)
        if (infoCard.classList.contains('active') && infoCard.dataset.openItem === resultButton.dataset.details) {
            infoCard.close()
            return
        }

        infoCard.dataset.openItem = resultButton.dataset.details
        infoCard.open(data)
    })
}
