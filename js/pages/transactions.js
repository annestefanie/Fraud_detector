import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createTransactionResult } from "../components/searchResult.js";
import { getAccounts, getTransactions } from "../services/storage.js";
import { calculateTransactionStats, filterTransactions } from "../services/fraudEngine.js";
import { t } from "../services/i18n.js";

const cardsContainer = document.querySelector('#cards-container');
const searchBarContainer = document.querySelector('#searchbar-container');
const infoCardsContainer = document.querySelector('#infocards-container');
const transactionsContainer = document.querySelector('.transaction-container');

const searchBar = createSearchBar("TRANSACTIONS", "100%");
searchBarContainer.append(searchBar);

const infoCard = createInfoCard("Transaction");
infoCardsContainer.append(infoCard);
connectInfoCard(infoCard, transactionsContainer);

let currentQuery = "";

function renderTransactionsView() {
    document.title = t('transactions.docTitle');
    const transactions = getTransactions();
    const accounts = getAccounts();
    const stats = calculateTransactionStats(transactions, accounts);
    const filtered = filterTransactions(transactions, currentQuery);

    cardsContainer.replaceChildren(
        createStatsCard("bi-arrow-left-right", t("transactions.stat.total"), String(stats.totalTransactions)),
        createStatsCard("bi-wallet2", t("transactions.stat.balance"), stats.balanceFormatted),
        createStatsCard("bi-graph-up-arrow", t("transactions.stat.income"), stats.incomeFormatted)
    );

    if (filtered.length === 0) {
        transactionsContainer.innerHTML = `<p class="empty-results">${t('transactions.empty')}</p>`;
    } else {
        transactionsContainer.replaceChildren(
            ...filtered.map((tx) => createTransactionResult(tx))
        );
    }
}

const searchInput = searchBar.querySelector('input[type="search"]');
searchBar.addEventListener('submit', (event) => {
    event.preventDefault();
    currentQuery = searchInput?.value || "";
    renderTransactionsView();
});
searchInput?.addEventListener('input', () => {
    currentQuery = searchInput.value;
    renderTransactionsView();
});

renderTransactionsView();
window.addEventListener('fraud-detector:data-updated', renderTransactionsView);
window.addEventListener('fraud-detector:language-changed', () => {
    searchBar.updateTranslations?.();
    renderTransactionsView();
});
