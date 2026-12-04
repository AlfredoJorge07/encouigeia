
"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

type Resultado = {
  id_balanco: number;
  nome_negocio: string;
  periodo: string;
  data_criacao: string;
  receitas: number | string;
  custos: number | string;
  despesas: number | string;
  resultado_liquido: number | string;
};

function formatarKz(valor: number) {
  return (
    new Intl.NumberFormat("pt-PT", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(valor) + " Kz"
  );
}

export default function GraficoResultados() {
  const [resultados, setResultados] = useState<Resultado[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarResultados() {
    try {
      setCarregando(true);
      setErro("");

      const resposta = await fetch("/api/balancos/resultados", {
        cache: "no-store",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar os balanços.");
      }

      const dados = await resposta.json();

      setResultados(
          dados.resultados.map((item: Resultado) => ({
          ...item,
          receitas: Number(item.receitas),
          custos: Number(item.custos),
          despesas: Number(item.despesas),
          resultado_liquido: Number(item.resultado_liquido),
        }))
      );
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro ao carregar os dados."
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarResultados();

    const atualizar = () => carregarResultados();

    window.addEventListener("balancos-atualizados", atualizar);

    return () => {
      window.removeEventListener("balancos-atualizados", atualizar);
    };
  }, []);

  const dadosGrafico = resultados.map((item) => ({
    periodo: `${item.nome_negocio} - ${item.periodo}`,
    Receitas: item.receitas,
    Custos: item.custos,
    Despesas: item.despesas,
    Resultado: item.resultado_liquido,
  }));

  if (carregando) {
    return <p className="mt-6 text-gray-600">A carregar os resultados...</p>;
  }

  if (erro) {
    return (
      <div className="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        {erro}
      </div>
    );
  }

  return (
    <section className="mt-10 rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-bold text-gray-900">
        Demonstração de Resultados
      </h2>

      <p className="mt-2 text-gray-600">
        Comparação das receitas, custos, despesas e resultados líquidos dos
        balanços guardados.
      </p>

      {resultados.length === 0 ? (
        <p className="mt-6 rounded-lg bg-gray-50 p-5 text-gray-600">
          Ainda não existem Demonstrações de Resultados guardadas. Cria e guarda
          um balanço deste tipo para os gráficos aparecerem automaticamente.
        </p>
      ) : (
        <>
          <div className="mt-8">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              Comparação financeira por negócio e período
            </h3>

            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={dadosGrafico}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis
                    dataKey="periodo"
                    angle={-15}
                    textAnchor="end"
                    height={80}
                    interval={0}
                  />
                  <YAxis />
                  <Tooltip
                    formatter={(valor) => formatarKz(Number(valor))}
                  />
                  <Legend />
                  <Bar dataKey="Receitas" fill="#16a34a" />
                  <Bar dataKey="Custos" fill="#2563eb" />
                  <Bar dataKey="Despesas" fill="#f59e0b" />
                  <Bar dataKey="Resultado" fill="#7c3aed" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="mt-8 overflow-x-auto">
            <h3 className="mb-4 text-lg font-semibold text-gray-800">
              Histórico das Demonstrações de Resultados
            </h3>

            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-3">Negócio</th>
                  <th className="p-3">Período</th>
                  <th className="p-3">Receitas</th>
                  <th className="p-3">Custos</th>
                  <th className="p-3">Despesas</th>
                  <th className="p-3">Resultado</th>
                </tr>
              </thead>
              <tbody>
                {resultados.map((item) => (
                  <tr key={item.id_balanco} className="border-b">
                    <td className="p-3">{item.nome_negocio}</td>
                    <td className="p-3">{item.periodo}</td>
                    <td className="p-3">{formatarKz(Number(item.receitas))}</td>
                    <td className="p-3">{formatarKz(Number(item.custos))}</td>
                    <td className="p-3">{formatarKz(Number(item.despesas))}</td>
                    <td className="p-3 font-semibold">
                      {formatarKz(Number(item.resultado_liquido))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
