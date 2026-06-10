import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Shield, Menu, X, Globe, LogOut, Users } from "lucide-react";
import { useI18n, localeOptions, Locale } from "@/lib/i18n";
import { useAuth } from "@/lib/authContext";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { locale, setLocale, t } = useI18n();
  const { user, isAdmin, logout } = useAuth();

  const navItems = [
    { path: "/", label: t.nav_dashboard },
    { path: "/documents", label: t.nav_documents },
    { path: "/checklist", label: t.nav_annex },
    { path: "/auditoria", label: t.nav_audit },
    { path: "/plan-accion", label: t.nav_action_plan },
    { path: "/empresas", label: t.nav_companies },
    { path: "/empresa", label: t.nav_my_company },
    ...(isAdmin ? [{ path: "/usuarios", label: t.nav_users }] : []),
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const currentLocale = localeOptions.find((l) => l.code === locale);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="border-b border-slate-700/50 bg-[#0F172A]/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-blue-500" />
            <span className="text-xl font-bold">ISO 27001:2022</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path}>
                <Button
                  variant="ghost"
                  className={
                    isActive(item.path)
                      ? "text-white bg-slate-700/50"
                      : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                  }
                >
                  {item.path === "/usuarios" && <Users className="h-4 w-4 mr-1" />}
                  {item.label}
                </Button>
              </Link>
            ))}

            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-300 hover:text-white hover:bg-slate-700/50 ml-2 gap-1.5"
                >
                  <Globe className="h-4 w-4" />
                  <span className="text-xs">{currentLocale?.flag} {currentLocale?.code.toUpperCase()}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#1E293B] border-slate-700">
                {localeOptions.map((opt) => (
                  <DropdownMenuItem
                    key={opt.code}
                    onClick={() => setLocale(opt.code as Locale)}
                    className={`cursor-pointer ${
                      locale === opt.code
                        ? "text-blue-400 bg-blue-500/10"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span className="mr-2">{opt.flag}</span>
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User info and logout */}
            {user && (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="text-slate-300 hover:text-red-400 hover:bg-slate-700/50 ml-1 gap-1.5"
                title={t.common_logout}
              >
                <LogOut className="h-4 w-4" />
                <span className="text-xs hidden lg:inline">{user.display_name || user.username}</span>
              </Button>
            )}
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center gap-2 md:hidden">
            {/* Mobile Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-slate-300 hover:text-white"
                >
                  <Globe className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-[#1E293B] border-slate-700">
                {localeOptions.map((opt) => (
                  <DropdownMenuItem
                    key={opt.code}
                    onClick={() => setLocale(opt.code as Locale)}
                    className={`cursor-pointer ${
                      locale === opt.code
                        ? "text-blue-400 bg-blue-500/10"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    <span className="mr-2">{opt.flag}</span>
                    {opt.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0F172A] border-slate-700/50 w-72 p-0">
                <SheetTitle className="sr-only">{t.nav_navigation}</SheetTitle>
                <div className="flex items-center justify-between px-4 h-16 border-b border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <Shield className="h-6 w-6 text-blue-500" />
                    <span className="text-lg font-bold text-white">ISO 27001:2022</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setOpen(false)}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <div className="flex flex-col gap-1 p-4">
                  {navItems.map((item) => (
                    <Link key={item.path} to={item.path} onClick={() => setOpen(false)}>
                      <Button
                        variant="ghost"
                        className={`w-full justify-start text-base px-4 py-3 ${
                          isActive(item.path)
                            ? "text-white bg-slate-700/50"
                            : "text-slate-300 hover:text-white hover:bg-slate-700/50"
                        }`}
                      >
                        {item.label}
                      </Button>
                    </Link>
                  ))}

                  {/* Mobile logout */}
                  {user && (
                    <div className="border-t border-slate-700/50 mt-4 pt-4">
                      <p className="text-slate-400 text-sm px-4 mb-2">
                        {user.display_name || user.username}
                      </p>
                      <Button
                        variant="ghost"
                        className="w-full justify-start text-base px-4 py-3 text-red-400 hover:text-red-300 hover:bg-slate-700/50"
                        onClick={() => { handleLogout(); setOpen(false); }}
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        {t.common_logout}
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}