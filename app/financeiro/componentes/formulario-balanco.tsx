
"use client";

import { useState, type FormEvent } from "react";

type TipoBalanco = "PATRIMONIAL" | "FINANCEIRO" | "RESULTADOS";

export default function FormularioBalanco() {
  const [tipo, setTipo] = useState<TipoBalanco>("PATRIMONIAL");
  const [nomeNegocio, setNomeNegocio] = useState("");
  const [periodo, setPeriodo] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const [activos, setActivos] = useState("");
  const [passivos, setPassivos] = useState("");

  const [entradas, setEntradas] = useState("");
  const [saidas, setSaidas] = useState("");

  const [receitas, setReceitas] = useState("");
  const [custos, setCustos] = useState("");
  const [despesas, setDespesas] = useState("");

  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [aGuardar, setAGuardar] = useState(false);

  const capitalProprio = Number(activos || 0) - Number(passivos || 0);
  const saldoFinanceiro = Number(entradas || 0) - Number(saidas || 0);
  const resultadoLiquido =
    Number(receitas || 0) -
    Number(custos || 0) -
    Number(despesas || 0);

  async function guardarBalanco(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMensagem("");
    setErro("");
    setAGuardar(true);

    try {
      const resposta = await fetch("/api/balancos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tipo_balanco: tipo,
          nome_negocio: nomeNegocio,
          periodo,
          observacoes,
          total_activos: activos || 0,
          total_passivos: passivos || 0,
          total_entradas: entradas || 0,
          total_saidas: saidas || 0,
          receitas: receitas || 0,
          custos: custos || 0,
          despesas: despesas || 0,
        }),
      });

      const resultado = await resposta.json();

      if (!resposta.ok) {
        throw new Error(resultado.erro || "Não foi possível guardar o balanço.");
      }

      setMensagem("Balanço guardado com sucesso!");

      setNomeNegocio("");
      setPeriodo("");
      setObservacoes("");
      setActivos("");
      setPassivos("");
      setEntradas("");
      setSaidas("");
      setReceitas("");
      setCustos("");
      setDespesas("");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao guardar o balanço."
      );
    } finally {
      setAGuardar(false);
    }
  }

  const estiloCampo =
    "mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#123c2b] focus:ring-1 focus:ring-[#123c2b]";

  const estiloEtiqueta = "block text-sm font-semibold text-gray-700";

  function campoNumero(
    titulo: string,
    valor: string,
    alterar: (valor: string) => void
  ) {
    return (
      <label className={estiloEtiqueta}>
        {titulo} (Kz)
        <input
          type="number"
          min="0"
          step="0.01"
          value={valor}
          onChange={(event) => alterar(event.target.value)}
          className={estiloCampo}
          placeholder="0,00"
          required
        />
      </label>
    );
  }

  return (
    <form
      onSubmit={guardarBalanco}
      className="mt-8 space-y-6 rounded-xl border bg-white p-6 shadow-sm"
    >
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Criar novo balanço
        </h2>
        <p className="mt-2 text-sm text-gray-600">
          Preenche os dados do negócio e os valores financeiros.
        </p>
      </div>

      {mensagem && (
        <div className="rounded-lg bg-green-50 p-4 text-green-800">
          {mensagem}
        </div>
      )}

      {erro && (
        <div className="rounded-lg bg-red-50 p-4 text-red-700">
          {erro}
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <label className={estiloEtiqueta}>
          Tipo de balanço
          <select
            value={tipo}
            onChange={(event) => setTipo(event.target.value as TipoBalanco)}
            className={estiloCampo}
          >
            <option value="PATRIMONIAL">Balanço Patrimonial</option>
            <option value="FINANCEIRO">Balanço Financeiro</option>
            <option value="RESULTADOS">Demonstração de Resultados</option>
          </select>
        </label>

        <label className={estiloEtiqueta}>
          Nome do negócio
          <input
            type="text"
            value={nomeNegocio}
            onChange={(event) => setNomeNegocio(event.target.value)}
            className={estiloCampo}
            maxLength={180}
            placeholder="Ex.: Loja Comercial"
            required
          />
        </label>

        <label className={estiloEtiqueta}>
          Período do balanço
          <input
            type="text"
            value={periodo}
            onChange={(event) => setPeriodo(event.target.value)}
            className={estiloCampo}
            maxLength={100}
            placeholder="Ex.: Janeiro a Março de 2026"
            required
          />
        </label>
      </div>

      {tipo === "PATRIMONIAL" && (
        <section className="space-y-5 rounded-lg bg-gray-50 p-5">
          <h3 className="font-bold text-gray-900">
            🏢 Balanço Patrimonial
          </h3>

          {campoNumero("Total de activos", activos, setActivos)}
          {campoNumero("Total de passivos", passivos, setPassivos)}

          <div className="rounded-lg bg-white p-4">
            <p className="text-sm text-gray-600">Capital próprio calculado</p>
            <p className="mt-1 text-2xl font-bold text-[#123c2b]">
              {capitalProprio.toLocaleString("pt-PT", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} Kz
            </p>
          </div>
        </section>
      )}

      {tipo === "FINANCEIRO" && (
        <section className="space-y-5 rounded-lg bg-gray-50 p-5">
          <h3 className="font-bold text-gray-900">
            💰 Balanço Financeiro
          </h3>

          {campoNumero("Total de entradas", entradas, setEntradas)}
          {campoNumero("Total de saídas", saidas, setSaidas)}

          <div className="rounded-lg bg-white p-4">
            <p className="text-sm text-gray-600">Saldo financeiro calculado</p>
            <p className="mt-1 text-2xl font-bold text-[#123c2b]">
              {saldoFinanceiro.toLocaleString("pt-PT", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} Kz
            </p>
          </div>
        </section>
      )}

      {tipo === "RESULTADOS" && (
        <section className="space-y-5 rounded-lg bg-gray-50 p-5">
          <h3 className="font-bold text-gray-900">
            📊 Demonstração de Resultados
          </h3>

          {campoNumero("Receitas", receitas, setReceitas)}
          {campoNumero("Custos", custos, setCustos)}
          {campoNumero("Despesas", despesas, setDespesas)}

          <div className="rounded-lg bg-white p-4">
            <p className="text-sm text-gray-600">Resultado líquido calculado</p>
            <p className="mt-1 text-2xl font-bold text-[#123c2b]">
              {resultadoLiquido.toLocaleString("pt-PT", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })} Kz
            </p>
          </div>
        </section>
      )}

      <label className={estiloEtiqueta}>
        Observações
        <textarea
          value={observacoes}
          onChange={(event) => setObservacoes(event.target.value)}
          className={estiloCampo}
          rows={3}
          placeholder="Informações adicionais sobre o balanço..."
        />
      </label>

      <button
        type="submit"
        disabled={aGuardar}
        className="w-full rounded-lg bg-[#123c2b] px-6 py-3 font-semibold text-white transition hover:bg-[#1b563d] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {aGuardar ? "A guardar..." : "Guardar balanço"}
      </button>
    </form>
  );
}
