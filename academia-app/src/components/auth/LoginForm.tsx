"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, LogIn } from "lucide-react";

const loginSchema = z.object({
  email: z.string().email("E-mail inválido"),
  password: z.string().min(6, "Senha deve ter no mínimo 6 caracteres"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@admin.com.br",
      password: "123456",
    },
  });

  async function onSubmit(data: LoginFormData) {
    setIsLoading(true);

    await new Promise((r) => setTimeout(r, 900));

    if (data.email === "admin@admin.com.br" && data.password === "123456") {
      toast.success("Login realizado com sucesso!", {
        description: "Bem-vindo ao Projeto Academia.",
      });
      router.push("/dashboard");
    } else {
      toast.error("Credenciais inválidas", {
        description: "Verifique seu e-mail e senha.",
      });
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Email */}
      <div className="space-y-1.5">
        <label
          htmlFor="email"
          className="block text-sm font-medium text-slate-300"
        >
          E-mail
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com.br"
          {...register("email")}
          className={[
            "w-full rounded-lg px-4 py-2.5 text-sm bg-slate-800 text-slate-100",
            "placeholder-slate-500 border transition-colors duration-150 outline-none",
            "hover:border-slate-500",
            "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
            errors.email ? "border-red-500" : "border-slate-600",
          ].join(" ")}
        />
        {errors.email && (
          <p className="text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-300"
          >
            Senha
          </label>
          <button
            type="button"
            className="text-xs text-blue-400 hover:text-blue-300 transition-colors"
          >
            Esqueceu a senha?
          </button>
        </div>
        <div className="relative">
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            {...register("password")}
            className={[
              "w-full rounded-lg px-4 py-2.5 pr-10 text-sm bg-slate-800 text-slate-100",
              "placeholder-slate-500 border transition-colors duration-150 outline-none",
              "hover:border-slate-500",
              "focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20",
              errors.password ? "border-red-500" : "border-slate-600",
            ].join(" ")}
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition-colors"
            aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && (
          <p className="text-xs text-red-400">{errors.password.message}</p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className={[
          "w-full flex items-center justify-center gap-2 rounded-lg px-4 py-2.5",
          "text-sm font-semibold text-white transition-all duration-150",
          "bg-blue-600 hover:bg-blue-500 active:scale-[0.98]",
          "disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100",
          "focus:outline-none focus:ring-2 focus:ring-blue-500/50",
        ].join(" ")}
      >
        {isLoading ? (
          <Loader2 size={16} className="animate-spin" />
        ) : (
          <LogIn size={16} />
        )}
        {isLoading ? "Entrando..." : "Entrar"}
      </button>
    </form>
  );
}
