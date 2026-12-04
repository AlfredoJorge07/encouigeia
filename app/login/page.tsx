
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [palavraPasse, setPalavraPasse] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro("");
    setCarregando(true);

    try {
      const resposta = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          palavra_passe: palavraPasse,
        }),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        setErro(dados.erro || "Não foi possível iniciar sessão.");
        return;
      }

      router.push("/assistente");
      router.refresh();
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
          <h1 className="text-3xl font-bold text-white">EconUíge AI</h1>
          <p className="mt-2 text-gray-400">Inicia sessão na tua conta</p>
        </div>

        <form onSubmit={entrar} className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="exemplo@email.com"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">Palavra-passe</label>
            <input
              type="password"
              value={palavraPasse}
              onChange={(e) => setPalavraPasse(e.target.value)}
              required
              placeholder="Introduz a tua palavra-passe"
              className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white"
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
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {carregando ? "A entrar..." : "Iniciar sessão"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Ainda não tens uma conta?{" "}
          <Link href="/registo" className="font-semibold text-blue-400">
            Criar conta
          </Link>
        </p>
      </div>
    </main>
  );
}