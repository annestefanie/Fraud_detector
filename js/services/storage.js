import {
    evaluateTransactionFraud,
    formatBRL,
    formatSignedAmount,
    generateMaskedAccountNumber
} from "./fraudEngine.js";

const STORAGE_KEYS = {
    ACCOUNTS: "fraud-detector-accounts-v1",
    TRANSACTIONS: "fraud-detector-transactions-v1",
    ALERTS: "fraud-detector-alerts-v1"
};

const SEED_ACCOUNTS = [
    {
        id: "ACC-1001",
        bank: "Nubank",
        accountNumber: "•••• 4582",
        holder: "Anne Cruz",
        numericBalance: 4820.50,
        balance: formatBRL(4820.50),
        status: "Active",
        details: {
            accountType: "Checking account",
            agency: "0001",
            lastSync: "Today, 10:42 AM",
            transactions: 128,
            alerts: 2
        }
    },
    {
        id: "ACC-1002",
        bank: "Itaú",
        accountNumber: "•••• 9017",
        holder: "Anne Cruz",
        numericBalance: 1275.80,
        balance: formatBRL(1275.80),
        status: "Active",
        details: {
            accountType: "Savings account",
            agency: "1548",
            lastSync: "Today, 09:18 AM",
            transactions: 64,
            alerts: 1
        }
    },
    {
        id: "ACC-1003",
        bank: "Banco do Brasil",
        accountNumber: "•••• 3310",
        holder: "Beatriz Carneiro",
        numericBalance: 3150.00,
        balance: formatBRL(3150.00),
        status: "Active",
        details: {
            accountType: "Payment account",
            agency: "2890",
            lastSync: "Today, 08:50 AM",
            transactions: 42,
            alerts: 1
        }
    }
];

const SEED_TRANSACTIONS = [
    {
        id: "TXN-2026-00041",
        description: "Netflix",
        numericAmount: 55.90,
        amount: formatSignedAmount(55.90, "debit"),
        date: "Today",
        rawDate: "2026-12-06",
        account: "Nubank",
        accountId: "ACC-1001",
        category: "Entertainment",
        type: "debit",
        details: {
            transactionId: "TXN-2026-00041",
            channel: "Credit Card",
            status: "Completed",
            time: "08:32 AM"
        }
    },
    {
        id: "TXN-2026-00040",
        description: "Pix received from Carlos",
        numericAmount: 800.00,
        amount: formatSignedAmount(800.00, "credit"),
        date: "Today",
        rawDate: "2026-12-06",
        account: "Banco do Brasil",
        accountId: "ACC-1003",
        category: "Income",
        type: "credit",
        details: {
            transactionId: "TXN-2026-00040",
            channel: "PIX",
            status: "Completed",
            time: "07:15 AM"
        }
    },
    {
        id: "TXN-2026-00039",
        description: "Eletrônicos TechStore",
        numericAmount: 6450.00,
        amount: formatSignedAmount(6450.00, "debit"),
        date: "Today",
        rawDate: "2026-12-06",
        account: "Nubank",
        accountId: "ACC-1001",
        category: "Shopping",
        type: "debit",
        details: {
            transactionId: "TXN-2026-00039",
            channel: "Credit Card",
            status: "Flagged",
            time: "06:40 AM"
        }
    },
    {
        id: "TXN-2026-00038",
        description: "Supermercado Dia",
        numericAmount: 189.40,
        amount: formatSignedAmount(189.40, "debit"),
        date: "Yesterday",
        rawDate: "2026-12-05",
        account: "Itaú",
        accountId: "ACC-1002",
        category: "Food",
        type: "debit",
        details: {
            transactionId: "TXN-2026-00038",
            channel: "Debit Card",
            status: "Flagged",
            time: "04:20 PM"
        }
    },
    {
        id: "TXN-2026-00037",
        description: "Supermercado Dia",
        numericAmount: 189.40,
        amount: formatSignedAmount(189.40, "debit"),
        date: "Yesterday",
        rawDate: "2026-12-05",
        account: "Itaú",
        accountId: "ACC-1002",
        category: "Food",
        type: "debit",
        details: {
            transactionId: "TXN-2026-00037",
            channel: "Debit Card",
            status: "Completed",
            time: "04:19 PM"
        }
    },
    {
        id: "TXN-2026-00036",
        description: "Uber Trip",
        numericAmount: 34.20,
        amount: formatSignedAmount(34.20, "debit"),
        date: "2026-12-03",
        rawDate: "2026-12-03",
        account: "Nubank",
        accountId: "ACC-1001",
        category: "Transportation",
        type: "debit",
        details: {
            transactionId: "TXN-2026-00036",
            channel: "Credit Card",
            status: "Completed",
            time: "09:12 PM"
        }
    }
];

