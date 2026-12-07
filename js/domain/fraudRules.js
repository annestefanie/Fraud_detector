const FIVE_MINUTES = 5 * 60 * 1000

export function findTriggeredRules(transaction, previousTransactions) {
    const sameAccount = previousTransactions.filter(item => item.accountId === transaction.accountId)
    const duplicate = sameAccount.some(item => Number(item.amount) === Number(transaction.amount) && item.type === transaction.type && item.date === transaction.date && item.description === transaction.description)
    const highValue = Number(transaction.amount) >= 5000
    const transactionTime = new Date(transaction.createdAt).getTime()
    const rapid = sameAccount.filter(item => transactionTime - new Date(item.createdAt).getTime() >= 0 && transactionTime - new Date(item.createdAt).getTime() <= FIVE_MINUTES).length >= 3
    return { duplicate, highValue, rapid }
}

export function buildAlert(transaction, previousTransactions) {
    const rules = findTriggeredRules(transaction, previousTransactions)
    const triggered = Object.entries(rules).filter(([, active]) => active).map(([rule]) => rule)
    if (!triggered.length) return null
    const risk = triggered.length >= 3 ? 'Critical' : triggered.length === 2 ? 'High' : triggered.length === 1 ? 'Medium' : 'Low'
    return { id: crypto.randomUUID(), transactionId: transaction.id, title: 'Inconsistency detected', risk, status: 'New', rules: triggered, detectedAt: new Date().toISOString(), relatedTransactions: triggered.length + 1 }
}
