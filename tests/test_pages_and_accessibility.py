import json
import re
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


class HtmlAuditParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.html_lang = None
        self.has_viewport = False
        self.has_title = False
        self.in_title = False
        self.title_text = ""
        self.tags = set()
        self.ids = set()
        self.scripts = []
        self.stylesheets = []
        self.labels_for = set()
        self.input_ids = set()

    def handle_starttag(self, tag, attrs):
        attr_map = dict(attrs)
        self.tags.add(tag)
        if "id" in attr_map:
            self.ids.add(attr_map["id"])
        if tag == "html":
            self.html_lang = attr_map.get("lang")
        if tag == "meta" and attr_map.get("name") == "viewport":
            self.has_viewport = True
        if tag == "title":
            self.in_title = True
        if tag == "script" and "src" in attr_map:
            self.scripts.append(attr_map["src"])
        if tag == "link" and attr_map.get("rel") == "stylesheet" and "href" in attr_map:
            self.stylesheets.append(attr_map["href"])
        if tag == "label" and "for" in attr_map:
            self.labels_for.add(attr_map["for"])
        if tag in {"input", "select", "textarea"} and "id" in attr_map:
            self.input_ids.add(attr_map["id"])

    def handle_data(self, data):
        if self.in_title:
            self.title_text += data

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
            self.has_title = bool(self.title_text.strip())


class TestPagesAndAccessibility(unittest.TestCase):
    HTML_FILES = [
        ROOT / "index.html",
        ROOT / "pages" / "accounts.html",
        ROOT / "pages" / "transactions.html",
        ROOT / "pages" / "alerts.html",
        ROOT / "pages" / "accessibility.html",
        ROOT / "pages" / "forgot-password.html",
    ]

    def test_all_html_pages_exist_and_are_valid(self):
        for html_file in self.HTML_FILES:
            self.assertTrue(html_file.exists(), f"Missing HTML file: {html_file}")
            parser = HtmlAuditParser()
            parser.feed(html_file.read_text(encoding="utf-8"))
            self.assertTrue(parser.html_lang, f"Missing <html lang> in {html_file.name}")
            self.assertTrue(parser.has_viewport, f"Missing viewport meta in {html_file.name}")
            self.assertTrue(parser.has_title, f"Missing non-empty <title> in {html_file.name}")
            self.assertIn("main", parser.tags, f"Missing <main> landmark in {html_file.name}")
            self.assertIn("header-container", parser.ids, f"Missing #header-container in {html_file.name}")
            self.assertIn("login-container", parser.ids, f"Missing #login-container in {html_file.name}")

            for css_href in parser.stylesheets:
                if css_href.startswith("http"):
                    continue
                target = (html_file.parent / css_href).resolve()
                self.assertTrue(target.exists(), f"Broken CSS link {css_href} in {html_file.name}")

            for js_src in parser.scripts:
                if js_src.startswith("http"):
                    continue
                target = (html_file.parent / js_src).resolve()
                self.assertTrue(target.exists(), f"Broken JS link {js_src} in {html_file.name}")

    def test_accessibility_page_controls_have_labels(self):
        acc_html = (ROOT / "pages" / "accessibility.html").read_text(encoding="utf-8")
        self.assertIn('data-text-size="normal"', acc_html)
        self.assertIn('data-accessibility="high-contrast"', acc_html)
        self.assertIn('data-accessibility="reduce-motion"', acc_html)
        self.assertIn('id="read-page-btn"', acc_html)
        self.assertIn('aria-live="polite"', acc_html)

    def test_forgot_password_page_has_language_toggle_and_representation_note(self):
        forgot_html = (ROOT / "pages" / "forgot-password.html").read_text(encoding="utf-8")
        self.assertIn('id="language-toggle"', forgot_html)
        self.assertIn('id="forgot-password-form"', forgot_html)
        self.assertIn('Representation only', forgot_html)

    def test_package_json_is_valid_and_complete(self):
        pkg_path = ROOT / "package.json"
        data = json.loads(pkg_path.read_text(encoding="utf-8"))
        self.assertEqual(data.get("name"), "fraud-detector")
        self.assertIn("scripts", data)
        self.assertIn("test", data["scripts"])

    def test_js_module_imports_resolve(self):
        import_re = re.compile(r'import\s+[^;]*?from\s+["\'](\.[^"\']+)["\']')
        for js_file in (ROOT / "js").rglob("*.js"):
            text = js_file.read_text(encoding="utf-8")
            for rel_import in import_re.findall(text):
                resolved = (js_file.parent / rel_import).resolve()
                self.assertTrue(
                    resolved.exists(),
                    f"Broken JS import '{rel_import}' in {js_file.relative_to(ROOT)}",
                )


if __name__ == "__main__":
    unittest.main()
