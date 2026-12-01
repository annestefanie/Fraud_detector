import { createHeader } from "./components/header.js";
import { createLoginCard } from "./pages/login.js";
import { createAddTransaction } from "./components/addTransaction.js";

const headerContainer = document.querySelector("#header-container");

headerContainer.append(createHeader());

const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-navigation");
const mainContent = document.querySelector("main");
mainContent?.setAttribute("id", "main-content");

menuToggle?.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
    });
});

const loginButton = document.querySelector("#login-btn");
const loginContainer = document.querySelector("#login-container");
let lastFocusedElement = null;

const addTransactionContainer = document.querySelector("#add-transaction-container")
const analyseTransactionBtn = document.querySelector("#analyse-transaction-btn")
const addTransactionBtn = document.querySelector("#add-transaction-btn")

loginButton.addEventListener("mousedown", (event) => event.preventDefault());

loginButton.addEventListener("click", () => {
    lastFocusedElement = document.activeElement;
    const isOpen = loginContainer.classList.toggle("active");
    loginContainer.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) {
        setTimeout(() => loginContainer.querySelector("input")?.focus(), 0);
    }
});

loginContainer.addEventListener("click", (event) => {
    if (event.target === loginContainer) {
        loginContainer.classList.remove("active");
        loginContainer.setAttribute("aria-hidden", "true");
        lastFocusedElement?.focus();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const activeOverlay = document.querySelector(".active[id$='container']");
    if (activeOverlay) {
        activeOverlay.classList.remove("active");
        activeOverlay.setAttribute("aria-hidden", "true");
        lastFocusedElement?.focus();
    }
});


loginContainer.append(createLoginCard("Sign Up"))

function openAddTransaction() {
    if (!addTransactionContainer) return;

    if (!addTransactionContainer.querySelector("#add-transaction")) {
        addTransactionContainer.append(createAddTransaction());
    }

    addTransactionContainer.classList.add("active");
    addTransactionContainer.setAttribute("aria-hidden", "false");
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
            addTransactionContainer.setAttribute("aria-hidden", "true");
        }
    });
}

