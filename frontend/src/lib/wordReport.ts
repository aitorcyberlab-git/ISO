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
  HeadingLevel,
  ShadingType,
  TableLayoutType,
  VerticalAlign,
  PageBreak,
  Header,
  Footer,
  ImageRun,
  Tab,
  TabStopPosition,
  TabStopType,
} from "docx";
import { saveAs } from "file-saver";

interface TaskData {
  control_text: string;
  section_name: string;
  audit_status: string;
  action_description: string;
  priority: string;
  responsible: string;
  deadline: string;
  status: string;
  notes: string;
}

interface StatsData {
  total: number;
  completada: number;
  enProgreso: number;
  pendiente: number;
  alta: number;
  overdue: number;
}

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

const priorityLabels: Record<string, string> = {
  alta: "🔴 ALTA",
  media: "🟡 MEDIA",
  baja: "🔵 BAJA",
};

const priorityColors: Record<string, string> = {
  alta: COLORS.danger,
  media: COLORS.warning,
  baja: COLORS.accent,
};

const statusLabels: Record<string, string> = {
  pendiente: "⏳ Pendiente",
  en_progreso: "🔄 En Progreso",
  completada: "✅ Completada",
};

const statusColors: Record<string, string> = {
  pendiente: COLORS.medium,
  en_progreso: COLORS.warning,
  completada: COLORS.success,
};

function createBorderedCell(
  text: string,
  options: {
    bold?: boolean;
    color?: string;
    shading?: string;
    alignment?: (typeof AlignmentType)[keyof typeof AlignmentType];
    fontSize?: number;
    width?: number;
    verticalAlign?: (typeof VerticalAlign)[keyof typeof VerticalAlign];
    columnSpan?: number;
  } = {}
): TableCell {
  const {
    bold = false,
    color = COLORS.dark,
    shading,
    alignment = AlignmentType.LEFT,
    fontSize = 18,
    width,
    verticalAlign = VerticalAlign.CENTER,
    columnSpan,
  } = options;

  return new TableCell({
    children: [
      new Paragraph({
        alignment,
        spacing: { before: 60, after: 60 },
        children: [
          new TextRun({
            text,
            bold,
            color,
            size: fontSize,
            font: "Calibri",
          }),
        ],
      }),
    ],
    shading: shading
      ? { type: ShadingType.SOLID, color: shading, fill: shading }
      : undefined,
    verticalAlign,
    width: width ? { size: width, type: WidthType.DXA } : undefined,
    columnSpan,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
      left: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
      right: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border },
    },
  });
}

function createStatsTable(stats: StatsData, completionPct: number): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [
      new TableRow({
        children: [
          createBorderedCell("Total Tareas", { bold: true, shading: COLORS.primary, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          createBorderedCell("Completadas", { bold: true, shading: COLORS.success, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          createBorderedCell("En Progreso", { bold: true, shading: COLORS.warning, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          createBorderedCell("Pendientes", { bold: true, shading: COLORS.medium, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          createBorderedCell("Prioridad Alta", { bold: true, shading: COLORS.danger, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
          createBorderedCell("Vencidas", { bold: true, shading: "B91C1C", color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 18 }),
        ],
      }),
      new TableRow({
        children: [
          createBorderedCell(String(stats.total), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: COLORS.primary }),
          createBorderedCell(String(stats.completada), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: COLORS.success }),
          createBorderedCell(String(stats.enProgreso), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: COLORS.warning }),
          createBorderedCell(String(stats.pendiente), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: COLORS.medium }),
          createBorderedCell(String(stats.alta), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: COLORS.danger }),
          createBorderedCell(String(stats.overdue), { bold: true, alignment: AlignmentType.CENTER, fontSize: 28, color: "B91C1C" }),
        ],
      }),
      new TableRow({
        children: [
          createBorderedCell(`Progreso General: ${completionPct}% completado`, {
            bold: true,
            alignment: AlignmentType.CENTER,
            fontSize: 20,
            color: COLORS.primary,
            shading: COLORS.light,
            columnSpan: 6,
          }),
        ],
      }),
    ],
  });
}

function createTasksTable(tasks: TaskData[]): Table {
  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      createBorderedCell("#", { bold: true, shading: COLORS.headerBg, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 500 }),
      createBorderedCell("Prioridad", { bold: true, shading: COLORS.headerBg, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1200 }),
      createBorderedCell("Control", { bold: true, shading: COLORS.headerBg, color: COLORS.white, fontSize: 16, width: 3000 }),
      createBorderedCell("Acción Correctiva", { bold: true, shading: COLORS.headerBg, color: COLORS.white, fontSize: 16, width: 2500 }),
      createBorderedCell("Responsable", { bold: true, shading: COLORS.headerBg, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1300 }),
      createBorderedCell("Fecha Límite", { bold: true, shading: COLORS.headerBg, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1200 }),
      createBorderedCell("Estado", { bold: true, shading: COLORS.headerBg, color: COLORS.white, alignment: AlignmentType.CENTER, fontSize: 16, width: 1300 }),
    ],
  });

  const dataRows = tasks.map((task, idx) => {
    const isAlt = idx % 2 === 1;
    const rowShading = isAlt ? COLORS.rowAlt : undefined;

    return new TableRow({
      children: [
        createBorderedCell(String(idx + 1), { alignment: AlignmentType.CENTER, fontSize: 16, shading: rowShading }),
        createBorderedCell(priorityLabels[task.priority] || task.priority, {
          bold: true,
          color: priorityColors[task.priority] || COLORS.dark,
          alignment: AlignmentType.CENTER,
          fontSize: 16,
          shading: rowShading,
        }),
        createBorderedCell(task.control_text, { fontSize: 16, shading: rowShading }),
        createBorderedCell(task.action_description.replace(/\n/g, " ").slice(0, 120), { fontSize: 15, color: COLORS.medium, shading: rowShading }),
        createBorderedCell(task.responsible || "Sin asignar", { alignment: AlignmentType.CENTER, fontSize: 16, shading: rowShading }),
        createBorderedCell(task.deadline || "Sin fecha", { alignment: AlignmentType.CENTER, fontSize: 16, shading: rowShading }),
        createBorderedCell(statusLabels[task.status] || task.status, {
          bold: true,
          color: statusColors[task.status] || COLORS.dark,
          alignment: AlignmentType.CENTER,
          fontSize: 16,
          shading: rowShading,
        }),
      ],
    });
  });

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    layout: TableLayoutType.FIXED,
    rows: [headerRow, ...dataRows],
  });
}

