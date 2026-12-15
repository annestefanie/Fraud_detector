import { getLanguage, setLanguage, t } from "../services/i18n.js";

const languageToggle = document.querySelector("#language-toggle");
const form = document.querySelector("#forgot-password-form");
const status = document.querySelector("#forgot-password-status");
const emailInput = document.querySelector("#forgot-password-email");

function renderForgotPasswordTranslations() {
    const lang = getLanguage();
    document.title = t("forgot.documentTitle", {}, lang);

    document.querySelectorAll("[data-i18n-key]").forEach((element) => {
        const key = `forgot.${element.dataset.i18nKey}`;
        const translated = t(key, {}, lang);
        if (translated) element.textContent = translated;
    });

    languageToggle.setAttribute("aria-label", t("forgot.toggleLabel", {}, lang));
    languageToggle.setAttribute("aria-pressed", String(lang === "pt"));
    languageToggle.querySelector("span").textContent = t("forgot.toggleText", {}, lang);
    emailInput.placeholder = t("forgot.emailPlaceholder", {}, lang);
    if (status.textContent.trim()) {
        status.textContent = t("forgot.status", {}, lang);
    }
}

languageToggle.addEventListener("click", () => {
    setLanguage(getLanguage() === "en" ? "pt" : "en");
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = t("forgot.status");
});

window.addEventListener("fraud-detector:language-changed", renderForgotPasswordTranslations);
renderForgotPasswordTranslations();
