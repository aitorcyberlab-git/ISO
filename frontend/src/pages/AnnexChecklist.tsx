import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { annexControls, annexCategories, ControlStatus } from "@/data/annexA";
import {
  getControlProgress,
  setControlStatus,
  getCategoryStats,
  setAllControlProgress,
} from "@/lib/storage";
import { useAutoSave } from "@/hooks/useAutoSave";
import { useI18n, interpolate } from "@/lib/i18n";
import {
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Filter,
  Save,
  Loader2,
} from "lucide-react";

export default function AnnexChecklist() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [progress, setProgress] = useState(getControlProgress());
  const [saved, setSaved] = useState(false);
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    organizacionales: true,
    personas: true,
    fisicos: true,
    tecnologicos: true,
  });
  const { t } = useI18n();

  const statusConfig: Record<
    ControlStatus,
    { label: string; color: string; bgColor: string; borderColor: string; icon: typeof CheckCircle2 }
  > = {
    completado: {
      label: t.annex_status_completed,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
      borderColor: "border-green-500/30",
      icon: CheckCircle2,
    },
    en_progreso: {
      label: t.annex_status_in_progress,
      color: "text-amber-400",
      bgColor: "bg-amber-500/20",
      borderColor: "border-amber-500/30",
      icon: Clock,
    },
    pendiente: {
      label: t.annex_status_pending,
      color: "text-red-400",
      bgColor: "bg-red-500/20",
      borderColor: "border-red-500/30",
      icon: AlertTriangle,
    },
  };

  const autoSaveCallback = useCallback(() => {
    setAllControlProgress(progress);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }, [progress]);

  const { lastSaved, isSaving, saveNow, markDirty, isDirty } = useAutoSave({
    onSave: autoSaveCallback,
    interval: 8000,
    enabled: true,
  });

  const handleStatusChange = (controlId: string, status: ControlStatus) => {
    setControlStatus(controlId, status);
    setProgress({ ...getControlProgress() });
    setSaved(false);
    markDirty();
  };

  const handleSave = () => {
    setAllControlProgress(progress);
    setSaved(true);
    saveNow();
    setTimeout(() => setSaved(false), 3000);
  };

  const toggleCategory = (catId: string) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const filteredControls = useMemo(() => {
    return annexControls.filter((control) => {
      const matchesSearch =
        control.id.toLowerCase().includes(search.toLowerCase()) ||
        control.title.toLowerCase().includes(search.toLowerCase()) ||
        control.description.toLowerCase().includes(search.toLowerCase());
      const currentStatus = progress[control.id] || "pendiente";
      const matchesFilter = filterStatus === "all" || currentStatus === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [search, filterStatus, progress]);

  const overallStats = useMemo(() => {
    const total = annexControls.length;
    const completed = annexControls.filter((c) => progress[c.id] === "completado").length;
    const inProgress = annexControls.filter((c) => progress[c.id] === "en_progreso").length;
    const pending = total - completed - inProgress;
    return { total, completed, inProgress, pending };
  }, [progress]);

  const overallPercentage = Math.round((overallStats.completed / overallStats.total) * 100);

  return (
    <Layout>
      <div className="text-slate-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-4 text-sm">
            <ArrowLeft className="h-4 w-4 mr-1" />
            {t.common_back_dashboard}
          </Link>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
            {t.annex_title}
          </h1>
          <p className="text-slate-400 mt-2">{t.annex_subtitle}</p>
        </div>

        {/* Overall Progress */}
        <Card className="bg-[#1E293B] border-slate-700/50 mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-white font-medium mb-2">{t.annex_overall_progress}</h3>
                <Progress value={overallPercentage} className="h-3 bg-slate-700" />
                <p className="text-slate-400 text-sm mt-2">
                  {overallStats.completed}/{overallStats.total} ({overallPercentage}%)
                </p>
              </div>
              <div className="flex gap-4 text-sm">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">{overallStats.completed}</p>
                  <p className="text-slate-500">{t.annex_completed}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-amber-400">{overallStats.inProgress}</p>
                  <p className="text-slate-500">{t.annex_in_progress}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-400">{overallStats.pending}</p>
                  <p className="text-slate-500">{t.annex_pending}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Actions & Filters */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />
            {t.common_save_progress}
          </Button>
          {saved && (
            <span className="text-green-400 flex items-center gap-1 text-sm">
              <CheckCircle2 className="h-4 w-4" />
              {t.common_saved_ok}
            </span>
          )}
          {isSaving && (
            <span className="text-blue-400 flex items-center gap-1 text-sm">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              {t.common_auto_saving}
            </span>
          )}
          {!isSaving && isDirty && (
            <span className="text-amber-400 flex items-center gap-1 text-sm">
              <AlertTriangle className="h-3.5 w-3.5" />
              {t.common_unsaved_changes}
            </span>
          )}
          {lastSaved && !isDirty && !isSaving && (
            <span className="text-slate-500 text-xs">
              {t.common_last_saved} {lastSaved.toLocaleTimeString()}
            </span>
          )}
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder={t.annex_search_placeholder}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-[#1E293B] border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-48 bg-[#1E293B] border-slate-700 text-white">
              <Filter className="h-4 w-4 mr-2 text-slate-500" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-[#1E293B] border-slate-700">
              <SelectItem value="all" className="text-white">{t.annex_filter_all}</SelectItem>
              <SelectItem value="completado" className="text-white">{t.annex_filter_completed}</SelectItem>
              <SelectItem value="en_progreso" className="text-white">{t.annex_filter_in_progress}</SelectItem>
              <SelectItem value="pendiente" className="text-white">{t.annex_filter_pending}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Categories */}
        <div className="space-y-4">
          {annexCategories.map((category) => {
            const catControls = filteredControls.filter((c) => c.category === category.id);
            if (catControls.length === 0) return null;
            const catStats = getCategoryStats(category.id, annexControls);
            const catPct = catStats.total > 0 ? Math.round((catStats.completed / catStats.total) * 100) : 0;

            return (
              <Collapsible
                key={category.id}
                open={openCategories[category.id]}
                onOpenChange={() => toggleCategory(category.id)}
              >
                <Card className="bg-[#1E293B] border-slate-700/50">
                  <CollapsibleTrigger className="w-full">
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {openCategories[category.id] ? (
                          <ChevronDown className="h-5 w-5 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        )}
                        <span className="text-xl">{category.icon}</span>
                        <div className="text-left">
                          <h3 className="text-white font-medium">{category.name}</h3>
                          <p className="text-slate-500 text-xs">
                            {interpolate(t.annex_completed_count, catStats.completed, catStats.total, catPct)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Progress value={catPct} className="w-24 h-2 bg-slate-700" />
                        <span className="text-slate-400 text-sm font-medium">{catPct}%</span>
                      </div>
                    </CardContent>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-4 pb-4 space-y-2">
                      {catControls.map((control) => {
                        const currentStatus = (progress[control.id] || "pendiente") as ControlStatus;
                        const config = statusConfig[currentStatus];
                        const StatusIcon = config.icon;
                        return (
                          <div
                            key={control.id}
                            className={`flex items-center justify-between p-3 rounded-lg border ${config.borderColor} ${config.bgColor}/5`}
                          >
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <StatusIcon className={`h-5 w-5 ${config.color} shrink-0`} />
                              <div className="min-w-0">
                                <p className="text-white text-sm font-medium truncate">
                                  <span className="text-slate-500">{control.id}</span>{" "}
                                  {control.title}
                                </p>
                                <p className="text-slate-500 text-xs truncate">{control.description}</p>
                              </div>
                            </div>
                            <Select
                              value={currentStatus}
                              onValueChange={(val) => handleStatusChange(control.id, val as ControlStatus)}
                            >
                              <SelectTrigger className={`w-36 h-8 text-xs ${config.bgColor} ${config.borderColor} ${config.color}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent className="bg-[#1E293B] border-slate-700">
                                <SelectItem value="completado" className="text-green-400">
                                  {t.annex_status_completed}
                                </SelectItem>
                                <SelectItem value="en_progreso" className="text-amber-400">
                                  {t.annex_status_in_progress}
                                </SelectItem>
                                <SelectItem value="pendiente" className="text-red-400">
                                  {t.annex_status_pending}
                                </SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        );
                      })}
                    </div>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            );
          })}

          {filteredControls.length === 0 && (
            <div className="text-center py-12">
              <Search className="h-12 w-12 text-slate-600 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-300">{t.annex_no_controls}</h3>
            </div>
          )}
        </div>
      </div>
    </div>
    </Layout>
  );
}