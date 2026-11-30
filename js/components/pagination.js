const DEFAULT_PAGE_SIZE = 5

function getPageSize(resultsContainer, requestedPageSize) {
    if (requestedPageSize) return requestedPageSize

    const firstResult = resultsContainer.querySelector('.search-result-button')
    if (!firstResult || !resultsContainer.clientHeight) return DEFAULT_PAGE_SIZE

    const styles = getComputedStyle(resultsContainer)
    const gap = parseFloat(styles.rowGap || styles.gap) || 0
    const resultHeight = firstResult.getBoundingClientRect().height + gap

    return Math.max(1, Math.floor((resultsContainer.clientHeight + gap) / resultHeight))
}

export function pagination(resultsContainer, { pageSize, onPageChange } = {}) {
    if (!resultsContainer) return null

    const results = Array.from(resultsContainer.querySelectorAll('.search-result-button'))
    const itemsPerPage = getPageSize(resultsContainer, pageSize)
    const totalPages = Math.ceil(results.length / itemsPerPage)

    const navigation = document.createElement('nav')
    navigation.className = 'pagination'
    navigation.setAttribute('aria-label', 'Search results pages')

    if (totalPages <= 1) {
        resultsContainer.style.overflowY = 'auto'
        return navigation
    }

    resultsContainer.style.overflowY = 'hidden'

    let currentPage = 1

    const renderPage = (page) => {
        currentPage = page

        results.forEach((result, index) => {
            const isVisible = index >= (page - 1) * itemsPerPage && index < page * itemsPerPage
            result.hidden = !isVisible
        })

        navigation.replaceChildren()

        for (let pageNumber = 1; pageNumber <= totalPages; pageNumber += 1) {
            const pageButton = document.createElement('button')
            pageButton.type = 'button'
            pageButton.className = 'pagination-button'
            pageButton.textContent = pageNumber
            pageButton.setAttribute('aria-label', `Go to page ${pageNumber}`)
            pageButton.setAttribute('aria-current', pageNumber === currentPage ? 'page' : 'false')

            if (pageNumber === currentPage) pageButton.classList.add('active')

            pageButton.addEventListener('click', () => {
                renderPage(pageNumber)
                onPageChange?.(pageNumber)
            })

            navigation.append(pageButton)
        }
    }

    renderPage(currentPage)
    return navigation
}
