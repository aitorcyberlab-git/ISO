import { useParams, Link } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { documents } from "@/data/documents";
import {
  getDocumentProgress,
  setDocumentCompleted,
  getCompanyData,
  getDocFields,
  setDocFields,
  applyCompanyData,
} from "@/lib/storage";
import { generateDocumentWordReport } from "@/lib/documentWordReport";
import { useAutoSave } from "@/hooks/useAutoSave";
import {
  ArrowLeft,
  Download,
  CheckCircle2,
  Circle,
  FileText,
  Save,
  Loader2,
  AlertTriangle,
} from "lucide-react";

// Regex to find placeholder fields like [Something], [Completar], [Nombre], etc.
const PLACEHOLDER_RE = /\[([^\]]+)\]/g;

interface FieldInputProps {
  fieldKey: string;
  placeholder: string;
  value: string;
  onChange: (key: string, val: string) => void;
}

function FieldInput({ fieldKey, placeholder, value, onChange }: FieldInputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(fieldKey, e.target.value)}
      placeholder={placeholder}
      className="inline-block bg-blue-500/10 border border-blue-500/30 rounded px-2 py-0.5 text-blue-300 placeholder:text-blue-500/50 focus:outline-none focus:border-blue-400 focus:bg-blue-500/20 text-sm min-w-[120px] max-w-[300px] transition-colors"
      style={{ width: `${Math.max(placeholder.length, value.length, 12) * 8 + 24}px` }}
    />
  );
}

