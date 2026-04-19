import { LoginForm } from "@/components/auth/LoginForm";
import { Dumbbell } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      {/* Ambient glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl shadow-black/40 p-8">
          {/* Brand */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-lg shadow-blue-600/30">
              <Dumbbell size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-slate-100 tracking-tight">
              Projeto Academia
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Sistema Integrado de Gestão
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-800 mb-6" />

          {/* Form */}
          <LoginForm />
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-600 mt-6">
          &copy; {new Date().getFullYear()} Projeto Academia. Todos os direitos
          reservados.
        </p>
      </div>
    </div>
  );
}
