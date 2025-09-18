"use client";
import useAuthGuard from "../../hooks/useAuthGuard";
import Header from "../components/Header";
import Footer from "../components/Footer";
import KPIBox from "../components/KPIBox";
import FeatureCard from "../components/FeatureCard";

export default function DefaultPage() {
  useAuthGuard();

  return (
    <div className="min-h-screen bg-white text-black dark:bg-gray-950 dark:text-white">
      <Header />

      <main className="max-w-5xl mx-auto p-6 space-y-10">
        {/* Seção 1 — Indicadores */}
        <section className="space-y-4 border rounded-xl p-4">
          <h2 className="text-2xl font-bold">Indicadores</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <KPIBox label="Usuários ativos" value="128" hint="Atualizado agora" />
            <KPIBox label="Taxa de sucesso" value="97%" />
            <KPIBox label="Erros hoje" value="2" hint="Ver logs" />
          </div>
        </section>

        {/* Seção 2 — Recursos */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Recursos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FeatureCard
              title="Relatórios"
              description="Gere relatórios de uso e desempenho do sistema."
              ctaText="Abrir"
              onClick={() => alert("Abrindo relatórios…")}
            />
            <FeatureCard
              title="Configurações"
              description="Ajuste preferências de tema e acessibilidade."
              ctaText="Configurar"
              onClick={() => alert("Abrindo configurações…")}
            />
          </div>
        </section>

        {/* Seção 3 — Novidades */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Novidades</h2>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* lista de updates */}
            <ul className="lg:col-span-2 divide-y rounded-lg border bg-white dark:bg-gray-900">
              <li className="p-4">
                <p className="font-medium">v1.2.0 — Tema Escuro</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Adicionamos alternância de tema e persistência de autenticação.
                </p>
              </li>
              <li className="p-4">
                <p className="font-medium">v1.1.0 — Componentes</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Novos componentes parametrizados: KPIBox e FeatureCard.
                </p>
              </li>
              <li className="p-4">
                <p className="font-medium">v1.0.0 — Autenticação</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Login com validação, mensagens de erro e lembrar-me.
                </p>
              </li>
            </ul>

            {/* bloco lateral de “ver mais” */}
            <div className="rounded-lg border p-4 bg-white dark:bg-gray-900 h-fit">
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Quer ver o changelog completo?
              </p>
              <button
                onClick={() => alert("Abrindo changelog…")}
                className="mt-3 inline-block text-blue-600 hover:underline"
              >
                Ver mais
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
