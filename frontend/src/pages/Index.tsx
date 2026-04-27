import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { documents, categories } from "@/data/documents";
import { annexControls, annexCategories } from "@/data/annexA";
import {
  getOverallStats,
  getCategoryStats,
  getDocumentProgress,
} from "@/lib/storage";
import {
  Shield,
  FileText,
  CheckSquare,
  TrendingUp,
  ArrowRight,
  Lock,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from "lucide-react";

const HERO_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/275444/2026-04-14/ms6xodyaafba/hero-shield-security.png";
const DOCS_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/275444/2026-04-14/ms6xn4aaafbq/documents-library.png";
const CHECK_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/275444/2026-04-14/ms6xkpyaafaq/checklist-controls.png";
const DASH_IMG = "https://mgx-backend-cdn.metadl.com/generate/images/275444/2026-04-14/ms6xuiyaafaa/compliance-dashboard.png";

export default function Index() {
  const [stats, setStats] = useState(getOverallStats());
  const [docProgress, setDocProgress] = useState(getDocumentProgress());

  useEffect(() => {
    setStats(getOverallStats());
    setDocProgress(getDocumentProgress());
  }, []);

  const completedDocs = Object.values(docProgress).filter(Boolean).length;
  const totalDocs = documents.length;
  const docPercentage = totalDocs > 0 ? Math.round((completedDocs / totalDocs) * 100) : 0;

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

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F172A]/60 to-[#0F172A]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <Badge className="mb-4 bg-blue-500/20 text-blue-400 border-blue-500/30 text-sm px-4 py-1">
              Sistema de Gestión de Seguridad de la Información
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
              ISO 27001:2022
            </h1>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
              Gestiona todos los documentos y controles del Anexo A necesarios para la implementación
              y certificación de tu SGSI.
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/documents">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 text-base">
                  <FileText className="mr-2 h-5 w-5" />
                  Ver Documentos
                </Button>
              </Link>
              <Link to="/checklist">
                <Button variant="outline" className="border-slate-600 text-slate-200 hover:bg-slate-700/50 px-6 py-3 text-base !bg-transparent !hover:bg-slate-700/50">
                  <CheckSquare className="mr-2 h-5 w-5" />
                  Checklist Anexo A
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-[#1E293B] border-slate-700/50 hover:border-blue-500/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <FileText className="h-8 w-8 text-blue-500" />
                <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30">
                  {totalDocs}
                </Badge>
              </div>
              <h3 className="text-2xl font-bold text-white">{completedDocs}</h3>
              <p className="text-slate-400 text-sm">Documentos Completados</p>
              <Progress value={docPercentage} className="mt-3 h-2 bg-slate-700" />
            </CardContent>
          </Card>

          <Card className="bg-[#1E293B] border-slate-700/50 hover:border-green-500/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <CheckCircle2 className="h-8 w-8 text-green-500" />
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  {stats.totalControls}
                </Badge>
              </div>
              <h3 className="text-2xl font-bold text-white">{stats.completedControls}</h3>
              <p className="text-slate-400 text-sm">Controles Completados</p>
              <Progress value={stats.controlPercentage} className="mt-3 h-2 bg-slate-700" />
            </CardContent>
          </Card>

          <Card className="bg-[#1E293B] border-slate-700/50 hover:border-amber-500/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <Clock className="h-8 w-8 text-amber-500" />
                <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
                  En Curso
                </Badge>
              </div>
              <h3 className="text-2xl font-bold text-white">{stats.inProgressControls}</h3>
              <p className="text-slate-400 text-sm">Controles En Progreso</p>
            </CardContent>
          </Card>

          <Card className="bg-[#1E293B] border-slate-700/50 hover:border-red-500/30 transition-all">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-3">
                <AlertTriangle className="h-8 w-8 text-red-500" />
                <Badge className="bg-red-500/20 text-red-400 border-red-500/30">
                  Pendientes
                </Badge>
              </div>
              <h3 className="text-2xl font-bold text-white">{stats.pendingControls}</h3>
              <p className="text-slate-400 text-sm">Controles Pendientes</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Access Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Documents Overview */}
          <Card className="bg-[#1E293B] border-slate-700/50 overflow-hidden">
            <div className="relative h-40">
              <img src={DOCS_IMG} alt="Documentos" className="w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] to-transparent" />
              <div className="absolute bottom-4 left-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" />
                  Biblioteca de Documentos
                </h2>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-slate-400 mb-4">
                {totalDocs} plantillas de documentos organizadas por cláusulas ISO 27001:2022.
              </p>
              <div className="space-y-2 mb-4">
                {categories.slice(0, 4).map((cat) => {
                  const catDocs = documents.filter((d) => d.category === cat.id);
                  const catCompleted = catDocs.filter((d) => docProgress[d.id]).length;
                  return (
                    <div key={cat.id} className="flex items-center justify-between text-sm">
                      <span className="text-slate-300">
                        {cat.icon} {cat.name}
                      </span>
                      <span className="text-slate-500">
                        {catCompleted}/{catDocs.length}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Link to="/documents">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  Ver Todos los Documentos
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Annex A Overview */}
          <Card className="bg-[#1E293B] border-slate-700/50 overflow-hidden">
            <div className="relative h-40">
              <img src={CHECK_IMG} alt="Checklist" className="w-full h-full object-cover opacity-40" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E293B] to-transparent" />
              <div className="absolute bottom-4 left-6">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <CheckSquare className="h-5 w-5 text-green-500" />
                  Checklist Anexo A
                </h2>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="text-slate-400 mb-4">
                93 controles del Anexo A organizados en 4 categorías principales.
              </p>
              <div className="space-y-3 mb-4">
                {annexCategories.map((cat) => {
                  const catStats = getCategoryStats(cat.id, annexControls);
                  const pct = catStats.total > 0 ? Math.round((catStats.completed / catStats.total) * 100) : 0;
                  return (
                    <div key={cat.id}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-slate-300">
                          {cat.icon} {cat.name}
                        </span>
                        <span className="text-slate-500">
                          {catStats.completed}/{catStats.total} ({pct}%)
                        </span>
                      </div>
                      <Progress value={pct} className="h-1.5 bg-slate-700" />
                    </div>
                  );
                })}
              </div>
              <Link to="/checklist">
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Ver Checklist Completo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Progress Overview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <Card className="bg-[#1E293B] border-slate-700/50 overflow-hidden">
          <div className="relative h-32">
            <img src={DASH_IMG} alt="Dashboard" className="w-full h-full object-cover opacity-30" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#1E293B] to-transparent" />
            <div className="absolute inset-0 flex items-center px-6">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-blue-500" />
                  Progreso General de Implementación
                </h2>
                <p className="text-slate-400 text-sm mt-1">
                  Seguimiento del avance en la implementación del SGSI
                </p>
              </div>
            </div>
          </div>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-3">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#334155" strokeWidth="8" fill="none" />
                    <circle
                      cx="48" cy="48" r="40"
                      stroke="#3B82F6" strokeWidth="8" fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - docPercentage / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-lg font-bold text-white">{docPercentage}%</span>
                </div>
                <p className="text-slate-300 font-medium">Documentos</p>
                <p className="text-slate-500 text-sm">{completedDocs} de {totalDocs}</p>
              </div>

              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-3">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#334155" strokeWidth="8" fill="none" />
                    <circle
                      cx="48" cy="48" r="40"
                      stroke="#22C55E" strokeWidth="8" fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - stats.controlPercentage / 100)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-lg font-bold text-white">{stats.controlPercentage}%</span>
                </div>
                <p className="text-slate-300 font-medium">Controles Anexo A</p>
                <p className="text-slate-500 text-sm">{stats.completedControls} de {stats.totalControls}</p>
              </div>

              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-24 h-24 mb-3">
                  <svg className="w-24 h-24 transform -rotate-90">
                    <circle cx="48" cy="48" r="40" stroke="#334155" strokeWidth="8" fill="none" />
                    <circle
                      cx="48" cy="48" r="40"
                      stroke="#F59E0B" strokeWidth="8" fill="none"
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - (docPercentage + stats.controlPercentage) / 200)}`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute text-lg font-bold text-white">
                    {Math.round((docPercentage + stats.controlPercentage) / 2)}%
                  </span>
                </div>
                <p className="text-slate-300 font-medium">Progreso Total</p>
                <p className="text-slate-500 text-sm">Promedio general</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Lock className="h-4 w-4 text-blue-500" />
            <span className="text-slate-400 text-sm">
              ISO 27001:2022 - Sistema de Gestión de Seguridad de la Información
            </span>
          </div>
          <p className="text-slate-600 text-xs">
            Las plantillas proporcionadas son guías de referencia. Adapte cada documento a las necesidades específicas de su organización.
          </p>
        </div>
      </footer>
    </div>
  );
}