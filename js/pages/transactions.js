import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createTransactionResult } from "../components/searchResult.js";
import { pagination } from "../components/pagination.js";
import { getAccounts, getTransactions, saveTransaction, formatCurrency, formatDate } from "../data/store.js";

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

function renderTransactions(query = '') {
    const accounts = getAccounts()
    const transactions = getTransactions().filter(item => `${item.description} ${item.category} ${item.channel}`.toLowerCase().includes(query.toLowerCase()))
    const accountName = id => accounts.find(account => account.id === id)?.bank || 'Unknown account'
    const income = transactions.filter(item => item.type === 'credit').reduce((sum, item) => sum + Number(item.amount), 0)
    const balance = transactions.reduce((sum, item) => sum + (item.type === 'credit' ? Number(item.amount) : -Number(item.amount)), 0)
    cardsContainer.replaceChildren(createStatsCard("bi-arrow-left-right", "Total Transactions", transactions.length), createStatsCard("bi-wallet2", "Balance", formatCurrency(balance)), createStatsCard("bi-graph-up-arrow", "Income", formatCurrency(income)))
    transactionsContainer.replaceChildren(...transactions.map(item => createTransactionResult({ description: item.description, amount: `${item.type === 'credit' ? '+' : '-'} ${formatCurrency(item.amount)}`, date: formatDate(item.date), account: accountName(item.accountId), category: item.category, type: item.type, details: { transactionId: item.transactionId, channel: item.channel, status: 'Completed', time: '—' } })))
    document.querySelector('#transactions-pagination')?.remove()
    const nav = pagination(transactionsContainer); nav.id = 'transactions-pagination'; document.querySelector('#search-results').append(nav)
}
renderTransactions()
const searchInput = searchBarContainer.querySelector('input')
searchInput?.addEventListener('input', () => renderTransactions(searchInput.value))
function populateAccountOptions() { const select = document.querySelector('#transactionAccount'); if (!select) return; select.replaceChildren(new Option('Select an account', '', true, true), ...getAccounts().map(account => new Option(`${account.bank} — ${account.holder}`, account.id))) }
window.addEventListener('open-transaction-form', populateAccountOptions)
window.addEventListener('finance-data-changed', () => renderTransactions(searchInput?.value || ''))
window.addEventListener('submit-transaction', event => { const form = event.detail.form; saveTransaction({ accountId: form.querySelector('#transactionAccount').value, type: form.querySelector('input[name="transactionType"]:checked').value, amount: Number(form.querySelector('#inputAmount').value), date: form.querySelector('#inputDate').value, description: form.querySelector('#inputDescription').value.trim(), category: form.querySelector('#selectCategory').value, beneficiary: form.querySelector('#inputBeneficiary').value.trim(), channel: form.querySelector('#inputChannel').value }); form.reset(); document.querySelector('#add-transaction-container')?.classList.remove('active'); renderTransactions(searchInput?.value || '') })
