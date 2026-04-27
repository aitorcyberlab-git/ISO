import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
  ShadingType,
  TableLayoutType,
  VerticalAlign,
  Header,
  Footer,
} from "docx";
import { saveAs } from "file-saver";

const COLORS = {
  primary: "1E3A5F",
  primaryLight: "2563EB",
  accent: "3B82F6",
  success: "16A34A",
  warning: "D97706",
  danger: "DC2626",
  dark: "1E293B",
  medium: "64748B",
  light: "F1F5F9",
  white: "FFFFFF",
  border: "CBD5E1",
  headerBg: "0F172A",
  rowAlt: "F8FAFC",
};

function createCell(
  content: (Paragraph | Table)[],
  options: {
    shading?: string;
    width?: number;
    columnSpan?: number;
    verticalAlign?: (typeof VerticalAlign)[keyof typeof VerticalAlign];
    borders?: boolean;
  } = {}
): TableCell {
  const { shading, width, columnSpan, verticalAlign = VerticalAlign.CENTER, borders = true } = options;
  const borderStyle = borders
    ? {
        top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
        bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
        left: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
        right: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
      }
    : {
        top: { style: BorderStyle.NONE, size: 0, color: COLORS.white },
        bottom: { style: BorderStyle.NONE, size: 0, color: COLORS.white },
        left: { style: BorderStyle.NONE, size: 0, color: COLORS.white },
        right: { style: BorderStyle.NONE, size: 0, color: COLORS.white },
      };

  return new TableCell({
    children: content,
    shading: shading ? { type: ShadingType.SOLID, color: shading, fill: shading } : undefined,
    verticalAlign,
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    columnSpan,
    borders: borderStyle,
  });
}

function textRun(
  text: string,
  opts: { bold?: boolean; italic?: boolean; color?: string; size?: number; underline?: boolean } = {}
): TextRun {
  return new TextRun({
    text,
    bold: opts.bold,
    italics: opts.italic,
    color: opts.color || COLORS.dark,
    size: opts.size || 20,
    font: "Calibri",
    underline: opts.underline ? {} : undefined,
  });
}

function para(
  runs: TextRun[],
  opts: {
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
    spacing?: { before?: number; after?: number };
    indent?: { left?: number };
    bullet?: boolean;
  } = {}
): Paragraph {
  return new Paragraph({
    children: runs,
    alignment: opts.alignment || AlignmentType.LEFT,
    spacing: opts.spacing || { before: 40, after: 40 },
    indent: opts.indent,
  });
}

/** Parse inline formatting: **bold** and *italic* */
function parseInlineFormatting(text: string, baseSize: number = 20, baseColor: string = COLORS.dark): TextRun[] {
  const runs: TextRun[] = [];
  // Match **bold** and *italic* patterns
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);

  for (const part of parts) {
    if (part.startsWith("**") && part.endsWith("**")) {
      runs.push(textRun(part.slice(2, -2), { bold: true, size: baseSize, color: baseColor }));
    } else if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
      runs.push(textRun(part.slice(1, -1), { italic: true, size: baseSize, color: baseColor }));
    } else if (part) {
      runs.push(textRun(part, { size: baseSize, color: baseColor }));
    }
  }

  return runs;
}

