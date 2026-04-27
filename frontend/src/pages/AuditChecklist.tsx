import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  auditSections,
  defaultNonComplianceNotes,
} from "@/data/auditChecklist";
import {
  getAuditProgress,
  setAllAuditProgress,
  getAuditResult,
  setAuditResult,
  AuditItemData,
  AuditItemStatus,
  AuditFinalResult,
} from "@/lib/storage";
import { generateAuditWordReport } from "@/lib/auditWordReport";
import {
  Shield,
  Download,
  Save,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Circle,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileWarning,
  Loader2,
} from "lucide-react";

const statusConfig: Record<
  AuditItemStatus,
  { label: string; color: string; bgColor: string; borderColor: string; icon: typeof CheckCircle2 }
> = {
  pendiente: {
    label: "Pendiente",
    color: "text-slate-400",
    bgColor: "bg-slate-500/10",
    borderColor: "border-slate-500/30",
    icon: Circle,
  },
  cumple: {
    label: "Cumple",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    icon: CheckCircle2,
  },
  parcial: {
    label: "Parcial",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
    icon: AlertTriangle,
  },
  no_cumple: {
    label: "No Cumple",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
    icon: XCircle,
  },
};

const finalResultConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  cumple: { label: "🟢 Cumple Completamente", color: "text-green-400", bgColor: "bg-green-500/10" },
  parcial: { label: "🟡 Cumple Parcialmente", color: "text-amber-400", bgColor: "bg-amber-500/10" },
  no_cumple: { label: "🔴 No Cumple", color: "text-red-400", bgColor: "bg-red-500/10" },
};

