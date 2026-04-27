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
import { AuditItemStatus, AuditFinalResult, AuditItemData } from "@/lib/storage";

interface AuditSectionData {
  id: string;
  icon: string;
  title: string;
  items: { id: string; text: string }[];
}

interface AuditStats {
  total: number;
  cumple: number;
  parcial: number;
  noCumple: number;
  pendiente: number;
}

// ─── COLOR PALETTE ───
const C = {
  primary: "1E3A5F",
  primaryLight: "2563EB",
  accent: "3B82F6",
  success: "16A34A",
  successLight: "DCFCE7",
  warning: "D97706",
  warningLight: "FEF3C7",
  danger: "DC2626",
  dangerLight: "FEE2E2",
  dark: "1E293B",
  medium: "64748B",
  light: "F1F5F9",
  white: "FFFFFF",
  border: "CBD5E1",
  headerBg: "0F172A",
  rowAlt: "F8FAFC",
  pendiente: "94A3B8",
  pendienteLight: "F1F5F9",
};

const statusDisplay: Record<AuditItemStatus, { label: string; emoji: string; color: string; bgColor: string }> = {
  cumple: { label: "Cumple", emoji: "✅", color: C.success, bgColor: C.successLight },
  parcial: { label: "Parcial", emoji: "⚠️", color: C.warning, bgColor: C.warningLight },
  no_cumple: { label: "No Cumple", emoji: "❌", color: C.danger, bgColor: C.dangerLight },
  pendiente: { label: "Pendiente", emoji: "☐", color: C.pendiente, bgColor: C.pendienteLight },
};

const finalResultDisplay: Record<string, { label: string; color: string }> = {
  cumple: { label: "CUMPLE COMPLETAMENTE", color: C.success },
  parcial: { label: "CUMPLE PARCIALMENTE", color: C.warning },
  no_cumple: { label: "NO CUMPLE", color: C.danger },
};

// ─── HELPER: bordered cell ───
function cell(
  text: string,
  opts: {
    bold?: boolean;
    color?: string;
    shading?: string;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
    fontSize?: number;
    width?: number;
    columnSpan?: number;
    italics?: boolean;
  } = {}
): TableCell {
  const {
    bold = false,
    color = C.dark,
    shading,
    alignment = AlignmentType.LEFT,
    fontSize = 18,
    width,
    columnSpan,
    italics = false,
  } = opts;

  return new TableCell({
    children: [
      new Paragraph({
        alignment,
        spacing: { before: 60, after: 60 },
        children: [
          new TextRun({ text, bold, color, size: fontSize, font: "Calibri", italics }),
        ],
      }),
    ],
    shading: shading ? { type: ShadingType.SOLID, color: shading, fill: shading } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    columnSpan,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      left: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      right: { style: BorderStyle.SINGLE, size: 1, color: C.border },
    },
  });
}

// ─── HELPER: multi-run cell ───
function multiRunCell(
  runs: { text: string; bold?: boolean; color?: string; italics?: boolean; size?: number }[],
  opts: {
    shading?: string;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
    width?: number;
    columnSpan?: number;
  } = {}
): TableCell {
  const { shading, alignment = AlignmentType.LEFT, width, columnSpan } = opts;
  return new TableCell({
    children: [
      new Paragraph({
        alignment,
        spacing: { before: 60, after: 60 },
        children: runs.map(
          (r) =>
            new TextRun({
              text: r.text,
              bold: r.bold ?? false,
              color: r.color ?? C.dark,
              size: r.size ?? 18,
              font: "Calibri",
              italics: r.italics ?? false,
            })
        ),
      }),
    ],
    shading: shading ? { type: ShadingType.SOLID, color: shading, fill: shading } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    columnSpan,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      left: { style: BorderStyle.SINGLE, size: 1, color: C.border },
      right: { style: BorderStyle.SINGLE, size: 1, color: C.border },
    },
  });
}

// ─── Section heading ───
function sectionHeading(emoji: string, title: string): Paragraph {
  return new Paragraph({
    spacing: { before: 500, after: 200 },
    border: {
      bottom: { style: BorderStyle.SINGLE, size: 3, color: C.primaryLight, space: 4 },
    },
    children: [
      new TextRun({ text: `${emoji}  ${title}`, bold: true, size: 28, color: C.primary, font: "Calibri" }),
    ],
  });
}