const SEED_ALERTS = [
    {
        id: "ALT-2026-001",
        title: "High-value transaction detected",
        risk: "High",
        account: "Nubank",
        date: "Today",
        period: "Today",
        details: {
            rule: "Amount above limit",
            status: "New",
            detectedAt: "Today, 06:40 AM",
            relatedTransactions: 1,
            transactionId: "TXN-2026-00039",
            accountId: "ACC-1001"
        }
    },
    {
        id: "ALT-2026-002",
        title: "Unusual spending pattern",
        risk: "Medium",
        account: "Nubank",
        date: "Today",
        period: "Today",
        details: {
            rule: "Spending pattern deviation",
            status: "New",
            detectedAt: "Today, 09:45 AM",
            relatedTransactions: 4,
            transactionId: "TXN-2026-00039",
            accountId: "ACC-1001"
        }
    },
    {
        id: "ALT-2026-003",
        title: "Duplicate transaction detected",
        risk: "High",
        account: "Itaú",
        date: "Yesterday",
        period: "Yesterday",
        details: {
            rule: "Duplicate transaction",
            status: "Under review",
            detectedAt: "Yesterday, 04:20 PM",
            relatedTransactions: 2,
            transactionId: "TXN-2026-00038",
            accountId: "ACC-1002"
        }
    },
    {
        id: "ALT-2026-004",
        title: "Multiple rapid operations detected",
        risk: "Medium",
        account: "Banco do Brasil",
        date: "2026-12-04",
        period: "Last 7 days",
        details: {
            rule: "High frequency burst",
            status: "Resolved",
            detectedAt: "2026-12-04, 11:10 AM",
            relatedTransactions: 3,
            transactionId: "TXN-2026-00040",
            accountId: "ACC-1003"
        }
    },
    {
        id: "ALT-2026-005",
        title: "Unrecognized channel transfer",
        risk: "Low",
        account: "Itaú",
        date: "2026-12-02",
        period: "Last 7 days",
        details: {
            rule: "Channel verification",
            status: "Dismissed",
            detectedAt: "2026-12-02, 03:15 PM",
            relatedTransactions: 1,
            transactionId: "TXN-2026-00037",
            accountId: "ACC-1002"
        }
    }
];

