import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { auditSections, defaultNonComplianceNotes } from "@/data/auditChecklist";
import { getAuditProgress, AuditItemData } from "@/lib/storage";
import { client } from "@/lib/api";
import { generateWordReport } from "@/lib/wordReport";
import {
  Shield,
  ListTodo,
  Plus,
  Save,
  Trash2,
  Edit3,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpCircle,
  ArrowRightCircle,
  ArrowDownCircle,
  Download,
  Filter,
  User,
  Calendar,
  Loader2,
  LogIn,
  Sparkles,
  FileText,
  X,
} from "lucide-react";

interface ActionPlanTask {
  id?: number;
  audit_item_id: string;
  section_name: string;
  control_text: string;
  audit_status: string;
  action_description: string;
  priority: string;
  responsible: string;
  deadline: string;
  status: string;
  notes: string;
}

const priorityConfig = {
  alta: { label: "Alta", color: "text-red-400", bgColor: "bg-red-500/10", borderColor: "border-red-500/30", icon: ArrowUpCircle },
  media: { label: "Media", color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30", icon: ArrowRightCircle },
  baja: { label: "Baja", color: "text-blue-400", bgColor: "bg-blue-500/10", borderColor: "border-blue-500/30", icon: ArrowDownCircle },
};

const statusConfig = {
  pendiente: { label: "Pendiente", color: "text-slate-400", bgColor: "bg-slate-500/10", borderColor: "border-slate-500/30", icon: Clock },
  en_progreso: { label: "En Progreso", color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30", icon: RefreshCw },
  completada: { label: "Completada", color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30", icon: CheckCircle2 },
};

function determinePriority(auditStatus: string, sectionId: string): string {
  const highPrioritySections = ["proteccion_datos", "pagos", "incidentes"];
  if (auditStatus === "no_cumple" && highPrioritySections.includes(sectionId)) return "alta";
  if (auditStatus === "no_cumple") return "media";
  return "baja";
}

function getDefaultDeadline(priority: string): string {
  const now = new Date();
  if (priority === "alta") now.setDate(now.getDate() + 30);
  else if (priority === "media") now.setDate(now.getDate() + 60);
  else now.setDate(now.getDate() + 90);
  return now.toISOString().slice(0, 10);
}

export default function ActionPlan() {
  const [tasks, setTasks] = useState<ActionPlanTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [editingTask, setEditingTask] = useState<ActionPlanTask | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [syncing, setSyncing] = useState(false);

  // AI Summary state
  const [aiSummary, setAiSummary] = useState<string>("");
  const [aiGenerating, setAiGenerating] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Check auth
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const user = await client.auth.me();
        setIsAuthenticated(!!user?.data);
      } catch {
        setIsAuthenticated(false);
      }
    };
    checkAuth();
  }, []);

  // Load tasks from backend
  const loadTasks = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const response = await client.entities.action_plans.query({
        query: {},
        sort: "-created_at",
        limit: 200,
      });
      const items = response?.data?.items || [];
      setTasks(items.map((item: Record<string, unknown>) => ({
        id: item.id as number,
        audit_item_id: (item.audit_item_id as string) || "",
        section_name: (item.section_name as string) || "",
        control_text: (item.control_text as string) || "",
        audit_status: (item.audit_status as string) || "",
        action_description: (item.action_description as string) || "",
        priority: (item.priority as string) || "media",
        responsible: (item.responsible as string) || "",
        deadline: (item.deadline as string) || "",
        status: (item.status as string) || "pendiente",
        notes: (item.notes as string) || "",
      })));
    } catch (err) {
      console.error("Error loading tasks:", err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  // Generate tasks from audit checklist
  const [generateMsg, setGenerateMsg] = useState<{ type: "success" | "warning" | "error"; text: string } | null>(null);

  const generateFromAudit = async () => {
    setGenerateMsg(null);

    let auditProgress: Record<string, AuditItemData>;
    try {
      auditProgress = getAuditProgress();
    } catch (err) {
      console.error("Error reading audit progress:", err);
      setGenerateMsg({ type: "error", text: "Error al leer el progreso de la auditoría. Verifica que hayas guardado la auditoría." });
      return;
    }

    // Check if there's any audit data at all
    const auditKeys = Object.keys(auditProgress);
    if (auditKeys.length === 0) {
      setGenerateMsg({ type: "warning", text: "No se encontraron datos de auditoría. Ve a la sección de Auditoría, evalúa los controles y guarda el progreso primero." });
      setTimeout(() => setGenerateMsg(null), 8000);
      return;
    }

    const nonCompliantItems: ActionPlanTask[] = [];
    let totalNonCompliant = 0;
    let alreadyExist = 0;

    auditSections.forEach((section) => {
      section.items.forEach((item) => {
        const data: AuditItemData | undefined = auditProgress[item.id];
        if (data && (data.status === "no_cumple" || data.status === "parcial")) {
          totalNonCompliant++;
          const exists = tasks.some((t) => t.audit_item_id === item.id);
          if (exists) {
            alreadyExist++;
          } else {
            const priority = determinePriority(data.status, section.id);
            nonCompliantItems.push({
              audit_item_id: item.id,
              section_name: `${section.icon} ${section.title}`,
              control_text: item.text,
              audit_status: data.status,
              action_description: data.notes || defaultNonComplianceNotes[item.id] || "",
              priority,
              responsible: "",
              deadline: getDefaultDeadline(priority),
              status: "pendiente",
              notes: "",
            });
          }
        }
      });
    });

    if (totalNonCompliant === 0) {
      setGenerateMsg({ type: "warning", text: "No hay controles marcados como 'No Cumple' o 'Parcial' en la auditoría. Primero evalúa los controles en la sección de Auditoría." });
      setTimeout(() => setGenerateMsg(null), 8000);
      return;
    }

    if (nonCompliantItems.length === 0) {
      setGenerateMsg({ type: "warning", text: `Todos los ${alreadyExist} controles no conformes ya tienen tareas asignadas en el plan de acción.` });
      setTimeout(() => setGenerateMsg(null), 6000);
      return;
    }

    setSyncing(true);
    try {
      for (const task of nonCompliantItems) {
        await client.entities.action_plans.create({
          data: {
            audit_item_id: task.audit_item_id,
            section_name: task.section_name,
            control_text: task.control_text,
            audit_status: task.audit_status,
            action_description: task.action_description,
            priority: task.priority,
            responsible: task.responsible,
            deadline: task.deadline,
            status: task.status,
            notes: task.notes,
          },
        });
      }
      await loadTasks();
      setGenerateMsg({ type: "success", text: `Se generaron ${nonCompliantItems.length} tareas nuevas a partir de la auditoría.` });
      setTimeout(() => setGenerateMsg(null), 5000);
    } catch (err) {
      console.error("Error generating tasks:", err);
      setGenerateMsg({ type: "error", text: "Error al crear las tareas. Verifica tu conexión e inténtalo de nuevo." });
      setTimeout(() => setGenerateMsg(null), 6000);
    } finally {
      setSyncing(false);
    }
  };

  // Save/update task
  const saveTask = async (task: ActionPlanTask) => {
    setSaving(true);
    try {
      if (task.id) {
        await client.entities.action_plans.update({
          id: String(task.id),
          data: {
            audit_item_id: task.audit_item_id,
            section_name: task.section_name,
            control_text: task.control_text,
            audit_status: task.audit_status,
            action_description: task.action_description,
            priority: task.priority,
            responsible: task.responsible,
            deadline: task.deadline,
            status: task.status,
            notes: task.notes,
          },
        });
      } else {
        await client.entities.action_plans.create({
          data: {
            audit_item_id: task.audit_item_id,
            section_name: task.section_name,
            control_text: task.control_text,
            audit_status: task.audit_status,
            action_description: task.action_description,
            priority: task.priority,
            responsible: task.responsible,
            deadline: task.deadline,
            status: task.status,
            notes: task.notes,
          },
        });
      }
      await loadTasks();
      setDialogOpen(false);
      setEditingTask(null);
    } catch (err) {
      console.error("Error saving task:", err);
    } finally {
      setSaving(false);
    }
  };

  // Delete task
  const deleteTask = async (taskId: number) => {
    try {
      await client.entities.action_plans.delete({ id: String(taskId) });
      await loadTasks();
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // Quick status update
  const updateTaskStatus = async (task: ActionPlanTask, newStatus: string) => {
    if (!task.id) return;
    try {
      await client.entities.action_plans.update({
        id: String(task.id),
        data: { status: newStatus },
      });
      await loadTasks();
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  // AI Executive Summary Generation
  const generateAISummary = async () => {
    if (tasks.length === 0) return;

    setAiGenerating(true);
    setAiSummary("");
    setShowSummary(true);

    // Build context from tasks
    const tasksSummary = tasks.map((t) => {
      const prioLabel = priorityConfig[t.priority as keyof typeof priorityConfig]?.label || t.priority;
      const stLabel = statusConfig[t.status as keyof typeof statusConfig]?.label || t.status;
      return `- [${prioLabel}] ${t.control_text} | Sección: ${t.section_name} | Estado auditoría: ${t.audit_status === "no_cumple" ? "No Cumple" : "Parcial"} | Estado tarea: ${stLabel} | Responsable: ${t.responsible || "Sin asignar"} | Fecha límite: ${t.deadline || "Sin fecha"} | Acción: ${t.action_description}`;
    }).join("\n");

    const statsText = `Total tareas: ${taskStats.total}, Completadas: ${taskStats.completada}, En progreso: ${taskStats.enProgreso}, Pendientes: ${taskStats.pendiente}, Prioridad Alta: ${taskStats.alta}, Vencidas: ${taskStats.overdue}`;

    const systemPrompt = `Eres un consultor experto en seguridad de la información y cumplimiento ISO 27001:2022. Tu tarea es generar un resumen ejecutivo profesional en español del estado del plan de acción de una auditoría de sistemas.

El resumen debe incluir las siguientes secciones con formato Markdown:

## 📊 Resumen Ejecutivo
Un párrafo conciso del estado general del plan de acción.

## 🔴 Análisis de Riesgos Críticos
Identifica los principales riesgos basados en los controles no conformes de prioridad alta. Explica el impacto potencial de cada riesgo.

## 📋 Recomendaciones Priorizadas
Lista numerada de recomendaciones concretas y accionables, ordenadas por prioridad. Cada recomendación debe ser específica y vinculada a los controles no conformes.

## ⏱️ Cronograma Sugerido
Propón un cronograma de implementación realista basado en las prioridades y fechas límite actuales.

## 📈 Indicadores de Seguimiento
Sugiere KPIs para monitorear el progreso del plan de acción.

Usa un tono profesional pero accesible. Sé específico con los controles mencionados.`;

    const userMessage = `Aquí están las estadísticas del plan de acción:
${statsText}

Y aquí están todas las tareas del plan de acción:
${tasksSummary}

Genera el resumen ejecutivo completo.`;

    try {
      await client.ai.gentxt({
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        model: "deepseek-v3.2",
        stream: true,
        onChunk: (chunk: { content?: string }) => {
          if (chunk.content) {
            setAiSummary((prev) => prev + chunk.content);
          }
        },
        onComplete: () => {
          setAiGenerating(false);
        },
        onError: (error: { message?: string }) => {
          console.error("AI generation error:", error);
          setAiSummary("Error al generar el resumen. Por favor, inténtalo de nuevo.");
          setAiGenerating(false);
        },
        timeout: 60_000,
      });
    } catch (err) {
      console.error("AI generation error:", err);
      setAiSummary("Error al generar el resumen. Por favor, inténtalo de nuevo.");
      setAiGenerating(false);
    }
  };

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      if (filterPriority !== "all" && t.priority !== filterPriority) return false;
      if (filterStatus !== "all" && t.status !== filterStatus) return false;
      return true;
    });
  }, [tasks, filterPriority, filterStatus]);

  // Sort: alta first, then by deadline
  const sortedTasks = useMemo(() => {
    const priorityOrder: Record<string, number> = { alta: 0, media: 1, baja: 2 };
    return [...filteredTasks].sort((a, b) => {
      const pa = priorityOrder[a.priority] ?? 1;
      const pb = priorityOrder[b.priority] ?? 1;
      if (pa !== pb) return pa - pb;
      return (a.deadline || "").localeCompare(b.deadline || "");
    });
  }, [filteredTasks]);

  // Stats
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completada = tasks.filter((t) => t.status === "completada").length;
    const enProgreso = tasks.filter((t) => t.status === "en_progreso").length;
    const pendiente = tasks.filter((t) => t.status === "pendiente").length;
    const alta = tasks.filter((t) => t.priority === "alta").length;
    const overdue = tasks.filter((t) => {
      if (!t.deadline || t.status === "completada") return false;
      return new Date(t.deadline) < new Date();
    }).length;
    return { total, completada, enProgreso, pendiente, alta, overdue };
  }, [tasks]);

  const completionPct = taskStats.total > 0 ? Math.round((taskStats.completada / taskStats.total) * 100) : 0;

  // Download Word report
  const [downloading, setDownloading] = useState(false);

  const downloadReport = async () => {
    setDownloading(true);
    try {
      await generateWordReport(
        sortedTasks,
        taskStats,
        completionPct,
        aiSummary && !aiGenerating ? aiSummary : undefined
      );
    } catch (err) {
      console.error("Error generating Word report:", err);
    } finally {
      setDownloading(false);
    }
  };

  const handleLogin = async () => {
    try {
      await client.auth.toLogin();
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  const openEditDialog = (task: ActionPlanTask) => {
    setEditingTask({ ...task });
    setDialogOpen(true);
  };

  const openNewDialog = () => {
    setEditingTask({
      audit_item_id: "manual",
      section_name: "Manual",
      control_text: "",
      audit_status: "no_cumple",
      action_description: "",
      priority: "media",
      responsible: "",
      deadline: getDefaultDeadline("media"),
      status: "pendiente",
      notes: "",
    });
    setDialogOpen(true);
  };

  // Simple markdown renderer for AI summary
  const renderMarkdown = (text: string) => {
    const lines = text.split("\n");
    const elements: JSX.Element[] = [];

    lines.forEach((line, i) => {
      if (line.startsWith("## ")) {
        elements.push(
          <h2 key={i} className="text-lg font-bold text-white mt-6 mb-3 first:mt-0">
            {line.replace("## ", "")}
          </h2>
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          <h3 key={i} className="text-base font-semibold text-slate-200 mt-4 mb-2">
            {line.replace("### ", "")}
          </h3>
        );
      } else if (line.startsWith("- ") || line.startsWith("* ")) {
        elements.push(
          <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-disc">
            {line.replace(/^[-*] /, "")}
          </li>
        );
      } else if (/^\d+\.\s/.test(line)) {
        elements.push(
          <li key={i} className="text-slate-300 text-sm ml-4 mb-1 list-decimal">
            {line.replace(/^\d+\.\s/, "")}
          </li>
        );
      } else if (line.startsWith("**") && line.endsWith("**")) {
        elements.push(
          <p key={i} className="text-slate-200 text-sm font-semibold mb-1">
            {line.replace(/\*\*/g, "")}
          </p>
        );
      } else if (line.trim() === "") {
        elements.push(<div key={i} className="h-2" />);
      } else {
        elements.push(
          <p key={i} className="text-slate-300 text-sm mb-1 leading-relaxed">
            {line}
          </p>
        );
      }
    });

    return elements;
  };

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
              <Link to="/"><Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">Dashboard</Button></Link>
              <Link to="/documents"><Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">Documentos</Button></Link>
              <Link to="/checklist"><Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">Anexo A</Button></Link>
              <Link to="/auditoria"><Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">Auditoría</Button></Link>
              <Link to="/plan-accion"><Button variant="ghost" className="text-white bg-slate-700/50">Plan de Acción</Button></Link>
              <Link to="/empresa"><Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">Empresa</Button></Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <ListTodo className="h-8 w-8 text-blue-500" />
            Plan de Acción
          </h1>
          <p className="text-slate-400 mt-2">
            Tareas priorizadas generadas automáticamente a partir de los controles que no cumplen en la auditoría.
          </p>
        </div>

        {/* Auth check */}
        {!isAuthenticated ? (
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-12 text-center">
              <LogIn className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">Inicia sesión para continuar</h2>
              <p className="text-slate-400 mb-6">
                El Plan de Acción requiere autenticación para guardar y gestionar tus tareas en la nube.
              </p>
              <Button onClick={handleLogin} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <LogIn className="h-5 w-5 mr-2" />
                Iniciar Sesión
              </Button>
            </CardContent>
          </Card>
        ) : loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
            <span className="ml-3 text-slate-400">Cargando plan de acción...</span>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-white">{taskStats.total}</p>
                  <p className="text-slate-400 text-xs">Total</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">{taskStats.completada}</p>
                  <p className="text-slate-400 text-xs">Completadas</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-amber-400">{taskStats.enProgreso}</p>
                  <p className="text-slate-400 text-xs">En Progreso</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-slate-400">{taskStats.pendiente}</p>
                  <p className="text-slate-400 text-xs">Pendientes</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-red-400">{taskStats.alta}</p>
                  <p className="text-slate-400 text-xs">Prioridad Alta</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-orange-400">{taskStats.overdue}</p>
                  <p className="text-slate-400 text-xs">Vencidas</p>
                </CardContent>
              </Card>
            </div>

            {/* Progress */}
            <Card className="bg-[#1E293B] border-slate-700/50 mb-6">
              <CardContent className="p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-300">Progreso del Plan de Acción</span>
                  <span className="text-green-400 font-semibold">{completionPct}%</span>
                </div>
                <Progress value={completionPct} className="h-2 bg-slate-700" />
              </CardContent>
            </Card>

            {/* AI Summary Section */}
            {showSummary && (
              <Card className="bg-gradient-to-br from-[#1E293B] to-[#1a2744] border-blue-500/30 mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/5 rounded-full translate-y-1/2 -translate-x-1/2" />
                <CardContent className="p-6 relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-blue-400" />
                      <h3 className="text-lg font-bold text-white">Resumen Ejecutivo con IA</h3>
                      {aiGenerating && (
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs animate-pulse">
                          Generando...
                        </Badge>
                      )}
                    </div>
                    <button
                      onClick={() => setShowSummary(false)}
                      className="p-1.5 rounded hover:bg-slate-700/50 text-slate-500 hover:text-slate-300 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div ref={summaryRef} className="max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {aiSummary ? (
                      renderMarkdown(aiSummary)
                    ) : aiGenerating ? (
                      <div className="flex items-center gap-3 py-8 justify-center">
                        <Loader2 className="h-6 w-6 text-blue-400 animate-spin" />
                        <span className="text-slate-400">Analizando controles y generando resumen ejecutivo...</span>
                      </div>
                    ) : null}
                  </div>
                  {aiSummary && !aiGenerating && (
                    <div className="mt-4 pt-4 border-t border-slate-700/50 flex gap-2">
                      <Button
                        onClick={generateAISummary}
                        variant="outline"
                        size="sm"
                        className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
                      >
                        <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
                        Regenerar
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mb-6">
              <Button
                onClick={generateFromAudit}
                disabled={syncing}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                {syncing ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <RefreshCw className="h-4 w-4 mr-2" />}
                Generar desde Auditoría
              </Button>
              <Button
                onClick={generateAISummary}
                disabled={aiGenerating || tasks.length === 0}
                className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white"
              >
                {aiGenerating ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                Resumen Ejecutivo IA
              </Button>
              <Button onClick={openNewDialog} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent">
                <Plus className="h-4 w-4 mr-2" />
                Añadir Tarea Manual
              </Button>
              <Button onClick={downloadReport} disabled={downloading} variant="outline" className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent">
                {downloading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <FileText className="h-4 w-4 mr-2" />}
                Descargar Word
              </Button>

              {/* Generate feedback message */}
              {generateMsg && (
                <div className={`flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg border animate-in fade-in ${
                  generateMsg.type === "success" ? "bg-green-500/10 border-green-500/30 text-green-400" :
                  generateMsg.type === "warning" ? "bg-amber-500/10 border-amber-500/30 text-amber-400" :
                  "bg-red-500/10 border-red-500/30 text-red-400"
                }`}>
                  {generateMsg.type === "success" ? <CheckCircle2 className="h-4 w-4 flex-shrink-0" /> :
                   generateMsg.type === "warning" ? <AlertTriangle className="h-4 w-4 flex-shrink-0" /> :
                   <AlertTriangle className="h-4 w-4 flex-shrink-0" />}
                  <span>{generateMsg.text}</span>
                </div>
              )}

              {/* Filters */}
              <div className="flex items-center gap-2 ml-auto">
                <Filter className="h-4 w-4 text-slate-500" />
                <Select value={filterPriority} onValueChange={setFilterPriority}>
                  <SelectTrigger className="w-[130px] bg-[#0F172A] border-slate-700 text-slate-300 h-9">
                    <SelectValue placeholder="Prioridad" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1E293B] border-slate-700">
                    <SelectItem value="all">Todas</SelectItem>
                    <SelectItem value="alta">Alta</SelectItem>
                    <SelectItem value="media">Media</SelectItem>
                    <SelectItem value="baja">Baja</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[140px] bg-[#0F172A] border-slate-700 text-slate-300 h-9">
                    <SelectValue placeholder="Estado" />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1E293B] border-slate-700">
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="pendiente">Pendiente</SelectItem>
                    <SelectItem value="en_progreso">En Progreso</SelectItem>
                    <SelectItem value="completada">Completada</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Task List */}
            {sortedTasks.length === 0 ? (
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-12 text-center">
                  <AlertTriangle className="h-12 w-12 text-amber-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">No hay tareas en el plan de acción</h3>
                  <p className="text-slate-400 mb-4">
                    Primero completa la auditoría marcando controles como &quot;No Cumple&quot; o &quot;Parcial&quot;, luego haz clic en &quot;Generar desde Auditoría&quot;.
                  </p>
                  <Link to="/auditoria">
                    <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                      Ir a la Auditoría
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {sortedTasks.map((task) => {
                  const prio = priorityConfig[task.priority as keyof typeof priorityConfig] || priorityConfig.media;
                  const st = statusConfig[task.status as keyof typeof statusConfig] || statusConfig.pendiente;
                  const PrioIcon = prio.icon;
                  const StatusIcon = st.icon;
                  const isOverdue = task.deadline && task.status !== "completada" && new Date(task.deadline) < new Date();

                  return (
                    <Card key={task.id} className={`bg-[#1E293B] border-slate-700/50 overflow-hidden transition-all hover:border-slate-600 ${isOverdue ? "border-l-4 border-l-red-500" : ""}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start gap-4">
                          <div className={`flex-shrink-0 mt-1 p-2 rounded-lg ${prio.bgColor}`}>
                            <PrioIcon className={`h-5 w-5 ${prio.color}`} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <h3 className="text-white font-medium text-sm">{task.control_text}</h3>
                                <p className="text-slate-500 text-xs mt-0.5">{task.section_name}</p>
                              </div>
                              <div className="flex items-center gap-1.5 flex-shrink-0">
                                <Badge className={`${prio.bgColor} ${prio.color} ${prio.borderColor} text-xs`}>
                                  {prio.label}
                                </Badge>
                                <Badge className={`${st.bgColor} ${st.color} ${st.borderColor} text-xs`}>
                                  <StatusIcon className="h-3 w-3 mr-1" />
                                  {st.label}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-slate-400 text-xs mt-2 line-clamp-2">{task.action_description}</p>
                            <div className="flex items-center gap-4 mt-3 text-xs">
                              <span className="flex items-center gap-1 text-slate-500">
                                <User className="h-3 w-3" />
                                {task.responsible || "Sin asignar"}
                              </span>
                              <span className={`flex items-center gap-1 ${isOverdue ? "text-red-400" : "text-slate-500"}`}>
                                <Calendar className="h-3 w-3" />
                                {task.deadline || "Sin fecha"}
                                {isOverdue && " (Vencida)"}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 mt-3">
                              {(["pendiente", "en_progreso", "completada"] as const).map((s) => {
                                const sc = statusConfig[s];
                                const isActive = task.status === s;
                                return (
                                  <button
                                    key={s}
                                    onClick={() => updateTaskStatus(task, s)}
                                    className={`px-2.5 py-1 rounded text-xs font-medium border transition-all ${
                                      isActive
                                        ? `${sc.bgColor} ${sc.color} ${sc.borderColor}`
                                        : "bg-slate-800/50 text-slate-600 border-slate-700 hover:bg-slate-700/50 hover:text-slate-400"
                                    }`}
                                  >
                                    {sc.label}
                                  </button>
                                );
                              })}
                              <div className="ml-auto flex gap-1">
                                <button
                                  onClick={() => openEditDialog(task)}
                                  className="p-1.5 rounded hover:bg-slate-700/50 text-slate-500 hover:text-blue-400 transition-colors"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => task.id && deleteTask(task.id)}
                                  className="p-1.5 rounded hover:bg-slate-700/50 text-slate-500 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#1E293B] border-slate-700 text-slate-100 max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingTask?.id ? "Editar Tarea" : "Nueva Tarea"}
            </DialogTitle>
          </DialogHeader>
          {editingTask && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Control / Descripción</label>
                <Input
                  value={editingTask.control_text}
                  onChange={(e) => setEditingTask({ ...editingTask, control_text: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-slate-200"
                  placeholder="Descripción del control..."
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Acción Correctiva</label>
                <Textarea
                  value={editingTask.action_description}
                  onChange={(e) => setEditingTask({ ...editingTask, action_description: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-slate-200 min-h-[80px]"
                  placeholder="Describe la acción correctiva..."
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Prioridad</label>
                  <Select value={editingTask.priority} onValueChange={(v) => setEditingTask({ ...editingTask, priority: v })}>
                    <SelectTrigger className="bg-[#0F172A] border-slate-700 text-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1E293B] border-slate-700">
                      <SelectItem value="alta">🔴 Alta</SelectItem>
                      <SelectItem value="media">🟡 Media</SelectItem>
                      <SelectItem value="baja">🔵 Baja</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Estado</label>
                  <Select value={editingTask.status} onValueChange={(v) => setEditingTask({ ...editingTask, status: v })}>
                    <SelectTrigger className="bg-[#0F172A] border-slate-700 text-slate-200">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1E293B] border-slate-700">
                      <SelectItem value="pendiente">Pendiente</SelectItem>
                      <SelectItem value="en_progreso">En Progreso</SelectItem>
                      <SelectItem value="completada">Completada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Responsable</label>
                  <Input
                    value={editingTask.responsible}
                    onChange={(e) => setEditingTask({ ...editingTask, responsible: e.target.value })}
                    className="bg-[#0F172A] border-slate-700 text-slate-200"
                    placeholder="Nombre del responsable..."
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block">Fecha Límite</label>
                  <Input
                    type="date"
                    value={editingTask.deadline}
                    onChange={(e) => setEditingTask({ ...editingTask, deadline: e.target.value })}
                    className="bg-[#0F172A] border-slate-700 text-slate-200"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-slate-400 mb-1 block">Notas Adicionales</label>
                <Textarea
                  value={editingTask.notes}
                  onChange={(e) => setEditingTask({ ...editingTask, notes: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-slate-200 min-h-[60px]"
                  placeholder="Notas adicionales..."
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-slate-600 text-slate-300 !bg-transparent">
              Cancelar
            </Button>
            <Button
              onClick={() => editingTask && saveTask(editingTask)}
              disabled={saving}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
              Guardar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}