function createTaskDetailCards(tasks: TaskData[]): Paragraph[] {
  const paragraphs: Paragraph[] = [];

  tasks.forEach((task, idx) => {
    // Task header
    paragraphs.push(
      new Paragraph({
        spacing: { before: 300, after: 100 },
        children: [
          new TextRun({
            text: `${idx + 1}. ${task.control_text}`,
            bold: true,
            size: 22,
            color: COLORS.primary,
            font: "Calibri",
          }),
        ],
      })
    );

    // Detail info table
    const detailTable = new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      layout: TableLayoutType.FIXED,
      rows: [
        new TableRow({
          children: [
            createBorderedCell("Sección", { bold: true, shading: COLORS.light, fontSize: 16, width: 2000 }),
            createBorderedCell(task.section_name, { fontSize: 16, width: 3500 }),
            createBorderedCell("Prioridad", { bold: true, shading: COLORS.light, fontSize: 16, width: 2000 }),
            createBorderedCell(priorityLabels[task.priority] || task.priority, {
              bold: true,
              color: priorityColors[task.priority] || COLORS.dark,
              fontSize: 16,
              width: 3500,
            }),
          ],
        }),
        new TableRow({
          children: [
            createBorderedCell("Estado Auditoría", { bold: true, shading: COLORS.light, fontSize: 16 }),
            createBorderedCell(task.audit_status === "no_cumple" ? "❌ No Cumple" : "⚠️ Parcial", { fontSize: 16, color: task.audit_status === "no_cumple" ? COLORS.danger : COLORS.warning }),
            createBorderedCell("Estado Tarea", { bold: true, shading: COLORS.light, fontSize: 16 }),
            createBorderedCell(statusLabels[task.status] || task.status, {
              bold: true,
              color: statusColors[task.status] || COLORS.dark,
              fontSize: 16,
            }),
          ],
        }),
        new TableRow({
          children: [
            createBorderedCell("Responsable", { bold: true, shading: COLORS.light, fontSize: 16 }),
            createBorderedCell(task.responsible || "Sin asignar", { fontSize: 16 }),
            createBorderedCell("Fecha Límite", { bold: true, shading: COLORS.light, fontSize: 16 }),
            createBorderedCell(task.deadline || "Sin fecha", { fontSize: 16 }),
          ],
        }),
      ],
    });

    paragraphs.push(new Paragraph({ children: [] }));
    paragraphs.push(detailTable as unknown as Paragraph);

    // Action description
    paragraphs.push(
      new Paragraph({
        spacing: { before: 120, after: 40 },
        children: [
          new TextRun({ text: "Acción Correctiva: ", bold: true, size: 18, color: COLORS.primary, font: "Calibri" }),
          new TextRun({ text: task.action_description || "Sin descripción", size: 18, color: COLORS.dark, font: "Calibri" }),
        ],
      })
    );

    if (task.notes) {
      paragraphs.push(
        new Paragraph({
          spacing: { before: 40, after: 100 },
          children: [
            new TextRun({ text: "Notas: ", bold: true, size: 18, color: COLORS.medium, font: "Calibri" }),
            new TextRun({ text: task.notes, size: 18, color: COLORS.medium, font: "Calibri", italics: true }),
          ],
        })
      );
    }

    // Separator line
    paragraphs.push(
      new Paragraph({
        spacing: { before: 100, after: 100 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border, space: 1 },
        },
        children: [],
      })
    );
  });

  return paragraphs;
}

