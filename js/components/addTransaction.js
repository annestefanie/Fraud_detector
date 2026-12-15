import { t } from "../services/i18n.js";

export function createAddTransaction() {
    const addTransaction = document.createElement('div');
    addTransaction.id = "add-transaction";
    addTransaction.setAttribute('role', 'dialog');
    addTransaction.setAttribute('aria-modal', 'true');
    addTransaction.setAttribute('aria-labelledby', 'transaction-title');

    addTransaction.innerHTML = `
        <div id="title-container">
            <button class="modal-close" type="button" aria-label="${t('addTx.closeAria')}"><i class="bi bi-x-lg" aria-hidden="true"></i></button>
            <h2 id="transaction-title">${t('addTx.title')}</h2>
            <p class="form-info">${t('addTx.subtitle')}</p>
        </div>

        <form>
            <label for="transactionAccount">${t('addTx.account')}</label>
            <select id="transactionAccount" required>
                <option value="" selected disabled>${t('addTx.accountPlaceholder')}</option>
            </select>

            <fieldset id="radio-container">
                <legend>${t('addTx.type')}</legend>
                <label for="inputCreditType"><input id="inputCreditType" name="transactionType" value="credit" type="radio" required> <span>${t('addTx.typeCredit')}</span></label>
                <label for="inputDebitType"><input id="inputDebitType" name="transactionType" value="debit" type="radio"> <span>${t('addTx.typeDebit')}</span></label>
                <label for="inputTransferType"><input id="inputTransferType" name="transactionType" value="transfer" type="radio"> <span>${t('addTx.typeTransfer')}</span></label>
            </fieldset>

            <div class="form-row-grid">
                <div class="form-field">
                    <label for="inputAmount">${t('addTx.amount')}</label>
                    <input id="inputAmount" type="number" min="0.01" step="0.01" inputmode="decimal" placeholder="0.00" required>
                </div>
                <div class="form-field">
                    <label for="inputDate">${t('addTx.date')}</label>
                    <input id="inputDate" type="date" required>
                </div>
            </div>

            <label for="inputDescription">${t('addTx.description')}</label>
            <input id="inputDescription" type="text" placeholder="${t('addTx.descriptionPlaceholder')}" required>

            <label for="selectCategory">${t('addTx.category')}</label>
            <select id="selectCategory" required>
                <option value="" selected disabled>${t('addTx.categoryPlaceholder')}</option>
                <option value="income">${t('addTx.catIncome')}</option>
                <option value="food">${t('addTx.catFood')}</option>
                <option value="housing">${t('addTx.catHousing')}</option>
                <option value="transport">${t('addTx.catTransport')}</option>
                <option value="entertainment">${t('addTx.catEntertainment')}</option>
                <option value="shopping">${t('addTx.catShopping')}</option>
                <option value="health">${t('addTx.catHealth')}</option>
                <option value="education">${t('addTx.catEducation')}</option>
                <option value="other">${t('addTx.catOther')}</option>
            </select>

            <label for="inputBeneficiary">${t('addTx.beneficiary')}</label>
            <input id="inputBeneficiary" type="text" autocomplete="off" placeholder="${t('addTx.beneficiaryPlaceholder')}">

            <label for="inputChannel">${t('addTx.channel')}</label>
            <select id="inputChannel" required>
                <option value="" selected disabled>${t('addTx.channelPlaceholder')}</option>
                <option value="PIX">PIX</option>
                <option value="TED/DOC">TED/DOC</option>
                <option value="Credit Card">${t('addTx.channelCreditCard')}</option>
                <option value="Debit Card">${t('addTx.channelDebitCard')}</option>
                <option value="Bank Transfer">${t('addTx.channelBankTransfer')}</option>
                <option value="Cash">${t('addTx.channelCash')}</option>
                <option value="Other">${t('addTx.channelOther')}</option>
            </select>

            <div class="cancel-save-btns">
                <button id="cancel-btn" type="button">${t('addTx.cancel')}</button>
                <button id="save-btn" type="submit">${t('addTx.save')}</button>
            </div>
        </form>
    `;

    addTransaction.updateTranslations = () => {
        const closeBtn = addTransaction.querySelector('.modal-close');
        const title = addTransaction.querySelector('#transaction-title');
        const subtitle = addTransaction.querySelector('.form-info');
        if (closeBtn) closeBtn.setAttribute('aria-label', t('addTx.closeAria'));
        if (title) title.textContent = t('addTx.title');
        if (subtitle) subtitle.textContent = t('addTx.subtitle');

        const mapLabel = (id, key) => {
            const el = addTransaction.querySelector(`label[for="${id}"]`);
            if (el) el.textContent = t(key);
        };
        mapLabel('transactionAccount', 'addTx.account');
        mapLabel('inputAmount', 'addTx.amount');
        mapLabel('inputDate', 'addTx.date');
        mapLabel('inputDescription', 'addTx.description');
        mapLabel('selectCategory', 'addTx.category');
        mapLabel('inputBeneficiary', 'addTx.beneficiary');
        mapLabel('inputChannel', 'addTx.channel');

        const legend = addTransaction.querySelector('#radio-container legend');
        if (legend) legend.textContent = t('addTx.type');
        const creditSpan = addTransaction.querySelector('label[for="inputCreditType"] span');
        const debitSpan = addTransaction.querySelector('label[for="inputDebitType"] span');
        const transferSpan = addTransaction.querySelector('label[for="inputTransferType"] span');
        if (creditSpan) creditSpan.textContent = t('addTx.typeCredit');
        if (debitSpan) debitSpan.textContent = t('addTx.typeDebit');
        if (transferSpan) transferSpan.textContent = t('addTx.typeTransfer');

        const accPlaceholder = addTransaction.querySelector('#transactionAccount option[value=""]');
        if (accPlaceholder) accPlaceholder.textContent = t('addTx.accountPlaceholder');

        const descInput = addTransaction.querySelector('#inputDescription');
        const benInput = addTransaction.querySelector('#inputBeneficiary');
        if (descInput) descInput.placeholder = t('addTx.descriptionPlaceholder');
        if (benInput) benInput.placeholder = t('addTx.beneficiaryPlaceholder');

        const catSelect = addTransaction.querySelector('#selectCategory');
        if (catSelect) {
            const keys = [
                'addTx.categoryPlaceholder', 'addTx.catIncome', 'addTx.catFood',
                'addTx.catHousing', 'addTx.catTransport', 'addTx.catEntertainment',
                'addTx.catShopping', 'addTx.catHealth', 'addTx.catEducation', 'addTx.catOther'
            ];
            Array.from(catSelect.options).forEach((opt, i) => {
                if (keys[i]) opt.textContent = t(keys[i]);
            });
        }

        const channelSelect = addTransaction.querySelector('#inputChannel');
        if (channelSelect) {
            const channelKeys = {
                "": "addTx.channelPlaceholder",
                "Credit Card": "addTx.channelCreditCard",
                "Debit Card": "addTx.channelDebitCard",
                "Bank Transfer": "addTx.channelBankTransfer",
                "Cash": "addTx.channelCash",
                "Other": "addTx.channelOther"
            };
            Array.from(channelSelect.options).forEach((opt) => {
                const key = channelKeys[opt.value];
                if (key) opt.textContent = t(key);
            });
        }

        const cancelBtn = addTransaction.querySelector('#cancel-btn');
        const saveBtn = addTransaction.querySelector('#save-btn');
        if (cancelBtn) cancelBtn.textContent = t('addTx.cancel');
        if (saveBtn) saveBtn.textContent = t('addTx.save');
    };

    window.addEventListener('fraud-detector:language-changed', addTransaction.updateTranslations);

    return addTransaction;
}
