export function createFilter(filterType){
    const filter = document.createElement('select');
    
    filter.className = 'filters'
    filter.setAttribute('aria-label', `Filter by ${filterType}`)

    filter.innerHTML = `
        <option>${filterType}</option>
    `
    return filter
}