function parseAISummaryToDocx(aiSummary: string): Paragraph[] {
  if (!aiSummary) return [];

  const paragraphs: Paragraph[] = [];
  const lines = aiSummary.split("\n");

  for (const line of lines) {
    if (line.startsWith("## ")) {
      paragraphs.push(
        new Paragraph({
          spacing: { before: 300, after: 120 },
          children: [
            new TextRun({
              text: line.replace("## ", ""),
              bold: true,
              size: 26,
              color: COLORS.primary,
              font: "Calibri",
            }),
          ],
        })
      );
    } else if (line.startsWith("### ")) {
      paragraphs.push(
        new Paragraph({
          spacing: { before: 200, after: 80 },
          children: [
            new TextRun({
              text: line.replace("### ", ""),
              bold: true,
              size: 22,
              color: COLORS.primaryLight,
              font: "Calibri",
            }),
          ],
        })
      );
    } else if (line.startsWith("- ") || line.startsWith("* ")) {
      paragraphs.push(
        new Paragraph({
          spacing: { before: 40, after: 40 },
          indent: { left: 400 },
          children: [
            new TextRun({
              text: "• " + line.replace(/^[-*]\s/, ""),
              size: 20,
              color: COLORS.dark,
              font: "Calibri",
            }),
          ],
        })
      );
    } else if (/^\d+\.\s/.test(line)) {
      const match = line.match(/^(\d+\.)\s(.*)$/);
      if (match) {
        paragraphs.push(
          new Paragraph({
            spacing: { before: 40, after: 40 },
            indent: { left: 400 },
            children: [
              new TextRun({ text: match[1] + " ", bold: true, size: 20, color: COLORS.primary, font: "Calibri" }),
              new TextRun({ text: match[2], size: 20, color: COLORS.dark, font: "Calibri" }),
            ],
          })
        );
      }
    } else if (line.trim() === "") {
      paragraphs.push(new Paragraph({ spacing: { before: 60, after: 60 }, children: [] }));
    } else {
      // Parse inline bold **text**
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      const runs: TextRun[] = parts.map((part) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return new TextRun({
            text: part.replace(/\*\*/g, ""),
            bold: true,
            size: 20,
            color: COLORS.dark,
            font: "Calibri",
          });
        }
        return new TextRun({
          text: part,
          size: 20,
          color: COLORS.dark,
          font: "Calibri",
        });
      });

      paragraphs.push(
        new Paragraph({
          spacing: { before: 40, after: 40 },
          children: runs,
        })
      );
    }
  }

  return paragraphs;
}

