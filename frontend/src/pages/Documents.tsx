import { useState, useMemo, useCallback } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { documents, categories } from "@/data/documents";
import { getDocumentProgress, setDocumentCompleted, setAllDocumentProgress } from "@/lib/storage";
import { useAutoSave } from "@/hooks/useAutoSave";
import { useI18n, interpolate } from "@/lib/i18n";
import {
  FileText,
  Search,
  ArrowLeft,
  Filter,
  CheckCircle2,
  Circle,
  Save,
  Loader2,
  AlertTriangle,
} from "lucide-react";

export default function Documents() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [docProgress, setDocProgress] = useState(getDocumentProgress());
  const [showMandatoryOnly, setShowMandatoryOnly] = useState(false);
  const [saved, setSaved] = useState(false);
  const { t } = useI18n();

  const autoSaveCallback = useCallback(() => {
    setAllDocumentProgress(docProgress);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }, [docProgress]);

  const { lastSaved, isSaving, saveNow, markDirty, isDirty } = useAutoSave({
    onSave: autoSaveCallback,
    interval: 8000,
    enabled: true,
  });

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
    setDocProgress({ ...getDocumentProgress() });
    setSaved(false);
    markDirty();
  };

  const handleSave = () => {
    setAllDocumentProgress(docProgress);
    setSaved(true);
    saveNow();
    setTimeout(() => setSaved(false), 3000);
  };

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
            <FileText className="h-8 w-8 text-blue-500" />
            {t.docs_title}
          </h1>
          <p className="text-slate-400 mt-2">
            {interpolate(t.docs_subtitle, documents.length)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-6">
          <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
            <Save className="h-4 w-4 mr-2" />
            {t.common_save_progress}
          </Button>
          {saved && (
            <span className="text-green-400 flex items-center gap-1 text-sm animate-in fade-in">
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
              placeholder={t.docs_search_placeholder}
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
              {t.docs_mandatory_only}
            </Button>
          </div>
        </div>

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
            {t.docs_all_tab} ({documents.length})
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

        {filteredDocs.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-300">{t.docs_no_docs}</h3>
            <p className="text-slate-500 mt-1">{t.docs_no_docs_desc}</p>
          </div>
        ) : (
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
                      {doc.mandatory ? t.docs_mandatory : t.docs_recommended}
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
                    {t.docs_clause} {doc.clause}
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
                      {t.docs_view_document}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
    </Layout>
  );
}