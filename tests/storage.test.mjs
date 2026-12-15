import test from "node:test";
import assert from "node:assert/strict";

class MemoryStorage {
    constructor() {
        this.values = new Map();
    }

    getItem(key) {
        return this.values.has(key) ? this.values.get(key) : null;
    }

    setItem(key, value) {
        this.values.set(key, String(value));
    }

    clear() {
        this.values.clear();
    }
}

globalThis.localStorage = new MemoryStorage();
globalThis.CustomEvent = class CustomEvent {
    constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
    }
};
globalThis.window = {
    dispatchEvent() {}
};

const storage = await import("../js/services/storage.js");

function seedStorage({ accounts, transactions, alerts }) {
    localStorage.setItem("fraud-detector-accounts-v1", JSON.stringify(accounts));
    localStorage.setItem("fraud-detector-transactions-v1", JSON.stringify(transactions));
    localStorage.setItem("fraud-detector-alerts-v1", JSON.stringify(alerts));
}

test("removeTransaction restores the account balance and removes related alerts", () => {
    seedStorage({
        accounts: [{
            id: "ACC-1",
            bank: "Test Bank",
            numericBalance: 70,
            balance: "R$ 70,00",
            details: { transactions: 1, alerts: 1 }
        }],
        transactions: [{
            id: "TXN-1",
            accountId: "ACC-1",
            account: "Test Bank",
            numericAmount: 30,
            type: "debit",
            balanceBefore: 100,
            balanceAfter: 70
        }],
        alerts: [{
            id: "ALT-1",
            account: "Test Bank",
            details: { transactionId: "TXN-1", accountId: "ACC-1" }
        }]
    });

    const removed = storage.removeTransaction("TXN-1");
    const accounts = storage.getAccounts();
    const transactions = storage.getTransactions();
    const alerts = storage.getAlerts();

    assert.equal(removed.id, "TXN-1");
    assert.equal(accounts[0].numericBalance, 100);
    assert.equal(accounts[0].details.transactions, 0);
    assert.equal(accounts[0].details.alerts, 0);
    assert.deepEqual(transactions, []);
    assert.deepEqual(alerts, []);
});

test("removeAccount cascades to linked transactions and alerts", () => {
    seedStorage({
        accounts: [
            { id: "ACC-1", bank: "Test Bank", numericBalance: 100 },
            { id: "ACC-2", bank: "Other Bank", numericBalance: 50 }
        ],
        transactions: [
            { id: "TXN-1", accountId: "ACC-1", account: "Test Bank" },
            { id: "TXN-2", accountId: "ACC-2", account: "Other Bank" }
        ],
        alerts: [
            { id: "ALT-1", account: "Test Bank", details: { accountId: "ACC-1", transactionId: "TXN-1" } },
            { id: "ALT-2", account: "Other Bank", details: { accountId: "ACC-2", transactionId: "TXN-2" } }
        ]
    });

    const removed = storage.removeAccount("ACC-1");

    assert.equal(removed.id, "ACC-1");
    assert.deepEqual(storage.getAccounts().map((account) => account.id), ["ACC-2"]);
    assert.deepEqual(storage.getTransactions().map((transaction) => transaction.id), ["TXN-2"]);
    assert.deepEqual(storage.getAlerts().map((alert) => alert.id), ["ALT-2"]);
});
