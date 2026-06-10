import Navigation from "./Navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col">
      <Navigation />
      <main className="flex-1">{children}</main>
      <footer className="border-t border-slate-700/50 bg-[#0F172A]/95 py-4 text-center">
        <p className="text-slate-400 text-sm">
          © GRUPO CYBERLAB FORENSICS CONSULTING SL
        </p>
      </footer>
    </div>
  );
}