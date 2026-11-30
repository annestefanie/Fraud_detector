import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createTransactionResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const infoCardsContainer = document.querySelector('#infocards-container')
const transactionsContainer = document.querySelector('.transaction-container')

cardsContainer.append(createStatsCard("bi-arrow-left-right", "Total Transactions", "100"))
cardsContainer.append(createStatsCard("bi-wallet2", "Balance", "44"))
cardsContainer.append(createStatsCard("bi-graph-up-arrow", "Income", "801"))

searchBarContainer.append(createSearchBar("TRANSACTIONS", "59.5vw"))

const infoCard = createInfoCard("Transaction")
infoCardsContainer.append(infoCard)
connectInfoCard(infoCard, transactionsContainer)

transactionsContainer.append(
    createTransactionResult({
        description: 'Netflix',
        amount: '- R$ 55,90',
        date: 'Today',
        account: 'Nubank',
        category: 'Entertainment',
        details: {
            transactionId: 'TXN-2026-00041',
            channel: 'Credit Card',
            status: 'Completed',
            time: '08:32 AM'
        }
    }),
    createTransactionResult({
        description: 'Pix received from Carlos',
        amount: '+ R$ 800,00',
        date: 'Today',
        account: 'Checking Account',
        category: 'Income',
        type: 'credit',
        details: {
            transactionId: 'TXN-2026-00040',
            channel: 'PIX',
            status: 'Completed',
            time: '07:15 AM'
        }
    })
)

document.querySelector('#search-results').append(
    pagination(transactionsContainer)
)
