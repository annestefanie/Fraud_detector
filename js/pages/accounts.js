import { createStatsCard } from "../components/statsCard.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAddAccount } from "../components/addAccount.js";
import { createAccountResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { addAccount, getAccounts, getAlerts } from "../services/storage.js";
import { calculateAccountStats } from "../services/fraudEngine.js";
import { getAccounts, getTransactions, saveAccount, formatCurrency } from "../data/store.js";

const cardsContainer = document.querySelector('#cards-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const accountsContainer = document.querySelector('.accounts-container')
const searchResultsSection = document.querySelector('#search-results')

const infoCard = createInfoCard("Account")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, accountsContainer)

function renderAccountsView() {
    const accounts = getAccounts()
    const alerts = getAlerts()
    const stats = calculateAccountStats(accounts, alerts)

    cardsContainer.replaceChildren(
        createStatsCard("bi-arrow-left-right", "Accounts Monitored", String(stats.accountsMonitored)),
        createStatsCard("bi-wallet2", "Active Alerts", String(stats.activeAlerts)),
        createStatsCard("bi-graph-up-arrow", "Total Balance", stats.totalBalanceFormatted)
    )

    accountsContainer.replaceChildren(
        ...accounts.map((acc) => createAccountResult(acc))
    )

    searchResultsSection.querySelector('.pagination')?.remove()
    const nav = pagination(accountsContainer)
    if (nav) searchResultsSection.append(nav)
}

renderAccountsView()
window.addEventListener('fraud-detector:data-updated', renderAccountsView)

const addAccountButton = document.querySelector('#add-account-btn')
const addAccountContainer = document.querySelector('#add-account-container')

function closeAddAccount() {
    addAccountContainer.classList.remove('active')
    addAccountContainer.setAttribute('aria-hidden', 'true')
}

function openAddAccount() {
    if (!addAccountContainer.querySelector('#add-account')) {
        addAccountContainer.append(createAddAccount())
        const form = addAccountContainer.querySelector('form')
        form?.addEventListener('submit', (event) => {
            event.preventDefault()
            const holder = form.querySelector('#inputAccountHolder')?.value
            const bank = form.querySelector('#inputBank')?.value
            const accountType = form.querySelector('#selectAccountType')?.value
            const agency = form.querySelector('#inputAgency')?.value
            const initialBalance = form.querySelector('#inputInitialBalance')?.value

            addAccount({ holder, bank, accountType, agency, initialBalance })
            form.reset()
            closeAddAccount()
        })
    }

    addAccountContainer.classList.add('active')
    addAccountContainer.setAttribute('aria-hidden', 'false')
}

addAccountButton.addEventListener('click', openAddAccount)

addAccountContainer.addEventListener('click', (event) => {
    if (event.target === addAccountContainer || event.target.closest('#cancel-account-btn')) {
        closeAddAccount()
    }
})

addAccountContainer.addEventListener('submit', (event) => {
    event.preventDefault()
    const form = event.target
    if (!form.checkValidity()) { form.reportValidity(); return }
    saveAccount({ holder: form.querySelector('#inputAccountHolder').value.trim(), bank: form.querySelector('#inputBank').value.trim(), accountType: form.querySelector('#selectAccountType').selectedOptions[0].textContent, agency: form.querySelector('#inputAgency').value.trim(), balance: Number(form.querySelector('#inputInitialBalance').value) })
    form.reset()
    addAccountContainer.classList.remove('active')
    addAccountContainer.setAttribute('aria-hidden', 'true')
    renderAccounts()
})

function renderAccounts() {
    const accounts = getAccounts(), transactions = getTransactions()
    const totalBalance = accounts.reduce((sum, account) => sum + Number(account.balance || 0), 0)
    cardsContainer.replaceChildren(createStatsCard("bi-wallet2", "Accounts Monitored", accounts.length), createStatsCard("bi-bell", "Active Alerts", 0), createStatsCard("bi-graph-up-arrow", "Total Balance", formatCurrency(totalBalance)))
    accountsContainer.replaceChildren(...accounts.map(account => createAccountResult({ bank: account.bank, accountNumber: `•••• ${account.id.slice(-4)}`, holder: account.holder, balance: formatCurrency(account.balance), details: { accountType: account.accountType, agency: account.agency, lastSync: 'Now', transactions: transactions.filter(item => item.accountId === account.id).length, alerts: 0 } })))
    document.querySelector('#accounts-pagination')?.remove()
    const nav = pagination(accountsContainer); nav.id = 'accounts-pagination'; document.querySelector('#search-results').append(nav)
}
renderAccounts()
window.addEventListener('finance-data-changed', renderAccounts)
