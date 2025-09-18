"use client";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";

export default function Header() {
  const router = useRouter();
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="bg-blue-600 text-white p-4">
      <div className="max-w-5xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">Meu App</h1>
        <nav className="flex items-center gap-3">
          <button onClick={() => router.push("/default")} className="hover:underline">
            Home
          </button>
          <button onClick={toggleTheme} className="hover:underline">
            Tema: {isDark ? "Escuro" : "Claro"}
          </button>
          <button onClick={logout} className="hover:underline">
            Sair
          </button>
        </nav>
      </div>
    </header>
  );
}