// ─── COVER PAGE ───
function buildCover(today: string, finalResult: AuditFinalResult, stats: AuditStats): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  paragraphs.push(new Paragraph({ spacing: { before: 1200 }, children: [] }));

  // Top accent bar
  paragraphs.push(
    new Paragraph({
      spacing: { before: 200, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 6, color: C.primaryLight, space: 1 },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: C.primaryLight, space: 1 },
      },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({ text: "INFORME DE AUDITORÍA", bold: true, size: 52, color: C.primary, font: "Calibri" }),
      ],
    })
  );

  paragraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 120, after: 40 },
      children: [
        new TextRun({ text: "Checklist de Auditoría de Sistemas", size: 28, color: C.medium, font: "Calibri" }),
      ],
    })
  );

  paragraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 40 },
      children: [
        new TextRun({ text: "Empresa Turística — ISO/IEC 27001:2022", bold: true, size: 24, color: C.primaryLight, font: "Calibri" }),
      ],
    })
  );

  paragraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 100 },
      children: [
        new TextRun({ text: `Fecha de generación: ${today}`, size: 20, color: C.medium, font: "Calibri", italics: true }),
      ],
    })
  );

  // Final result badge
  if (finalResult) {
    const fr = finalResultDisplay[finalResult];
    if (fr) {
      paragraphs.push(new Paragraph({ spacing: { before: 300 }, children: [] }));
      paragraphs.push(
        new Paragraph({
          alignment: AlignmentType.CENTER,
          spacing: { before: 100, after: 100 },
          children: [
            new TextRun({ text: "RESULTADO FINAL: ", bold: true, size: 24, color: C.dark, font: "Calibri" }),
            new TextRun({ text: fr.label, bold: true, size: 28, color: fr.color, font: "Calibri" }),
          ],
        })
      );
    }
  }

  // Quick summary line
  paragraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 600 },
      children: [
        new TextRun({
          text: `${stats.cumple} cumple  |  ${stats.parcial} parcial  |  ${stats.noCumple} no cumple  |  ${stats.pendiente} pendiente  (de ${stats.total} controles)`,
          size: 20,
          color: C.medium,
          font: "Calibri",
        }),
      ],
    })
  );

  return paragraphs;
}

