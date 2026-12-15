import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createTransactionResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { getAccounts, getTransactions } from "../services/storage.js";
import { calculateTransactionStats, filterTransactions } from "../services/fraudEngine.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const transactionsContainer = document.querySelector('.transaction-container')
const searchResultsSection = document.querySelector('#search-results')

const searchBar = createSearchBar("TRANSACTIONS", "59.5vw")
searchBarContainer.append(searchBar)

const infoCard = createInfoCard("Transaction")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, transactionsContainer)

let currentQuery = ""

function renderTransactionsView() {
    const transactions = getTransactions()
    const accounts = getAccounts()
    const stats = calculateTransactionStats(transactions, accounts)
    const filtered = filterTransactions(transactions, currentQuery)

    cardsContainer.replaceChildren(
        createStatsCard("bi-arrow-left-right", "Total Transactions", String(stats.totalTransactions)),
        createStatsCard("bi-wallet2", "Balance", stats.balanceFormatted),
        createStatsCard("bi-graph-up-arrow", "Income", stats.incomeFormatted)
    )

    if (filtered.length === 0) {
        transactionsContainer.innerHTML = `<p class="empty-results">No transactions match your search.</p>`
    } else {
        transactionsContainer.replaceChildren(
            ...filtered.map((tx) => createTransactionResult(tx))
        )
    }

    searchResultsSection.querySelector('.pagination')?.remove()
    const nav = pagination(transactionsContainer)
    if (nav) searchResultsSection.append(nav)
}

const searchInput = searchBar.querySelector('input[type="search"]')
searchBar.addEventListener('submit', (event) => {
    event.preventDefault()
    currentQuery = searchInput?.value || ""
    renderTransactionsView()
})
searchInput?.addEventListener('input', () => {
    currentQuery = searchInput.value
    renderTransactionsView()
})

renderTransactionsView()
window.addEventListener('fraud-detector:data-updated', renderTransactionsView)
