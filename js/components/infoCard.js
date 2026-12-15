import { removeAccount, removeTransaction, updateAlertStatus } from "../services/storage.js";
import { t, translateValue } from "../services/i18n.js";

function detailRow(label, value) {
    return `
        <div class="info-detail-row">
            <span>${label}</span>
            <strong>${value || '—'}</strong>
        </div>
    `;
}

function removalConfirmation(type, data) {
    const itemName = type === 'account'
        ? `${data.bank} ${data.accountNumber}`
        : data.description;

    return `
        <div class="info-removal-confirm" role="alert">
            <strong>${t(`info.confirmTitle.${type}`)}</strong>
            <p>${t('info.confirmBody', { name: itemName })}</p>
            <div class="info-removal-actions">
                <button type="button" class="info-action-btn" data-cancel-remove>${t('info.confirmCancel')}</button>
                <button type="button" class="info-remove-btn" data-confirm-remove>${t(`info.removeBtn.${type}`)}</button>
            </div>
        </div>
    `;
}

function removalAction(type) {
    return `
        <div class="info-danger-zone">
            <button type="button" class="info-remove-btn" data-remove-item="${type}">${t(`info.removeBtn.${type}`)}</button>
        </div>
    `;
}

function createDetails(type, data, confirmRemoval = false) {
    if (type === 'account') {
        return `
            <div class="info-highlight">
                <span>${t('info.availableBalance')}</span>
                <strong>${data.balance}</strong>
            </div>
            <div class="info-detail-list">
                ${detailRow(t('info.label.holder'), data.holder)}
                ${detailRow(t('info.label.accountNumber'), data.accountNumber)}
                ${detailRow(t('info.label.bank'), data.bank)}
                ${detailRow(t('info.label.accountType'), translateValue(data.accountType))}
                ${detailRow(t('info.label.agency'), data.agency)}
                ${detailRow(t('info.label.status'), translateValue(data.status))}
                ${detailRow(t('info.label.lastSync'), data.lastSync)}
                ${detailRow(t('info.label.transactions'), data.transactions)}
                ${detailRow(t('info.label.relatedAlerts'), data.alerts)}
            </div>
            ${confirmRemoval ? removalConfirmation(type, data) : removalAction(type)}
        `;
    }

    if (type === 'transaction') {
        const amountClass = data.transactionType === 'credit' ? 'amount-positive' : 'amount-negative';

        return `
            <div class="info-highlight ${amountClass}">
                <span>${t('info.transactionAmount')}</span>
                <strong>${data.amount}</strong>
            </div>
            <div class="info-detail-list">
                ${detailRow(t('info.label.description'), data.description)}
                ${detailRow(t('info.label.date'), translateValue(data.date))}
                ${detailRow(t('info.label.time'), data.time)}
                ${detailRow(t('info.label.account'), data.account)}
                ${detailRow(t('info.label.category'), data.category)}
                ${detailRow(t('info.label.channel'), data.channel)}
                ${detailRow(t('info.label.beneficiary'), data.beneficiary)}
                ${detailRow(t('info.label.status'), translateValue(data.status))}
                ${detailRow(t('info.label.transactionId'), data.transactionId)}
            </div>
            ${confirmRemoval ? removalConfirmation(type, data) : removalAction(type)}
        `;
    }

    return `
        <div class="info-alert-summary risk-${String(data.risk).toLowerCase()}">
            <i class="bi bi-exclamation-triangle" aria-hidden="true"></i>
            <span>${translateValue(data.risk)} ${t('info.riskAlertSuffix')}</span>
        </div>
        <div class="info-detail-list">
            ${detailRow(t('info.label.alert'), data.title)}
            ${detailRow(t('info.label.affectedAccount'), data.account)}
            ${detailRow(t('info.label.rule'), translateValue(data.rule))}
            ${detailRow(t('info.label.status'), translateValue(data.status))}
            ${detailRow(t('info.label.detectedAt'), data.detectedAt)}
            ${detailRow(t('info.label.relatedTransactions'), data.relatedTransactions)}
            ${detailRow(t('info.label.transactionId'), data.transactionId)}
        </div>
        <div class="info-alert-actions" role="group" aria-label="${t('info.actionsAria')}">
            <button type="button" class="info-action-btn" data-alert-status="Under review">${t('info.action.underReview')}</button>
            <button type="button" class="info-action-btn" data-alert-status="Resolved">${t('info.action.resolve')}</button>
            <button type="button" class="info-action-btn" data-alert-status="Dismissed">${t('info.action.dismiss')}</button>
        </div>
    `;
}

