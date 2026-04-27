import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { documents, categories } from "@/data/documents";
import { getDocumentProgress, setDocumentCompleted } from "@/lib/storage";
import {
  Shield,
  FileText,
  Search,
  CheckSquare,
  ArrowLeft,
  Filter,
  CheckCircle2,
  Circle,
} from "lucide-react";

export default function Documents() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [docProgress, setDocProgress] = useState(getDocumentProgress());
  const [showMandatoryOnly, setShowMandatoryOnly] = useState(false);

  const filteredDocs = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        doc.title.toLowerCase().includes(search.toLowerCase()) ||
        doc.description.toLowerCase().includes(search.toLowerCase()) ||
        doc.clause.includes(search);
      const matchesCategory = !selectedCategory || doc.category === selectedCategory;
      const matchesMandatory = !showMandatoryOnly || doc.mandatory;
      return matchesSearch && matchesCategory && matchesMandatory;
    });
  }, [search, selectedCategory, showMandatoryOnly]);

  const toggleDocComplete = (docId: string) => {
    const newState = !docProgress[docId];
    setDocumentCompleted(docId, newState);
    setDocProgress({ ...docProgress, [docId]: newState });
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
              <Link to="/">
                <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-700/50">
                  Dashboard
                </Button>
              </Link>
              <Link to="/documents">
                <Button variant="ghost" className="text-white bg-slate-700/50">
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-4 text-sm">
            <ArrowLeft className="h-4 w-4 mr-1" />
            Volver al Dashboard
          </Link>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <FileText className="h-8 w-8 text-blue-500" />
            Biblioteca de Documentos
          </h1>
          <p className="text-slate-400 mt-2">
            {documents.length} plantillas de documentos para la implementación del SGSI
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
            <Input
              placeholder="Buscar por título, descripción o cláusula..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-[#1E293B] border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant={showMandatoryOnly ? "default" : "outline"}
              onClick={() => setShowMandatoryOnly(!showMandatoryOnly)}
              className={showMandatoryOnly
                ? "bg-blue-600 hover:bg-blue-700 text-white"
                : "border-slate-700 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
              }
              size="sm"
            >
              <Filter className="h-4 w-4 mr-1" />
              Solo Obligatorios
            </Button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          <Button
            variant={selectedCategory === null ? "default" : "outline"}
            onClick={() => setSelectedCategory(null)}
            size="sm"
            className={selectedCategory === null
              ? "bg-blue-600 hover:bg-blue-700 text-white"
              : "border-slate-700 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
            }
          >
            Todos ({documents.length})
          </Button>
          {categories.map((cat) => {
            const count = documents.filter((d) => d.category === cat.id).length;
            return (
              <Button
                key={cat.id}
                variant={selectedCategory === cat.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(cat.id)}
                size="sm"
                className={selectedCategory === cat.id
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "border-slate-700 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
                }
              >
                {cat.icon} {cat.name.split(". ")[1] || cat.name} ({count})
              </Button>
            );
          })}
        </div>

        {/* Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredDocs.map((doc) => (
            <Card
              key={doc.id}
              className={`bg-[#1E293B] border-slate-700/50 hover:border-blue-500/30 transition-all group ${
                docProgress[doc.id] ? "border-green-500/30" : ""
              }`}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <Badge
                    className={
                      doc.mandatory
                        ? "bg-red-500/20 text-red-400 border-red-500/30"
                        : "bg-slate-500/20 text-slate-400 border-slate-500/30"
                    }
                  >
                    {doc.mandatory ? "Obligatorio" : "Recomendado"}
                  </Badge>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      toggleDocComplete(doc.id);
                    }}
                    className="text-slate-500 hover:text-green-400 transition-colors"
                  >
                    {docProgress[doc.id] ? (
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                    ) : (
                      <Circle className="h-5 w-5" />
                    )}
                  </button>
                </div>
                <Badge variant="outline" className="mb-2 text-xs border-slate-600 text-slate-400">
                  Cláusula {doc.clause}
                </Badge>
                <h3 className="text-base font-semibold text-white mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                  {doc.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">{doc.description}</p>
                <Link to={`/documents/${doc.id}`}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full border-slate-600 text-slate-300 hover:bg-blue-600 hover:text-white hover:border-blue-600 !bg-transparent"
                  >
                    Ver Documento
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredDocs.length === 0 && (
          <div className="text-center py-16">
            <FileText className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <p className="text-slate-400 text-lg">No se encontraron documentos</p>
            <p className="text-slate-600 text-sm">Intenta ajustar los filtros de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}