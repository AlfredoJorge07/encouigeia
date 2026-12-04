
import Link from "next/link";
import ResumoFinanceiro from "./componentes/resumo-financeiro";

export const instant = false;

const tiposRelatorios = [
  {
    numero: "01",
    simbolo: "📊",
    titulo: "Balanço Patrimonial",
    descricao:
      "Apresenta os activos, passivos e o capital próprio do negócio.",
    detalhe: "Situação patrimonial",
  },
  {
    numero: "02",
    simbolo: "💰",
    titulo: "Balanço Financeiro",
    descricao:
      "Permite acompanhar as entradas, saídas e o saldo financeiro.",
    detalhe: "Movimentos financeiros",
  },
  {
    numero: "03",
    simbolo: "📈",
    titulo: "Demonstração de Resultados",
    descricao:
      "Apresenta as receitas, os custos, as despesas e o resultado líquido.",
    detalhe: "Desempenho económico",
  },
  {
    numero: "04",
    simbolo: "🧾",
    titulo: "Análises Financeiras",
    descricao:
      "Permite consultar as análises financeiras realizadas na plataforma.",
    detalhe: "Análise do negócio",
  },
];

export default function RelatoriosPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/dashboard"
          className="text-sm font-medium text-[#123c2b] hover:underline"
        >
          ← Voltar ao Dashboard
        </Link>

        <section className="mt-8 rounded-2xl bg-[#123c2b] p-8 text-white md:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-green-200">
            EconUíge AI
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Relatórios Económicos
          </h1>

          <p className="mt-4 max-w-3xl leading-7 text-green-50">
            Acompanhe a situação económica e financeira do seu negócio.
            Consulte os balanços, os resultados e as análises financeiras
            através de relatórios organizados.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-gray-900">
            Tipos de relatórios
          </h2>

          <p className="mt-2 text-gray-600">
            Conheça os relatórios disponíveis no EconUíge AI.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {tiposRelatorios.map((relatorio) => (
              <article
                key={relatorio.numero}
                className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">
                    {relatorio.simbolo}
                  </span>

                  <span className="text-sm font-semibold text-gray-400">
                    {relatorio.numero}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-gray-900">
                  {relatorio.titulo}
                </h3>

                <p className="mt-3 leading-6 text-gray-600">
                  {relatorio.descricao}
                </p>

                <div className="mt-5 border-t border-gray-100 pt-4">
                  <span className="text-sm font-medium text-[#123c2b]">
                    {relatorio.detalhe}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Resumo financeiro com dados da conta autenticada */}
        <ResumoFinanceiro />

        <section className="mt-10 rounded-xl border border-green-200 bg-green-50 p-6">
          <h2 className="text-lg font-bold text-[#123c2b]">
            Informação
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-700">
            Os relatórios serão apresentados com base nos dados financeiros
            registados pelo utilizador na sua própria conta.
          </p>
        </section>

      </div>
    </main>
  );
}
