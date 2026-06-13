'use client';

import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { FaGoogle, FaGithub, FaLock, FaEnvelope } from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleCredentialsSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(result.error);
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      setError("Ocurrió un error inesperado. Inténtalo de nuevo.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-850 to-indigo-950 p-4 font-sans antialiased text-slate-200">
      <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-2xl transition-all duration-300 hover:border-slate-700">
        
        {/* Encabezado Institucional */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-600/10 text-indigo-400 border border-indigo-500/20 mb-3 shadow-inner">
            <FaLock className="text-lg" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white mb-1">
            Portal de Acceso
          </h1>
          <p className="text-sm text-slate-400">
            Ingresa a tu plataforma académica de <span className="text-indigo-400 font-semibold">Tecsup</span>
          </p>
        </div>

        {/* Alerta de Error estilizada */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl mb-6 text-sm text-center flex items-center justify-center gap-2 animate-shake">
            <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0"></span>
            {error}
          </div>
        )}

        {/* Formulario de Credenciales */}
        <form onSubmit={handleCredentialsSignIn} className="space-y-5 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Correo Electrónico
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <FaEnvelope className="text-sm" />
              </span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@tecsup.edu.pe"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 text-sm placeholder-slate-600 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:bg-slate-950"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Contraseña
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                <FaLock className="text-sm" />
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950/50 border border-slate-800 rounded-xl text-slate-100 text-sm placeholder-slate-600 outline-none transition-all focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 focus:bg-slate-950"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-2.5 rounded-xl text-sm font-semibold shadow-lg shadow-indigo-600/20 transition-all duration-200 active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
          >
            {isLoading ? "Verificando credenciales..." : "Iniciar Sesión"}
          </button>
        </form>

        {/* Separador elegante */}
        <div className="relative flex py-3 items-center mb-6">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-4 text-slate-500 text-xs font-medium tracking-wide uppercase">
            O continuar con
          </span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        {/* Botones OAuth Profesionales */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-200 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98]"
          >
            <FaGoogle className="text-red-500 text-base" /> Google
          </button>
          <button
            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
            className="flex items-center justify-center gap-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-200 py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 active:scale-[0.98]"
          >
            <FaGithub className="text-slate-200 text-base" /> GitHub
          </button>
        </div>

      </div>
    </main>
  );
}