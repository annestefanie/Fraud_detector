import { createStatsCard } from "../components/statsCard.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAddAccount } from "../components/addAccount.js";
import { createAccountResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { getAccounts, getTransactions, saveAccount, formatCurrency } from "../data/store.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const accountsContainer = document.querySelector('.accounts-container')

cardsContainer.append(createStatsCard("bi-arrow-left-right", "Accounts Monitored", "100"))
cardsContainer.append(createStatsCard("bi-wallet2", "Active Alerts", "44"))
cardsContainer.append(createStatsCard("bi-graph-up-arrow", "Total Balance", "801"))
const infoCard = createInfoCard("Account")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, accountsContainer)

accountsContainer.append(
    createAccountResult({
        bank: 'Nubank',
        accountNumber: '•••• 4582',
        holder: 'Anne Cruz',
        balance: 'R$ 4.820,50',
        details: {
            accountType: 'Checking account',
            agency: '0001',
            lastSync: 'Today, 10:42 AM',
            transactions: 128,
            alerts: 2
        }
    }),
    createAccountResult({
        bank: 'Itaú',
        accountNumber: '•••• 9017',
        holder: 'Anne Cruz',
        balance: 'R$ 1.275,80',
        details: {
            accountType: 'Savings account',
            agency: '1548',
            lastSync: 'Today, 09:18 AM',
            transactions: 64,
            alerts: 0
        }
    })
)

document.querySelector('#search-results').append(
    pagination(accountsContainer)
)

const addAccountButton = document.querySelector('#add-account-btn')
const addAccountContainer = document.querySelector('#add-account-container')

function openAddAccount() {
    if (!addAccountContainer.querySelector('#add-account')) {
        addAccountContainer.append(createAddAccount())
    }

    addAccountContainer.classList.add('active')
    addAccountContainer.setAttribute('aria-hidden', 'false')
}

addAccountButton.addEventListener('click', openAddAccount)

addAccountContainer.addEventListener('click', (event) => {
    if (event.target === addAccountContainer || event.target.closest('#cancel-account-btn')) {
        addAccountContainer.classList.remove('active')
        addAccountContainer.setAttribute('aria-hidden', 'true')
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
