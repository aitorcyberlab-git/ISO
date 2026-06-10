import { useState, useEffect, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
import { useAutoSave } from "@/hooks/useAutoSave";
import { fetchCompanies, Company } from "@/lib/companiesApi";
import { useI18n, interpolate } from "@/lib/i18n";
import {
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
  Building2,
  MapPin,
  Phone,
  Mail,
  Calendar,
} from "lucide-react";

function useStatusConfig() {
  const { t } = useI18n();
  const statusConfig: Record<
    AuditItemStatus,
    { label: string; color: string; bgColor: string; borderColor: string; icon: typeof CheckCircle2 }
  > = {
    pendiente: {
      label: t.audit_status_pending,
      color: "text-slate-400",
      bgColor: "bg-slate-500/10",
      borderColor: "border-slate-500/30",
      icon: Circle,
    },
    cumple: {
      label: t.audit_status_compliant,
      color: "text-green-400",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/30",
      icon: CheckCircle2,
    },
    parcial: {
      label: t.audit_status_partial,
      color: "text-amber-400",
      bgColor: "bg-amber-500/10",
      borderColor: "border-amber-500/30",
      icon: AlertTriangle,
    },
    no_cumple: {
      label: t.audit_status_non_compliant,
      color: "text-red-400",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/30",
      icon: XCircle,
    },
  };
  const finalResultConfig: Record<string, { label: string; color: string; bgColor: string }> = {
    cumple: { label: t.audit_result_compliant, color: "text-green-400", bgColor: "bg-green-500/10" },
    parcial: { label: t.audit_result_partial, color: "text-amber-400", bgColor: "bg-amber-500/10" },
    no_cumple: { label: t.audit_result_non_compliant, color: "text-red-400", bgColor: "bg-red-500/10" },
  };
  return { statusConfig, finalResultConfig };
}

export default function AuditChecklist() {
  const [progress, setProgress] = useState<Record<string, AuditItemData>>(getAuditProgress());
  const [finalResult, setFinalResult] = useState<AuditFinalResult>(getAuditResult());
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [saved, setSaved] = useState(false);
  const [filter, setFilter] = useState<AuditItemStatus | "all">("all");
  const [downloading, setDownloading] = useState(false);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string>("");
  const [loadingCompanies, setLoadingCompanies] = useState(true);
  const { t } = useI18n();
  const { statusConfig, finalResultConfig } = useStatusConfig();

  const selectedCompany = useMemo(
    () => companies.find((c) => String(c.id) === selectedCompanyId) || null,
    [companies, selectedCompanyId]
  );

  // Fetch companies on mount
  useEffect(() => {
    const loadCompanies = async () => {
      try {
        const res = await fetchCompanies({ limit: 100 });
        setCompanies(res.items || []);
        // Auto-select the first company if available
        if (res.items && res.items.length > 0) {
          setSelectedCompanyId(String(res.items[0].id));
        }
      } catch (err) {
        console.error("Error loading companies:", err);
      } finally {
        setLoadingCompanies(false);
      }
    };
    loadCompanies();
  }, []);

  // Auto-save callback
  const autoSaveCallback = useCallback(() => {
    setAllAuditProgress(progress);
    setAuditResult(finalResult);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }, [progress, finalResult]);

  const { lastSaved, isSaving, saveNow, markDirty, isDirty } = useAutoSave({
    onSave: autoSaveCallback,
    interval: 8000,
    enabled: true,
  });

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
    markDirty();
  };

  const handleNotesChange = (itemId: string, notes: string) => {
    setProgress((prev) => {
      const current = prev[itemId] || { status: "pendiente", notes: "" };
      return { ...prev, [itemId]: { ...current, notes } };
    });
    setSaved(false);
    markDirty();
  };

  const handleSave = () => {
    setAllAuditProgress(progress);
    setAuditResult(finalResult);
    setSaved(true);
    saveNow();
    setTimeout(() => setSaved(false), 3000);
  };

  const handleFinalResultChange = (result: AuditFinalResult) => {
    setFinalResult(result);
    setSaved(false);
    markDirty();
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
    <Layout>
      <div className="text-slate-100">

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ClipboardCheck className="h-8 w-8 text-blue-500" />
            {t.audit_title}
          </h1>
          <p className="text-slate-400 mt-2">
            {t.audit_subtitle}
          </p>
        </div>

        {/* Company Context Card */}
        <Card className="bg-[#1E293B] border-slate-700/50 mb-6">
          <CardContent className="p-5">
            <div className="flex flex-col md:flex-row md:items-start gap-4">
              <div className="flex items-center gap-3 shrink-0">
                <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-500/30">
                  <Building2 className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">{t.audit_company_audited}</h3>
                  <p className="text-slate-500 text-xs">{t.audit_select_company_desc}</p>
                </div>
              </div>
              <div className="flex-1">
                {loadingCompanies ? (
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t.audit_loading_companies}
                  </div>
                ) : companies.length === 0 ? (
                  <div className="flex items-center gap-2">
                    <p className="text-slate-400 text-sm">{t.audit_no_companies}</p>
                    <Link to="/empresas">
                      <Button variant="outline" size="sm" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent text-xs h-7">
                        + {t.audit_add_company}
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <Select value={selectedCompanyId} onValueChange={setSelectedCompanyId}>
                      <SelectTrigger className="w-full md:w-72 bg-[#0F172A] border-slate-700 text-slate-200">
                        <SelectValue placeholder={t.audit_select_company_placeholder} />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1E293B] border-slate-700">
                        {companies.map((company) => (
                          <SelectItem key={company.id} value={String(company.id)} className="text-slate-200">
                            {company.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selectedCompany && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {selectedCompany.sector && (
                          <div className="flex items-center gap-2 text-sm">
                            <Badge variant="outline" className="border-slate-600 text-slate-400 text-xs shrink-0">
                              Sector
                            </Badge>
                            <span className="text-slate-300 truncate">{selectedCompany.sector}</span>
                          </div>
                        )}
                        {selectedCompany.contact_person && (
                          <div className="flex items-center gap-2 text-sm">
                            <Phone className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                            <span className="text-slate-300 truncate">{selectedCompany.contact_person}</span>
                          </div>
                        )}
                        {selectedCompany.email && (
                          <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                            <span className="text-slate-300 truncate">{selectedCompany.email}</span>
                          </div>
                        )}
                        {selectedCompany.audit_date && (
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                            <span className="text-slate-300 truncate">{selectedCompany.audit_date}</span>
                          </div>
                        )}
                        {selectedCompany.audit_type && (
                          <div className="flex items-center gap-2 text-sm">
                            <Badge variant="outline" className="border-blue-500/30 text-blue-400 text-xs shrink-0">
                              {selectedCompany.audit_type}
                            </Badge>
                          </div>
                        )}
                        {selectedCompany.audit_status && (
                          <div className="flex items-center gap-2 text-sm">
                            <Badge
                              className={
                                selectedCompany.audit_status === "completada"
                                  ? "bg-green-500/20 text-green-400 border-green-500/30 text-xs"
                                  : selectedCompany.audit_status === "en_progreso"
                                  ? "bg-amber-500/20 text-amber-400 border-amber-500/30 text-xs"
                                  : "bg-slate-500/20 text-slate-400 border-slate-500/30 text-xs"
                              }
                            >
                              {selectedCompany.audit_status === "completada"
                                ? "Completada"
                                : selectedCompany.audit_status === "en_progreso"
                                ? "En Progreso"
                                : selectedCompany.audit_status}
                            </Badge>
                          </div>
                        )}
                        {selectedCompany.address && (
                          <div className="flex items-center gap-2 text-sm sm:col-span-2">
                            <MapPin className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                            <span className="text-slate-300 truncate">{selectedCompany.address}</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "all" ? "ring-2 ring-blue-500" : "hover:border-slate-600"}`}
            onClick={() => setFilter("all")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-white">{totalItems}</p>
              <p className="text-slate-400 text-xs">{t.audit_total}</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "cumple" ? "ring-2 ring-green-500" : "hover:border-green-500/30"}`}
            onClick={() => setFilter(filter === "cumple" ? "all" : "cumple")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-green-400">{stats.cumple}</p>
              <p className="text-slate-400 text-xs">{t.audit_status_compliant}</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "parcial" ? "ring-2 ring-amber-500" : "hover:border-amber-500/30"}`}
            onClick={() => setFilter(filter === "parcial" ? "all" : "parcial")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-amber-400">{stats.parcial}</p>
              <p className="text-slate-400 text-xs">{t.audit_status_partial}</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "no_cumple" ? "ring-2 ring-red-500" : "hover:border-red-500/30"}`}
            onClick={() => setFilter(filter === "no_cumple" ? "all" : "no_cumple")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-red-400">{stats.noCumple}</p>
              <p className="text-slate-400 text-xs">{t.audit_status_non_compliant}</p>
            </CardContent>
          </Card>
          <Card
            className={`bg-[#1E293B] border-slate-700/50 cursor-pointer transition-all ${filter === "pendiente" ? "ring-2 ring-slate-400" : "hover:border-slate-500/30"}`}
            onClick={() => setFilter(filter === "pendiente" ? "all" : "pendiente")}
          >
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-slate-400">{stats.pendiente}</p>
              <p className="text-slate-400 text-xs">{t.audit_status_pending}</p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{t.audit_evaluation_progress}</span>
                <span className="text-blue-400 font-semibold">{completionPct}%</span>
              </div>
              <Progress value={completionPct} className="h-2 bg-slate-700" />
              <p className="text-slate-500 text-xs mt-1">
                {interpolate(t.audit_controls_evaluated, { evaluated: String(stats.cumple + stats.noCumple + stats.parcial), total: String(totalItems) })}
              </p>
            </CardContent>
          </Card>
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{t.audit_compliance_level}</span>
                <span className="text-green-400 font-semibold">{compliancePct}%</span>
              </div>
              <Progress value={compliancePct} className="h-2 bg-slate-700" />
              <p className="text-slate-500 text-xs mt-1">
                {interpolate(t.audit_controls_compliant, { compliant: String(stats.cumple), total: String(totalItems) })}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />
            {t.audit_save_progress}
          </Button>
          <Button onClick={downloadReport} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent" disabled={downloading}>
            {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
            {downloading ? t.audit_generating : t.audit_download_report}
          </Button>
          {saved && (
            <span className="text-green-400 flex items-center gap-1 text-sm animate-in fade-in">
              <CheckCircle2 className="h-4 w-4" />
              {t.audit_saved_success}
            </span>
          )}
          {isSaving && (
            <span className="text-blue-400 flex items-center gap-1 text-sm">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {t.audit_auto_saving}
            </span>
          )}
          {!isSaving && isDirty && (
            <span className="text-amber-400 flex items-center gap-1 text-sm">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.audit_unsaved_changes}
            </span>
          )}
          {lastSaved && !isDirty && !isSaving && (
            <span className="text-slate-500 text-xs">
              {t.audit_last_saved}: {lastSaved.toLocaleTimeString()}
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
                                        {t.audit_action_required}
                                      </span>
                                    </div>
                                    <Textarea
                                      value={data.notes}
                                      onChange={(e) => handleNotesChange(item.id, e.target.value)}
                                      placeholder={t.audit_notes_placeholder}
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
              🧠 {t.audit_final_result}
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
                {t.audit_save_all}
              </Button>
              <Button onClick={downloadReport} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent" disabled={downloading}>
                {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Download className="h-4 w-4 mr-2" />}
                {downloading ? t.audit_generating : t.audit_download_full_report}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
    </Layout>
  );
}