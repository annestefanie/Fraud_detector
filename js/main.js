import { createHeader } from "./components/header.js";
import { createLoginCard } from "./pages/login.js";
import { createAddTransaction } from "./components/addTransaction.js";
import { applyAccessibilityPreferences } from "./components/accessibility.js";
import { addTransaction, getAccounts } from "./services/storage.js";
import { getSession } from "./data/store.js";

const headerContainer = document.querySelector("#header-container");

headerContainer.append(createHeader());
applyAccessibilityPreferences();

const darkmodeButton = document.querySelector("#darkmode-btn");
const themeIcon = darkmodeButton?.querySelector("i");
const savedTheme = localStorage.getItem("fraud-detector-theme") || "dark";

function applyTheme(theme, animate = false) {
    const isLight = theme === "light";
    document.documentElement.classList.toggle("light-theme", isLight);
    darkmodeButton?.setAttribute("aria-pressed", String(isLight));
    darkmodeButton?.setAttribute("aria-label", isLight ? "Activate dark mode" : "Activate light mode");

    if (themeIcon) {
        themeIcon.classList.toggle("bi-sun", !isLight);
        themeIcon.classList.toggle("bi-moon", isLight);
        if (animate) {
            themeIcon.classList.remove("is-rotating");
            void themeIcon.offsetWidth;
            themeIcon.classList.add("is-rotating");
        }
    }
}

applyTheme(savedTheme);

darkmodeButton?.addEventListener("click", () => {
    const nextTheme = document.documentElement.classList.contains("light-theme") ? "dark" : "light";
    localStorage.setItem("fraud-detector-theme", nextTheme);
    applyTheme(nextTheme, true);
});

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

const footer = document.querySelector('footer')
if (footer) footer.innerHTML = `<div><strong>Fraud Detector</strong><span>Secure and organized financial management.</span></div><small>© ${new Date().getFullYear()} Fraud Detector. All rights reserved.</small>`

function updateLoginButton() {
    const session = getSession()
    if (loginButton) loginButton.textContent = session?.name ? `Hi, ${session.name}` : 'Login'
}
updateLoginButton()
window.addEventListener('user-session-changed', updateLoginButton)

const addTransactionContainer = document.querySelector("#add-transaction-container")
const analyseTransactionBtn = document.querySelector("#analyse-transaction-btn")
const addTransactionBtn = document.querySelector("#add-transaction-btn")

const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    contactFormStatus.textContent = "Message sent successfully! We will get back to you soon.";
    contactForm.reset();
});

loginButton?.addEventListener("mousedown", (event) => event.preventDefault());

loginButton?.addEventListener("click", () => {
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

function populateAccountOptions() {
    const select = addTransactionContainer?.querySelector("#selectAccountType");
    if (!select) return;
    const accounts = getAccounts();
    select.innerHTML = `<option value="" selected disabled>Select an account</option>`;
    accounts.forEach((acc) => {
        const option = document.createElement("option");
        option.value = acc.bank;
        option.textContent = `${acc.bank} (${acc.accountNumber})`;
        select.append(option);
    });
}

function closeAddTransaction() {
    if (!addTransactionContainer) return;
    addTransactionContainer.classList.remove("active");
    addTransactionContainer.setAttribute("aria-hidden", "true");
    lastFocusedElement?.focus();
}

function openAddTransaction() {
    if (!addTransactionContainer) return;
    lastFocusedElement = document.activeElement;

    if (!addTransactionContainer.querySelector("#add-transaction")) {
        addTransactionContainer.append(createAddTransaction());
        const form = addTransactionContainer.querySelector("form");
        const dateInput = addTransactionContainer.querySelector("#inputDate");
        if (dateInput && !dateInput.value) {
            dateInput.value = new Date().toISOString().slice(0, 10);
        }

        form?.addEventListener("submit", (event) => {
            event.preventDefault();
            const account = form.querySelector("#selectAccountType")?.value;
            const type = form.querySelector("input[name='transactionType']:checked")?.value || "debit";
            const amount = form.querySelector("#inputAmount")?.value;
            const date = form.querySelector("#inputDate")?.value;
            const description = form.querySelector("#inputDescription")?.value;
            const categorySelect = form.querySelector("#selectCategory");
            const category = categorySelect?.options[categorySelect.selectedIndex]?.text || "Other";
            const beneficiary = form.querySelector("#inputBeneficiary")?.value;
            const channel = form.querySelector("#inputChannel")?.value;

            const { generatedAlerts } = addTransaction({
                account,
                type,
                amount,
                date,
                description,
                category,
                beneficiary,
                channel
            });

            form.reset();
            if (dateInput) dateInput.value = new Date().toISOString().slice(0, 10);
            closeAddTransaction();

            if (generatedAlerts.length > 0) {
                const titles = generatedAlerts.map((a) => `${a.title} (${a.risk})`).join(", ");
                console.info(`[Fraud Detector] ${generatedAlerts.length} alert(s) triggered: ${titles}`);
            }
        });
    }

    populateAccountOptions();
    addTransactionContainer.classList.add("active");
    addTransactionContainer.setAttribute("aria-hidden", "false");
    window.dispatchEvent(new CustomEvent("open-transaction-form"));
}

if (analyseTransactionBtn && addTransactionContainer) {
    analyseTransactionBtn.addEventListener("click", openAddTransaction);
}

if (addTransactionBtn && addTransactionContainer) {
    addTransactionBtn.addEventListener("click", openAddTransaction);
}

if (addTransactionContainer) {
    addTransactionContainer.addEventListener("click", (event) => {
        if (!event.target.closest("#add-transaction") || event.target.closest("#cancel-btn")) {
            closeAddTransaction();
            addTransactionContainer.classList.remove("active");
            addTransactionContainer.setAttribute("aria-hidden", "true");
        }
    });
    addTransactionContainer.addEventListener("submit", (event) => {
        event.preventDefault();
        const form = event.target;
        if (!form.checkValidity()) { form.reportValidity(); return; }
        document.dispatchEvent(new CustomEvent("submit-transaction-form", { detail: { form } }));
    });
}

document.addEventListener("submit-transaction-form", (event) => {
        window.dispatchEvent(new CustomEvent("submit-transaction", { detail: { form: event.detail.form } }));
});

