import { createHeader } from "./components/header.js";
import { createLoginCard } from "./pages/login.js";
import { createAddTransaction } from "./components/addTransaction.js";

const headerContainer = document.querySelector("#header-container");

headerContainer.append(createHeader());

const loginButton = document.querySelector("#login-btn");
const loginContainer = document.querySelector("#login-container");

const addTransactionContainer = document.querySelector("#add-transaction-container")
const analyseTransactionBtn = document.querySelector("#analyse-transaction-btn")
const addTransactionBtn = document.querySelector("#add-transaction-btn")

loginButton.addEventListener("click", () => {
    loginContainer.classList.toggle("active");
});

loginContainer.addEventListener("click", (event) => {
    if (event.target === loginContainer) {
        loginContainer.classList.remove("active");
    }
});


loginContainer.append(createLoginCard("Sign Up"))

function openAddTransaction() {
    if (!addTransactionContainer) return;

    if (!addTransactionContainer.querySelector("#add-transaction")) {
        addTransactionContainer.append(createAddTransaction());
    }

    addTransactionContainer.classList.add("active");
}

if (analyseTransactionBtn && addTransactionContainer) {
    analyseTransactionBtn.addEventListener("click", openAddTransaction);
}

if (addTransactionBtn && addTransactionContainer) {
    addTransactionBtn.addEventListener("click", openAddTransaction);
}

if (addTransactionContainer) {
    addTransactionContainer.addEventListener("click", (event) => {
        if (!event.target.closest("#add-transaction")) {
            addTransactionContainer.classList.remove("active");
        }
    });
}