export async function generateWordReport(
  tasks: TaskData[],
  stats: StatsData,
  completionPct: number,
  aiSummary?: string
): Promise<void> {
  const today = new Date().toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Sort tasks by priority
  const priorityOrder: Record<string, number> = { alta: 0, media: 1, baja: 2 };
  const sortedTasks = [...tasks].sort((a, b) => {
    const pa = priorityOrder[a.priority] ?? 1;
    const pb = priorityOrder[b.priority] ?? 1;
    if (pa !== pb) return pa - pb;
    return (a.deadline || "").localeCompare(b.deadline || "");
  });

  const sections: Paragraph[] = [];

  // ─── COVER / TITLE ───
  sections.push(
    new Paragraph({ spacing: { before: 600 }, children: [] })
  );

  // Blue accent bar (simulated with a bordered paragraph)
  sections.push(
    new Paragraph({
      spacing: { before: 200, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.primaryLight, space: 1 },
        bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.primaryLight, space: 1 },
      },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: "PLAN DE ACCIÓN",
          bold: true,
          size: 52,
          color: COLORS.primary,
          font: "Calibri",
        }),
      ],
    })
  );

  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 100, after: 40 },
      children: [
        new TextRun({
          text: "Auditoría de Sistemas de Información",
          size: 28,
          color: COLORS.medium,
          font: "Calibri",
        }),
      ],
    })
  );

  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 40, after: 40 },
      children: [
        new TextRun({
          text: "ISO/IEC 27001:2022",
          bold: true,
          size: 24,
          color: COLORS.primaryLight,
          font: "Calibri",
        }),
      ],
    })
  );

  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 200, after: 400 },
      children: [
        new TextRun({
          text: `Fecha de generación: ${today}`,
          size: 20,
          color: COLORS.medium,
          font: "Calibri",
          italics: true,
        }),
      ],
    })
  );

  // ─── STATISTICS SECTION ───
  sections.push(
    new Paragraph({
      spacing: { before: 400, after: 200 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 3, color: COLORS.primaryLight, space: 4 },
      },
      children: [
        new TextRun({
          text: "📊  RESUMEN ESTADÍSTICO",
          bold: true,
          size: 28,
          color: COLORS.primary,
          font: "Calibri",
        }),
      ],
    })
  );

  sections.push(createStatsTable(stats, completionPct) as unknown as Paragraph);

  // ─── AI SUMMARY SECTION ───
  if (aiSummary) {
    sections.push(
      new Paragraph({
        spacing: { before: 500, after: 200 },
        border: {
          bottom: { style: BorderStyle.SINGLE, size: 3, color: COLORS.primaryLight, space: 4 },
        },
        children: [
          new TextRun({
            text: "🤖  RESUMEN EJECUTIVO GENERADO POR IA",
            bold: true,
            size: 28,
            color: COLORS.primary,
            font: "Calibri",
          }),
        ],
      })
    );

    // AI summary info box
    sections.push(
      new Paragraph({
        spacing: { before: 80, after: 200 },
        shading: { type: ShadingType.SOLID, color: COLORS.light, fill: COLORS.light },
        indent: { left: 200, right: 200 },
        children: [
          new TextRun({
            text: "ℹ️  Este resumen fue generado automáticamente mediante inteligencia artificial basándose en el estado actual del plan de acción y los controles no conformes identificados.",
            size: 18,
            color: COLORS.medium,
            font: "Calibri",
            italics: true,
          }),
        ],
      })
    );

    const aiParagraphs = parseAISummaryToDocx(aiSummary);
    sections.push(...aiParagraphs);
  }

  // ─── TASKS TABLE SECTION ───
  sections.push(
    new Paragraph({
      spacing: { before: 500, after: 200 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 3, color: COLORS.primaryLight, space: 4 },
      },
      children: [
        new TextRun({
          text: "📋  TABLA DE TAREAS",
          bold: true,
          size: 28,
          color: COLORS.primary,
          font: "Calibri",
        }),
      ],
    })
  );

  sections.push(createTasksTable(sortedTasks) as unknown as Paragraph);

  // ─── DETAILED TASKS SECTION ───
  sections.push(
    new Paragraph({
      spacing: { before: 500, after: 200 },
      border: {
        bottom: { style: BorderStyle.SINGLE, size: 3, color: COLORS.primaryLight, space: 4 },
      },
      children: [
        new TextRun({
          text: "📝  DETALLE DE TAREAS",
          bold: true,
          size: 28,
          color: COLORS.primary,
          font: "Calibri",
        }),
      ],
    })
  );

  const detailParagraphs = createTaskDetailCards(sortedTasks);
  sections.push(...detailParagraphs);

  // ─── FOOTER NOTE ───
  sections.push(
    new Paragraph({
      spacing: { before: 600, after: 200 },
      border: {
        top: { style: BorderStyle.SINGLE, size: 2, color: COLORS.border, space: 8 },
      },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: `Documento generado automáticamente el ${today}`,
          size: 16,
          color: COLORS.medium,
          font: "Calibri",
          italics: true,
        }),
      ],
    })
  );

  sections.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 200 },
      children: [
        new TextRun({
          text: "Sistema de Gestión de Seguridad de la Información — ISO/IEC 27001:2022",
          size: 16,
          color: COLORS.medium,
          font: "Calibri",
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
              right: 1000,
              bottom: 1000,
              left: 1000,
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
                  new TextRun({
                    text: "Plan de Acción — ISO 27001:2022",
                    size: 16,
                    color: COLORS.medium,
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
                  top: { style: BorderStyle.SINGLE, size: 1, color: COLORS.border, space: 4 },
                },
                children: [
                  new TextRun({
                    text: "Confidencial — ",
                    size: 14,
                    color: COLORS.medium,
                    font: "Calibri",
                    italics: true,
                  }),
                  new TextRun({
                    text: today,
                    size: 14,
                    color: COLORS.medium,
                    font: "Calibri",
                  }),
                ],
              }),
            ],
          }),
        },
        children: sections,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, `Plan_Accion_ISO27001_${new Date().toISOString().slice(0, 10)}.docx`);
}