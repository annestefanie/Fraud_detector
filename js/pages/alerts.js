import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createFilter } from "../components/filters.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAlertResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { getAlerts, getAccounts, getTransactions } from "../data/store.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const filtersContainer = document.querySelector('#filters-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const alertsContainer = document.querySelector('.alerts-container')
const toggleFiltersButton = document.querySelector('#toggle-filters-btn')

cardsContainer.append(createStatsCard("bi bi-exclamation-triangle", "Total Alerts", "100"))
cardsContainer.append(createStatsCard("bi bi-bell", "New", "44"))
cardsContainer.append(createStatsCard("bi bi-check-circle", "Resolved", "809"))
cardsContainer.append(createStatsCard("bi bi-x-circle", "Dismissed", "349"))

searchBarContainer.append(createSearchBar("ALERTS", "36vw"))

filtersContainer.append(createFilter("Status"))
filtersContainer.append(createFilter("Risk"))
filtersContainer.append(createFilter("Rule"))
filtersContainer.append(createFilter("Period"))

toggleFiltersButton.addEventListener('click', () => {
    const isOpen = filtersContainer.classList.toggle('mobile-filters-open')
    toggleFiltersButton.setAttribute('aria-expanded', String(isOpen))
    toggleFiltersButton.classList.toggle('active', isOpen)
})

const infoCard = createInfoCard("Alert")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, alertsContainer)

alertsContainer.append(
    createAlertResult({
        title: 'Unusual spending pattern',
        risk: 'Medium',
        account: 'Credit Card',
        date: 'Today',
        details: {
            rule: 'Spending pattern deviation',
            status: 'New',
            detectedAt: 'Today, 09:45 AM',
            relatedTransactions: 4
        }
    }),
    createAlertResult({
        title: 'Duplicate transaction detected',
        risk: 'High',
        account: 'Nubank',
        date: 'Yesterday',
        details: {
            rule: 'Duplicate transaction',
            status: 'Under review',
            detectedAt: 'Yesterday, 04:20 PM',
            relatedTransactions: 2
        }
    })
)

document.querySelector('#search-results').append(
    pagination(alertsContainer)
)

function renderAlerts(query = '') {
    const alerts = getAlerts().filter(alert => `${alert.title} ${alert.risk} ${alert.status} ${(alert.rules || []).join(' ')}`.toLowerCase().includes(query.toLowerCase()))
    const transactions = getTransactions(), accounts = getAccounts()
    const getTransaction = id => transactions.find(item => item.id === id)
    const accountName = id => accounts.find(account => account.id === id)?.bank || 'Unknown account'
    cardsContainer.replaceChildren(
        createStatsCard("bi bi-exclamation-triangle", "Total Alerts", alerts.length),
        createStatsCard("bi bi-bell", "New", alerts.filter(alert => alert.status === 'New').length),
        createStatsCard("bi bi-check-circle", "Resolved", alerts.filter(alert => alert.status === 'Resolved').length),
        createStatsCard("bi bi-x-circle", "Dismissed", alerts.filter(alert => alert.status === 'Dismissed').length)
    )
    alertsContainer.replaceChildren(...alerts.map(alert => {
        const transaction = getTransaction(alert.transactionId)
        return createAlertResult({ title: alert.title, risk: alert.risk, account: accountName(transaction?.accountId), date: new Date(alert.detectedAt).toLocaleDateString('pt-BR'), details: { rule: (alert.rules || []).join(', '), status: alert.status, detectedAt: new Date(alert.detectedAt).toLocaleString('pt-BR'), relatedTransactions: alert.relatedTransactions } })
    }))
    document.querySelector('#alerts-pagination')?.remove()
    const nav = pagination(alertsContainer); nav.id = 'alerts-pagination'; document.querySelector('#search-results').append(nav)
}

renderAlerts()
const searchInput = searchBarContainer.querySelector('input')
searchInput?.addEventListener('input', () => renderAlerts(searchInput.value))
window.addEventListener('finance-data-changed', () => renderAlerts(searchInput?.value || ''))
