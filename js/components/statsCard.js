export function createStatsCard(iconClass, cardText, cardNumber) {
    const statsCard = document.createElement('div');
    statsCard.className = 'statsCard';
    statsCard.innerHTML = `
        <div class="card-label">
            <i class="${iconClass}" aria-hidden="true"></i>
            <p>${cardText}</p>
        </div>
        <p class="stats-value">${cardNumber}</p>
    `;
    return statsCard;
}
