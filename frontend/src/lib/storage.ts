import { ControlStatus, ControlProgress } from "@/data/annexA";

const CONTROL_PROGRESS_KEY = "iso27001_control_progress";
const DOCUMENT_PROGRESS_KEY = "iso27001_document_progress";
const COMPANY_DATA_KEY = "iso27001_company_data";
const DOC_FIELDS_KEY = "iso27001_doc_fields";
const AUDIT_PROGRESS_KEY = "iso27001_audit_progress";
const AUDIT_RESULT_KEY = "iso27001_audit_result";

// Company Data
export interface CompanyData {
  companyName: string;
  ciso: string;
  directorGeneral: string;
  directorTI: string;
  directorOperaciones: string;
  directorComercial: string;
  departamentoLegal: string;
  responsableRRHH: string;
  fecha: string;
  version: string;
}

export const defaultCompanyData: CompanyData = {
  companyName: "",
  ciso: "",
  directorGeneral: "",
  directorTI: "",
  directorOperaciones: "",
  directorComercial: "",
  departamentoLegal: "",
  responsableRRHH: "",
  fecha: "",
  version: "1.0",
};

export function getCompanyData(): CompanyData {
  try {
    const data = localStorage.getItem(COMPANY_DATA_KEY);
    return data ? { ...defaultCompanyData, ...JSON.parse(data) } : { ...defaultCompanyData };
  } catch {
    return { ...defaultCompanyData };
  }
}

export function setCompanyData(data: CompanyData): void {
  localStorage.setItem(COMPANY_DATA_KEY, JSON.stringify(data));
}

// Document-specific field data
export function getDocFields(docId: string): Record<string, string> {
  try {
    const allData = localStorage.getItem(DOC_FIELDS_KEY);
    const parsed = allData ? JSON.parse(allData) : {};
    return parsed[docId] || {};
  } catch {
    return {};
  }
}

export function setDocFields(docId: string, fields: Record<string, string>): void {
  try {
    const allData = localStorage.getItem(DOC_FIELDS_KEY);
    const parsed = allData ? JSON.parse(allData) : {};
    parsed[docId] = fields;
    localStorage.setItem(DOC_FIELDS_KEY, JSON.stringify(parsed));
  } catch {
    const obj: Record<string, Record<string, string>> = {};
    obj[docId] = fields;
    localStorage.setItem(DOC_FIELDS_KEY, JSON.stringify(obj));
  }
}

// Annex A Control Progress
export function getControlProgress(): Record<string, ControlProgress> {
  try {
    const data = localStorage.getItem(CONTROL_PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function setControlStatus(
  controlId: string,
  status: ControlStatus,
  notes: string = ""
): void {
  const progress = getControlProgress();
  progress[controlId] = { controlId, status, notes };
  localStorage.setItem(CONTROL_PROGRESS_KEY, JSON.stringify(progress));
}

export function setAllControlProgress(progress: Record<string, ControlProgress>): void {
  localStorage.setItem(CONTROL_PROGRESS_KEY, JSON.stringify(progress));
}

export function getControlStatus(controlId: string): ControlProgress | null {
  const progress = getControlProgress();
  return progress[controlId] || null;
}

// Document Progress
export function getDocumentProgress(): Record<string, boolean> {
  try {
    const data = localStorage.getItem(DOCUMENT_PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function setDocumentCompleted(docId: string, completed: boolean): void {
  const progress = getDocumentProgress();
  progress[docId] = completed;
  localStorage.setItem(DOCUMENT_PROGRESS_KEY, JSON.stringify(progress));
}

export function setAllDocumentProgress(progress: Record<string, boolean>): void {
  localStorage.setItem(DOCUMENT_PROGRESS_KEY, JSON.stringify(progress));
}

export function isDocumentCompleted(docId: string): boolean {
  const progress = getDocumentProgress();
  return progress[docId] || false;
}

// Stats
export function getOverallStats() {
  const controlProgress = getControlProgress();
  const docProgress = getDocumentProgress();

  const totalControls = 93;
  const completedControls = Object.values(controlProgress).filter(
    (p) => p.status === "completado"
  ).length;
  const inProgressControls = Object.values(controlProgress).filter(
    (p) => p.status === "en_progreso"
  ).length;
  const pendingControls = totalControls - completedControls - inProgressControls;

  const totalDocs = Object.keys(docProgress).length > 0
    ? Object.keys(docProgress).length
    : 0;
  const completedDocs = Object.values(docProgress).filter(Boolean).length;

  return {
    totalControls,
    completedControls,
    inProgressControls,
    pendingControls,
    totalDocs,
    completedDocs,
    controlPercentage: Math.round((completedControls / totalControls) * 100),
  };
}

export function getCategoryStats(categoryId: string, controls: { id: string; category: string }[]) {
  const controlProgress = getControlProgress();
  const categoryControls = controls.filter((c) => c.category === categoryId);
  const total = categoryControls.length;
  const completed = categoryControls.filter(
    (c) => controlProgress[c.id]?.status === "completado"
  ).length;
  const inProgress = categoryControls.filter(
    (c) => controlProgress[c.id]?.status === "en_progreso"
  ).length;
  const pending = total - completed - inProgress;

  return { total, completed, inProgress, pending };
}

// Audit Checklist Progress
export type AuditItemStatus = "cumple" | "no_cumple" | "parcial" | "pendiente";

export interface AuditItemData {
  status: AuditItemStatus;
  notes: string;
}

export function getAuditProgress(): Record<string, AuditItemData> {
  try {
    const data = localStorage.getItem(AUDIT_PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function setAuditItemProgress(itemId: string, data: AuditItemData): void {
  const progress = getAuditProgress();
  progress[itemId] = data;
  localStorage.setItem(AUDIT_PROGRESS_KEY, JSON.stringify(progress));
}

export function setAllAuditProgress(progress: Record<string, AuditItemData>): void {
  localStorage.setItem(AUDIT_PROGRESS_KEY, JSON.stringify(progress));
}

export type AuditFinalResult = "cumple" | "parcial" | "no_cumple" | "";

export function getAuditResult(): AuditFinalResult {
  try {
    const data = localStorage.getItem(AUDIT_RESULT_KEY);
    return (data as AuditFinalResult) || "";
  } catch {
    return "";
  }
}

export function setAuditResult(result: AuditFinalResult): void {
  localStorage.setItem(AUDIT_RESULT_KEY, result);
}

// Apply company data to document content
export function applyCompanyData(content: string, company: CompanyData): string {
  let result = content;
  const replacements: [RegExp, string][] = [
    [/\[Nombre de la Organización\]/g, company.companyName || "[Nombre de la Organización]"],
    [/\[Nombre del Director General\]/g, company.directorGeneral || "[Nombre del Director General]"],
    [/\[Nombre\]/g, company.companyName || "[Nombre]"],
    [/\[DD\/MM\/AAAA\]/g, company.fecha || "[DD/MM/AAAA]"],
    [/\[Fecha\]/g, company.fecha || "[Fecha]"],
  ];
  for (const [pattern, replacement] of replacements) {
    result = result.replace(pattern, replacement);
  }
  return result;
}