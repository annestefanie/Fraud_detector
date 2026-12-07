"""Zero-dependency OOXML (.xlsx) generator for the Fraud Detector Project Kit."""

from pathlib import Path
from xml.sax.saxutils import escape
import zipfile


def col_letter(index: int) -> str:
    """Convert 1-based column index to Excel column letters (1 -> A, 27 -> AA)."""
    letters = []
    while index > 0:
        index, rem = divmod(index - 1, 26)
        letters.append(chr(65 + rem))
    return "".join(reversed(letters))


def build_sheet_xml(rows: list[list[object]], col_widths: list[int] | None = None) -> str:
    """Build valid worksheet XML with header styling (row 1) and typed cells."""
    lines = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
    ]

    if col_widths:
        lines.append("<cols>")
        for idx, width in enumerate(col_widths, start=1):
            lines.append(f'<col min="{idx}" max="{idx}" width="{width}" customWidth="1"/>')
        lines.append("</cols>")

    lines.append("<sheetData>")
    for r_idx, row in enumerate(rows, start=1):
        style_id = "1" if r_idx == 1 else "2"
        lines.append(f'<row r="{r_idx}">')
        for c_idx, val in enumerate(row, start=1):
            ref = f"{col_letter(c_idx)}{r_idx}"
            if isinstance(val, (int, float)) and not isinstance(val, bool) and r_idx > 1:
                lines.append(f'<c r="{ref}" s="{style_id}"><v>{val}</v></c>')
            else:
                text = escape(str(val if val is not None else ""))
                lines.append(
                    f'<c r="{ref}" t="inlineStr" s="{style_id}"><is><t>{text}</t></is></c>'
                )
        lines.append("</row>")
    lines.append("</sheetData></worksheet>")
    return "".join(lines)


