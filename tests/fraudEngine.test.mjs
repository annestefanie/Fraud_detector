import test from "node:test";
import assert from "node:assert/strict";
import {
    HIGH_AMOUNT_THRESHOLD,
    MEDIUM_AMOUNT_THRESHOLD,
    evaluateTransactionFraud,
    calculateAccountStats,
    calculateTransactionStats,
    calculateAlertStats,
    filterTransactions,
    filterAlerts,
    formatBRL,
    formatSignedAmount,
    generateMaskedAccountNumber
} from "../js/services/fraudEngine.js";

test("formatSignedAmount formats credit and debit correctly", () => {
    assert.match(formatSignedAmount(800, "credit"), /^\+\s*R\$\s*800,00$/);
    assert.match(formatSignedAmount(55.9, "debit"), /^-\s*R\$\s*55,90$/);
    assert.match(formatBRL(1234.5), /R\$\s*1\.234,50/);
});

test("generateMaskedAccountNumber avoids duplicates and uses masked format", () => {
    const existing = [{ accountNumber: "•••• 4582" }];
    const generated = generateMaskedAccountNumber(existing);
    assert.match(generated, /^•••• \d{4}$/);
});

test("evaluateTransactionFraud flags high-value outgoing transaction", () => {
    const alerts = evaluateTransactionFraud(
        {
            description: "Equipamentos",
            numericAmount: HIGH_AMOUNT_THRESHOLD,
            type: "debit",
            account: "Nubank",
            rawDate: "2026-12-06",
            date: "Today"
        },
        []
    );
    assert.equal(alerts.length, 1);
    assert.equal(alerts[0].risk, "High");
    assert.equal(alerts[0].details.rule, "Amount above limit");
});

test("evaluateTransactionFraud flags elevated outgoing transaction between medium and high thresholds", () => {
    const alerts = evaluateTransactionFraud(
        {
            description: "Notebook",
            numericAmount: MEDIUM_AMOUNT_THRESHOLD + 100,
            type: "debit",
            account: "Itaú",
            rawDate: "2026-12-06",
            date: "Today"
        },
        []
    );
    assert.equal(alerts.length, 1);
    assert.equal(alerts[0].risk, "Medium");
});

test("evaluateTransactionFraud flags duplicate transactions on same account, amount, description and date", () => {
    const existing = [
        {
            description: "Supermercado Dia",
            numericAmount: 189.4,
            type: "debit",
            account: "Itaú",
            rawDate: "2026-12-06",
            date: "Today"
        }
    ];
    const alerts = evaluateTransactionFraud(
        {
            description: "supermercado dia",
            numericAmount: 189.4,
            type: "debit",
            account: "Itaú",
            rawDate: "2026-12-06",
            date: "Today"
        },
        existing
    );
    assert.ok(alerts.some((a) => a.details.rule === "Duplicate transaction" && a.risk === "High"));
});

test("evaluateTransactionFraud flags high-frequency burst when 3+ operations happen same day", () => {
    const existing = [
        { description: "A", numericAmount: 20, type: "debit", account: "Nubank", rawDate: "2026-12-06" },
        { description: "B", numericAmount: 30, type: "debit", account: "Nubank", rawDate: "2026-12-06" }
    ];
    const alerts = evaluateTransactionFraud(
        { description: "C", numericAmount: 25, type: "debit", account: "Nubank", rawDate: "2026-12-06" },
        existing
    );
    assert.ok(alerts.some((a) => a.details.rule === "High frequency burst"));
});

test("evaluateTransactionFraud flags spending pattern deviation", () => {
    const existing = [
        { description: "Cafe", numericAmount: 20, type: "debit", account: "Nubank", rawDate: "2026-12-01" },
        { description: "Padaria", numericAmount: 20, type: "debit", account: "Nubank", rawDate: "2026-12-02" }
    ];
    const alerts = evaluateTransactionFraud(
        { description: "Jantar", numericAmount: 200, type: "debit", account: "Nubank", rawDate: "2026-12-06" },
        existing
    );
    assert.ok(alerts.some((a) => a.details.rule === "Spending pattern deviation"));
});

test("stats calculators and filters behave consistently", () => {
    const accounts = [{ numericBalance: 1000 }, { numericBalance: 500 }];
    const transactions = [
        { description: "Salary", numericAmount: 2000, type: "credit", account: "Nubank", category: "Income", amount: "+ R$ 2.000,00" },
        { description: "Netflix", numericAmount: 55.9, type: "debit", account: "Nubank", category: "Entertainment", amount: "- R$ 55,90" }
    ];
    const alerts = [
        { title: "Dup", risk: "High", account: "Nubank", period: "Today", details: { status: "New", rule: "Duplicate transaction" } },
        { title: "Burst", risk: "Medium", account: "Itaú", period: "Yesterday", details: { status: "Resolved", rule: "High frequency burst" } },
        { title: "Old", risk: "Low", account: "Itaú", period: "Last 7 days", details: { status: "Dismissed", rule: "Channel verification" } }
    ];

    const accStats = calculateAccountStats(accounts, alerts);
    assert.equal(accStats.accountsMonitored, 2);
    assert.equal(accStats.activeAlerts, 1);

    const txStats = calculateTransactionStats(transactions, accounts);
    assert.equal(txStats.totalTransactions, 2);

    const alertStats = calculateAlertStats(alerts);
    assert.deepEqual(alertStats, { total: 3, newCount: 1, resolved: 1, dismissed: 1 });

    assert.equal(filterTransactions(transactions, "netflix").length, 1);
    assert.equal(filterAlerts(alerts, { risk: "High" }).length, 1);
    assert.equal(filterAlerts(alerts, { status: "Resolved", query: "burst" }).length, 1);
});
