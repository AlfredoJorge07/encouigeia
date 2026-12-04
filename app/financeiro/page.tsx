import GraficoResultados from "./componentes/grafico-resultados";
import { redirect } from "next/navigation";
import Link from "next/link";
import { obterSessao } from "@/lib/auth";
import FormularioBalanco from "./componentes/formulario-balanco";

export const instant = false;

export default async function FinanceiroPage() {
  const sessao = await obterSessao();

  if (!sessao) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <Link
          href="/dashboard"
          className="text-sm font-medium text-[#123c2b] hover:underline"
        >
          ← Voltar ao Dashboard
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Análise Financeira
          </h1>

          <p className="mt-2 text-gray-600">
            Bem-vindo(a), {sessao.nome}. Aqui podes elaborar e acompanhar
            os balanços financeiros dos teus negócios.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="text-3xl">🏢</div>
            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Balanço Patrimonial
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Regista os activos, passivos e capital próprio do negócio.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="text-3xl">💰</div>
            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Balanço Financeiro
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Acompanha as entradas, saídas e o saldo financeiro.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <div className="text-3xl">📊</div>
            <h2 className="mt-4 text-lg font-bold text-gray-900">
              Demonstração de Resultados
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Calcula as receitas, custos, despesas e o resultado líquido.
            </p>
          </div>

        </div>

        <FormularioBalanco />

        <GraficoResultados />

      </div>
    </main>
  );
}
