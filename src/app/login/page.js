"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const username = fd.get("loginuser");
    const password = fd.get("password");
    const remember = fd.get("remember") === "on";

    // validação simples (mock)
    if (username === "admin" && password === "admin123") {
      setError("");
      login("tokenFake123", remember ? 7 : 1);
      router.push("/default");
    } else {
      setError("Credenciais inválidas. Tente novamente.");
    }
  };

  return (
    <div className="min-h-screen grid place-items-center p-4 bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white border rounded-xl p-6 shadow-sm space-y-4"
      >
        <h1 className="text-2xl font-bold">Login</h1>

        <div className="space-y-1">
          <label className="text-sm text-gray-700">Usuário</label>
          <input
            name="loginuser"
            placeholder="Usuário"
            className="border p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm text-gray-700">Senha</label>
          <input
            type="password"
            name="password"
            placeholder="Senha"
            className="border p-2 w-full rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="remember" className="accent-blue-600" />
          Lembrar-me
        </label>

        {error && (
          <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded p-2">
            {error}
          </p>
        )}

        <button
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-2 rounded-md font-medium transition"
          type="submit"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}