/** Parse markdown content into docx paragraphs */
function parseMarkdownToDocx(content: string): (Paragraph | Table)[] {
  const lines = content.split("\n");
  const elements: (Paragraph | Table)[] = [];
  let tableRows: string[][] = [];
  let inTable = false;

  const flushTable = () => {
    if (tableRows.length === 0) return;

    // First row is header, skip separator rows
    const header = tableRows[0];
    const body = tableRows.slice(1).filter(
      (row) => !row.every((cell) => /^[-:]+$/.test(cell.trim()))
    );

    const colCount = header.length;
    const colWidth = Math.floor(10000 / colCount);

    const headerRow = new TableRow({
      tableHeader: true,
      children: header.map((cell) =>
        createCell(
          [
            para(
              [textRun(cell.trim(), { bold: true, color: COLORS.white, size: 18 })],
              { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } }
            ),
          ],
          { shading: COLORS.primary, width: colWidth }
        )
      ),
    });

    const dataRows = body.map((row, ri) => {
      const isAlt = ri % 2 === 1;
      return new TableRow({
        children: row.map((cell, ci) =>
          createCell(
            [
              para(
                parseInlineFormatting(cell.trim(), 18, COLORS.dark),
                { spacing: { before: 50, after: 50 } }
              ),
            ],
            { shading: isAlt ? COLORS.rowAlt : undefined, width: colWidth }
          )
        ),
      });
    });

    elements.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        layout: TableLayoutType.FIXED,
        rows: [headerRow, ...dataRows],
      })
    );

    // Add spacing after table
    elements.push(para([], { spacing: { before: 80, after: 80 } }));

    tableRows = [];
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table detection
    if (line.startsWith("|") && line.includes("|")) {
      const cells = line
        .split("|")
        .slice(1, -1)
        .map((c) => c.trim());
      if (cells.length > 0) {
        inTable = true;
        tableRows.push(cells);
        continue;
      }
    } else if (inTable) {
      flushTable();
    }

    // Heading 1
    if (line.startsWith("# ")) {
      const text = line.replace("# ", "");
      elements.push(
        new Paragraph({
          spacing: { before: 300, after: 160 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 3, color: COLORS.primaryLight, space: 6 },
          },
          children: [
            textRun(text, { bold: true, size: 32, color: COLORS.primary }),
          ],
        })
      );
    }
    // Heading 2
    else if (line.startsWith("## ")) {
      const text = line.replace("## ", "");
      elements.push(
        new Paragraph({
          spacing: { before: 280, after: 120 },
          border: {
            bottom: { style: BorderStyle.SINGLE, size: 2, color: COLORS.accent, space: 4 },
          },
          children: [
            textRun(text, { bold: true, size: 26, color: COLORS.primaryLight }),
          ],
        })
      );
    }
    // Heading 3
    else if (line.startsWith("### ")) {
      const text = line.replace("### ", "");
      elements.push(
        new Paragraph({
          spacing: { before: 220, after: 80 },
          children: [
            textRun(text, { bold: true, size: 22, color: COLORS.primary }),
          ],
        })
      );
    }
    // Bold list item: - **Label:** value
    else if (line.startsWith("- **")) {
      const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
      if (match) {
        elements.push(
          new Paragraph({
            spacing: { before: 40, after: 40 },
            indent: { left: 400 },
            children: [
              textRun("•  ", { color: COLORS.accent, size: 20 }),
              textRun(match[1] + ": ", { bold: true, size: 20, color: COLORS.primary }),
              ...parseInlineFormatting(match[2], 20, COLORS.dark),
            ],
          })
        );
      }
    }
    // Regular list item
    else if (line.startsWith("- ")) {
      const text = line.replace("- ", "");
      elements.push(
        new Paragraph({
          spacing: { before: 30, after: 30 },
          indent: { left: 400 },
          children: [
            textRun("•  ", { color: COLORS.accent, size: 20 }),
            ...parseInlineFormatting(text, 20, COLORS.dark),
          ],
        })
      );
    }
    // Numbered list
    else if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^(\d+)\.\s(.*)/);
      if (match) {
        elements.push(
          new Paragraph({
            spacing: { before: 30, after: 30 },
            indent: { left: 400 },
            children: [
              textRun(match[1] + ".  ", { bold: true, color: COLORS.accent, size: 20 }),
              ...parseInlineFormatting(match[2], 20, COLORS.dark),
            ],
          })
        );
      }
    }
    // Full bold line
    else if (line.startsWith("**") && line.endsWith("**")) {
      const text = line.replace(/\*\*/g, "");
      elements.push(
        para([textRun(text, { bold: true, size: 20, color: COLORS.primary })], {
          spacing: { before: 80, after: 40 },
        })
      );
    }
    // Full italic line
    else if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) {
      const text = line.replace(/\*/g, "");
      elements.push(
        para([textRun(text, { italic: true, size: 18, color: COLORS.medium })], {
          spacing: { before: 40, after: 40 },
        })
      );
    }
    // Bold start line
    else if (line.startsWith("**")) {
      const runs = parseInlineFormatting(line, 20, COLORS.dark);
      elements.push(para(runs, { spacing: { before: 60, after: 40 } }));
    }
    // Empty line
    else if (line.trim() === "") {
      elements.push(para([], { spacing: { before: 40, after: 40 } }));
    }
    // Regular paragraph
    else {
      const runs = parseInlineFormatting(line, 20, COLORS.dark);
      elements.push(para(runs, { spacing: { before: 40, after: 40 } }));
    }
  }

  // Flush remaining table
  if (inTable) {
    flushTable();
  }

  return elements;
}