export default function AuditChecklist() {
  const [progress, setProgress] = useState<Record<string, AuditItemData>>(getAuditProgress());
  const [finalResult, setFinalResult] = useState<AuditFinalResult>(getAuditResult());
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);
  const [filter, setFilter] = useState<AuditItemStatus | "all">("all");
  const [downloading, setDownloading] = useState(false);

  // Initialize all sections as expanded
  useEffect(() => {
    const initial: Record<string, boolean> = {};
    auditSections.forEach((s) => {
      initial[s.id] = true;
    });
    setExpandedSections(initial);
  }, []);

  const totalItems = useMemo(
    () => auditSections.reduce((sum, s) => sum + s.items.length, 0),
    []
  );

  const stats = useMemo(() => {
    let cumple = 0;
    let noCumple = 0;
    let parcial = 0;
    let pendiente = 0;
    auditSections.forEach((section) => {
      section.items.forEach((item) => {
        const status = progress[item.id]?.status || "pendiente";
        if (status === "cumple") cumple++;
        else if (status === "no_cumple") noCumple++;
        else if (status === "parcial") parcial++;
        else pendiente++;
      });
    });
    return { cumple, noCumple, parcial, pendiente };
  }, [progress]);

  const getSectionStats = (sectionId: string) => {
    const section = auditSections.find((s) => s.id === sectionId);
    if (!section) return { total: 0, cumple: 0, noCumple: 0, parcial: 0, pendiente: 0 };
    let cumple = 0,
      noCumple = 0,
      parcial = 0,
      pendiente = 0;
    section.items.forEach((item) => {
      const status = progress[item.id]?.status || "pendiente";
      if (status === "cumple") cumple++;
      else if (status === "no_cumple") noCumple++;
      else if (status === "parcial") parcial++;
      else pendiente++;
    });
    return { total: section.items.length, cumple, noCumple, parcial, pendiente };
  };

  const handleStatusChange = (itemId: string, status: AuditItemStatus) => {
    setProgress((prev) => {
      const current = prev[itemId] || { status: "pendiente", notes: "" };
      let notes = current.notes;

      // Auto-fill notes when marking as no_cumple or parcial and notes are empty
      if ((status === "no_cumple" || status === "parcial") && !notes.trim()) {
        notes = defaultNonComplianceNotes[itemId] || "";
      }
      // Clear notes when marking as cumple
      if (status === "cumple") {
        notes = "";
      }

      const next = { ...prev, [itemId]: { status, notes } };
      return next;
    });
    setSaved(false);
  };

  const handleNotesChange = (itemId: string, notes: string) => {
    setProgress((prev) => {
      const current = prev[itemId] || { status: "pendiente", notes: "" };
      return { ...prev, [itemId]: { ...current, notes } };
    });
    setSaved(false);
  };

  const handleSave = () => {
    setAllAuditProgress(progress);
    setAuditResult(finalResult);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleFinalResultChange = (result: AuditFinalResult) => {
    setFinalResult(result);
    setSaved(false);
  };

  const toggleSection = (sectionId: string) => {
    setExpandedSections((prev) => ({ ...prev, [sectionId]: !prev[sectionId] }));
  };

  const downloadReport = async () => {
    // Save first
    setAllAuditProgress(progress);
    setAuditResult(finalResult);
    setDownloading(true);

    try {
      await generateAuditWordReport(
        auditSections,
        progress,
        finalResult,
        {
          total: totalItems,
          cumple: stats.cumple,
          parcial: stats.parcial,
          noCumple: stats.noCumple,
          pendiente: stats.pendiente,
        },
        completionPct,
        compliancePct
      );
    } catch (err) {
      console.error("Error generating Word report:", err);
    } finally {
      setDownloading(false);
    }
  };

  const filteredSections = useMemo(() => {
    if (filter === "all") return auditSections;
    return auditSections
      .map((section) => ({
        ...section,
        items: section.items.filter((item) => {
          const status = progress[item.id]?.status || "pendiente";
          return status === filter;
        }),
      }))
      .filter((section) => section.items.length > 0);
  }, [filter, progress]);

  const completionPct = totalItems > 0 ? Math.round(((stats.cumple + stats.noCumple + stats.parcial) / totalItems) * 100) : 0;
  const compliancePct = totalItems > 0 ? Math.round((stats.cumple / totalItems) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100">
      {/* Navigation */}
      <nav className="border-b border-slate-700/50 bg-[#0F172A]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Shield className="h-8 w-8 text-blue-500" />
              <span className="text-xl font-bold">ISO 27001:2022</span>
            </div>
            <div className="flex items-center gap-2">
              <Link to="/">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Dashboard
                </Button>
              </Link>
              <Link to="/documents">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Documentos
                </Button>
              </Link>
              <Link to="/checklist">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Anexo A
                </Button>
              </Link>
              <Link to="/auditoria">
                <Button variant="ghost" className="text-white bg-slate-700/50">
                  Auditoría
                </Button>
              </Link>
              <Link to="/plan-accion">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Plan de Acción
                </Button>
              </Link>
              <Link to="/empresa">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Empresa
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ClipboardCheck className="h-8 w-8 text-blue-500" />
            Checklist de Auditoría de Sistemas
          </h1>
          <p className="text-slate-400 mt-2">
            Empresa Turística — Evalúa cada control y documenta las acciones necesarias para los que no cumplan.
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "all" ? "ring-2 ring-blue-500" : "hover:border-slate-600"}`}
            onClick={() => setFilter("all")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-white">{totalItems}</p>
              <p className="text-slate-400 text-xs">Total</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "cumple" ? "ring-2 ring-green-500" : "hover:border-green-500/30"}`}
            onClick={() => setFilter(filter === "cumple" ? "all" : "cumple")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-400">{stats.cumple}</p>
              <p className="text-slate-400 text-xs">Cumple</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "parcial" ? "ring-2 ring-amber-500" : "hover:border-amber-500/30"}`}
            onClick={() => setFilter(filter === "parcial" ? "all" : "parcial")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-amber-400">{stats.parcial}</p>
              <p className="text-slate-400 text-xs">Parcial</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "no_cumple" ? "ring-2 ring-red-500" : "hover:border-red-500/30"}`}
            onClick={() => setFilter(filter === "no_cumple" ? "all" : "no_cumple")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-400">{stats.noCumple}</p>
              <p className="text-slate-400 text-xs">No Cumple</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "pendiente" ? "ring-2 ring-slate-400" : "hover:border-slate-500/30"}`}
            onClick={() => setFilter(filter === "pendiente" ? "all" : "pendiente")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-slate-400">{stats.pendiente}</p>
              <p className="text-slate-400 text-xs">Pendiente</p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Progreso de Evaluación</span>
                <span className="text-blue-400 font-semibold">{completionPct}%</span>
              </div>
              <Progress value={completionPct} className="h-2 bg-slate-700" />
              <p className="text-slate-500 text-xs mt-1">
                {stats.cumple + stats.noCumple + stats.parcial} de {totalItems} controles evaluados
              </p>
            </CardContent>
          </Card>
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">Nivel de Cumplimiento</span>
                <span className="text-green-400 font-semibold">{compliancePct}%</span>
              </div>
              <Progress value={compliancePct} className="h-2 bg-slate-700" />
              <p className="text-slate-500 text-xs mt-1">
                {stats.cumple} de {totalItems} controles cumplen
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />
            Guardar Progreso
          </Button>
          <Button onClick={downloadReport} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent" disabled={downloading}>
            {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
            {downloading ? "Generando..." : "Descargar Informe"}
          </Button>
          {saved && (
            <span className="text-green-400 flex items-center gap-1 text-sm animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" />
              Guardado correctamente
            </span>
          )}
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {filteredSections.map((section) => {
            const sectionStats = getSectionStats(section.id);
            const isExpanded = expandedSections[section.id] ?? true;
            const sectionPct =
              sectionStats.total > 0
                ? Math.round((sectionStats.cumple / sectionStats.total) * 100)
                : 0;

            return (
              <Card key={section.id} className="bg-[#1E293B] border-slate-700/50 overflow-hidden">
                <CardHeader
                  className="cursor-pointer hover:bg-slate-800/30 transition-colors py-4"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-white flex items-center gap-3 text-lg">
                      <span className="text-2xl">{section.icon}</span>
                      {section.title}
                    </CardTitle>
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        {sectionStats.cumple > 0 && (
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                            {sectionStats.cumple} ✓
                          </Badge>
                        )}
                        {sectionStats.noCumple > 0 && (
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30 text-xs">
                            {sectionStats.noCumple} ✗
                          </Badge>
                        )}
                        {sectionStats.parcial > 0 && (
                          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs">
                            {sectionStats.parcial} ~
                          </Badge>
                        )}
                      </div>
                      <span className="text-slate-500 text-sm">{sectionPct}%</span>
                      {isExpanded ? (
                        <ChevronDown className="h-5 w-5 text-slate-500" />
                      ) : (
                        <ChevronRight className="h-5 w-5 text-slate-500" />
                      )}
                    </div>
                  </div>
                  <Progress value={sectionPct} className="h-1 bg-slate-700 mt-2" />
                </CardHeader>

                {isExpanded && (
                  <CardContent className="pt-0 pb-4 px-6">
                    <div className="space-y-3">
                      {section.items.map((item) => {
                        const data = progress[item.id] || {
                          status: "pendiente" as AuditItemStatus,
                          notes: "",
                        };
                        const config = statusConfig[data.status];
                        const StatusIcon = config.icon;
                        const showNotes = data.status === "no_cumple" || data.status === "parcial";

                        return (
                          <div
                            key={item.id}
                            className={`rounded-lg border p-4 transition-all ${config.borderColor} ${config.bgColor}`}
                          >
                            <div className="flex items-start gap-3">
                              <StatusIcon className={`h-5 w-5 mt-0.5 shrink-0 ${config.color}`} />
                              <div className="flex-1 min-w-0">
                                <p className="text-slate-200 text-sm font-medium">{item.text}</p>

                                {/* Status Buttons */}
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {(
                                    ["cumple", "parcial", "no_cumple", "pendiente"] as AuditItemStatus[]
                                  ).map((status) => {
                                    const sc = statusConfig[status];
                                    const isActive = data.status === status;
                                    return (
                                      <button
                                        key={status}
                                        onClick={() => handleStatusChange(item.id, status)}
                                        className={`px-3 py-1 rounded-md text-xs font-medium border transition-all ${
                                          isActive
                                            ? `${sc.bgColor} ${sc.color} ${sc.borderColor} ring-1 ring-current`
                                            : "bg-slate-800/50 text-slate-500 border-slate-700 hover:bg-slate-700/50 hover:text-slate-300"
                                        }`}
                                      >
                                        {sc.label}
                                      </button>
                                    );
                                  })}
                                </div>

                                {/* Notes for non-compliance */}
                                {showNotes && (
                                  <div className="mt-3">
                                    <div className="flex items-center gap-2 mb-1">
                                      <FileWarning className="h-3.5 w-3.5 text-amber-500" />
                                      <span className="text-xs text-amber-400 font-medium">
                                        Acción requerida / Observaciones:
                                      </span>
                                    </div>
                                    <Textarea
                                      value={data.notes}
                                      onChange={(e) => handleNotesChange(item.id, e.target.value)}
                                      placeholder="Describe qué se necesita para cumplir con este control..."
                                      className="bg-[#0F172A] border-slate-700 text-slate-300 placeholder:text-slate-600 focus:border-blue-500 text-sm min-h-[80px] resize-y"
                                    />
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Final Result */}
        <Card className="bg-[#1E293B] border-slate-700/50 mt-8">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              🧠 Resultado Final de la Auditoría
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {(["cumple", "parcial", "no_cumple"] as AuditFinalResult[]).map((result) => {
                const rc = finalResultConfig[result];
                const isActive = finalResult === result;
                return (
                  <button
                    key={result}
                    onClick={() => handleFinalResultChange(result)}
                    className={`px-5 py-3 rounded-lg border-2 text-sm font-semibold transition-all ${
                      isActive
                        ? `${rc.bgColor} ${rc.color} border-current ring-2 ring-current/30`
                        : "bg-slate-800/50 text-slate-500 border-slate-700 hover:bg-slate-700/50 hover:text-slate-300"
                    }`}
                  >
                    {rc.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                Guardar Todo
              </Button>
              <Button onClick={downloadReport} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent" disabled={downloading}>
                {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
                {downloading ? "Generando..." : "Descargar Informe Completo"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}