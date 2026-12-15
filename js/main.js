import { createHeader } from "./components/header.js";
import { createLoginCard } from "./pages/login.js";
import { createAddTransaction } from "./components/addTransaction.js";
import { applyAccessibilityPreferences } from "./components/accessibility.js";
import { addTransaction, getAccounts } from "./services/storage.js";
import { getSession } from "./data/store.js";
import { getLanguage, setLanguage, toggleLanguage, t } from "./services/i18n.js";

const headerContainer = document.querySelector("#header-container");

headerContainer.append(createHeader());
applyAccessibilityPreferences();

const darkmodeButton = document.querySelector("#darkmode-btn");
const themeIcon = darkmodeButton?.querySelector("i");
const storedTheme = localStorage.getItem("fraud-detector-theme");
const prefersLight = window.matchMedia?.("(prefers-color-scheme: light)")?.matches;
const savedTheme = storedTheme || (prefersLight ? "light" : "dark");

function applyTheme(theme, animate = false) {
    const isLight = theme === "light";
    document.documentElement.classList.toggle("light-theme", isLight);
    document.documentElement.dataset.theme = isLight ? "light" : "dark";
    darkmodeButton?.setAttribute("aria-pressed", String(isLight));
    darkmodeButton?.setAttribute("aria-label", isLight ? t("header.darkMode") : t("header.lightMode"));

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
    menuToggle.setAttribute("aria-label", isOpen ? t("nav.closeMenu") : t("nav.openMenu"));
});

navigation?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("is-open");
        menuToggle?.setAttribute("aria-expanded", "false");
        menuToggle?.setAttribute("aria-label", t("nav.openMenu"));
    });
});

const loginButton = document.querySelector("#login-btn");
const loginContainer = document.querySelector("#login-container");
const headerLanguageToggle = document.querySelector("#header-language-toggle");
let lastFocusedElement = null;

const footer = document.querySelector('footer');
function renderFooter() {
    if (!footer) return;
    footer.innerHTML = `<div><strong>Fraud Detector</strong><span>${t("footer.tagline")}</span></div><small>${t("footer.rights", { year: new Date().getFullYear() })}</small>`;
}

const appStatus = document.createElement("div");
appStatus.className = "app-status";
appStatus.setAttribute("role", "status");
appStatus.setAttribute("aria-live", "polite");
document.body.append(appStatus);

let statusTimer;
window.addEventListener("fraud-detector:notice", (event) => {
    appStatus.textContent = event.detail?.message || "";
    appStatus.classList.add("is-visible");
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => appStatus.classList.remove("is-visible"), 3200);
});

function updateLoginButton() {
    const session = getSession();
    if (loginButton) {
        loginButton.textContent = session?.name
            ? t("header.greeting", { name: session.name })
            : t("header.login");
    }
}

function applyGlobalTranslations() {
    const lang = getLanguage();
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.dataset.i18n;
        const translated = t(key, {}, lang);
        if (translated) el.textContent = translated;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
        const key = el.dataset.i18nAria;
        const translated = t(key, {}, lang);
        if (translated) el.setAttribute("aria-label", translated);
    });

    const isHomePage = !window.location.pathname.includes("/pages/");
    if (isHomePage) {
        document.title = t("home.title", {}, lang);
    }

    if (navigation) navigation.setAttribute("aria-label", t("nav.mainAria", {}, lang));
    if (menuToggle) {
        const isOpen = navigation?.classList.contains("is-open");
        menuToggle.setAttribute("aria-label", isOpen ? t("nav.closeMenu", {}, lang) : t("nav.openMenu", {}, lang));
    }

    if (headerLanguageToggle) {
        headerLanguageToggle.setAttribute("aria-label", t("header.langAria", {}, lang));
        headerLanguageToggle.setAttribute("aria-pressed", String(lang === "pt"));
        const span = headerLanguageToggle.querySelector("span");
        if (span) span.textContent = t("header.langButton", {}, lang);
    }

    const isLight = document.documentElement.classList.contains("light-theme");
    darkmodeButton?.setAttribute("aria-label", isLight ? t("header.darkMode", {}, lang) : t("header.lightMode", {}, lang));

    updateLoginButton();
    renderFooter();
}

headerLanguageToggle?.addEventListener("click", () => {
    toggleLanguage();
});

window.addEventListener("fraud-detector:language-changed", () => {
    applyGlobalTranslations();
});

