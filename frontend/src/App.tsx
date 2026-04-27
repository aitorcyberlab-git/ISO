import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Documents from "./pages/Documents";
import DocumentDetail from "./pages/DocumentDetail";
import AnnexChecklist from "./pages/AnnexChecklist";
import CompanySettings from "./pages/CompanySettings";
import AuditChecklist from "./pages/AuditChecklist";
import ActionPlan from "./pages/ActionPlan";
import AuthCallback from "./pages/AuthCallback";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/documents" element={<Documents />} />
        <Route path="/documents/:id" element={<DocumentDetail />} />
        <Route path="/checklist" element={<AnnexChecklist />} />
        <Route path="/empresa" element={<CompanySettings />} />
        <Route path="/auditoria" element={<AuditChecklist />} />
        <Route path="/plan-accion" element={<ActionPlan />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;