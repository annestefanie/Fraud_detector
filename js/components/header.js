
export function createHeader() {
  const header = document.createElement("header");
  const pagePrefix = window.location.pathname.includes("/pages/") ? "../" : "./";


  header.innerHTML = `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <a id="fraud-detector" href="${pagePrefix}index.html">
      Fraud Detector
    </a>

    <button id="menu-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="main-navigation">
      <i class="bi bi-list"></i>
    </button>

    <nav id="main-navigation" aria-label="Main navigation">
      <div id="underline"></div>
      <ul>
        <li><a id="accounts-link" href="${pagePrefix}pages/accounts.html">Accounts</a></li>
        <li><a id="transactions-link" href="${pagePrefix}pages/transactions.html">Transactions</a></li>
        <li><a id="alerts-link" href="${pagePrefix}pages/alerts.html">Alerts</a></li>
        <li><a id="accessibility-link" href="${pagePrefix}pages/accessibility.html">Accessibility</a></li>
        <li><a id="contact-link" href="${pagePrefix}index.html#contact-us">Contact us</a></li>
      </ul>
    </nav>

    <div id="login-btn-container">
      <button id="darkmode-btn" type="button" aria-label="Toggle dark mode">
        <i class="bi bi-sun"></i>
      </button>
      <button id="login-btn" type="button">Login</button>
    </div>
  `;

  return header;
}
