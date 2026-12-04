
import Link from "next/link";
import { obterSessao } from "@/lib/auth";
import MenuUtilizador from "@/app/componentes/menu-utilizador";

export const instant = false;

const modulos = [
  {
    numero: "01",
    titulo: "Inteligência Económica",
    descricao: "Consulta informações e acompanha tendências económicas relevantes para a província do Uíge.",
    simbolo: "◈",
  },
  {
    numero: "02",
    titulo: "Empreendedorismo",
    descricao: "Descobre ideias de negócios e recebe orientação para desenvolver projetos empresariais.",
    simbolo: "↗",
  },
  {
    numero: "03",
    titulo: "Análise Financeira",
    descricao: "Analisa custos, receitas, despesas e lucros para apoiar decisões empresariais.",
    simbolo: "▤",
  },
  {
    numero: "04",
    titulo: "Investimentos",
    descricao: "Explora oportunidades de investimento e conhece os fatores a considerar.",
    simbolo: "◎",
  },
];

export default async function Home() {
  const sessao = await obterSessao();

  return (
    <main className="min-h-screen bg-[#f5f7f5] text-slate-800">
      <nav className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#123c2b] text-xl font-bold text-white">
              E
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#123c2b]">
                EconUíge AI
              </h1>
              <p className="text-xs text-slate-500">
                Inteligência Económica
              </p>
            </div>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#sobre" className="hover:text-emerald-700">Sobre</a>
            <a href="#modulos" className="hover:text-emerald-700">Funcionalidades</a>
          </div>

          <div className="flex items-center gap-3">
            {sessao ? (
              <>
                <span className="hidden text-sm font-medium text-[#123c2b] md:block">
                  Olá, {sessao.nome}
                </span>

                <MenuUtilizador />

                <Link
                  href="/assistente"
                  className="rounded-lg bg-[#123c2b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b563d]"
                >
                  Aceder ao assistente →
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-lg border border-[#123c2b] px-5 py-3 text-sm font-semibold text-[#123c2b] transition hover:bg-green-50"
                >
                  Iniciar sessão
                </Link>

                <Link
                  href="/registo"
                  className="rounded-lg bg-[#123c2b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b563d]"
                >
                  Criar conta →
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-800">
            Plataforma de inteligência económica
          </span>

          <h2 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-[#123c2b] md:text-6xl">
            Transformamos informação em oportunidades económicas.
          </h2>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Uma plataforma inteligente para apoiar empreendedores,
            empresários e investidores na análise de oportunidades
            e no desenvolvimento de negócios na província do Uíge.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            {sessao ? (
              <Link
                href="/assistente"
                className="rounded-lg bg-[#123c2b] px-6 py-4 font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:bg-[#1b563d]"
              >
                Continuar para o assistente →
              </Link>
            ) : (
              <>
                <Link
                  href="/registo"
                  className="rounded-lg bg-[#123c2b] px-6 py-4 font-semibold text-white shadow-lg shadow-emerald-950/10 transition hover:bg-[#1b563d]"
                >
                  Começar gratuitamente →
                </Link>

                <Link
                  href="/login"
                  className="rounded-lg border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:border-emerald-700"
                >
                  Já tenho uma conta
                </Link>
              </>
            )}
          </div>

          <p className="mt-8 text-sm text-slate-500">
            Inteligência • Empreendedorismo • Investimento
          </p>
        </div>

        <div className="rounded-3xl bg-[#123c2b] p-7 text-white shadow-2xl shadow-emerald-950/20 md:p-10">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-emerald-200">
              ECONUÍGE AI
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-emerald-100">
              Plataforma de apoio
            </span>
          </div>

          <div className="mt-12">
            <p className="text-sm text-emerald-200">
              Oportunidades começam com informação.
            </p>
            <h3 className="mt-3 text-3xl font-bold leading-snug md:text-4xl">
              Conhecimento para melhores decisões.
            </h3>
            <p className="mt-5 leading-7 text-emerald-100/80">
              Analise ideias, compreenda os números do seu negócio
              e explore possibilidades de desenvolvimento económico.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3">
            {["Analisar", "Planear", "Decidir", "Desenvolver"].map((item, index) => (
              <div key={item} className="rounded-xl border border-white/10 bg-white/10 p-4">
                <p className="text-2xl font-bold text-amber-300">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-sm text-emerald-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
            A nossa missão
          </p>
          <h3 className="mx-auto mt-4 max-w-3xl text-3xl font-bold text-[#123c2b]">
            Apoiar o desenvolvimento empresarial e económico do Uíge.
          </h3>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            O EconUíge AI procura facilitar o acesso à informação,
            ajudar na avaliação de ideias de negócio e apoiar decisões
            económicas mais conscientes.
          </p>
        </div>
      </section>

      <section id="modulos" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">
            O que oferecemos
          </p>
          <h3 className="mt-3 text-3xl font-bold text-[#123c2b] md:text-4xl">
            Ferramentas para desenvolver as suas ideias.
          </h3>
          <p className="mt-4 leading-7 text-slate-600">
            Diferentes áreas de apoio reunidas numa única plataforma.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {modulos.map((modulo) => (
            <article
              key={modulo.numero}
              className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-slate-200/60"
            >
              <div className="flex items-center justify-between">
                <span className="text-3xl text-emerald-800">
                  {modulo.simbolo}
                </span>
                <span className="text-sm font-semibold text-slate-400">
                  {modulo.numero}
                </span>
              </div>
              <h4 className="mt-7 text-lg font-bold text-[#123c2b]">
                {modulo.titulo}
              </h4>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {modulo.descricao}
              </p>
            </article>
          ))}
        </div>
      </section>

      <footer className="bg-[#102f23] px-6 py-8 text-center text-sm text-emerald-100/70">
        <p className="font-semibold text-white">EconUíge AI</p>
        <p className="mt-2">
          Inteligência económica ao serviço do desenvolvimento do Uíge.
        </p>
        <p className="mt-4 text-xs">
          © 2026 EconUíge AI. Projeto académico.
        </p>
      </footer>
    </main>
  );
}
