import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { I18nProvider } from "./lib/i18n";
import { AuthProvider, useAuth } from "./lib/authContext";
import Login from "./pages/Login";
import Index from "./pages/Index";
import Documents from "./pages/Documents";
import DocumentDetail from "./pages/DocumentDetail";
import AnnexChecklist from "./pages/AnnexChecklist";
import CompanySettings from "./pages/CompanySettings";
import AuditChecklist from "./pages/AuditChecklist";
import ActionPlan from "./pages/ActionPlan";
import Empresas from "./pages/Empresas";
import UserManagement from "./pages/UserManagement";
import AuthCallback from "./pages/AuthCallback";

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

function AppRoutes() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full" />
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route path="/auth/callback" element={<AuthCallback />} />
      <Route path="/" element={<ProtectedRoute><Index /></ProtectedRoute>} />
      <Route path="/documents" element={<ProtectedRoute><Documents /></ProtectedRoute>} />
      <Route path="/documents/:id" element={<ProtectedRoute><DocumentDetail /></ProtectedRoute>} />
      <Route path="/checklist" element={<ProtectedRoute><AnnexChecklist /></ProtectedRoute>} />
      <Route path="/empresa" element={<ProtectedRoute><CompanySettings /></ProtectedRoute>} />
      <Route path="/auditoria" element={<ProtectedRoute><AuditChecklist /></ProtectedRoute>} />
      <Route path="/plan-accion" element={<ProtectedRoute><ActionPlan /></ProtectedRoute>} />
      <Route path="/empresas" element={<ProtectedRoute><Empresas /></ProtectedRoute>} />
      <Route path="/usuarios" element={<ProtectedRoute><UserManagement /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;