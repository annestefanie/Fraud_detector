import { t } from "../services/i18n.js";

export function createSearchBar(searchType, width) {
    const searchBar = document.createElement('form');
    const lowerType = searchType.toLowerCase();
    const labelKey = lowerType === "transactions" ? "transactions.searchLabel" : "alerts.searchLabel";
    const placeholderKey = lowerType === "transactions" ? "transactions.searchPlaceholder" : "alerts.searchPlaceholder";

    searchBar.className = 'search-bar';
    searchBar.style.width = `${width}`;

    searchBar.innerHTML = `
        <label class="visually-hidden" for="search-${lowerType}">${t(labelKey)}</label>
        <input id="search-${lowerType}" type="search" placeholder="${t(placeholderKey)}">
        <button type="submit" aria-label="${t("search.submitAria")}">
            <i class="bi bi-search" aria-hidden="true"></i>
        </button>
    `;

    searchBar.updateTranslations = () => {
        const label = searchBar.querySelector("label");
        const input = searchBar.querySelector("input");
        const button = searchBar.querySelector("button");
        if (label) label.textContent = t(labelKey);
        if (input) input.placeholder = t(placeholderKey);
        if (button) button.setAttribute("aria-label", t("search.submitAria"));
    };

    return searchBar;
}
