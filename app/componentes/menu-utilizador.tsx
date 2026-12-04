
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function MenuUtilizador() {
  const router = useRouter();
  const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
  const [aTerminar, setATerminar] = useState(false);

  async function terminarSessao() {
    setATerminar(true);

    try {
      const resposta = await fetch("/api/auth/logout", {
        method: "POST",
      });

      if (resposta.ok) {
        router.replace("/");
        router.refresh();
      } else {
        alert("Não foi possível terminar a sessão. Tente novamente.");
        setATerminar(false);
      }
    } catch {
      alert("Ocorreu um erro ao terminar a sessão.");
      setATerminar(false);
    }
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <Link
          href="/conta"
          className="rounded-lg border border-[#123c2b] px-4 py-3 text-sm font-semibold text-[#123c2b] transition hover:bg-green-50"
        >
          A sua conta
        </Link>

        <button
          onClick={() => setMostrarConfirmacao(true)}
          className="rounded-lg bg-red-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
        >
          Terminar sessão
        </button>
      </div>

      {mostrarConfirmacao && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
            <h2 className="text-xl font-bold text-[#123c2b]">
              Confirmar saída
            </h2>

            <p className="mt-4 text-sm leading-6 text-slate-600">
              Tem a certeza de que pretende terminar a sessão?
              Os seus dados e trabalhos continuarão guardados na sua conta.
            </p>

            <div className="mt-7 flex justify-end gap-3">
              <button
                onClick={() => setMostrarConfirmacao(false)}
                disabled={aTerminar}
                className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                Não
              </button>

              <button
                onClick={terminarSessao}
                disabled={aTerminar}
                className="rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                {aTerminar ? "A terminar..." : "Sim"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