// ─── STATISTICS TABLE ───
function buildStatsTable(stats: AuditStats): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({
        children: [
          cell("Total Controles", { bold: true, shading: C.primary, color: C.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          cell("Cumple", { bold: true, shading: C.success, color: C.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          cell("Parcial", { bold: true, shading: C.warning, color: C.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          cell("No Cumple", { bold: true, shading: C.danger, color: C.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          cell("Pendiente", { bold: true, shading: C.pendiente, color: C.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
        ],
      }),
      new TableRow({
        children: [
          cell(String(stats.total), { bold: true, alignment: AlignmentType.CENTER, fontSize: 30, color: C.primary }),
          cell(String(stats.cumple), { bold: true, alignment: AlignmentType.CENTER, fontSize: 30, color: C.success }),
          cell(String(stats.parcial), { bold: true, alignment: AlignmentType.CENTER, fontSize: 30, color: C.warning }),
          cell(String(stats.noCumple), { bold: true, alignment: AlignmentType.CENTER, fontSize: 30, color: C.danger }),
          cell(String(stats.pendiente), { bold: true, alignment: AlignmentType.CENTER, fontSize: 30, color: C.pendiente }),
        ],
      }),
    ],
  });
}

// ─── PROGRESS BAR (simulated with table) ───
function buildProgressBar(label: string, pct: number, color: string): Table {
  const filledWidth = Math.max(pct, 1);
  const emptyWidth = 100 - filledWidth;

  const children: TableCell[] = [];

  // Label cell
  children.push(cell(label, { bold: true, fontSize: 18, color: C.dark, width: 3000 }));

  // Filled portion
  if (filledWidth > 0) {
    children.push(
      cell(`${pct}%`, {
        bold: true,
        fontSize: 16,
        color: C.white,
        shading: color,
        alignment: AlignmentType.CENTER,
        width: Math.round((filledWidth / 100) * 7000),
      })
    );
  }

  // Empty portion
  if (emptyWidth > 0) {
    children.push(
      cell("", {
        shading: "E2E8F0",
        width: Math.round((emptyWidth / 100) * 7000),
      })
    );
  }

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [new TableRow({ children })],
  });
}

// ─── SECTION DETAIL TABLE ───
function buildSectionTable(
  section: AuditSectionData,
  progress: Record<string, AuditItemData>
): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  // Section title
  paragraphs.push(
    new Paragraph({
      spacing: { before: 400, after: 150 },
      children: [
        new TextRun({ text: `${section.icon}  ${section.title}`, bold: true, size: 24, color: C.primary, font: "Calibri" }),
      ],
    })
  );

  // Section summary mini-stats
  let cumple = 0, parcial = 0, noCumple = 0, pendiente = 0;
  section.items.forEach((item) => {
    const st = progress[item.id]?.status || "pendiente";
    if (st === "cumple") cumple++;
    else if (st === "parcial") parcial++;
    else if (st === "no_cumple") noCumple++;
    else pendiente++;
  });

  paragraphs.push(
    new Paragraph({
      spacing: { before: 40, after: 120 },
      children: [
        new TextRun({ text: `Resumen: `, bold: true, size: 18, color: C.medium, font: "Calibri" }),
        new TextRun({ text: `${cumple} cumple`, size: 18, color: C.success, font: "Calibri", bold: true }),
        new TextRun({ text: `  |  `, size: 18, color: C.medium, font: "Calibri" }),
        new TextRun({ text: `${parcial} parcial`, size: 18, color: C.warning, font: "Calibri", bold: true }),
        new TextRun({ text: `  |  `, size: 18, color: C.medium, font: "Calibri" }),
        new TextRun({ text: `${noCumple} no cumple`, size: 18, color: C.danger, font: "Calibri", bold: true }),
        new TextRun({ text: `  |  `, size: 18, color: C.medium, font: "Calibri" }),
        new TextRun({ text: `${pendiente} pendiente`, size: 18, color: C.pendiente, font: "Calibri", bold: true }),
      ],
    })
  );

  // Controls table
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      cell("#", { bold: true, shading: C.headerBg, color: C.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 600 }),
      cell("Control", { bold: true, shading: C.headerBg, color: C.white, fontSize: 16, width: 6000 }),
      cell("Estado", { bold: true, shading: C.headerBg, color: C.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1600 }),
      cell("Observaciones", { bold: true, shading: C.headerBg, color: C.white, fontSize: 16, width: 2800 }),
    ],
  });

  const dataRows = section.items.map((item, idx) => {
    const data = progress[item.id] || { status: "pendiente" as AuditItemStatus, notes: "" };
    const sd = statusDisplay[data.status];
    const isAlt = idx % 2 === 1;
    const rowBg = isAlt ? C.rowAlt : undefined;

    return new TableRow({
      children: [
        cell(String(idx + 1), { alignment: AlignmentType.CENTER, fontSize: 16, shading: rowBg }),
        cell(item.text, { fontSize: 16, shading: rowBg }),
        multiRunCell(
          [
            { text: sd.emoji + " ", size: 16 },
            { text: sd.label, bold: true, color: sd.color, size: 16 },
          ],
          { alignment: AlignmentType.CENTER, shading: rowBg }
        ),
        cell(
          data.status !== "cumple" && data.notes ? data.notes.replace(/\n/g, " ").slice(0, 100) : "—",
          { fontSize: 14, color: C.medium, shading: rowBg, italics: data.status !== "cumple" && !!data.notes }
        ),
      ],
    });
  });

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [headerRow, ...dataRows],
  });

  paragraphs.push(table as unknown as Paragraph);

  return paragraphs;
}

// ─── NON-COMPLIANCE SUMMARY TABLE ───
function buildNonComplianceTable(
  sections: AuditSectionData[],
  progress: Record<string, AuditItemData>
): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  const nonCompliant = sections.flatMap((s) =>
    s.items
      .filter((item) => {
        const st = progress[item.id]?.status;
        return st === "no_cumple" || st === "parcial";
      })
      .map((item) => ({
        section: s.title,
        text: item.text,
        status: progress[item.id]?.status || ("pendiente" as AuditItemStatus),
        notes: progress[item.id]?.notes || "",
      }))
  );

  if (nonCompliant.length === 0) {
    paragraphs.push(
      new Paragraph({
        spacing: { before: 200, after: 200 },
        children: [
          new TextRun({ text: "No se encontraron no conformidades. Todos los controles evaluados cumplen.", size: 20, color: C.success, font: "Calibri", bold: true }),
        ],
      })
    );
    return paragraphs;
  }

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      cell("#", { bold: true, shading: C.danger, color: C.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 500 }),
      cell("Sección", { bold: true, shading: C.danger, color: C.white, fontSize: 16, width: 2200 }),
      cell("Control", { bold: true, shading: C.danger, color: C.white, fontSize: 16, width: 3300 }),
      cell("Estado", { bold: true, shading: C.danger, color: C.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1400 }),
      cell("Acción Requerida", { bold: true, shading: C.danger, color: C.white, fontSize: 16, width: 3600 }),
    ],
  });

  const dataRows = nonCompliant.map((nc, idx) => {
    const sd = statusDisplay[nc.status as AuditItemStatus];
    const isAlt = idx % 2 === 1;
    const rowBg = isAlt ? C.rowAlt : undefined;

    return new TableRow({
      children: [
        cell(String(idx + 1), { alignment: AlignmentType.CENTER, fontSize: 16, shading: rowBg }),
        cell(nc.section.replace(/^\d+\.\s*/, ""), { fontSize: 15, shading: rowBg }),
        cell(nc.text, { fontSize: 15, shading: rowBg }),
        multiRunCell(
          [
            { text: sd.emoji + " ", size: 15 },
            { text: sd.label, bold: true, color: sd.color, size: 15 },
          ],
          { alignment: AlignmentType.CENTER, shading: rowBg }
        ),
        cell(nc.notes ? nc.notes.replace(/\n/g, " ").slice(0, 120) : "Sin definir", {
          fontSize: 14,
          color: C.medium,
          shading: rowBg,
          italics: true,
        }),
      ],
    });
  });

  paragraphs.push(
    new Paragraph({
      spacing: { before: 100, after: 100 },
      children: [
        new TextRun({
          text: `Se identificaron ${nonCompliant.length} no conformidades que requieren atención.`,
          size: 20,
          color: C.danger,
          font: "Calibri",
          bold: true,
        }),
      ],
    })
  );

  const table = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [headerRow, ...dataRows],
  });

  paragraphs.push(table as unknown as Paragraph);

  return paragraphs;
}

