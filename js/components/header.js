import { getLanguage, t } from "../services/i18n.js";

export function createHeader() {
  const header = document.createElement("header");
  header.setAttribute("role", "banner");
  const pagePrefix = window.location.pathname.includes("/pages/") ? "../" : "./";
  const lang = getLanguage();

  header.innerHTML = `
    <a class="skip-link" href="#main-content" data-i18n="nav.skip">${t("nav.skip", {}, lang)}</a>
    <a id="fraud-detector" href="${pagePrefix}index.html">
      Fraud Detector
    </a>

    <button id="menu-toggle" type="button" aria-label="${t("nav.openMenu", {}, lang)}" aria-expanded="false" aria-controls="main-navigation">
      <i class="bi bi-list" aria-hidden="true"></i>
    </button>

    <nav id="main-navigation" aria-label="${t("nav.mainAria", {}, lang)}">
      <div id="underline"></div>
      <ul>
        <li><a id="accounts-link" href="${pagePrefix}pages/accounts.html" data-i18n="nav.accounts">${t("nav.accounts", {}, lang)}</a></li>
        <li><a id="transactions-link" href="${pagePrefix}pages/transactions.html" data-i18n="nav.transactions">${t("nav.transactions", {}, lang)}</a></li>
        <li><a id="alerts-link" href="${pagePrefix}pages/alerts.html" data-i18n="nav.alerts">${t("nav.alerts", {}, lang)}</a></li>
        <li><a id="accessibility-link" href="${pagePrefix}pages/accessibility.html" data-i18n="nav.accessibility">${t("nav.accessibility", {}, lang)}</a></li>
        <li><a id="contact-link" href="${pagePrefix}index.html#contact-us" data-i18n="nav.contact">${t("nav.contact", {}, lang)}</a></li>
      </ul>
    </nav>

    <div id="login-btn-container">
      <button id="header-language-toggle" type="button" aria-label="${t("header.langAria", {}, lang)}" aria-pressed="${String(lang === "pt")}">
        <i class="bi bi-globe2" aria-hidden="true"></i>
        <span>${t("header.langButton", {}, lang)}</span>
      </button>
      <button id="darkmode-btn" type="button" aria-label="${t("header.lightMode", {}, lang)}">
        <i class="bi bi-sun" aria-hidden="true"></i>
      </button>
      <button id="login-btn" type="button">${t("header.login", {}, lang)}</button>
    </div>
  `;

  return header;
}