setLanguage(getLanguage());
window.addEventListener('user-session-changed', updateLoginButton);

const addTransactionContainer = document.querySelector("#add-transaction-container");
const analyseTransactionBtn = document.querySelector("#analyse-transaction-btn");
const addTransactionBtn = document.querySelector("#add-transaction-btn");

const contactForm = document.querySelector("#contact-form");
const contactFormStatus = document.querySelector("#contact-form-status");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    contactFormStatus.textContent = t("home.contact.sent");
    contactForm.reset();
});

loginButton?.addEventListener("click", () => {
    lastFocusedElement = document.activeElement;
    const isOpen = loginContainer.classList.toggle("active");
    loginContainer.setAttribute("aria-hidden", String(!isOpen));
    if (isOpen) {
        setTimeout(() => loginContainer.querySelector("input")?.focus(), 0);
    }
});

window.addEventListener("close-login-dialog", () => {
    lastFocusedElement?.focus();
});

loginContainer?.addEventListener("click", (event) => {
    if (event.target === loginContainer) {
        loginContainer.classList.remove("active");
        loginContainer.setAttribute("aria-hidden", "true");
        lastFocusedElement?.focus();
    }
});

document.addEventListener("keydown", (event) => {
    const activeInfoCard = document.querySelector(".info-card.active");
    const activeOverlay = document.querySelector(".active[id$='container']");

    if (event.key === "Escape") {
        if (activeInfoCard) {
            activeInfoCard.close();
            return;
        }
        if (!activeOverlay) return;
        activeOverlay.classList.remove("active");
        activeOverlay.setAttribute("aria-hidden", "true");
        lastFocusedElement?.focus();
        return;
    }

    if (event.key === "Tab") {
        const dialog = activeOverlay?.querySelector("[role='dialog']") || activeInfoCard;
        if (!dialog) return;
        const focusable = Array.from(dialog.querySelectorAll(
            "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
        ));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

loginContainer?.append(createLoginCard("Sign In"));

function populateAccountOptions() {
    const select = addTransactionContainer?.querySelector("#transactionAccount");
    if (!select) return;
    const currentValue = select.value;
    const accounts = getAccounts();
    select.innerHTML = `<option value="" selected disabled>${t("addTx.accountPlaceholder")}</option>`;
    accounts.forEach((acc) => {
        const option = document.createElement("option");
        option.value = acc.id;
        option.textContent = `${acc.bank} (${acc.accountNumber})`;
        select.append(option);
    });
    if (currentValue) select.value = currentValue;
}

window.addEventListener("fraud-detector:language-changed", () => {
    const placeholderOpt = addTransactionContainer?.querySelector("#transactionAccount option[value='']");
    if (placeholderOpt) placeholderOpt.textContent = t("addTx.accountPlaceholder");
});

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
            const accountId = form.querySelector("#transactionAccount")?.value;
            const account = getAccounts().find((item) => item.id === accountId)?.bank || accountId;
            const type = form.querySelector("input[name='transactionType']:checked")?.value || "debit";
            const amount = form.querySelector("#inputAmount")?.value;
            const date = form.querySelector("#inputDate")?.value;
            const description = form.querySelector("#inputDescription")?.value;
            const categorySelect = form.querySelector("#selectCategory");
            const category = categorySelect?.options[categorySelect.selectedIndex]?.text || "Other";
            const beneficiary = form.querySelector("#inputBeneficiary")?.value;
            const channel = form.querySelector("#inputChannel")?.value;

            const { generatedAlerts } = addTransaction({
                accountId,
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

            window.dispatchEvent(new CustomEvent("fraud-detector:notice", {
                detail: {
                    message: generatedAlerts.length > 0
                        ? t("transactions.savedAlertsNotice", { count: generatedAlerts.length })
                        : t("transactions.savedNotice")
                }
            }));

            if (generatedAlerts.length > 0) {
                const titles = generatedAlerts.map((a) => `${a.title} (${a.risk})`).join(", ");
                console.info(`[Fraud Detector] ${generatedAlerts.length} alert(s) triggered: ${titles}`);
            }
        });
    }

    populateAccountOptions();
    addTransactionContainer.classList.add("active");
    addTransactionContainer.setAttribute("aria-hidden", "false");
    setTimeout(() => addTransactionContainer.querySelector("select")?.focus(), 350);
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
        if (!event.target.closest("#add-transaction") || event.target.closest("#cancel-btn") || event.target.closest(".modal-close")) {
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
