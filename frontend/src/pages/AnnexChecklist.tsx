import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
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
} from "@/lib/storage";
import {
  Shield,
  ArrowLeft,
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ChevronDown,
  ChevronRight,
  Filter,
} from "lucide-react";

const statusConfig: Record<
  ControlStatus,
  { label: string; color: string; bgColor: string; borderColor: string; icon: typeof CheckCircle2 }
> = {
  completado: {
    label: "Completado",
    color: "text-green-400",
    bgColor: "bg-green-500/20",
    borderColor: "border-green-500/30",
    icon: CheckCircle2,
  },
  en_progreso: {
    label: "En Progreso",
    color: "text-amber-400",
    bgColor: "bg-amber-500/20",
    borderColor: "border-amber-500/30",
    icon: Clock,
  },
  pendiente: {
    label: "Pendiente",
    color: "text-red-400",
    bgColor: "bg-red-500/20",
    borderColor: "border-red-500/30",
    icon: AlertTriangle,
  },
};

export default function AnnexChecklist() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [progress, setProgress] = useState(getControlProgress());
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>({
    organizacionales: true,
    personas: true,
    fisicos: true,
    tecnologicos: true,
  });

  const handleStatusChange = (controlId: string, status: ControlStatus) => {
    setControlStatus(controlId, status);
    setProgress({ ...getControlProgress() });
  };

  const toggleCategory = (catId: string) => {
    setOpenCategories((prev) => ({ ...prev, [catId]: !prev[catId] }));
  };

  const filteredControls = useMemo(() => {
    return annexControls.filter((control) => {
      const matchesSearch =
        control.title.toLowerCase().includes(search.toLowerCase()) ||
        control.code.toLowerCase().includes(search.toLowerCase()) ||
        control.description.toLowerCase().includes(search.toLowerCase());
      const currentStatus = progress[control.id]?.status || "pendiente";
      const matchesFilter = filterStatus === "all" || currentStatus === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [search, filterStatus, progress]);

  const totalCompleted = Object.values(progress).filter((p) => p.status === "completado").length;
  const totalInProgress = Object.values(progress).filter((p) => p.status === "en_progreso").length;
  const totalPending = 93 - totalCompleted - totalInProgress;
  const overallPct = Math.round((totalCompleted / 93) * 100);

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
                <Button variant="ghost" className="text-white bg-slate-700/50">
                  Anexo A
                </Button>
              </Link>
              <Link to="/auditoria">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-4 text-sm">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver al Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-green-500" />
            Checklist del Anexo A
          </h1>
          <p className="text-slate-400 mt-2">
            93 controles de seguridad organizados en 4 categorías - ISO 27001:2022
          </p>
        </div>

        {/* Overall Progress */}
        <Card className="bg-[#1E293B] border-slate-700/50 mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold">Progreso General</span>
                  <span className="text-blue-400 font-bold text-lg">{overallPct}%</span>
                </div>
                <Progress value={overallPct} className="h-3 bg-slate-700" />
              </div>
              <div className="flex gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-400">{totalCompleted}</p>
                  <p className="text-xs text-slate-500">Completados</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-amber-400">{totalInProgress}</p>
                  <p className="text-xs text-slate-500">En Progreso</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-red-400">{totalPending}</p>
                  <p className="text-xs text-slate-500">Pendientes</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Buscar por código, título o descripción..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-[#1E293B] border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-48 bg-[#1E293B] border-slate-700 text-slate-300">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Filtrar por estado" />
            </SelectTrigger>
            <SelectContent className="bg-[#1E293B] border-slate-700">
              <SelectItem value="all" className="text-slate-300">Todos los estados</SelectItem>
              <SelectItem value="completado" className="text-green-400">Completados</SelectItem>
              <SelectItem value="en_progreso" className="text-amber-400">En Progreso</SelectItem>
              <SelectItem value="pendiente" className="text-red-400">Pendientes</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Category Sections */}
        <div className="space-y-4">
          {annexCategories.map((category) => {
            const catStats = getCategoryStats(category.id, annexControls);
            const catPct = catStats.total > 0 ? Math.round((catStats.completed / catStats.total) * 100) : 0;
            const catControls = filteredControls.filter((c) => c.category === category.id);
            const isOpen = openCategories[category.id];

            return (
              <Collapsible key={category.id} open={isOpen} onOpenChange={() => toggleCategory(category.id)}>
                <Card className="bg-[#1E293B] border-slate-700/50">
                  <CollapsibleTrigger asChild>
                    <button className="w-full p-4 flex items-center justify-between hover:bg-slate-800/30 transition-colors rounded-t-lg">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{category.icon}</span>
                        <div className="text-left">
                          <h2 className="text-lg font-semibold text-white">{category.name}</h2>
                          <p className="text-sm text-slate-400">
                            {catStats.completed}/{catStats.total} completados ({catPct}%)
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="hidden sm:flex gap-2">
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                            {catStats.completed}
                          </Badge>
                          <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
                            {catStats.inProgress}
                          </Badge>
                          <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                            {catStats.pending}
                          </Badge>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="h-5 w-5 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-slate-400" />
                        )}
                      </div>
                    </button>
                  </CollapsibleTrigger>
                  <CollapsibleContent>
                    <div className="px-4 pb-4">
                      <Progress value={catPct} className="h-1.5 bg-slate-700 mb-4" />
                      <div className="space-y-2">
                        {catControls.map((control) => {
                          const currentStatus = progress[control.id]?.status || "pendiente";
                          const config = statusConfig[currentStatus];
                          const StatusIcon = config.icon;

                          return (
                            <div
                              key={control.id}
                              className={`flex flex-col sm:flex-row sm:items-center gap-3 p-3 rounded-lg border transition-all ${
                                currentStatus === "completado"
                                  ? "bg-green-500/5 border-green-500/20"
                                  : currentStatus === "en_progreso"
                                  ? "bg-amber-500/5 border-amber-500/20"
                                  : "bg-slate-800/30 border-slate-700/30"
                              }`}
                            >
                              <StatusIcon className={`h-5 w-5 shrink-0 ${config.color}`} />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <Badge
                                    variant="outline"
                                    className="text-xs border-slate-600 text-slate-400 shrink-0"
                                  >
                                    {control.code}
                                  </Badge>
                                  <span className="text-white font-medium text-sm truncate">
                                    {control.title}
                                  </span>
                                </div>
                                <p className="text-slate-400 text-xs line-clamp-2">
                                  {control.description}
                                </p>
                              </div>
                              <Select
                                value={currentStatus}
                                onValueChange={(val) =>
                                  handleStatusChange(control.id, val as ControlStatus)
                                }
                              >
                                <SelectTrigger
                                  className={`w-full sm:w-40 shrink-0 text-xs h-8 ${config.bgColor} ${config.borderColor} ${config.color}`}
                                >
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent className="bg-[#1E293B] border-slate-700">
                                  <SelectItem value="pendiente" className="text-red-400 text-xs">
                                    Pendiente
                                  </SelectItem>
                                  <SelectItem value="en_progreso" className="text-amber-400 text-xs">
                                    En Progreso
                                  </SelectItem>
                                  <SelectItem value="completado" className="text-green-400 text-xs">
                                    Completado
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          );
                        })}
                        {catControls.length === 0 && (
                          <p className="text-slate-500 text-center py-4 text-sm">
                            No se encontraron controles con los filtros actuales
                          </p>
                        )}
                      </div>
                    </div>
                  </CollapsibleContent>
                </Card>
              </Collapsible>
            );
          })}
        </div>
      </div>
    </div>
  );
}