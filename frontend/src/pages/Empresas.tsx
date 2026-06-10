import { useState, useEffect, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  fetchCompanies,
  createCompany,
  updateCompany,
  deleteCompany,
  Company,
  CompanyCreateData,
  CompanyUpdateData,
} from "@/lib/companiesApi";
import { client } from "@/lib/api";
import { useI18n, interpolate } from "@/lib/i18n";
import {
  Building2,
  Plus,
  Search,
  Edit3,
  Trash2,
  Loader2,
  LogIn,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  MapPin,
  Phone,
  Mail,
  User,
  Calendar,
  FileText,
  AlertTriangle,
} from "lucide-react";

const PAGE_SIZE = 12;

export default function Empresas() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [companies, setCompanies] = useState<Company[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [saving, setSaving] = useState(false);
  const [deleteConfirmId, setDeleteConfirmId] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Form state
  const [formData, setFormData] = useState<CompanyCreateData>({
    name: "",
    sector: "",
    address: "",
    phone: "",
    email: "",
    contact_person: "",
    audit_type: "",
    audit_date: "",
    audit_status: "pendiente",
    notes: "",
  });

  const auditStatusConfig: Record<string, { label: string; color: string; bgColor: string; borderColor: string }> = useMemo(() => ({
    pendiente: { label: t.status_pending, color: "text-slate-400", bgColor: "bg-slate-500/10", borderColor: "border-slate-500/30" },
    en_progreso: { label: t.status_in_progress, color: "text-amber-400", bgColor: "bg-amber-500/10", borderColor: "border-amber-500/30" },
    completada: { label: t.status_completed, color: "text-green-400", bgColor: "bg-green-500/10", borderColor: "border-green-500/30" },
    no_iniciada: { label: t.status_not_started, color: "text-red-400", bgColor: "bg-red-500/10", borderColor: "border-red-500/30" },
  }), [t]);

  const auditTypeOptions = useMemo(() => [
    { value: "Interna", label: t.audit_type_internal },
    { value: "Externa", label: t.audit_type_external },
    { value: "Certificación", label: t.audit_type_certification },
    { value: "Seguimiento", label: t.audit_type_followup },
    { value: "Pre-auditoría", label: t.audit_type_pre_audit },
  ], [t]);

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

  // Load companies
  const loadCompanies = useCallback(async () => {
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const query: Record<string, unknown> = {};
      if (searchQuery.trim()) {
        query.name = { like: searchQuery.trim() };
      }
      const result = await fetchCompanies({
        skip: page * PAGE_SIZE,
        limit: PAGE_SIZE,
        query: Object.keys(query).length > 0 ? query : undefined,
        sort: "-created_at",
      });
      setCompanies(result.items || []);
      setTotal(result.total || 0);
    } catch (err) {
      console.error("Error loading companies:", err);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, page, searchQuery]);

  useEffect(() => {
    loadCompanies();
  }, [loadCompanies]);

  // Debounced search
  const [searchTimeout, setSearchTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setPage(0);
    if (searchTimeout) clearTimeout(searchTimeout);
    const timeout = setTimeout(() => {
      setPage(0);
    }, 300);
    setSearchTimeout(timeout);
  };

  const totalPages = Math.ceil(total / PAGE_SIZE);

  // Open create dialog
  const openCreateDialog = () => {
    setErrorMessage(null);
    setEditingCompany(null);
    setFormData({
      name: "",
      sector: "",
      address: "",
      phone: "",
      email: "",
      contact_person: "",
      audit_type: "",
      audit_date: "",
      audit_status: "pendiente",
      notes: "",
    });
    setDialogOpen(true);
  };

  // Open edit dialog
  const openEditDialog = (company: Company) => {
    setErrorMessage(null);
    setEditingCompany(company);
    setFormData({
      name: company.name || "",
      sector: company.sector || "",
      address: company.address || "",
      phone: company.phone || "",
      email: company.email || "",
      contact_person: company.contact_person || "",
      audit_type: company.audit_type || "",
      audit_date: company.audit_date || "",
      audit_status: company.audit_status || "pendiente",
      notes: company.notes || "",
    });
    setDialogOpen(true);
  };

  // Extract error message
  const extractErrorMessage = (err: unknown): string => {
    const error = err as { response?: { status?: number; data?: { detail?: string | unknown } }; message?: string };
    if (error?.response?.status === 401 || error?.response?.status === 403) {
      return t.empresas_login_desc;
    }
    const detail = error?.response?.data?.detail;
    if (typeof detail === "string") return detail;
    if (detail) return JSON.stringify(detail);
    return error?.message || t.common_error;
  };

  // Save company
  const handleSave = async () => {
    if (!formData.name.trim()) return;
    setErrorMessage(null);
    setSaving(true);
    try {
      if (editingCompany) {
        const updateData: CompanyUpdateData = {};
        Object.entries(formData).forEach(([key, value]) => {
          if (value !== undefined && value !== null && value !== "") {
            (updateData as Record<string, string>)[key] = value;
          }
        });
        await updateCompany(editingCompany.id, updateData);
      } else {
        await createCompany(formData);
      }
      setDialogOpen(false);
      setEditingCompany(null);
      await loadCompanies();
    } catch (err) {
      console.error("Error saving company:", err);
      setErrorMessage(extractErrorMessage(err));
      const error = err as { response?: { status?: number } };
      if (error?.response?.status === 401 || error?.response?.status === 403) {
        try {
          const user = await client.auth.me();
          setIsAuthenticated(!!user?.data);
        } catch {
          setIsAuthenticated(false);
        }
      }
    } finally {
      setSaving(false);
    }
  };

  // Delete company
  const handleDelete = async (id: number) => {
    setErrorMessage(null);
    try {
      await deleteCompany(id);
      setDeleteConfirmId(null);
      await loadCompanies();
    } catch (err) {
      console.error("Error deleting company:", err);
      setErrorMessage(extractErrorMessage(err));
    }
  };

  // Navigate to audit with company context
  const goToAudit = (company?: Company) => {
    if (company) {
      localStorage.setItem("iso27001_audit_company", JSON.stringify({
        id: company.id,
        name: company.name,
        audit_type: company.audit_type,
        audit_date: company.audit_date,
      }));
    }
    navigate("/auditoria");
  };

  const handleLogin = async () => {
    try {
      await client.auth.toLogin();
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  // Stats
  const stats = useMemo(() => {
    const pendiente = companies.filter((c) => c.audit_status === "pendiente" || !c.audit_status).length;
    const enProgreso = companies.filter((c) => c.audit_status === "en_progreso").length;
    const completada = companies.filter((c) => c.audit_status === "completada").length;
    return { total, pendiente, enProgreso, completada };
  }, [companies, total]);

  return (
    <Layout>
      <div className="text-slate-100">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Building2 className="h-8 w-8 text-blue-500" />
              {t.empresas_title}
            </h1>
            <p className="text-slate-400 mt-2">
              {t.empresas_subtitle}
            </p>
          </div>
          <div className="flex gap-3">
            <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="h-4 w-4 mr-2" />
              {t.empresas_new}
            </Button>
            <Button onClick={() => goToAudit()} className="bg-green-600 hover:bg-green-700 text-white">
              <ClipboardCheck className="h-4 w-4 mr-2" />
              {t.empresas_new_audit}
            </Button>
          </div>
        </div>

        {/* Auth check */}
        {!isAuthenticated ? (
          <Card className="bg-[#1E293B] border-slate-700/50">
            <CardContent className="p-12 text-center">
              <LogIn className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h2 className="text-xl font-bold text-white mb-2">{t.empresas_login_title}</h2>
              <p className="text-slate-400 mb-6">
                {t.empresas_login_desc}
              </p>
              <Button onClick={handleLogin} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">
                <LogIn className="h-5 w-5 mr-2" />
                {t.common_login}
              </Button>
            </CardContent>
          </Card>
        ) : loading && companies.length === 0 ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-8 w-8 text-blue-500 animate-spin" />
            <span className="ml-3 text-slate-400">{t.common_loading}</span>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-white">{stats.total}</p>
                  <p className="text-slate-400 text-xs">{t.empresas_total}</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-slate-400">{stats.pendiente}</p>
                  <p className="text-slate-400 text-xs">{t.empresas_pending}</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-amber-400">{stats.enProgreso}</p>
                  <p className="text-slate-400 text-xs">{t.empresas_in_progress}</p>
                </CardContent>
              </Card>
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold text-green-400">{stats.completada}</p>
                  <p className="text-slate-400 text-xs">{t.empresas_completed}</p>
                </CardContent>
              </Card>
            </div>

            {/* Search */}
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
              <Input
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder={t.empresas_search_placeholder}
                className="pl-10 bg-[#1E293B] border-slate-700 text-white placeholder:text-slate-500 focus:border-blue-500"
              />
            </div>

            {/* Company Grid */}
            {companies.length === 0 ? (
              <Card className="bg-[#1E293B] border-slate-700/50">
                <CardContent className="p-12 text-center">
                  <Building2 className="h-12 w-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">{t.empresas_no_companies}</h3>
                  <p className="text-slate-400 mb-4">
                    {t.empresas_no_companies_desc}
                  </p>
                  <Button onClick={openCreateDialog} className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-2" />
                    {t.empresas_add}
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {companies.map((company) => {
                  const status = auditStatusConfig[company.audit_status || "pendiente"] || auditStatusConfig.pendiente;
                  return (
                    <Card key={company.id} className="bg-[#1E293B] border-slate-700/50 hover:border-slate-600 transition-all group">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between gap-2">
                          <CardTitle className="text-white text-base font-semibold leading-tight flex items-center gap-2">
                            <Building2 className="h-4 w-4 text-blue-500 shrink-0" />
                            <span className="truncate">{company.name}</span>
                          </CardTitle>
                          <Badge className={`${status.bgColor} ${status.color} ${status.borderColor} text-xs shrink-0`}>
                            {status.label}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0 pb-4">
                        <div className="space-y-1.5 text-xs text-slate-400 mb-4">
                          {company.sector && (
                            <div className="flex items-center gap-2">
                              <FileText className="h-3 w-3 text-slate-500" />
                              <span>{company.sector}</span>
                            </div>
                          )}
                          {company.address && (
                            <div className="flex items-center gap-2">
                              <MapPin className="h-3 w-3 text-slate-500" />
                              <span className="truncate">{company.address}</span>
                            </div>
                          )}
                          {company.phone && (
                            <div className="flex items-center gap-2">
                              <Phone className="h-3 w-3 text-slate-500" />
                              <span>{company.phone}</span>
                            </div>
                          )}
                          {company.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="h-3 w-3 text-slate-500" />
                              <span className="truncate">{company.email}</span>
                            </div>
                          )}
                          {company.contact_person && (
                            <div className="flex items-center gap-2">
                              <User className="h-3 w-3 text-slate-500" />
                              <span>{company.contact_person}</span>
                            </div>
                          )}
                          {company.audit_type && (
                            <div className="flex items-center gap-2">
                              <ClipboardCheck className="h-3 w-3 text-slate-500" />
                              <span>{t.form_audit_type}: {company.audit_type}</span>
                            </div>
                          )}
                          {company.audit_date && (
                            <div className="flex items-center gap-2">
                              <Calendar className="h-3 w-3 text-slate-500" />
                              <span>{company.audit_date}</span>
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 pt-3 border-t border-slate-700/50">
                          <Button
                            onClick={() => goToAudit(company)}
                            size="sm"
                            className="bg-green-600 hover:bg-green-700 text-white flex-1 h-8 text-xs"
                          >
                            <ClipboardCheck className="h-3.5 w-3.5 mr-1.5" />
                            {t.empresas_audit_btn}
                          </Button>
                          <Button
                            onClick={() => openEditDialog(company)}
                            size="sm"
                            variant="outline"
                            className="border-slate-600 text-slate-300 hover:bg-slate-700/50 h-8 text-xs !bg-transparent"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            onClick={() => setDeleteConfirmId(company.id)}
                            size="sm"
                            variant="outline"
                            className="border-slate-600 text-slate-300 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30 h-8 text-xs !bg-transparent"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  onClick={() => setPage((p) => Math.max(0, p - 1))}
                  disabled={page === 0}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-slate-400 text-sm px-3">
                  {interpolate(t.common_page_of, page + 1, totalPages)}
                </span>
                <Button
                  onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                  disabled={page >= totalPages - 1}
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-700/50 !bg-transparent"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="bg-[#1E293B] border-slate-700 text-slate-100 max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-white">
              {editingCompany ? t.empresas_edit : t.empresas_new}
            </DialogTitle>
          </DialogHeader>
          {errorMessage && (
            <div className="bg-red-500/10 border border-red-500/30 rounded-md p-3 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-red-300 text-xs">{errorMessage}</p>
            </div>
          )}
          <div className="space-y-4">
            <div>
              <Label className="text-slate-300 text-xs mb-1 block">{t.form_company_name} *</Label>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#0F172A] border-slate-700 text-white"
                placeholder="Ej: Acme Corporation S.L."
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_sector}</Label>
                <Input
                  value={formData.sector || ""}
                  onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-white"
                  placeholder="Ej: Tecnología"
                />
              </div>
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_audit_type}</Label>
                <Select
                  value={formData.audit_type || ""}
                  onValueChange={(v) => setFormData({ ...formData, audit_type: v })}
                >
                  <SelectTrigger className="bg-[#0F172A] border-slate-700 text-white">
                    <SelectValue placeholder={t.form_select} />
                  </SelectTrigger>
                  <SelectContent className="bg-[#1E293B] border-slate-700">
                    {auditTypeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div>
              <Label className="text-slate-300 text-xs mb-1 block">{t.form_address}</Label>
              <Input
                value={formData.address || ""}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="bg-[#0F172A] border-slate-700 text-white"
                placeholder="Ej: Calle Principal 123, Madrid"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_phone}</Label>
                <Input
                  value={formData.phone || ""}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-white"
                  placeholder="Ej: +34 91 123 4567"
                />
              </div>
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_email}</Label>
                <Input
                  value={formData.email || ""}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-white"
                  placeholder="Ej: info@empresa.com"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_contact_person}</Label>
                <Input
                  value={formData.contact_person || ""}
                  onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-white"
                  placeholder="Ej: Juan García"
                />
              </div>
              <div>
                <Label className="text-slate-300 text-xs mb-1 block">{t.form_audit_date}</Label>
                <Input
                  type="date"
                  value={formData.audit_date || ""}
                  onChange={(e) => setFormData({ ...formData, audit_date: e.target.value })}
                  className="bg-[#0F172A] border-slate-700 text-white"
                />
              </div>
            </div>
            <div>
              <Label className="text-slate-300 text-xs mb-1 block">{t.form_audit_status}</Label>
              <Select
                value={formData.audit_status || "pendiente"}
                onValueChange={(v) => setFormData({ ...formData, audit_status: v })}
              >
                <SelectTrigger className="bg-[#0F172A] border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1E293B] border-slate-700">
                  <SelectItem value="pendiente">{t.status_pending}</SelectItem>
                  <SelectItem value="en_progreso">{t.status_in_progress}</SelectItem>
                  <SelectItem value="completada">{t.status_completed}</SelectItem>
                  <SelectItem value="no_iniciada">{t.status_not_started}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-slate-300 text-xs mb-1 block">{t.form_notes}</Label>
              <Textarea
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="bg-[#0F172A] border-slate-700 text-white min-h-[60px]"
                placeholder="..."
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)} className="border-slate-600 text-slate-300 !bg-transparent">
              {t.common_cancel}
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving || !formData.name.trim()}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Plus className="h-4 w-4 mr-2" />}
              {editingCompany ? t.common_save : t.common_create}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmId !== null} onOpenChange={() => setDeleteConfirmId(null)}>
        <DialogContent className="bg-[#1E293B] border-slate-700 text-slate-100 max-w-sm">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-400" />
              {t.empresas_delete_title}
            </DialogTitle>
          </DialogHeader>
          <p className="text-slate-400 text-sm">
            {t.empresas_delete_desc}
          </p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteConfirmId(null)} className="border-slate-600 text-slate-300 !bg-transparent">
              {t.common_cancel}
            </Button>
            <Button
              onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              <Trash2 className="h-4 w-4 mr-2" />
              {t.common_delete}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
    </Layout>
  );
}