function renderInteractiveContent(
  content: string,
  fields: Record<string, string>,
  onFieldChange: (key: string, val: string) => void
) {
  const lines = content.split("\n");
  const elements: JSX.Element[] = [];
  let tableRows: { raw: string; cells: string[] }[] = [];
  let inTable = false;
  let fieldCounter = 0;

  const renderTextWithFields = (text: string, lineKey: string): (JSX.Element | string)[] => {
    const parts: (JSX.Element | string)[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    const re = new RegExp(PLACEHOLDER_RE.source, "g");

    while ((match = re.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(text.slice(lastIndex, match.index));
      }
      const placeholderText = match[1];
      const fieldKey = `${lineKey}_f${fieldCounter++}`;
      parts.push(
        <FieldInput
          key={fieldKey}
          fieldKey={fieldKey}
          placeholder={placeholderText}
          value={fields[fieldKey] || ""}
          onChange={onFieldChange}
        />
      );
      lastIndex = re.lastIndex;
    }
    if (lastIndex < text.length) {
      parts.push(text.slice(lastIndex));
    }
    return parts;
  };

  const hasPlaceholders = (text: string) => PLACEHOLDER_RE.test(text);

  const flushTable = () => {
    if (tableRows.length === 0) return;
    const header = tableRows[0].cells;
    const body = tableRows.slice(1).filter(
      (row) => !row.cells.every((cell) => /^-+$/.test(cell.trim()))
    );
    elements.push(
      <div key={`table-${elements.length}`} className="overflow-x-auto my-4">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr>
              {header.map((cell, ci) => (
                <th
                  key={ci}
                  className="text-left px-3 py-2 bg-slate-800 text-slate-200 border border-slate-700 font-semibold"
                >
                  {cell.trim()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {body.map((row, ri) => (
              <tr key={ri} className={ri % 2 === 0 ? "bg-slate-800/30" : "bg-slate-800/10"}>
                {row.cells.map((cell, ci) => {
                  const trimmed = cell.trim();
                  const lineKey = `tbl${elements.length}_r${ri}_c${ci}`;
                  return (
                    <td key={ci} className="px-3 py-2 text-slate-300 border border-slate-700/50">
                      {hasPlaceholders(trimmed)
                        ? renderTextWithFields(trimmed, lineKey)
                        : trimmed}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
    tableRows = [];
    inTable = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineKey = `L${i}`;

    if (line.startsWith("|") && line.includes("|")) {
      const cells = line.split("|").slice(1, -1);
      if (cells.length > 0) {
        inTable = true;
        tableRows.push({ raw: line, cells });
        continue;
      }
    } else if (inTable) {
      flushTable();
    }

    if (line.startsWith("# ")) {
      const text = line.replace("# ", "");
      elements.push(
        <h1 key={i} className="text-2xl font-bold text-white mt-6 mb-4">
          {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
        </h1>
      );
    } else if (line.startsWith("## ")) {
      const text = line.replace("## ", "");
      elements.push(
        <h2 key={i} className="text-xl font-bold text-blue-400 mt-6 mb-3 border-b border-slate-700 pb-2">
          {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
        </h2>
      );
    } else if (line.startsWith("### ")) {
      const text = line.replace("### ", "");
      elements.push(
        <h3 key={i} className="text-lg font-semibold text-slate-200 mt-4 mb-2">
          {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
        </h3>
      );
    } else if (line.startsWith("- **")) {
      const match = line.match(/- \*\*(.+?)\*\*:?\s*(.*)/);
      if (match) {
        elements.push(
          <div key={i} className="flex gap-2 ml-4 mb-1">
            <span className="text-blue-400 shrink-0">•</span>
            <span>
              <strong className="text-white">{match[1]}:</strong>{" "}
              <span className="text-slate-300">
                {hasPlaceholders(match[2])
                  ? renderTextWithFields(match[2], lineKey)
                  : match[2]}
              </span>
            </span>
          </div>
        );
      }
    } else if (line.startsWith("- ")) {
      const text = line.replace("- ", "");
      elements.push(
        <div key={i} className="flex gap-2 ml-4 mb-1">
          <span className="text-blue-400 shrink-0">•</span>
          <span className="text-slate-300">
            {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
          </span>
        </div>
      );
    } else if (/^\d+\.\s/.test(line)) {
      const num = line.match(/^(\d+)\.\s(.*)/);
      if (num) {
        elements.push(
          <div key={i} className="flex gap-2 ml-4 mb-1">
            <span className="text-blue-400 shrink-0 font-semibold">{num[1]}.</span>
            <span className="text-slate-300">
              {hasPlaceholders(num[2]) ? renderTextWithFields(num[2], lineKey) : num[2]}
            </span>
          </div>
        );
      }
    } else if (line.startsWith("**") && line.endsWith("**")) {
      const text = line.replace(/\*\*/g, "");
      elements.push(
        <p key={i} className="text-white font-semibold mt-2 mb-1">
          {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
        </p>
      );
    } else if (line.startsWith("*") && line.endsWith("*") && !line.startsWith("**")) {
      const text = line.replace(/\*/g, "");
      elements.push(
        <p key={i} className="text-slate-400 italic text-sm mt-1 mb-1">
          {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
        </p>
      );
    } else if (line.startsWith("**")) {
      const text = line.replace(/\*\*/g, "");
      elements.push(
        <p key={i} className="text-slate-300 mt-1">
          <strong className="text-white">
            {hasPlaceholders(text) ? renderTextWithFields(text, lineKey) : text}
          </strong>
        </p>
      );
    } else if (line.trim() === "") {
      elements.push(<div key={i} className="h-2" />);
    } else {
      elements.push(
        <p key={i} className="text-slate-300 leading-relaxed">
          {hasPlaceholders(line) ? renderTextWithFields(line, lineKey) : line}
        </p>
      );
    }
  }

  if (inTable) {
    flushTable();
  }

  return elements;
}

function buildFilledContent(content: string, fields: Record<string, string>): string {
  const lines = content.split("\n");
  let fieldCounter = 0;
  let tableElementCount = 0;
  let inTable = false;
  let tableRowIndex = -1;
  const resultLines: string[] = [];

  const replaceInText = (text: string, lineKey: string): string => {
    let result = "";
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    const re = new RegExp(PLACEHOLDER_RE.source, "g");

    while ((match = re.exec(text)) !== null) {
      result += text.slice(lastIndex, match.index);
      const fieldKey = `${lineKey}_f${fieldCounter++}`;
      const value = fields[fieldKey];
      if (value && value.trim()) {
        result += value;
      } else {
        result += match[0];
      }
      lastIndex = re.lastIndex;
    }
    result += text.slice(lastIndex);
    return result;
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lineKey = `L${i}`;

    if (line.startsWith("|") && line.includes("|")) {
      if (!inTable) {
        inTable = true;
        tableRowIndex = 0;
      }
      const cells = line.split("|");
      const isSeparator = cells.slice(1, -1).every((c) => /^-+$/.test(c.trim()));
      if (isSeparator) {
        resultLines.push(line);
        tableRowIndex++;
        continue;
      }
      const processedCells = cells.map((cell, ci) => {
        if (ci === 0 || ci === cells.length - 1) return cell;
        const trimmed = cell.trim();
        if (PLACEHOLDER_RE.test(trimmed)) {
          const tblLineKey = `tbl_r${tableRowIndex}_c${ci - 1}`;
          PLACEHOLDER_RE.lastIndex = 0;
          let m: RegExpExecArray | null;
          const re2 = new RegExp(PLACEHOLDER_RE.source, "g");
          let parts = "";
          let li = 0;
          while ((m = re2.exec(trimmed)) !== null) {
            parts += trimmed.slice(li, m.index);
            const searchVal = Object.entries(fields).find(
              ([k, v]) => k.includes(`_r`) && k.includes(`_c${ci - 1}`) && v.trim()
            );
            parts += searchVal ? searchVal[1] : m[0];
            li = re2.lastIndex;
          }
          parts += trimmed.slice(li);
          return ` ${parts} `;
        }
        return cell;
      });
      resultLines.push(processedCells.join("|"));
      tableRowIndex++;
      continue;
    } else if (inTable) {
      inTable = false;
      tableElementCount++;
      tableRowIndex = -1;
    }

    if (PLACEHOLDER_RE.test(line)) {
      PLACEHOLDER_RE.lastIndex = 0;
      resultLines.push(replaceInText(line, lineKey));
    } else {
      resultLines.push(line);
    }
  }

  return resultLines.join("\n");
}

export default function DocumentDetail() {
  const { id } = useParams<{ id: string }>();
  const doc = documents.find((d) => d.id === id);
  const [isCompleted, setIsCompleted] = useState(false);
  const [fields, setFields] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState(false);
  const [processedContent, setProcessedContent] = useState("");
  const [downloading, setDownloading] = useState(false);

  // Auto-save callback
  const autoSaveCallback = useCallback(() => {
    if (doc) {
      setDocFields(doc.id, fields);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }
  }, [doc, fields]);

  const { lastSaved, isSaving, saveNow, markDirty, isDirty } = useAutoSave({
    onSave: autoSaveCallback,
    interval: 8000,
    enabled: true,
  });

  useEffect(() => {
    if (doc) {
      const progress = getDocumentProgress();
      setIsCompleted(progress[doc.id] || false);

      // Apply company data to content
      const company = getCompanyData();
      const content = applyCompanyData(doc.content, company);
      setProcessedContent(content);

      // Load saved fields
      const savedFields = getDocFields(doc.id);
      setFields(savedFields);
    }
  }, [doc]);

  const handleFieldChange = useCallback(
    (key: string, value: string) => {
      setFields((prev) => {
        const next = { ...prev, [key]: value };
        return next;
      });
      setSaved(false);
      markDirty();
    },
    [markDirty]
  );

  const handleSaveFields = useCallback(() => {
    if (doc) {
      setDocFields(doc.id, fields);
      setSaved(true);
      saveNow();
      setTimeout(() => setSaved(false), 3000);
    }
  }, [doc, fields, saveNow]);

  if (!doc) {
    return (
      <Layout>
        <div className="text-slate-100 flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <FileText className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Documento no encontrado</h2>
            <Link to="/documents">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                Volver a Documentos
              </Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  const toggleComplete = () => {
    const newState = !isCompleted;
    setDocumentCompleted(doc.id, newState);
    setIsCompleted(newState);
    markDirty();
  };

  const downloadDocument = async () => {
    // Save fields first
    setDocFields(doc.id, fields);

    // Build filled content
    const company = getCompanyData();
    const content = applyCompanyData(doc.content, company);

    // Replace remaining placeholders with field values
    const lines = content.split("\n");
    let fieldCounter = 0;
    const resultLines: string[] = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lineKey = `L${i}`;

      if (PLACEHOLDER_RE.test(line)) {
        PLACEHOLDER_RE.lastIndex = 0;
        let result = "";
        let lastIndex = 0;
        let match: RegExpExecArray | null;
        const re = new RegExp(PLACEHOLDER_RE.source, "g");

        while ((match = re.exec(line)) !== null) {
          result += line.slice(lastIndex, match.index);
          const fieldKey = `${lineKey}_f${fieldCounter++}`;
          const value = fields[fieldKey];
          if (value && value.trim()) {
            result += value;
          } else {
            result += match[0];
          }
          lastIndex = re.lastIndex;
        }
        result += line.slice(lastIndex);
        resultLines.push(result);
      } else {
        resultLines.push(line);
      }
    }

    const finalContent = resultLines.join("\n");

    setDownloading(true);
    try {
      await generateDocumentWordReport(
        doc.title,
        doc.clause,
        doc.description,
        finalContent,
        doc.mandatory
      );
    } catch (err) {
      console.error("Error generating Word document:", err);
    } finally {
      setDownloading(false);
    }
  };

  const filledCount = Object.values(fields).filter((v) => v && v.trim()).length;
  const totalPlaceholders = (processedContent.match(PLACEHOLDER_RE) || []).length;

  return (
    <Layout>
      <div className="text-slate-100">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back link */}
        <Link to="/documents" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-6 text-sm">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Volver a Documentos
        </Link>

        {/* Document Header */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="text-xs border-slate-600 text-slate-400">
                Cláusula {doc.clause}
              </Badge>
              <Badge
                className={
                  doc.mandatory
                    ? "bg-red-500/20 text-red-400 border-red-500/30"
                    : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                }
              >
                {doc.mandatory ? "Obligatorio" : "Recomendado"}
              </Badge>
              {totalPlaceholders > 0 && (
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                  {filledCount}/{totalPlaceholders} campos
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold text-white">{doc.title}</h1>
            <p className="text-slate-400 mt-1">{doc.description}</p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <Button
              onClick={toggleComplete}
              variant="outline"
              className={
                isCompleted
                  ? "border-green-500 text-green-400 hover:bg-green-500/10 !bg-transparent"
                  : "border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
              }
            >
              {isCompleted ? (
                <CheckCircle2 className="h-4 w-4 mr-2" />
              ) : (
                <Circle className="h-4 w-4 mr-2" />
              )}
              {isCompleted ? "Completado" : "Marcar"}
            </Button>
            <Button onClick={handleSaveFields} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent">
              <Save className="h-4 w-4 mr-2" />
              Guardar
            </Button>
            <Button onClick={downloadDocument} disabled={downloading} className="bg-blue-600 hover:bg-blue-700 text-white">
              {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
              {downloading ? "Generando..." : "Descargar Word"}
            </Button>
          </div>
        </div>

        {/* Auto-save Status */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {saved && (
            <span className="text-green-400 flex items-center gap-1 text-sm animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" />
              Guardado correctamente
            </span>
          )}
          {isSaving && (
            <span className="text-blue-400 flex items-center gap-1 text-sm">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Auto-guardando...
            </span>
          )}
          {!isSaving && isDirty && (
            <span className="text-amber-400 flex items-center gap-1 text-sm">
              <AlertTriangle className="h-3.5 w-3.5" />
              Cambios sin guardar
            </span>
          )}
          {lastSaved && !isDirty && !isSaving && (
            <span className="text-slate-500 text-xs">
              Último guardado: {lastSaved.toLocaleTimeString()}
            </span>
          )}
        </div>

        {/* Info Banner */}
        <div className="mb-4 bg-blue-500/10 border border-blue-500/30 rounded-lg px-4 py-3">
          <p className="text-blue-300 text-sm">
            📝 Los campos editables aparecen resaltados en azul. Rellena la información de tu empresa y luego haz clic en <strong>Descargar</strong> para obtener el documento completado.
          </p>
          {filledCount === 0 && (
            <p className="text-blue-400/70 text-xs mt-1">
              💡 Tip: Ve a{" "}
              <Link to="/empresa" className="underline hover:text-blue-300">
                Datos de Empresa
              </Link>{" "}
              para auto-rellenar los campos comunes en todos los documentos.
            </p>
          )}
        </div>

        {/* Document Content */}
        <div className="bg-[#1E293B] border border-slate-700/50 rounded-xl p-6 sm:p-8">
          {renderInteractiveContent(processedContent, fields, handleFieldChange)}
        </div>
      </div>
    </div>
    </Layout>
  );
}