/**
 * Pure domain engine for Fraud Detector heuristic rules, statistics, and filtering.
 * Designed with no DOM dependencies so it can be reused across pages and tested independently.
 */

export const HIGH_AMOUNT_THRESHOLD = 5000;
export const MEDIUM_AMOUNT_THRESHOLD = 2500;
export const BURST_COUNT_THRESHOLD = 3;
export const SPENDING_DEVIATION_FACTOR = 2.5;

/**
 * Formats a numeric value as Brazilian Real (BRL).
 * @param {number} value
 * @returns {string}
 */
export function formatBRL(value) {
    const num = Number(value) || 0;
    return num.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

/**
 * Formats a signed transaction amount string (e.g., "+ R$ 800,00" or "- R$ 55,90").
 * @param {number} value
 * @param {"credit"|"debit"|"transfer"} type
 * @returns {string}
 */
export function formatSignedAmount(value, type = "debit") {
    const absValue = Math.abs(Number(value) || 0);
    const formatted = formatBRL(absValue);
    return type === "credit" ? `+ ${formatted}` : `- ${formatted}`;
}

/**
 * Generates a unique masked account number suffix.
 * @param {Array<{accountNumber: string}>} existingAccounts
 * @returns {string}
 */
export function generateMaskedAccountNumber(existingAccounts = []) {
    const used = new Set(existingAccounts.map((acc) => acc.accountNumber));
    let candidate = "";
    let attempts = 0;
    do {
        const digits = String(Math.floor(1000 + Math.random() * 9000));
        candidate = `•••• ${digits}`;
        attempts += 1;
    } while (used.has(candidate) && attempts < 20);
    return candidate;
}

/**
 * Normalizes a text string for case-insensitive comparison.
 * @param {string} text
 * @returns {string}
 */
function normalizeText(text) {
    return String(text || "").trim().toLowerCase();
}

/**
 * Evaluates a newly submitted transaction against existing transactions to detect fraud/inconsistencies.
 * Implements the rules documented in the project specification:
 *  1. High/Elevated transaction amount above configured limits
 *  2. Duplicate transaction (same account, normalized description, amount, and date)
 *  3. Multiple operations in a short interval (3+ operations on same account & date)
 *  4. Spending pattern deviation (debit >= 2.5x historical debit average on the account)
 *
 * @param {object} transaction
 * @param {Array<object>} existingTransactions
 * @returns {Array<object>} Generated alert objects
 */
export function evaluateTransactionFraud(transaction, existingTransactions = []) {
    const alerts = [];
    const amount = Number(transaction.numericAmount ?? transaction.amount) || 0;
    const txType = transaction.type || transaction.transactionType || "debit";
    const txDate = transaction.rawDate || transaction.date || "Today";
    const accountLabel = transaction.account || "Unknown account";
    const baseTimestamp = transaction.detectedAt || `${transaction.date || "Today"}, ${transaction.time || "Just now"}`;

    const buildAlert = ({ title, risk, rule, relatedTransactions }) => ({
        id: `ALT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        title,
        risk,
        account: accountLabel,
        date: transaction.date || "Today",
        period: "Today",
        details: {
            rule,
            status: "New",
            detectedAt: baseTimestamp,
            relatedTransactions,
            transactionId: transaction.details?.transactionId || transaction.id || "—",
            accountId: transaction.accountId || transaction.details?.accountId || null
        }
    });

    // Rule 1: Value above thresholds (for outgoing operations: debit/transfer)
    if (txType !== "credit") {
        if (amount >= HIGH_AMOUNT_THRESHOLD) {
            alerts.push(buildAlert({
                title: "High-value transaction detected",
                risk: "High",
                rule: "Amount above limit",
                relatedTransactions: 1
            }));
        } else if (amount >= MEDIUM_AMOUNT_THRESHOLD) {
            alerts.push(buildAlert({
                title: "Elevated transaction amount",
                risk: "Medium",
                rule: "Amount above limit",
                relatedTransactions: 1
            }));
        }
    }

    // Rule 2: Duplicate transaction check
    const duplicates = existingTransactions.filter((item) => {
        const itemAmount = Number(item.numericAmount) || 0;
        const sameAccount = normalizeText(item.account) === normalizeText(accountLabel);
        const sameDesc = normalizeText(item.description) === normalizeText(transaction.description);
        const sameAmount = Math.abs(itemAmount - amount) < 0.01;
        const sameDate = normalizeText(item.rawDate || item.date) === normalizeText(txDate);
        return sameAccount && sameDesc && sameAmount && sameDate;
    });

    if (duplicates.length > 0) {
        alerts.push(buildAlert({
            title: "Duplicate transaction detected",
            risk: "High",
            rule: "Duplicate transaction",
            relatedTransactions: duplicates.length + 1
        }));
    }

    // Rule 3: Multiple operations in short interval (same account and same date)
    const sameDayCount = existingTransactions.filter((item) => {
        const sameAccount = normalizeText(item.account) === normalizeText(accountLabel);
        const sameDate = normalizeText(item.rawDate || item.date) === normalizeText(txDate);
        return sameAccount && sameDate;
    }).length + 1;

    if (sameDayCount >= BURST_COUNT_THRESHOLD) {
        alerts.push(buildAlert({
            title: "Multiple rapid operations detected",
            risk: "Medium",
            rule: "High frequency burst",
            relatedTransactions: sameDayCount
        }));
    }

    // Rule 4: Spending pattern deviation
    if (txType !== "credit") {
        const priorDebits = existingTransactions
            .filter((item) => {
                const sameAccount = normalizeText(item.account) === normalizeText(accountLabel);
                const isOutgoing = (item.type || item.transactionType || "debit") !== "credit";
                return sameAccount && isOutgoing && Number(item.numericAmount) > 0;
            })
            .map((item) => Number(item.numericAmount));

        if (priorDebits.length >= 2) {
            const avg = priorDebits.reduce((sum, val) => sum + val, 0) / priorDebits.length;
            if (amount >= avg * SPENDING_DEVIATION_FACTOR && amount < HIGH_AMOUNT_THRESHOLD) {
                alerts.push(buildAlert({
                    title: "Unusual spending pattern",
                    risk: "Medium",
                    rule: "Spending pattern deviation",
                    relatedTransactions: priorDebits.length + 1
                }));
            }
        }
    }

    return alerts;
}

/**
 * Computes summary metrics for the Accounts page.
 */
export function calculateAccountStats(accounts = [], alerts = []) {
    const totalBalance = accounts.reduce((sum, acc) => sum + (Number(acc.numericBalance) || 0), 0);
    const activeAlerts = alerts.filter((alert) => {
        const status = alert.details?.status || "New";
        return status === "New" || status === "Under review";
    }).length;

    return {
        accountsMonitored: accounts.length,
        activeAlerts,
        totalBalanceFormatted: formatBRL(totalBalance)
    };
}

/**
 * Computes summary metrics for the Transactions page.
 */
export function calculateTransactionStats(transactions = [], accounts = []) {
    const totalBalance = accounts.reduce((sum, acc) => sum + (Number(acc.numericBalance) || 0), 0);
    const totalIncome = transactions
        .filter((tx) => (tx.type || tx.transactionType) === "credit")
        .reduce((sum, tx) => sum + (Number(tx.numericAmount) || 0), 0);

    return {
        totalTransactions: transactions.length,
        balanceFormatted: formatBRL(totalBalance),
        incomeFormatted: formatBRL(totalIncome)
    };
}

/**
 * Computes summary metrics for the Alerts page.
 */
export function calculateAlertStats(alerts = []) {
    return alerts.reduce(
        (acc, alert) => {
            acc.total += 1;
            const status = normalizeText(alert.details?.status || "New");
            if (status === "new" || status === "under review") acc.newCount += 1;
            else if (status === "resolved") acc.resolved += 1;
            else if (status === "dismissed") acc.dismissed += 1;
            return acc;
        },
        { total: 0, newCount: 0, resolved: 0, dismissed: 0 }
    );
}

/**
 * Filters transactions by search text.
 */
export function filterTransactions(transactions = [], query = "") {
    const normalized = normalizeText(query);
    if (!normalized) return transactions;

    return transactions.filter((tx) => {
        const haystack = [
            tx.description,
            tx.account,
            tx.category,
            tx.amount,
            tx.details?.transactionId,
            tx.details?.channel
        ]
            .map(normalizeText)
            .join(" ");
        return haystack.includes(normalized);
    });
}

/**
 * Filters alerts by search text and dropdown criteria.
 */
export function filterAlerts(alerts = [], { query = "", status = "", risk = "", rule = "", period = "" } = {}) {
    const q = normalizeText(query);
    const s = normalizeText(status);
    const r = normalizeText(risk);
    const ru = normalizeText(rule);
    const p = normalizeText(period);

    return alerts.filter((alert) => {
        const alertStatus = normalizeText(alert.details?.status);
        const alertRisk = normalizeText(alert.risk);
        const alertRule = normalizeText(alert.details?.rule);
        const alertPeriod = normalizeText(alert.period || alert.date);

        if (s && s !== "status" && s !== "all" && alertStatus !== s) return false;
        if (r && r !== "risk" && r !== "all" && alertRisk !== r) return false;
        if (ru && ru !== "rule" && ru !== "all" && alertRule !== ru) return false;
        if (p && p !== "period" && p !== "all" && alertPeriod !== p) return false;

        if (q) {
            const haystack = [
                alert.title,
                alert.account,
                alert.risk,
                alert.details?.rule,
                alert.details?.status
            ]
                .map(normalizeText)
                .join(" ");
            if (!haystack.includes(q)) return false;
        }

        return true;
    });
}
