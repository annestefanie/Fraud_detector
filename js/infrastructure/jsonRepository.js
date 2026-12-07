function read(key, fallback = []) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback }
}

function createRepository(key) {
    return {
        findAll: () => read(key),
        save(item) {
            const items = read(key)
            localStorage.setItem(key, JSON.stringify([...items, item]))
            return item
        }
    }
}

export const transactionRepository = createRepository('fraud-detector-transactions')
export const alertRepository = createRepository('fraud-detector-alerts')
