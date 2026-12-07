import { buildAlert } from '../domain/fraudRules.js'

export function createTransactionService({ transactionRepository, alertRepository }) {
    return {
        register(transaction) {
            const previous = transactionRepository.findAll()
            const saved = transactionRepository.save(transaction)
            const alert = buildAlert(saved, previous)
            if (alert) alertRepository.save(alert)
            return { transaction: saved, alert }
        }
    }
}
