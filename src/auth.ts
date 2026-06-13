import { NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcrypt";

// Base de datos simulada en memoria con una contraseña ya cifrada
// La contraseña real para las pruebas es: tecsup123
const USERS_DB = [
  {
    id: "1",
    name: "Usuario Tecsup",
    email: "test@tecsup.edu.pe",
    passwordHash: "$2b$10$X7mE7R9NUXrMvB5yv2pTeOfKmsb0Gg2pG8E.f7f6Y7r5H6g5iY6XG", 
  }
];

// Registro en memoria para controlar el bloqueo de intentos
const loginAttempts: Record<string, { count: number; lockUntil: number }> = {};

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? "",
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID ?? "",
      clientSecret: process.env.GITHUB_SECRET ?? "",
    }),
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Por favor, ingresa tu correo y contraseña.");
        }

        const email = credentials.email;
        const currentTime = Date.now();

        // Verificar si el usuario está bloqueado temporalmente
        if (loginAttempts[email] && loginAttempts[email].lockUntil > currentTime) {
          const remainingTime = Math.ceil((loginAttempts[email].lockUntil - currentTime) / 1000);
          throw new Error(`Cuenta bloqueada temporalmente. Intenta de nuevo en ${remainingTime} segundos.`);
        }

        const user = USERS_DB.find(u => u.email === email);
        if (!user) {
          throw new Error("Usuario no encontrado.");
        }

        // Validar contraseña cifrada con bcrypt
        const isValid = await bcrypt.compare(credentials.password, user.passwordHash);

        if (!isValid) {
          if (!loginAttempts[email]) {
            loginAttempts[email] = { count: 1, lockUntil: 0 };
          } else {
            loginAttempts[email].count += 1;
          }

          // Bloqueo automático al tercer intento fallido por 30 segundos
          if (loginAttempts[email].count >= 3) {
            loginAttempts[email].lockUntil = currentTime + 30000; 
            loginAttempts[email].count = 0; 
            throw new Error("Demasiados intentos fallidos. Cuenta bloqueada por 30 segundos.");
          }

          throw new Error(`Contraseña incorrecta. Intentos restantes: ${3 - loginAttempts[email].count}`);
        }

        // Limpiar intentos si el login es correcto
        delete loginAttempts[email];
        return { id: user.id, name: user.name, email: user.email };
      }
    })
  ],
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/signIn",
  },
  session: {
    strategy: "jwt"
  }
};