def get_kit_sheets() -> dict[str, tuple[list[list[object]], list[int]]]:
    """Return all sheets (rows and column widths) for the Kit de Artefatos."""
    return {
        "A01_TAP_Escopo": (
            [
                ["Campo", "Detalhamento (Fraud Detector - CEUB 2026/2)"],
                ["Projeto", "Fraud Detector — Sistema Web de Monitoramento de Transações e Alertas"],
                ["Opção / Disciplina", "Opção B (Projeto Pessoal) · Engenharia de Software · Turma B · Prof. Uender Amaral"],
                ["Integrantes", "Anne Stefanie Fernandes da Cruz; Beatriz Amaral Carneiro"],
                ["Objetivo Geral", "Demonstrar a jornada completa U1-U7 entregando MVP web acessível com motor heurístico de fraude."],
                ["Escopo Incluído", "5 páginas HTML/CSS/JS, storage local, 4 regras de fraude, WCAG, testes CI, A01-A12, Release e Fichas 1-10."],
                ["Fora de Escopo", "Integração bancária real (Open Finance), backend em nuvem e exportação PDF."],
                ["Orçamento Simulado", "112 horas acadêmicas = R$ 8.960,00 (base R$ 80,00/h)"],
                ["Critérios de Aceite", "100% testes passando no CI; 0 bugs críticos abertos; rastreabilidade completa U1-U7."],
            ],
            [26, 92],
        ),
        "A03_EAP": (
            [
                ["Código EAP", "Pacote de Trabalho", "Responsável", "Entregável Verificável", "Status"],
                ["1.1", "Iniciação e Planejamento", "Beatriz Carneiro", "TAP, Escopo, EAP, Cronograma CPM, RACI, Riscos", "Concluído"],
                ["1.2", "Processo, Requisitos e Projeto", "Anne Cruz / Beatriz", "BPMN 2.0 (.bpmn), MoSCoW, Rastreabilidade, DER, UML, ADRs", "Concluído"],
                ["1.3", "Implementação do MVP", "Anne Cruz / Beatriz", "UI 5 páginas, Dark/Light, Acessibilidade, fraudEngine.js, storage.js", "Concluído"],
                ["1.4", "Qualidade, Testes e Issues", "Beatriz Carneiro", "Suíte pytest + node:test, GitHub Actions CI, Bug Reports", "Concluído"],
                ["1.5", "Sustentação e Encerramento", "Anne Cruz / Beatriz", "Release v1.0.0, CHANGELOG, Handover, Aceite, Lições, Fichas 1-10", "Concluído"],
            ],
            [14, 34, 24, 56, 14],
        ),
        "A04_Cronograma_CPM": (
            [
                ["ID", "Atividade", "Predecessora", "Duração (d)", "ES", "EF", "LS", "LF", "Folga", "Caminho Crítico"],
                ["T1", "Concepção, TAP e Escopo (U1)", "-", 5, 0, 5, 0, 5, 0, "Sim"],
                ["T2", "Modelagem BPMN e Método (U2)", "T1", 5, 5, 10, 5, 10, 0, "Sim"],
                ["T3", "Requisitos, MoSCoW e Rastreabilidade (U3)", "T2", 6, 10, 16, 10, 16, 0, "Sim"],
                ["T4", "Arquitetura, DER, UML e ADRs (U4)", "T3", 6, 16, 22, 16, 22, 0, "Sim"],
                ["T5", "Estrutura HTML/CSS e Responsividade", "T3", 10, 16, 26, 20, 30, 4, "Não"],
                ["T6", "Acessibilidade WCAG e Componentes UI", "T4", 8, 22, 30, 22, 30, 0, "Sim"],
                ["T7", "Motor fraudEngine.js, storage.js e MVP", "T5, T6", 8, 30, 38, 30, 38, 0, "Sim"],
                ["T8", "Suíte de Testes, CI e Correção de Bugs", "T7", 5, 38, 43, 38, 43, 0, "Sim"],
                ["T9", "Release v1.0.0, Handover, Fichas e Defesa", "T8", 5, 43, 48, 43, 48, 0, "Sim"],
            ],
            [8, 42, 14, 13, 6, 6, 6, 6, 8, 16],
        ),
        "A05_RACI": (
            [
                ["Entregável / Pacote", "Anne Cruz", "Beatriz Carneiro", "Prof. Uender Amaral"],
                ["Plano de Gerenciamento (A01-A12) e Kit XLSX", "C", "R/A", "I"],
                ["BPMN, Requisitos MoSCoW e Diagramas UML", "R", "R/A", "C"],
                ["Interface HTML/CSS, Dark Mode e Acessibilidade", "R/A", "C", "I"],
                ["Motor Heurístico fraudEngine.js e storage.js", "C", "R/A", "I"],
                ["Suíte de Testes, Pipeline CI e Registro de Defeitos", "C", "R/A", "I"],
                ["Release v1.0.0, Handover e Fichas 1-10", "R", "R/A", "I"],
                ["Avaliação das Iterações e Defesa Final", "C", "C", "A"],
            ],
            [48, 16, 18, 22],
        ),
        "A07_Riscos": (
            [
                ["ID", "Descrição do Risco", "Prob", "Imp", "Sev", "Estratégia", "Mitigação", "Responsável", "Indicador-Gatilho"],
                ["R-01", "Quebra de caminhos relativos entre index e pages/", 4, 3, 12, "Mitigar", "Prefixo dinâmico em header.js + teste automatizado de links", "Anne Cruz", "404 no DevTools ou falha no teste HTML"],
                ["R-02", "Formulários estáticos sem persistência ou regras reais", 4, 5, 20, "Mitigar", "Implementar storage.js + fraudEngine.js com evento reativo", "Beatriz Carneiro", "Issue aberta de formulário sem ação"],
                ["R-03", "Divergência entre Kanban, código e docs de gestão", 3, 4, 12, "Prevenir", "Atualizar quadro e XLSX a cada marco de commit/PR", "Beatriz Carneiro", ">3 commits sem atualizar Kanban"],
                ["R-04", "Quebra de responsividade em telas móveis <= 560px", 3, 3, 9, "Mitigar", "Media queries e revisão visual em viewport 360px", "Anne Cruz", "Overflow horizontal detectado"],
                ["R-05", "Ambiente terceiro sem Node/pytest para testes", 3, 4, 12, "Mitigar", "Testes Python stdlib unittest compatíveis com pytest + CI", "Beatriz Carneiro", "Erro command not found em setup limpo"],
            ],
            [8, 44, 7, 7, 7, 12, 46, 18, 36],
        ),
        "A10_Burndown_EVM": (
            [
                ["Marco / Iteração", "SP Rest. Plan.", "SP Rest. Real", "VP (R$)", "VA (R$)", "CR (R$)", "IDP (VA/VP)", "IDC (VA/CR)"],
                ["Início (19/10/2026)", 42, 42, 0, 0, 0, 1.0, 1.0],
                ["Iteração 1 (08/11/2026)", 30, 30, 2560, 2560, 2480, 1.0, 1.03],
                ["Iteração 2 (02/12/2026)", 12, 14, 6400, 6160, 6320, 0.96, 0.97],
                ["Iteração 3 (06/12/2026)", 0, 0, 8960, 8960, 8800, 1.0, 1.02],
            ],
            [24, 15, 15, 12, 12, 12, 13, 13],
        ),
        "A11_Kanban": (
            [
                ["ID", "Item / Tarefa", "Coluna Kanban", "Iteração", "Responsável", "Evidência (Commit / Arquivo)"],
                ["EPIC-01", "Jornada U1-U7, BPMN 2.0, MoSCoW e Matriz", "Done", "Iteração 1", "Anne / Beatriz", "docs/01-* e docs/02-*"],
                ["EPIC-02", "Arquitetura, DER, UML, ADRs 001-005", "Done", "Iteração 1", "Anne / Beatriz", "docs/03-arquitetura-projeto/"],
                ["US-01", "Modo Claro/Escuro e Acessibilidade WCAG", "Done", "Iteração 2", "Anne Cruz", "50e694e, 1c9737f"],
                ["US-07/08", "Landing Page How to Use e Modal Login", "Done", "Iteração 2", "Anne Cruz", "21189ee, 9df04b4"],
                ["US-02", "Cadastro/Listagem de Contas + storage.js", "Done", "Iteração 3", "Beatriz Carneiro", "js/pages/accounts.js, #BUG-01"],
                ["US-03/04", "Transações + Motor fraudEngine.js (4 regras)", "Done", "Iteração 3", "Beatriz Carneiro", "js/services/fraudEngine.js, #BUG-02/03"],
                ["US-05/06", "Busca, Filtros e Decisão de Alertas", "Done", "Iteração 3", "Beatriz Carneiro", "js/pages/alerts.js, #BUG-04"],
                ["QA-01", "Suíte pytest + node:test, CI e Bug Log", "Done", "Iteração 3", "Beatriz Carneiro", ".github/workflows/ci.yml, tests/"],
                ["US-09", "Exportação PDF/CSV e Open Finance", "Backlog (Won't)", "Futuro", "-", "Backlog Ciclo 3+"],
            ],
            [12, 42, 18, 14, 18, 36],
        ),
        "Backlog_MoSCoW": (
            [
                ["ID", "História de Usuário / Requisito", "MoSCoW", "Story Points", "Iteração", "Status"],
                ["US-01", "Alternar tema claro/escuro e preferências de acessibilidade WCAG + voz", "Must", 5, "Iteração 2", "Done"],
                ["US-02", "Cadastrar contas bancárias com máscara e visualizar detalhes no InfoCard", "Must", 5, "Iteração 2-3", "Done"],
                ["US-03", "Lançar transações e atualizar saldo da conta automaticamente", "Must", 8, "Iteração 2-3", "Done"],
                ["US-04", "Detectar fraudes automaticamente (valor, duplicidade, rajada, desvio)", "Must", 8, "Iteração 3", "Done"],
                ["US-05", "Filtrar alertas por Status/Risk/Rule/Period e alterar status no InfoCard", "Must", 8, "Iteração 3", "Done"],
                ["US-06", "Buscar transações e navegar com paginação dinâmica", "Should", 3, "Iteração 2-3", "Done"],
                ["US-07", "Abrir modal de Login/Cadastro e alternar Sign In / Sign Up", "Should", 3, "Iteração 2", "Done"],
                ["US-08", "Visualizar seção explicativa How to use em 4 passos na Home", "Could", 2, "Iteração 2", "Done"],
                ["US-09", "Exportar relatórios CSV/PDF e conectar Open Finance real", "Won't", 13, "Futuro", "Won't Have"],
            ],
            [10, 66, 12, 14, 14, 12],
        ),
        "Rastreabilidade": (
            [
                ["Requisito", "História", "Atividade BPMN", "Módulo / Código", "Teste Automatizado"],
                ["RF-01", "US-07", "Autenticar usuário", "js/pages/login.js", "test_all_html_pages_exist_and_are_valid"],
                ["RF-02", "US-02", "Cadastrar e persistir conta", "js/pages/accounts.js, storage.js", "generateMaskedAccountNumber / storage test"],
                ["RF-04", "US-03", "Registrar transação e atualizar saldo", "js/main.js, storage.js", "formatSignedAmount / storage test"],
                ["RF-05", "US-04", "Avaliar regras heurísticas", "js/services/fraudEngine.js", "evaluateTransactionFraud (4 regras)"],
                ["RF-07", "US-05", "Filtrar e atualizar status de alerta", "js/pages/alerts.js, filters.js, infoCard.js", "filterAlerts / updateAlertStatus"],
                ["RF-10", "US-01", "Acessibilidade e leitura por voz", "pages/accessibility.html, accessibility.js", "test_accessibility_page_controls_have_labels"],
            ],
            [12, 10, 34, 38, 42],
        ),
    }


