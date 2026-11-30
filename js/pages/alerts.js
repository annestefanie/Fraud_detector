import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createFilter } from "../components/filters.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAlertResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";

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
