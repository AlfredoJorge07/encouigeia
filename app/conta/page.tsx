
import Link from "next/link";
import { redirect } from "next/navigation";
import { obterSessao } from "@/lib/auth";
import db from "@/lib/db";

export const instant = false;

export default async function ContaPage() {
  const sessao = await obterSessao();

  if (!sessao) {
    redirect("/login");
  }

  const [utilizadores] = await db.execute(
    `SELECT nome, email, perfil, data_registo
     FROM utilizadores
     WHERE id_utilizador = ?
     LIMIT 1`,
    [sessao.id_utilizador]
  );

  const utilizador = (utilizadores as {
    nome: string;
    email: string;
    perfil: string;
    data_registo: Date;
  }[])[0];

  if (!utilizador) {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-[#f5f7f5] px-6 py-12 text-slate-800">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="text-sm font-semibold text-[#123c2b] hover:underline"
        >
          ← Voltar à página inicial
        </Link>

        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#123c2b] text-2xl font-bold text-white">
            {utilizador.nome.charAt(0).toUpperCase()}
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#123c2b]">
            A sua conta
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Consulte os seus dados pessoais na plataforma EconUíge AI.
          </p>

          <div className="mt-8 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Nome completo
              </p>
              <p className="mt-1 font-medium">{utilizador.nome}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Endereço de email
              </p>
              <p className="mt-1 font-medium">{utilizador.email}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Tipo de perfil
              </p>
              <p className="mt-1 font-medium">{utilizador.perfil}</p>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase text-slate-400">
                Data de registo
              </p>
              <p className="mt-1 font-medium">
                {new Date(utilizador.data_registo).toLocaleDateString("pt-AO")}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-100 pt-5">
            <p className="text-sm text-emerald-800">
              Os seus dados e trabalhos permanecem guardados na sua conta.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
