import { createTransactionService } from '../application/transactionService.js'
import { transactionRepository, alertRepository } from '../infrastructure/jsonRepository.js'

const KEYS = { accounts: 'fraud-detector-accounts', transactions: 'fraud-detector-transactions', alerts: 'fraud-detector-alerts', user: 'fraud-detector-user', session: 'fraud-detector-session' }
function read(key, fallback = []) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } }
function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); window.dispatchEvent(new CustomEvent('finance-data-changed', { detail: { key } })) }
export const getAccounts = () => read(KEYS.accounts)
export const getTransactions = () => read(KEYS.transactions)
export const getAlerts = () => read(KEYS.alerts)
export const getUser = () => read(KEYS.user, null)
export const getSession = () => read(KEYS.session, null)
export function saveAccount(account) { const saved = { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...account }; write(KEYS.accounts, [...getAccounts(), saved]); return saved }
const transactionService = createTransactionService({ transactionRepository, alertRepository })
export function saveTransaction(transaction) { const items = getTransactions(); const result = transactionService.register({ id: crypto.randomUUID(), transactionId: `TXN-${new Date().getFullYear()}-${String(items.length + 1).padStart(5, '0')}`, createdAt: new Date().toISOString(), ...transaction }); write(KEYS.transactions, transactionRepository.findAll()); if (result.alert) write(KEYS.alerts, alertRepository.findAll()); return result }
export function saveUser(user) { write(KEYS.user, user) }
export function setSession(session) { write(KEYS.session, session) }
export function formatCurrency(value) { return Number(value || 0).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) }
export function formatDate(value) { return value ? new Date(`${value}T12:00:00`).toLocaleDateString('pt-BR') : '—' }
