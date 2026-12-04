
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegistoPage() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [palavraPasse, setPalavraPasse] = useState("");
  const [confirmarPasse, setConfirmarPasse] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function registar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");

    if (palavraPasse !== confirmarPasse) {
      setErro("As palavras-passe não coincidem.");
      return;
    }

    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome,
          email,
          palavra_passe: palavraPasse,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro || "Não foi possível criar a conta.");
        return;
      }

      router.push("/login");
    } catch {
      setErro("Erro de ligação ao servidor. Tenta novamente.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-950 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-900 p-8 shadow-xl">
        <div className="mb-7 text-center">
          <h1 className="text-3xl font-bold text-white">
            EconUíge AI
          </h1>

          <p className="mt-2 text-gray-400">
            Cria a tua conta para começar
          </p>
        </div>

        <form onSubmit={registar} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Nome completo
            </label>

            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              required
              placeholder="Introduz o teu nome"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              E-mail
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="exemplo@email.com"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Palavra-passe
            </label>

            <input
              type="password"
              value={palavraPasse}
              onChange={(e) => setPalavraPasse(e.target.value)}
              required
              minLength={8}
              placeholder="Mínimo de 8 caracteres"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Confirmar palavra-passe
            </label>

            <input
              type="password"
              value={confirmarPasse}
              onChange={(e) => setConfirmarPasse(e.target.value)}
              required
              minLength={8}
              placeholder="Repete a palavra-passe"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white outline-none focus:border-blue-500"
            />
          </div>

          {erro && (
            <p className="rounded-lg bg-red-900/30 p-3 text-sm text-red-400">
              {erro}
            </p>
          )}

          <button
            type="submit"
            disabled={carregando}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            {carregando ? "A criar conta..." : "Criar conta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Já tens uma conta?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-400 hover:text-blue-300"
          >
            Iniciar sessão
          </Link>
        </p>
      </div>
    </main>
  );
}
