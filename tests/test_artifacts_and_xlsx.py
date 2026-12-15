import tempfile
import unittest
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path

from tools.generate_kit_xlsx import col_letter, generate_xlsx, get_kit_sheets

ROOT = Path(__file__).resolve().parent.parent


class TestArtifactsAndXlsx(unittest.TestCase):
    def test_col_letter_conversion(self):
        self.assertEqual(col_letter(1), "A")
        self.assertEqual(col_letter(26), "Z")
        self.assertEqual(col_letter(27), "AA")

    def test_bpmn_xml_is_well_formed(self):
        bpmn_path = ROOT / "docs" / "02-processo-e-requisitos" / "fraud-detector-processo.bpmn"
        self.assertTrue(bpmn_path.exists(), "Missing BPMN file")
        tree = ET.parse(bpmn_path)
        root = tree.getroot()
        self.assertTrue(root.tag.endswith("definitions"))

    def test_xlsx_generation_and_structure(self):
        with tempfile.TemporaryDirectory() as tmp:
            out = Path(tmp) / "kit_test.xlsx"
            result = generate_xlsx(out)
            self.assertTrue(result.exists())

            expected_sheets = list(get_kit_sheets().keys())
            with zipfile.ZipFile(result, "r") as zf:
                names = set(zf.namelist())
                self.assertIn("[Content_Types].xml", names)
                self.assertIn("xl/workbook.xml", names)
                self.assertIn("xl/styles.xml", names)
                wb_root = ET.fromstring(zf.read("xl/workbook.xml"))
                wb_sheet_names = [
                    el.attrib["name"]
                    for el in wb_root.iter()
                    if el.tag.endswith("sheet")
                ]
                self.assertEqual(wb_sheet_names, expected_sheets)
                for idx in range(1, len(expected_sheets) + 1):
                    sheet_xml = f"xl/worksheets/sheet{idx}.xml"
                    self.assertIn(sheet_xml, names)
                    ET.fromstring(zf.read(sheet_xml))

    def test_required_project_deliverables_exist(self):
        required_files = [
            "README.md",
            "docs/07-sustentacao-encerramento/CHANGELOG.md",
            ".github/workflows/ci.yml",
            ".github/ISSUE_TEMPLATE/bug_report.md",
            "docs/01-jornada-e-visao/jornada-u1-u7.md",
            "docs/02-processo-e-requisitos/processo-negocio-bpmn.md",
            "docs/02-processo-e-requisitos/fraud-detector-processo.bpmn",
            "docs/02-processo-e-requisitos/modelo-desenvolvimento.md",
            "docs/02-processo-e-requisitos/mapa-requisitos-e-backlog-moscow.md",
            "docs/02-processo-e-requisitos/matriz-rastreabilidade.md",
            "docs/03-arquitetura-projeto/arquitetura-e-prototipo.md",
            "docs/03-arquitetura-projeto/modelo-dados.md",
            "docs/03-arquitetura-projeto/diagramas-uml.md",
            "docs/03-arquitetura-projeto/diagramas-uml.puml",
            "docs/03-arquitetura-projeto/adrs/ADR-001-arquitetura-modular-esm.md",
            "docs/05-qualidade-testes/plano-e-relatorio-testes.md",
            "docs/05-qualidade-testes/registro-defeitos-issues.md",
            "docs/06-gerenciamento/plano-simplificado-a01-a12.md",
            "docs/06-gerenciamento/quadro-kanban.md",
            "docs/06-gerenciamento/Kit_Artefatos_Fraud_Detector.xlsx",
            "docs/07-sustentacao-encerramento/release-notes-v1.0.0.md",
            "docs/07-sustentacao-encerramento/roteiro-retomada-handover.md",
            "docs/07-sustentacao-encerramento/termo-aceite-licoes-aprendidas.md",
            "docs/08-fichas-caderno-dinamicas/fichas-01-a-10.md",
            "docs/08-fichas-caderno-dinamicas/roteiro-apresentacao-e-defesa.md",
        ]
        for rel in required_files:
            self.assertTrue((ROOT / rel).exists(), f"Missing deliverable: {rel}")


if __name__ == "__main__":
    unittest.main()
