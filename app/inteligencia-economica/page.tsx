
import Link from "next/link";

export const instant = false;

export default function InteligenciaEconomicaPage() {
  return (
    <main className="min-h-screen bg-[#f5f7f5] px-6 py-10 text-slate-800">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/dashboard"
          className="text-sm font-semibold text-[#123c2b] hover:underline"
        >
          ← Voltar ao painel
        </Link>

        <section className="mt-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-700">
            EconUíge AI
          </p>

          <h1 className="mt-2 text-3xl font-bold text-[#123c2b]">
            Inteligência Económica
          </h1>

          <p className="mt-3 max-w-3xl text-slate-600">
            Acompanhe informações económicas, indicadores e tendências
            que ajudam a compreender a economia de Angola, com especial
            atenção à província do Uíge.
          </p>
        </section>

        <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Indicadores Económicos
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Consulte informações sobre inflação, câmbio, emprego,
              crescimento económico e outros indicadores.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Economia de Angola
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Compreenda os principais acontecimentos e sectores
              que influenciam a economia nacional.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Economia do Uíge
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Explore actividades económicas, recursos e potencialidades
              da província do Uíge.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Tendências de Mercado
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Identifique mudanças no mercado que podem influenciar
              comerciantes, empreendedores e investidores.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Relatórios Económicos
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Consulte análises e relatórios para apoiar a tomada
              de decisões económicas.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-[#123c2b]">
              Consultar o Assistente
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Faça perguntas ao EconUíge AI sobre economia,
              mercados e oportunidades.
            </p>

            <Link
              href="/assistente"
              className="mt-5 inline-block rounded-lg bg-[#123c2b] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1b563d]"
            >
              Fazer uma pergunta →
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
