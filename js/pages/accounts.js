import { createStatsCard } from "../components/statsCard.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAddAccount } from "../components/addAccount.js";
import { createAccountResult } from "../components/searchResult.js";
import { addAccount, getAccounts, getAlerts } from "../services/storage.js";
import { calculateAccountStats } from "../services/fraudEngine.js";
import { t } from "../services/i18n.js";

const cardsContainer = document.querySelector('#cards-container');
const infoCardsContainer = document.querySelector('#infocards-container');
const accountsContainer = document.querySelector('.accounts-container');

const infoCard = createInfoCard("Account");
infoCardsContainer.append(infoCard);
connectInfoCard(infoCard, accountsContainer);

function renderAccountsView() {
    document.title = t('accounts.docTitle');
    const accounts = getAccounts();
    const alerts = getAlerts();
    const stats = calculateAccountStats(accounts, alerts);

    cardsContainer.replaceChildren(
        createStatsCard("bi-arrow-left-right", t("accounts.stat.monitored"), String(stats.accountsMonitored)),
        createStatsCard("bi-wallet2", t("accounts.stat.activeAlerts"), String(stats.activeAlerts)),
        createStatsCard("bi-graph-up-arrow", t("accounts.stat.totalBalance"), stats.totalBalanceFormatted)
    );

    if (accounts.length === 0) {
        accountsContainer.innerHTML = `<p class="empty-results">${t('accounts.empty')}</p>`;
    } else {
        accountsContainer.replaceChildren(
            ...accounts.map((acc) => createAccountResult(acc))
        );
    }
}

renderAccountsView();
window.addEventListener('fraud-detector:data-updated', renderAccountsView);
window.addEventListener('fraud-detector:language-changed', renderAccountsView);

const addAccountButton = document.querySelector('#add-account-btn');
const addAccountContainer = document.querySelector('#add-account-container');

function closeAddAccount() {
    addAccountContainer.classList.remove('active');
    addAccountContainer.setAttribute('aria-hidden', 'true');
    addAccountButton.focus();
}

function openAddAccount() {
    if (!addAccountContainer.querySelector('#add-account')) {
        addAccountContainer.append(createAddAccount());
        const form = addAccountContainer.querySelector('form');
        addAccountContainer.querySelector('.modal-close')?.addEventListener('click', closeAddAccount);
        form?.addEventListener('submit', (event) => {
            event.preventDefault();
            const holder = form.querySelector('#inputAccountHolder')?.value;
            const bank = form.querySelector('#inputBank')?.value;
            const accountType = form.querySelector('#selectAccountType')?.value;
            const agency = form.querySelector('#inputAgency')?.value;
            const initialBalance = form.querySelector('#inputInitialBalance')?.value;

            addAccount({ holder, bank, accountType, agency, initialBalance });
            form.reset();
            closeAddAccount();
            window.dispatchEvent(new CustomEvent('fraud-detector:notice', {
                detail: { message: t('accounts.savedNotice') }
            }));
        });
    }

    addAccountContainer.classList.add('active');
    addAccountContainer.setAttribute('aria-hidden', 'false');
    setTimeout(() => addAccountContainer.querySelector('input')?.focus(), 0);
}

addAccountButton.addEventListener('click', openAddAccount);

addAccountContainer.addEventListener('click', (event) => {
    if (event.target === addAccountContainer || event.target.closest('#cancel-account-btn')) {
        closeAddAccount();
    }
});
