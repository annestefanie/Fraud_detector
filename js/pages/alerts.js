import { createStatsCard } from "../components/statsCard.js";
import { createSearchBar } from "../components/searchBar.js";
import { createFilter } from "../components/filters.js";
import { createInfoCard, connectInfoCard } from "../components/infoCard.js";
import { createAlertResult } from "../components/searchResult.js";
import { getAlerts } from "../services/storage.js";
import { calculateAlertStats, filterAlerts } from "../services/fraudEngine.js";
import { t } from "../services/i18n.js";

const cardsContainer = document.querySelector('#cards-container');
const searchBarContainer = document.querySelector('#searchbar-container');
const filtersContainer = document.querySelector('#filters-container');
const infoCardsContainer = document.querySelector('#infocards-container');
const alertsContainer = document.querySelector('.alerts-container');
const toggleFiltersButton = document.querySelector('#toggle-filters-btn');

const searchBar = createSearchBar("ALERTS", "100%");
searchBarContainer.append(searchBar);

const statusFilter = createFilter("Status");
const riskFilter = createFilter("Risk");
const ruleFilter = createFilter("Rule");
const periodFilter = createFilter("Period");
filtersContainer.append(statusFilter, riskFilter, ruleFilter, periodFilter);

toggleFiltersButton.addEventListener('click', () => {
    const isOpen = filtersContainer.classList.toggle('mobile-filters-open');
    toggleFiltersButton.setAttribute('aria-expanded', String(isOpen));
    toggleFiltersButton.classList.toggle('active', isOpen);
});

const infoCard = createInfoCard("Alert");
infoCardsContainer.append(infoCard);
connectInfoCard(infoCard, alertsContainer);

const filterState = { query: "", status: "", risk: "", rule: "", period: "" };

function renderAlertsView() {
    document.title = t('alerts.docTitle');
    const allAlerts = getAlerts();
    const stats = calculateAlertStats(allAlerts);
    const filtered = filterAlerts(allAlerts, filterState);

    cardsContainer.replaceChildren(
        createStatsCard("bi bi-exclamation-triangle", t("alerts.stat.total"), String(stats.total)),
        createStatsCard("bi bi-bell", t("alerts.stat.new"), String(stats.newCount)),
        createStatsCard("bi bi-check-circle", t("alerts.stat.resolved"), String(stats.resolved)),
        createStatsCard("bi bi-x-circle", t("alerts.stat.dismissed"), String(stats.dismissed))
    );

    if (filtered.length === 0) {
        alertsContainer.innerHTML = `<p class="empty-results">${t('alerts.empty')}</p>`;
    } else {
        alertsContainer.replaceChildren(
            ...filtered.map((alert) => createAlertResult(alert))
        );
    }
}

const searchInput = searchBar.querySelector('input[type="search"]');
searchBar.addEventListener('submit', (event) => {
    event.preventDefault();
    filterState.query = searchInput?.value || "";
    renderAlertsView();
});
searchInput?.addEventListener('input', () => {
    filterState.query = searchInput.value;
    renderAlertsView();
});

;[statusFilter, riskFilter, ruleFilter, periodFilter].forEach((select) => {
    select.addEventListener('change', () => {
        filterState[select.dataset.filterType] = select.value;
        renderAlertsView();
    });
});

renderAlertsView();
window.addEventListener('fraud-detector:data-updated', renderAlertsView);
window.addEventListener('fraud-detector:language-changed', () => {
    searchBar.updateTranslations?.();
    [statusFilter, riskFilter, ruleFilter, periodFilter].forEach((select) => select.updateTranslations?.());
    renderAlertsView();
});
