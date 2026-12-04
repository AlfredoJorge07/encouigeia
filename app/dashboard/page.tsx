
import Link from "next/link";
import { redirect } from "next/navigation";
import { obterSessao } from "@/lib/auth";

export const instant = false;

const funcionalidades = [
  {
    titulo: "Assistente EconUíge AI",
    descricao:
      "Converse com o agente e obtenha orientação económica e empresarial.",
    simbolo: "🤖",
    destino: "/assistente",
  },
  {
    titulo: "Inteligência Económica",
    descricao:
      "Acompanhe indicadores, tendências e informações económicas de Angola e do Uíge.",
    simbolo: "📈",
    destino: "/inteligencia-economica",
  },
  {
    titulo: "Oportunidades de Negócio",
    descricao:
      "Descubra ideias e oportunidades de negócios na província do Uíge.",
    simbolo: "💼",
    destino: "/oportunidades",
  },
  {
    titulo: "Análise Financeira",
    descricao:
      "Analise custos, receitas, despesas e lucros do seu negócio.",
    simbolo: "📊",
    destino: "/financeiro",
  },
];

export default async function Dashboard() {
  const sessao = await obterSessao();

  if (!sessao) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white md:flex">

      {/* MENU LATERAL */}
      <aside className="w-full border-b border-slate-800 bg-slate-900 p-6 md:min-h-screen md:w-72 md:border-b-0 md:border-r">

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-xl font-bold">
            E
          </div>

          <div>
            <h1 className="text-xl font-bold text-emerald-400">
              EconUíge AI
            </h1>
            <p className="text-xs text-slate-400">
              Inteligência Económica
            </p>
          </div>
        </div>

        <p className="mt-10 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Menu principal
        </p>

        <nav className="mt-4 space-y-2">
          <Link
            href="/dashboard"
            className="block rounded-lg bg-emerald-500/10 p-3 font-medium text-emerald-400"
          >
            🏠 Painel principal
          </Link>

          <Link
            href="/"
            className="block rounded-lg p-3 text-slate-300 transition hover:bg-slate-800"
          >
            🌍 Uíge, Angola
          </Link>

          <Link
            href="/assistente"
            className="block rounded-lg p-3 text-slate-300 transition hover:bg-slate-800"
          >
            🤖 Assistente EconUíge AI
          </Link>
        </nav>

        <div className="mt-10 border-t border-slate-800 pt-5">
          <p className="text-xs text-slate-500">
            Plataforma de inteligência económica e desenvolvimento empresarial.
          </p>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <section className="min-w-0 flex-1 p-6 md:p-10">

        {/* CABEÇALHO */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">
              Plataforma de apoio económico e empresarial
            </p>
            <h2 className="mt-1 text-2xl font-bold">
              Painel Principal
            </h2>
          </div>

          <Link
            href="/"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-slate-800"
          >
            Página inicial
          </Link>
        </header>

        {/* BOAS-VINDAS */}
        <div className="mt-8 rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950 to-slate-900 p-7 md:p-9">
          <p className="text-sm font-medium text-emerald-400">
            INTELIGÊNCIA • EMPREENDEDORISMO • INVESTIMENTO
          </p>

          <h3 className="mt-4 max-w-2xl text-2xl font-bold md:text-3xl">
            Transforme as suas ideias em oportunidades de negócio.
          </h3>

          <p className="mt-3 max-w-2xl leading-7 text-slate-300">
            Utilize as ferramentas do EconUíge AI para analisar ideias,
            compreender informações financeiras e apoiar as suas decisões
            empresariais.
          </p>

          <Link
            href="/assistente"
            className="mt-6 inline-block rounded-lg bg-emerald-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-400"
          >
            Conversar com o assistente →
          </Link>
        </div>

        {/* INDICADORES */}
        <div className="mt-9">
          <h3 className="text-lg font-bold">
            Visão geral da plataforma
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Principais áreas de funcionamento do sistema.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">
                Módulos disponíveis
              </p>
              <h4 className="mt-3 text-3xl font-bold text-emerald-400">
                04
              </h4>
              <p className="mt-2 text-xs text-slate-500">
                Áreas principais
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">
                Área de atuação
              </p>
              <h4 className="mt-3 text-2xl font-bold">
                Uíge
              </h4>
              <p className="mt-2 text-xs text-slate-500">
                Angola
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">
                Assistência
              </p>
              <h4 className="mt-3 text-2xl font-bold text-emerald-400">
                AI
              </h4>
              <p className="mt-2 text-xs text-slate-500">
                Agente inteligente
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">
                Áreas de apoio
              </p>
              <h4 className="mt-3 text-3xl font-bold">
                03
              </h4>
              <p className="mt-2 text-xs text-slate-500">
                Economia, negócios e investimento
              </p>
            </div>

          </div>
        </div>

        {/* MÓDULOS */}
        <div className="mt-10">
          <h3 className="text-lg font-bold">
            Explore os módulos
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Escolha a ferramenta que pretende utilizar.
          </p>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {funcionalidades.map((item) => (
              <Link
                key={item.destino}
                href={item.destino}
                className="group rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-emerald-500 hover:bg-slate-800"
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl">
                    {item.simbolo}
                  </span>

                  <span className="text-xl text-slate-500 transition group-hover:text-emerald-400">
                    →
                  </span>
                </div>

                <h4 className="mt-5 text-lg font-bold text-emerald-400">
                  {item.titulo}
                </h4>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.descricao}
                </p>

                <p className="mt-5 text-sm font-semibold text-emerald-400">
                  Aceder ao módulo →
                </p>
              </Link>
            ))}

          </div>
        </div>

        {/* RODAPÉ */}
        <footer className="mt-12 border-t border-slate-800 pt-6 text-center text-xs text-slate-500">
          EconUíge AI — Plataforma de Inteligência Económica e Desenvolvimento Empresarial.
          <p className="mt-2">
            Projeto académico • 2026
          </p>
        </footer>

      </section>
    </main>
  );
}
