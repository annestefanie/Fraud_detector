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

    filter.className = "filters";
    filter.dataset.filterType = filterType.toLowerCase();
    filter.setAttribute("aria-label", `Filter by ${filterType}`);

    const options = FILTER_OPTIONS[filterType] || [];
    const optionsMarkup = options
        .map((opt) => `<option value="${opt}">${opt}</option>`)
        .join("");

    filter.innerHTML = `
        <option value="">${filterType}: All</option>
        ${optionsMarkup}
    `;

    return filter;
}
