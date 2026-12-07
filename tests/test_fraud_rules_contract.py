import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FRAUD_ENGINE = ROOT / "js" / "services" / "fraudEngine.js"
STORAGE_SERVICE = ROOT / "js" / "services" / "storage.js"


class TestFraudEngineContract(unittest.TestCase):
    def setUp(self):
        self.engine_src = FRAUD_ENGINE.read_text(encoding="utf-8")
        self.storage_src = STORAGE_SERVICE.read_text(encoding="utf-8")

    def test_required_exports_exist_in_fraud_engine(self):
        expected_exports = [
            "HIGH_AMOUNT_THRESHOLD",
            "MEDIUM_AMOUNT_THRESHOLD",
            "BURST_COUNT_THRESHOLD",
            "SPENDING_DEVIATION_FACTOR",
            "formatBRL",
            "formatSignedAmount",
            "generateMaskedAccountNumber",
            "evaluateTransactionFraud",
            "calculateAccountStats",
            "calculateTransactionStats",
            "calculateAlertStats",
            "filterTransactions",
            "filterAlerts",
        ]
        for symbol in expected_exports:
            self.assertRegex(
                self.engine_src,
                rf"export\s+(?:const|function)\s+{re.escape(symbol)}\b",
                f"Missing export '{symbol}' in fraudEngine.js",
            )

    def test_all_four_detection_rules_are_implemented(self):
        expected_rules = [
            "Amount above limit",
            "Duplicate transaction",
            "High frequency burst",
            "Spending pattern deviation",
        ]
        for rule in expected_rules:
            self.assertIn(rule, self.engine_src, f"Missing fraud rule '{rule}'")

    def test_storage_service_exports_and_persists_state(self):
        expected_exports = [
            "getAccounts",
            "getTransactions",
            "getAlerts",
            "addAccount",
            "addTransaction",
            "updateAlertStatus",
        ]
        for symbol in expected_exports:
            self.assertRegex(
                self.storage_src,
                rf"export\s+function\s+{re.escape(symbol)}\b",
                f"Missing export '{symbol}' in storage.js",
            )
        self.assertIn("localStorage.setItem", self.storage_src)
        self.assertIn("fraud-detector:data-updated", self.storage_src)


if __name__ == "__main__":
    unittest.main()
