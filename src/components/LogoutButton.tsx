'use client';
import { signOut } from 'next-auth/react';

export default function LogoutButton() {
    return (
        <button
            onClick={() => signOut({ callbackUrl: '/signIn' })}
            className="border border-slate-800 hover:border-red-500/40 bg-slate-950 hover:bg-red-500/10 text-slate-300 hover:text-red-400 py-1.5 px-3 rounded-lg text-xs font-medium transition-all duration-200"
        >
            Cerrar Sesión
        </button>
    )
}