// ─── MAIN EXPORT ───
export async function generateAuditWordReport(
  sections: AuditSectionData[],
  progress: Record<string, AuditItemData>,
  finalResult: AuditFinalResult,
  stats: AuditStats,
  completionPct: number,
  compliancePct: number
): Promise<void> {
  const today = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const children: Paragraph[] = [];

  // ─── COVER ───
  children.push(...buildCover(today, finalResult, stats));

  // ─── STATISTICS ───
  children.push(sectionHeading("📊", "RESUMEN ESTADÍSTICO"));
  children.push(buildStatsTable(stats) as unknown as Paragraph);

  // Spacer
  children.push(new Paragraph({ spacing: { before: 300 }, children: [] }));

  // Progress bars
  children.push(
    new Paragraph({
      spacing: { before: 200, after: 120 },
      children: [
        new TextRun({ text: "Indicadores de Progreso", bold: true, size: 22, color: C.primary, font: "Calibri" }),
      ],
    })
  );
  children.push(buildProgressBar("Evaluación", completionPct, C.primaryLight) as unknown as Paragraph);
  children.push(new Paragraph({ spacing: { before: 100 }, children: [] }));
  children.push(buildProgressBar("Cumplimiento", compliancePct, C.success) as unknown as Paragraph);

  // ─── SECTION BY SECTION DETAIL ───
  children.push(sectionHeading("📋", "DESGLOSE POR SECCIÓN"));

  for (const section of sections) {
    const sectionParagraphs = buildSectionTable(section, progress);
    children.push(...sectionParagraphs);
  }

  // ─── NON-COMPLIANCE SUMMARY ───
  children.push(sectionHeading("🚨", "RESUMEN DE NO CONFORMIDADES"));
  const ncParagraphs = buildNonComplianceTable(sections, progress);
  children.push(...ncParagraphs);

  // ─── FOOTER NOTE ───
  children.push(
    new Paragraph({
      spacing: { before: 600, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 2, color: C.border, space: 8 },
      },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: `Documento generado automáticamente el ${today}`,
          size: 16,
          color: C.medium,
          font: "Calibri",
          italics: true,
        }),
      ],
    })
  );

  children.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: "Sistema de Gestión de Seguridad de la Información — ISO/IEC 27001:2022",
          size: 16,
          color: C.medium,
          font: "Calibri",
        }),
      ],
    })
  );

  // ─── BUILD DOCUMENT ───
  const doc = new Document({
    styles: {
      default: {
        document: {
          run: { font: "Calibri", size: 20, color: C.dark },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: { top: 1000, right: 900, bottom: 1000, left: 900 },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                border: {
                  bottom: { style: BorderStyle.SINGLE, size: 1, color: C.border, space: 4 },
                },
                children: [
                  new TextRun({
                    text: "Informe de Auditoría — ISO 27001:2022",
                    size: 16,
                    color: C.medium,
                    font: "Calibri",
                    italics: true,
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
                  top: { style: BorderStyle.SINGLE, size: 1, color: C.border, space: 4 },
                },
                children: [
                  new TextRun({
                    text: "Confidencial — ",
                    size: 14,
                    color: C.medium,
                    font: "Calibri",
                    italics: true,
                  }),
                  new TextRun({
                    text: today,
                    size: 14,
                    color: C.medium,
                    font: "Calibri",
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Auditoria_Sistemas_ISO27001_${new Date().toISOString().slice(0, 10)}.docx`);
}