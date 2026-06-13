import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import Image from "next/image";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/signIn");
  }

  return (
    <div className="min-h-[calc(screen-10ch)] bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950/20 p-6 md:p-12 flex-grow flex items-center justify-center">
      <div className="w-full max-w-xl bg-slate-900/50 backdrop-blur-md border border-slate-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none"></div>

        <h2 className="text-xl font-bold text-white text-center mb-6 tracking-tight">
          Información de Perfil Académico
        </h2>

        <div className="flex flex-col items-center text-center">
          {/* Avatar con Iluminación trasera */}
          {session.user?.image ? (
            <div className="relative w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-xl mb-4">
              <Image
                src={session.user.image}
                alt="Profile picture"
                width={96}
                height={96}
                className="w-full h-full rounded-full object-cover bg-slate-950"
              />
            </div>
          ) : (
            <div className="w-24 h-24 rounded-full bg-indigo-600/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold text-3xl mb-4">
              {session.user?.name ? session.user.name[0] : "U"}
            </div>
          )}

          <h3 className="text-lg font-bold text-white">{session.user?.name}</h3>
          <p className="text-xs text-indigo-400 font-medium mb-6">{session.user?.email}</p>

          {/* Tabla informativa minimalista */}
          <div className="w-full border border-slate-800/80 rounded-xl bg-slate-950/40 p-4 space-y-3.5 text-left text-sm">
            <div className="flex justify-between items-center border-b border-slate-800/60 pb-2.5">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Identificador</span>
              <span className="font-mono text-xs text-slate-300">ID-S13-{session.user?.email?.length}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-800/60 pb-2.5">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Nivel de Acceso</span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">Estudiante</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Verificación</span>
              <span className="text-xs font-medium text-slate-300">Cuenta Institucional Activa</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}