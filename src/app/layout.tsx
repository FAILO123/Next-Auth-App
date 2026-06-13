import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import LogoutButton from "@/components/LogoutButton";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import Image from "next/image";
import Provider from "@/components/SessionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Portal Tecsup - NextAuth",
  description: "Sistema de Autenticación Seguro de Tecsup",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="es" className="dark">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-950 text-slate-100 min-h-screen flex flex-col`}>
        <Provider>
          {/* Navbar Flotante Profesional */}
          <nav className="sticky top-0 z-50 w-full bg-slate-900/70 backdrop-blur-md border-b border-slate-800/80 px-6 py-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 shadow-lg shadow-indigo-500/50"></span>
              <Link href="/" className="text-lg font-bold tracking-tight text-white bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                Tecsup <span className="text-indigo-400 font-medium text-xs border border-indigo-500/30 rounded-md px-1.5 py-0.5 ml-1 bg-indigo-500/10">Auth</span>
              </Link>
            </div>
            
            <ul className="flex items-center gap-5 text-sm font-medium text-slate-400">
              <li>
                <Link href="/dashboard" className="hover:text-white transition duration-200">
                  Dashboard
                </Link>
              </li>
              {session?.user && (
                <li>
                  <Link href="/profile" className="hover:text-white transition duration-200">
                    Perfil
                  </Link>
                </li>
              )}
              
              <div className="w-px h-4 bg-slate-800 mx-1"></div>

              {session?.user ? (
                <li className="flex items-center gap-3">
                  <LogoutButton />
                  {session.user.image && (
                    <div className="relative w-8 h-8 rounded-full p-0.5 bg-gradient-to-b from-indigo-500 to-purple-600 shadow-md">
                      <Image
                        src={session.user.image}
                        alt="Avatar"
                        width={32}
                        height={32}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                  )}
                </li>
              ) : (
                <li>
                  <Link href="/signIn" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-1.5 px-3.5 rounded-lg text-xs transition duration-200 shadow-md shadow-indigo-600/10">
                    Sign In
                  </Link>
                </li>
              )}
            </ul>
          </nav>

          {/* Contenedor del contenido principal */}
          <main className="flex-grow flex flex-col">
            {children}
          </main>
        </Provider>
      </body>
    </html>
  );
}