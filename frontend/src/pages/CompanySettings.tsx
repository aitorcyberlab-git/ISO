import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCompanyData, setCompanyData, CompanyData } from "@/lib/storage";
import {
  Shield,
  ArrowLeft,
  Building2,
  Save,
  CheckCircle2,
  User,
  Calendar,
  Hash,
} from "lucide-react";

export default function CompanySettings() {
  const [data, setData] = useState<CompanyData>(getCompanyData());
  const [saved, setSaved] = useState(false);

  const handleChange = (field: keyof CompanyData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setCompanyData(data);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const fields: { key: keyof CompanyData; label: string; placeholder: string; icon: typeof User }[] = [
    { key: "companyName", label: "Nombre de la Organización", placeholder: "Ej: Acme Corporation S.L.", icon: Building2 },
    { key: "directorGeneral", label: "Director General / CEO", placeholder: "Ej: Juan García López", icon: User },
    { key: "ciso", label: "CISO / Responsable de Seguridad", placeholder: "Ej: María Rodríguez Pérez", icon: User },
    { key: "directorTI", label: "Director de TI", placeholder: "Ej: Carlos Martínez Ruiz", icon: User },
    { key: "directorOperaciones", label: "Director de Operaciones", placeholder: "Ej: Ana Fernández Díaz", icon: User },
    { key: "directorComercial", label: "Director Comercial", placeholder: "Ej: Pedro Sánchez Gómez", icon: User },
    { key: "departamentoLegal", label: "Responsable Legal", placeholder: "Ej: Laura Torres Moreno", icon: User },
    { key: "responsableRRHH", label: "Responsable de RRHH", placeholder: "Ej: Isabel Navarro Gil", icon: User },
    { key: "fecha", label: "Fecha de Elaboración", placeholder: "Ej: 14/04/2026", icon: Calendar },
    { key: "version", label: "Versión del Documento", placeholder: "Ej: 1.0", icon: Hash },
  ];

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
                <Button variant="ghost" className="text-white bg-slate-700/50">
                  Empresa
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-6 text-sm">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Volver al Dashboard
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Building2 className="h-8 w-8 text-blue-500" />
            Datos de la Empresa
          </h1>
          <p className="text-slate-400 mt-2">
            Completa los datos de tu organización. Esta información se usará para auto-rellenar todos los documentos del SGSI.
          </p>
        </div>

        <Card className="bg-[#1E293B] border-slate-700/50">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Building2 className="h-5 w-5 text-blue-500" />
              Información General
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {fields.map((field) => {
              const Icon = field.icon;
              return (
                <div key={field.key} className="space-y-2">
                  <Label className="text-slate-300 flex items-center gap-2">
                    <Icon className="h-4 w-4 text-slate-500" />
                    {field.label}
                  </Label>
                  <Input
                    value={data[field.key]}
                    onChange={(e) => handleChange(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className="bg-[#0F172A] border-slate-700 text-white placeholder:text-slate-600 focus:border-blue-500"
                  />
                </div>
              );
            })}

            <div className="pt-4 flex items-center gap-3">
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                <Save className="h-4 w-4 mr-2" />
                Guardar Datos
              </Button>
              {saved && (
                <span className="text-green-400 flex items-center gap-1 text-sm animate-in fade-in">
                  <CheckCircle2 className="h-4 w-4" />
                  Datos guardados correctamente
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1E293B] border-slate-700/50 mt-6">
          <CardContent className="p-6">
            <h3 className="text-white font-semibold mb-2">💡 ¿Cómo funciona?</h3>
            <ul className="text-slate-400 text-sm space-y-2">
              <li className="flex gap-2">
                <span className="text-blue-400">1.</span>
                Rellena los datos de tu empresa en este formulario y guarda.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">2.</span>
                Ve a cualquier documento en la Biblioteca de Documentos.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">3.</span>
                Los campos editables aparecerán resaltados en azul. Haz clic para completarlos.
              </li>
              <li className="flex gap-2">
                <span className="text-blue-400">4.</span>
                Una vez completado, descarga el documento con toda la información de tu empresa.
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}