export function createSearchBar(searchType, width){
    const searchBar = document.createElement('form');
    
    searchBar.className = 'search-bar'
    searchBar.style.width = `${width}`

    searchBar.innerHTML = `
        <label class="visually-hidden" for="search-${searchType.toLowerCase()}">Search ${searchType}</label>
        <input id="search-${searchType.toLowerCase()}" type="search" placeholder="SEARCH ${searchType}...">
        <button type="submit" aria-label="Submit search">
            <i class="bi bi-search"></i>
        </button>
    `
    return searchBar
}