def generate_xlsx(output_path: Path) -> Path:
    """Generate a valid multi-sheet OOXML .xlsx workbook at output_path."""
    sheets = get_kit_sheets()
    output_path.parent.mkdir(parents=True, exist_ok=True)

    content_types = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
        '<Default Extension="xml" ContentType="application/xml"/>',
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
    ]
    workbook_sheets = []
    wb_rels = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
    ]

    sheet_names = list(sheets.keys())
    for idx, name in enumerate(sheet_names, start=1):
        content_types.append(
            f'<Override PartName="/xl/worksheets/sheet{idx}.xml" '
            'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
        )
        workbook_sheets.append(
            f'<sheet name="{escape(name)}" sheetId="{idx}" r:id="rId{idx}"/>'
        )
        wb_rels.append(
            f'<Relationship Id="rId{idx}" '
            'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" '
            f'Target="worksheets/sheet{idx}.xml"/>'
        )

    styles_rid = len(sheet_names) + 1
    wb_rels.append(
        f'<Relationship Id="rId{styles_rid}" '
        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" '
        'Target="styles.xml"/>'
    )
    wb_rels.append("</Relationships>")
    content_types.append("</Types>")

    workbook_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        f'<sheets>{"".join(workbook_sheets)}</sheets>'
        "</workbook>"
    )

    root_rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" '
        'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" '
        'Target="xl/workbook.xml"/>'
        "</Relationships>"
    )

    styles_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<fonts count="2">'
        '<font><sz val="11"/><name val="Calibri"/></font>'
        '<font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font>'
        '</fonts>'
        '<fills count="3">'
        '<fill><patternFill patternType="none"/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="FF2E1A47"/></patternFill></fill>'
        '</fills>'
        '<borders count="2">'
        '<border><left/><right/><top/><bottom/><diagonal/></border>'
        '<border>'
        '<left style="thin"><color rgb="FFD0C7E2"/></left>'
        '<right style="thin"><color rgb="FFD0C7E2"/></right>'
        '<top style="thin"><color rgb="FFD0C7E2"/></top>'
        '<bottom style="thin"><color rgb="FFD0C7E2"/></bottom>'
        '</border>'
        '</borders>'
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="3">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1"/>'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>'
        '</cellXfs>'
        '</styleSheet>'
    )

    with zipfile.ZipFile(output_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", "".join(content_types))
        zf.writestr("_rels/.rels", root_rels)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", "".join(wb_rels))
        zf.writestr("xl/styles.xml", styles_xml)
        for idx, name in enumerate(sheet_names, start=1):
            rows, widths = sheets[name]
            zf.writestr(f"xl/worksheets/sheet{idx}.xml", build_sheet_xml(rows, widths))

    return output_path


if __name__ == "__main__":
    target = Path(__file__).resolve().parent.parent / "docs" / "06-gerenciamento" / "Kit_Artefatos_Fraud_Detector.xlsx"
    generated = generate_xlsx(target)
    print(f"Generated {generated}")