function readStore(key, seed) {
    try {
        const raw = localStorage.getItem(key);
        if (!raw) {
            localStorage.setItem(key, JSON.stringify(seed));
            return structuredClone(seed);
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : structuredClone(seed);
    } catch {
        return structuredClone(seed);
    }
}

function writeStore(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch {
        // Ignore storage quota errors in restricted environments
    }
}

function notifyDataChanged() {
    window.dispatchEvent(new CustomEvent("fraud-detector:data-updated"));
}

export function getAccounts() {
    return readStore(STORAGE_KEYS.ACCOUNTS, SEED_ACCOUNTS);
}

export function getTransactions() {
    return readStore(STORAGE_KEYS.TRANSACTIONS, SEED_TRANSACTIONS);
}

export function getAlerts() {
    return readStore(STORAGE_KEYS.ALERTS, SEED_ALERTS);
}

export function addAccount({ holder, bank, accountType, agency, initialBalance }) {
    const accounts = getAccounts();
    const numericBalance = Math.max(0, Number(initialBalance) || 0);
    const typeLabels = {
        checking: "Checking account",
        savings: "Savings account",
        payment: "Payment account",
        business: "Business account"
    };

    const newAccount = {
        id: `ACC-${Date.now()}`,
        bank: String(bank).trim(),
        accountNumber: generateMaskedAccountNumber(accounts),
        holder: String(holder).trim(),
        numericBalance,
        balance: formatBRL(numericBalance),
        status: "Active",
        details: {
            accountType: typeLabels[accountType] || accountType || "Checking account",
            agency: String(agency).trim(),
            lastSync: "Just now",
            transactions: 0,
            alerts: 0
        }
    };

    const updated = [newAccount, ...accounts];
    writeStore(STORAGE_KEYS.ACCOUNTS, updated);
    notifyDataChanged();
    return newAccount;
}

export function addTransaction({ accountId, account, type, amount, date, description, category, beneficiary, channel }) {
    const accounts = getAccounts();
    const transactions = getTransactions();
    const alerts = getAlerts();

    const numericAmount = Math.max(0.01, Number(amount) || 0);
    const maxSequence = transactions.reduce((maximum, transaction) => {
        const sequence = Number(String(transaction.id || "").match(/(\d+)$/)?.[1]) || 0;
        return Math.max(maximum, sequence);
    }, 0);
    const txId = `TXN-${new Date().getFullYear()}-${String(maxSequence + 1).padStart(5, "0")}`;
    const nowTime = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
    const displayDate = date || "Today";

    const newTx = {
        id: txId,
        description: String(description).trim(),
        numericAmount,
        amount: formatSignedAmount(numericAmount, type),
        date: displayDate,
        rawDate: date || new Date().toISOString().slice(0, 10),
        account: String(account).trim(),
        accountId: String(accountId || "").trim(),
        category: String(category || "Other").trim(),
        type,
        details: {
            transactionId: txId,
            accountId: String(accountId || "").trim(),
            channel: String(channel || "Other").trim(),
            beneficiary: String(beneficiary || "—").trim(),
            status: "Completed",
            time: nowTime
        }
    };

    const generatedAlerts = evaluateTransactionFraud(newTx, transactions);
    if (generatedAlerts.length > 0) {
        newTx.details.status = "Flagged";
    }

    const updatedAccounts = accounts.map((acc) => {
        if (acc.id !== newTx.accountId && acc.bank !== newTx.account) return acc;
        const delta = type === "credit" ? numericAmount : -numericAmount;
        const balanceBefore = Number(acc.numericBalance) || 0;
        const nextBalance = Math.max(0, balanceBefore + delta);
        newTx.balanceBefore = balanceBefore;
        newTx.balanceAfter = nextBalance;
        return {
            ...acc,
            numericBalance: nextBalance,
            balance: formatBRL(nextBalance),
            details: {
                ...acc.details,
                lastSync: "Just now",
                transactions: (Number(acc.details?.transactions) || 0) + 1,
                alerts: (Number(acc.details?.alerts) || 0) + generatedAlerts.length
            }
        };
    });

    const updatedTransactions = [newTx, ...transactions];
    const updatedAlerts = [...generatedAlerts, ...alerts];

    writeStore(STORAGE_KEYS.ACCOUNTS, updatedAccounts);
    writeStore(STORAGE_KEYS.TRANSACTIONS, updatedTransactions);
    writeStore(STORAGE_KEYS.ALERTS, updatedAlerts);
    notifyDataChanged();

    return { transaction: newTx, generatedAlerts };
}

export function updateAlertStatus(alertId, nextStatus) {
    const alerts = getAlerts();
    const updated = alerts.map((alert) => {
        if (alert.id !== alertId && alert.details?.transactionId + "::" + alert.title !== alertId) {
            return alert;
        }
        return {
            ...alert,
            details: {
                ...alert.details,
                status: nextStatus
            }
        };
    });
    writeStore(STORAGE_KEYS.ALERTS, updated);
    notifyDataChanged();
    return updated;
}

export function removeTransaction(transactionId) {
    const accounts = getAccounts();
    const transactions = getTransactions();
    const alerts = getAlerts();
    const target = transactions.find((transaction) => transaction.id === transactionId);

    if (!target) return null;

    const relatedAlerts = alerts.filter((alert) => alert.details?.transactionId === transactionId);
    const updatedTransactions = transactions.filter((transaction) => transaction.id !== transactionId);
    const updatedAlerts = alerts.filter((alert) => alert.details?.transactionId !== transactionId);

    const updatedAccounts = accounts.map((account) => {
        const isTargetAccount = account.id === target.accountId || account.bank === target.account;
        if (!isTargetAccount) return account;

        const currentBalance = Number(account.numericBalance) || 0;
        const balanceAfter = Number(target.balanceAfter);
        const balanceBefore = Number(target.balanceBefore);
        const reverseDelta = (target.type || target.transactionType) === "credit"
            ? -Number(target.numericAmount || 0)
            : Number(target.numericAmount || 0);
        const nextBalance = Number.isFinite(balanceAfter) && Number.isFinite(balanceBefore) && Math.abs(currentBalance - balanceAfter) < 0.01
            ? balanceBefore
            : Math.max(0, currentBalance + reverseDelta);

        return {
            ...account,
            numericBalance: nextBalance,
            balance: formatBRL(nextBalance),
            details: {
                ...account.details,
                transactions: Math.max(0, (Number(account.details?.transactions) || 0) - 1),
                alerts: Math.max(0, (Number(account.details?.alerts) || 0) - relatedAlerts.length)
            }
        };
    });

    writeStore(STORAGE_KEYS.ACCOUNTS, updatedAccounts);
    writeStore(STORAGE_KEYS.TRANSACTIONS, updatedTransactions);
    writeStore(STORAGE_KEYS.ALERTS, updatedAlerts);
    notifyDataChanged();
    return target;
}

export function removeAccount(accountId) {
    const accounts = getAccounts();
    const transactions = getTransactions();
    const alerts = getAlerts();
    const target = accounts.find((account) => account.id === accountId);

    if (!target) return null;

    const belongsToAccount = (item) => item.accountId === accountId
        || (!item.accountId && item.account === target.bank);
    const removedTransactions = transactions.filter(belongsToAccount);
    const removedTransactionIds = new Set(removedTransactions.map((transaction) => transaction.id));
    const updatedAccounts = accounts.filter((account) => account.id !== accountId);
    const updatedTransactions = transactions.filter((transaction) => !belongsToAccount(transaction));
    const updatedAlerts = alerts.filter((alert) => {
        const alertAccountId = alert.details?.accountId;
        const alertAccount = alert.account;
        const isRelatedTransaction = removedTransactionIds.has(alert.details?.transactionId);
        const isRelatedAccount = alertAccountId === accountId
            || (!alertAccountId && alertAccount === target.bank);
        return !isRelatedTransaction && !isRelatedAccount;
    });

    writeStore(STORAGE_KEYS.ACCOUNTS, updatedAccounts);
    writeStore(STORAGE_KEYS.TRANSACTIONS, updatedTransactions);
    writeStore(STORAGE_KEYS.ALERTS, updatedAlerts);
    notifyDataChanged();
    return target;
}
