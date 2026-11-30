import { createStatsCard } from "../components/statsCard.js";
import { createInfoCard } from "../components/infoCard.js";
import { createAddAccount } from "../components/addAccount.js";

const cardsContainer = document.querySelector('#cards-container')
const searchBarContainer = document.querySelector('#searchbar-container')
const infoCardsContainer = document.querySelector('#infocards-container')

cardsContainer.append(createStatsCard("bi-arrow-left-right", "Accounts Monitored", "100"))
cardsContainer.append(createStatsCard("bi-wallet2", "Active Alerts", "44"))
cardsContainer.append(createStatsCard("bi-graph-up-arrow", "Total Balance", "801"))
infoCardsContainer.append(createInfoCard("Account"))

const addAccountButton = document.querySelector('#add-account-btn')
const addAccountContainer = document.querySelector('#add-account-container')

function openAddAccount() {
    if (!addAccountContainer.querySelector('#add-account')) {
        addAccountContainer.append(createAddAccount())
    }

    addAccountContainer.classList.add('active')
}

addAccountButton.addEventListener('click', openAddAccount)

addAccountContainer.addEventListener('click', (event) => {
    if (event.target === addAccountContainer || event.target.closest('#cancel-account-btn')) {
        addAccountContainer.classList.remove('active')
    }
})

addAccountContainer.addEventListener('submit', (event) => {
    event.preventDefault()
})