export function createInfoCard(type) {
    const infoCard = document.createElement('aside');
    const normalizedType = type.toLowerCase();

    infoCard.className = 'info-card';
    infoCard.setAttribute('role', 'dialog');
    infoCard.setAttribute('aria-labelledby', 'info-card-title');
    infoCard.setAttribute('aria-hidden', 'true');

    const renderShellHeader = () => {
        const eyebrow = infoCard.querySelector('.info-eyebrow');
        const titleEl = infoCard.querySelector('#info-card-title');
        const closeBtn = infoCard.querySelector('.info-card-close');
        if (eyebrow) eyebrow.textContent = t('info.eyebrow');
        if (titleEl) titleEl.textContent = t(`info.title.${normalizedType}`);
        if (closeBtn) closeBtn.setAttribute('aria-label', t('info.closeAria'));
    };

    infoCard.innerHTML = `
        <div class="info-card-header">
            <div>
                <span class="info-eyebrow">${t('info.eyebrow')}</span>
                <h2 id="info-card-title">${t(`info.title.${normalizedType}`)}</h2>
            </div>
            <button class="info-card-close" type="button" aria-label="${t('info.closeAria')}">
                <i class="bi bi-x-lg" aria-hidden="true"></i>
            </button>
        </div>
        <div class="info-card-body"></div>
    `;

    const closeButton = infoCard.querySelector('.info-card-close');
    let activeItemData = null;
    let activeConfirmRemoval = false;

    infoCard.open = (data, confirmRemoval = false) => {
        const wasActive = infoCard.classList.contains('active');
        activeItemData = data;
        activeConfirmRemoval = confirmRemoval;
        const icon = data.type === 'account' ? 'bi-wallet2' : data.type === 'transaction' ? 'bi-arrow-left-right' : 'bi-exclamation-triangle';
        const title = data.type === 'account' ? `${data.bank} ${data.accountNumber}` : data.type === 'transaction' ? data.description : data.title;
        const subtitle = data.type === 'account'
            ? data.holder
            : data.type === 'transaction'
                ? `${translateValue(data.date)} • ${data.account}`
                : `${translateValue(data.risk)} ${t('alerts.riskSuffix')} • ${translateValue(data.date)}`;

        renderShellHeader();
        infoCard.querySelector('.info-card-body').innerHTML = `
            <div class="info-item-heading">
                <span class="info-item-icon" aria-hidden="true"><i class="bi ${icon}"></i></span>
                <div><h3>${title}</h3><p>${subtitle}</p></div>
            </div>
            ${createDetails(data.type, data, confirmRemoval)}
        `;
        infoCard.classList.add('active');
        infoCard.setAttribute('aria-hidden', 'false');
        document.body.classList.add('info-card-open');
        if (confirmRemoval) {
            setTimeout(() => infoCard.querySelector('[data-confirm-remove]')?.focus(), 0);
        } else if (!wasActive) {
            setTimeout(() => closeButton.focus(), 0);
        }
    };

    infoCard.close = () => {
        infoCard.classList.remove('active');
        infoCard.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('info-card-open');
        activeItemData = null;
        activeConfirmRemoval = false;
        if (infoCard.returnFocus?.isConnected) {
            infoCard.returnFocus.focus();
        }
    };

    window.addEventListener('fraud-detector:language-changed', () => {
        renderShellHeader();
        if (infoCard.classList.contains('active') && activeItemData) {
            infoCard.open(activeItemData, activeConfirmRemoval);
        }
    });

    infoCard.addEventListener('click', (event) => {
        const removeButton = event.target.closest('[data-remove-item]');
        if (removeButton && activeItemData) {
            infoCard.open(activeItemData, true);
            return;
        }

        if (event.target.closest('[data-cancel-remove]') && activeItemData) {
            infoCard.open(activeItemData, false);
            return;
        }

        const confirmButton = event.target.closest('[data-confirm-remove]');
        if (confirmButton && activeItemData) {
            const removed = activeItemData.type === 'account'
                ? removeAccount(activeItemData.id)
                : removeTransaction(activeItemData.id);

            if (!removed) return;

            const message = activeItemData.type === 'account'
                ? t('accounts.removedNotice')
                : t('transactions.removedNotice');
            infoCard.close();
            window.dispatchEvent(new CustomEvent('fraud-detector:notice', {
                detail: { message }
            }));
            return;
        }

        const statusBtn = event.target.closest('[data-alert-status]');
        if (!statusBtn || !activeItemData) return;
        const nextStatus = statusBtn.dataset.alertStatus;
        const targetId = activeItemData.id || `${activeItemData.transactionId}::${activeItemData.title}`;
        updateAlertStatus(targetId, nextStatus);
        activeItemData = { ...activeItemData, status: nextStatus };
        infoCard.open(activeItemData, false);
    });

    closeButton.addEventListener('click', infoCard.close);

    return infoCard;
}

export function connectInfoCard(infoCard, resultsContainer) {
    resultsContainer.addEventListener('click', (event) => {
        const resultButton = event.target.closest('.search-result-button');
        if (!resultButton) return;

        const data = JSON.parse(resultButton.dataset.details);
        if (infoCard.classList.contains('active') && infoCard.dataset.openItem === resultButton.dataset.details) {
            infoCard.close();
            return;
        }

        infoCard.returnFocus = resultButton;
        infoCard.dataset.openItem = resultButton.dataset.details;
        infoCard.open(data);
    });
}