export async function generateDocumentWordReport(
  title: string,
  clause: string,
  description: string,
  content: string,
  mandatory: boolean
): Promise<void> {
  const today = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const sections: (Paragraph | Table)[] = [];

  // ─── COVER PAGE ───

  // Top spacing
  sections.push(para([], { spacing: { before: 800, after: 200 } }));

  // ISO badge
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 100 },
      children: [
        textRun("ISO/IEC 27001:2022", { bold: true, size: 24, color: COLORS.primaryLight }),
      ],
    })
  );

  // Blue accent bar with title
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.primaryLight, space: 8 },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.primaryLight, space: 8 },
      },
      children: [
        textRun(title.toUpperCase(), { bold: true, size: 44, color: COLORS.primary }),
      ],
    })
  );

  // Clause
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 60 },
      children: [
        textRun("Cláusula ", { size: 22, color: COLORS.medium }),
        textRun(clause, { bold: true, size: 22, color: COLORS.primaryLight }),
      ],
    })
  );

  // Mandatory/Recommended badge
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 60, after: 60 },
      children: [
        textRun(mandatory ? "● DOCUMENTO OBLIGATORIO" : "○ DOCUMENTO RECOMENDADO", {
          bold: true,
          size: 20,
          color: mandatory ? COLORS.danger : COLORS.medium,
        }),
      ],
    })
  );

  // Description
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 200 },
      children: [
        textRun(description, { italic: true, size: 20, color: COLORS.medium }),
      ],
    })
  );

  // Info table on cover
  const infoTable = new Table({
    width: { size: 60, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({
        children: [
          createCell(
            [para([textRun("Fecha de generación", { bold: true, size: 18, color: COLORS.white })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.primary, width: 4000 }
          ),
          createCell(
            [para([textRun(today, { size: 18, color: COLORS.dark })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.light, width: 4000 }
          ),
        ],
      }),
      new TableRow({
        children: [
          createCell(
            [para([textRun("Norma de referencia", { bold: true, size: 18, color: COLORS.white })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.primary }
          ),
          createCell(
            [para([textRun("ISO/IEC 27001:2022", { size: 18, color: COLORS.dark })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.light }
          ),
        ],
      }),
      new TableRow({
        children: [
          createCell(
            [para([textRun("Cláusula", { bold: true, size: 18, color: COLORS.white })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.primary }
          ),
          createCell(
            [para([textRun(clause, { size: 18, color: COLORS.dark })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.light }
          ),
        ],
      }),
      new TableRow({
        children: [
          createCell(
            [para([textRun("Tipo", { bold: true, size: 18, color: COLORS.white })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.primary }
          ),
          createCell(
            [para([textRun(mandatory ? "Obligatorio" : "Recomendado", { bold: true, size: 18, color: mandatory ? COLORS.danger : COLORS.accent })], { alignment: AlignmentType.CENTER, spacing: { before: 60, after: 60 } })],
            { shading: COLORS.light }
          ),
        ],
      }),
    ],
  });

  // Center the table by wrapping in a paragraph-like structure
  sections.push(para([], { spacing: { before: 100, after: 40 } }));
  sections.push(infoTable);

  // Confidentiality notice
  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 400, after: 200 },
      children: [
        textRun("CONFIDENCIAL", {
          bold: true,
          size: 18,
          color: COLORS.danger,
        }),
        textRun(" — Este documento contiene información confidencial del Sistema de Gestión de Seguridad de la Información.", {
          italic: true,
          size: 16,
          color: COLORS.medium,
        }),
      ],
    })
  );

  // Page break after cover
  sections.push(
    new Paragraph({
      children: [new (await import("docx")).PageBreak()],
    })
  );

  // ─── DOCUMENT CONTENT ───
  const contentElements = parseMarkdownToDocx(content);
  sections.push(...contentElements);

  // ─── FOOTER NOTE ───
  sections.push(
    new Paragraph({
      spacing: { before: 600, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 2, color: COLORS.border, space: 8 },
      },
      alignment: AlignmentType.CENTER,
      children: [
        textRun(`Documento generado automáticamente el ${today}`, {
          size: 16,
          color: COLORS.medium,
          italic: true,
        }),
      ],
    })
  );

  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        textRun("Sistema de Gestión de Seguridad de la Información — ISO/IEC 27001:2022", {
          size: 16,
          color: COLORS.medium,
        }),
      ],
    })
  );

  // ─── CREATE DOCUMENT ───
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: "Calibri",
            size: 20,
            color: COLORS.dark,
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1000,
              right: 1200,
              bottom: 1000,
              left: 1200,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: {
                  bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border, space: 4 },
                },
                children: [
                  textRun(`${title} — Cláusula ${clause}`, {
                    size: 16,
                    color: COLORS.medium,
                    italic: true,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                border: {
                  top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border, space: 4 },
                },
                children: [
                  textRun("Confidencial — ISO 27001:2022 — ", {
                    size: 14,
                    color: COLORS.medium,
                    italic: true,
                  }),
                  textRun(today, { size: 14, color: COLORS.medium }),
                ],
              }),
            ],
          }),
        },
        children: sections as Paragraph[],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const fileName = `${title.replace(/\s+/g, "_")}_ISO27001.docx`;
  saveAs(blob, fileName);
}