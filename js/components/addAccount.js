import { t } from "../services/i18n.js";

export function createAddAccount() {
    const addAccount = document.createElement('div');
    addAccount.id = "add-account";
    addAccount.setAttribute('role', 'dialog');
    addAccount.setAttribute('aria-modal', 'true');
    addAccount.setAttribute('aria-labelledby', 'account-title');

    const renderContent = () => {
        addAccount.innerHTML = `
            <div id="account-title-container">
                <button class="modal-close" type="button" aria-label="${t('addAcc.closeAria')}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
                <h2 id="account-title">${t('addAcc.title')}</h2>
                <p class="form-info">${t('addAcc.subtitle')}</p>
            </div>

            <form>
                <label for="inputAccountHolder">${t('addAcc.holder')}</label>
                <input id="inputAccountHolder" type="text" autocomplete="name" placeholder="${t('addAcc.holderPlaceholder')}" required>

                <label for="inputBank">${t('addAcc.bank')}</label>
                <input id="inputBank" type="text" autocomplete="organization" placeholder="${t('addAcc.bankPlaceholder')}" required>

                <label for="selectAccountType">${t('addAcc.type')}</label>
                <select id="selectAccountType" required>
                    <option value="" selected disabled>${t('addAcc.typePlaceholder')}</option>
                    <option value="checking">${t('addAcc.typeChecking')}</option>
                    <option value="savings">${t('addAcc.typeSavings')}</option>
                    <option value="payment">${t('addAcc.typePayment')}</option>
                    <option value="business">${t('addAcc.typeBusiness')}</option>
                </select>

                <label for="inputAgency">${t('addAcc.agency')}</label>
                <input id="inputAgency" type="text" inputmode="numeric" autocomplete="off" placeholder="${t('addAcc.agencyPlaceholder')}" required>

                <label for="inputInitialBalance">${t('addAcc.balance')}</label>
                <input id="inputInitialBalance" type="number" min="0" step="0.01" inputmode="decimal" placeholder="0.00" required>
                <p class="form-info">${t('addAcc.balanceHint')}</p>

                <div class="cancel-save-btns">
                    <button id="cancel-account-btn" type="button">${t('addAcc.cancel')}</button>
                    <button id="save-account-btn" type="submit">${t('addAcc.save')}</button>
                </div>
            </form>
        `;
    };

    renderContent();

    addAccount.updateTranslations = () => {
        const closeBtn = addAccount.querySelector('.modal-close');
        const title = addAccount.querySelector('#account-title');
        const formInfos = addAccount.querySelectorAll('.form-info');
        if (closeBtn) closeBtn.setAttribute('aria-label', t('addAcc.closeAria'));
        if (title) title.textContent = t('addAcc.title');
        if (formInfos[0]) formInfos[0].textContent = t('addAcc.subtitle');
        if (formInfos[1]) formInfos[1].textContent = t('addAcc.balanceHint');

        const mapLabel = (id, key) => {
            const el = addAccount.querySelector(`label[for="${id}"]`);
            if (el) el.textContent = t(key);
        };
        mapLabel('inputAccountHolder', 'addAcc.holder');
        mapLabel('inputBank', 'addAcc.bank');
        mapLabel('selectAccountType', 'addAcc.type');
        mapLabel('inputAgency', 'addAcc.agency');
        mapLabel('inputInitialBalance', 'addAcc.balance');

        const holder = addAccount.querySelector('#inputAccountHolder');
        const bank = addAccount.querySelector('#inputBank');
        const agency = addAccount.querySelector('#inputAgency');
        if (holder) holder.placeholder = t('addAcc.holderPlaceholder');
        if (bank) bank.placeholder = t('addAcc.bankPlaceholder');
        if (agency) agency.placeholder = t('addAcc.agencyPlaceholder');

        const select = addAccount.querySelector('#selectAccountType');
        if (select) {
            const keys = ['addAcc.typePlaceholder', 'addAcc.typeChecking', 'addAcc.typeSavings', 'addAcc.typePayment', 'addAcc.typeBusiness'];
            Array.from(select.options).forEach((opt, i) => {
                if (keys[i]) opt.textContent = t(keys[i]);
            });
        }

        const cancelBtn = addAccount.querySelector('#cancel-account-btn');
        const saveBtn = addAccount.querySelector('#save-account-btn');
        if (cancelBtn) cancelBtn.textContent = t('addAcc.cancel');
        if (saveBtn) saveBtn.textContent = t('addAcc.save');
    };

    window.addEventListener('fraud-detector:language-changed', addAccount.updateTranslations);

    return addAccount;
}
