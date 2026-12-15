import { t, translateValue } from "../services/i18n.js";

const FILTER_OPTIONS = {
    Status: ["New", "Under review", "Resolved", "Dismissed"],
    Risk: ["High", "Medium", "Low"],
    Rule: [
        "Amount above limit",
        "Duplicate transaction",
        "High frequency burst",
        "Spending pattern deviation",
        "Channel verification"
    ],
    Period: ["Today", "Yesterday", "Last 7 days"]
};

export function createFilter(filterType) {
    const filter = document.createElement("select");
    const typeKey = filterType.toLowerCase();

    filter.className = "filters";
    filter.dataset.filterType = typeKey;

    const renderOptions = () => {
        const currentValue = filter.value;
        const localizedType = t(`filter.type.${typeKey}`);
        filter.setAttribute("aria-label", `${t("filter.ariaPrefix")} ${localizedType}`);

        const options = FILTER_OPTIONS[filterType] || [];
        const optionsMarkup = options
            .map((opt) => `<option value="${opt}">${translateValue(opt)}</option>`)
            .join("");

        filter.innerHTML = `
            <option value="">${localizedType}: ${t("filter.allSuffix")}</option>
            ${optionsMarkup}
        `;
        filter.value = currentValue;
    };

    renderOptions();
    filter.updateTranslations = renderOptions;

    return filter;
}
