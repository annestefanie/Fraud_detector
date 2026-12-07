import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createFilter } from "../components/filters.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAlertResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { getAlerts } from "../services/storage.js";
import { calculateAlertStats, filterAlerts } from "../services/fraudEngine.js";
import { getAlerts, getAccounts, getTransactions } from "../data/store.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const filtersContainer = document.querySelector('#filters-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const alertsContainer = document.querySelector('.alerts-container')
const toggleFiltersButton = document.querySelector('#toggle-filters-btn')
const searchResultsSection = document.querySelector('#search-results')

const searchBar = createSearchBar("ALERTS", "36vw")
searchBarContainer.append(searchBar)

const statusFilter = createFilter("Status")
const riskFilter = createFilter("Risk")
const ruleFilter = createFilter("Rule")
const periodFilter = createFilter("Period")
filtersContainer.append(statusFilter, riskFilter, ruleFilter, periodFilter)

toggleFiltersButton.addEventListener('click', () => {
    const isOpen = filtersContainer.classList.toggle('mobile-filters-open')
    toggleFiltersButton.setAttribute('aria-expanded', String(isOpen))
    toggleFiltersButton.classList.toggle('active', isOpen)
})

const infoCard = createInfoCard("Alert")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, alertsContainer)

const filterState = { query: "", status: "", risk: "", rule: "", period: "" }

function renderAlertsView() {
    const allAlerts = getAlerts()
    const stats = calculateAlertStats(allAlerts)
    const filtered = filterAlerts(allAlerts, filterState)

    cardsContainer.replaceChildren(
        createStatsCard("bi bi-exclamation-triangle", "Total Alerts", String(stats.total)),
        createStatsCard("bi bi-bell", "New", String(stats.newCount)),
        createStatsCard("bi bi-check-circle", "Resolved", String(stats.resolved)),
        createStatsCard("bi bi-x-circle", "Dismissed", String(stats.dismissed))
    )

    if (filtered.length === 0) {
        alertsContainer.innerHTML = `<p class="empty-results">No alerts match the selected filters.</p>`
    } else {
        alertsContainer.replaceChildren(
            ...filtered.map((alert) => createAlertResult(alert))
        )
    }

    searchResultsSection.querySelector('.pagination')?.remove()
    const nav = pagination(alertsContainer)
    if (nav) searchResultsSection.append(nav)
}

const searchInput = searchBar.querySelector('input[type="search"]')
searchBar.addEventListener('submit', (event) => {
    event.preventDefault()
    filterState.query = searchInput?.value || ""
    renderAlertsView()
})
searchInput?.addEventListener('input', () => {
    filterState.query = searchInput.value
    renderAlertsView()
})

;[statusFilter, riskFilter, ruleFilter, periodFilter].forEach((select) => {
    select.addEventListener('change', () => {
        filterState[select.dataset.filterType] = select.value
        renderAlertsView()
    })
})

renderAlertsView()
window.addEventListener('fraud-detector:data-updated', renderAlertsView)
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
