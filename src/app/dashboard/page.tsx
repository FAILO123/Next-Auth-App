import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="min-h-[calc(screen-10ch)] bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/20 p-6 md:p-12 flex-grow">
      <div className="max-w-4xl mx-auto animate-fade-in">
        
        {/* Banner Principal */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 border border-slate-800 p-8 rounded-2xl shadow-xl relative overflow-hidden mb-6">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-400 block mb-2">
            Panel de Control General
          </span>
          <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">
            ¡Hola, {session?.user?.name || "Invitado"}!
          </h1>
          <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
            Bienvenido al sistema integrado. Tu sesión ha sido validada de forma segura utilizando protocolos criptográficos avanzados mediante NextAuth.
          </p>
        </div>

        {/* Tarjetas Informativas de Muestra */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/80 p-5 rounded-xl">
            <h3 className="text-sm font-semibold text-white mb-1">Estado del Servicio</h3>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-xs font-medium text-slate-300">Conexión Segura Activa</span>
            </div>
          </div>
          
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800/80 p-5 rounded-xl">
            <h3 className="text-sm font-semibold text-white mb-1">Método de Proveedor</h3>
            <p className="text-xs font-medium text-slate-400 mt-2">
              Autenticado vía: <span className="text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20 text-[10px] font-bold uppercase tracking-wider">OAuth / JWT</span>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}