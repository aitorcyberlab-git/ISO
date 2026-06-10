import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getCompanyData, setCompanyData, CompanyData } from "@/lib/storage";
import { useI18n } from "@/lib/i18n";
import {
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
  const { t } = useI18n();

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
    { key: "companyName", label: t.settings_org_name, placeholder: "Ej: Acme Corporation S.L.", icon: Building2 },
    { key: "directorGeneral", label: t.settings_ceo, placeholder: "Ej: Juan García López", icon: User },
    { key: "ciso", label: t.settings_ciso, placeholder: "Ej: María Rodríguez Pérez", icon: User },
    { key: "directorTI", label: t.settings_it_director, placeholder: "Ej: Carlos Martínez Ruiz", icon: User },
    { key: "directorOperaciones", label: t.settings_ops_director, placeholder: "Ej: Ana Fernández Díaz", icon: User },
    { key: "directorComercial", label: t.settings_commercial_director, placeholder: "Ej: Pedro Sánchez Gómez", icon: User },
    { key: "departamentoLegal", label: t.settings_legal, placeholder: "Ej: Laura Torres Moreno", icon: User },
    { key: "responsableRRHH", label: t.settings_hr, placeholder: "Ej: Isabel Navarro Gil", icon: User },
    { key: "fecha", label: t.settings_date, placeholder: "Ej: 14/04/2026", icon: Calendar },
    { key: "version", label: t.settings_version, placeholder: "Ej: 1.0", icon: Hash },
  ];

  return (
    <Layout>
      <div className="text-slate-100">

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link to="/" className="inline-flex items-center text-slate-400 hover:text-blue-400 mb-6 text-sm">
          <ArrowLeft className="h-4 w-4 mr-1" />
          {t.common_back_dashboard}
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Building2 className="h-8 w-8 text-blue-500" />
            {t.settings_title}
          </h1>
          <p className="text-slate-400 mt-2">
            {t.settings_subtitle}
          </p>
        </div>

        <Card className="bg-[#1E293B] border-slate-700/50 mb-6">
          <CardHeader>
            <CardTitle className="text-white text-lg">{t.settings_general_info}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {fields.map((field) => {
              const Icon = field.icon;
              return (
                <div key={field.key} className="space-y-1.5">
                  <Label className="text-slate-300 flex items-center gap-2 text-sm">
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
              <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Save className="h-4 w-4 mr-2" />
                {t.settings_save_data}
              </Button>
              {saved && (
                <span className="text-green-400 flex items-center gap-1 text-sm">
                  <CheckCircle2 className="h-4 w-4" />
                  {t.settings_saved_ok}
                </span>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-[#1E293B] border-slate-700/50">
          <CardContent className="p-6">
            <h3 className="text-white font-medium mb-3">{t.settings_how_title}</h3>
            <ol className="space-y-2 text-slate-400 text-sm list-decimal list-inside">
              <li>{t.settings_how_1}</li>
              <li>{t.settings_how_2}</li>
              <li>{t.settings_how_3}</li>
              <li>{t.settings_how_4}</li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
    </Layout>
  );
}