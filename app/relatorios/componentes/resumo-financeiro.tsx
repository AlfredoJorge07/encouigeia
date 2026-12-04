
"use client";

import { useEffect, useState } from "react";

type Balanco = {
  id_balanco: number;
  tipo_balanco: "PATRIMONIAL" | "FINANCEIRO" | "RESULTADOS";
  nome_negocio: string;
  periodo: string;
  data_criacao: string;
  total_activos: string;
  total_passivos: string;
  capital_proprio: string;
  total_entradas: string;
  total_saidas: string;
  saldo_financeiro: string;
  receitas: string;
  custos: string;
  despesas: string;
  resultado_liquido: string;
};

function formatarValor(valor: string | number) {
  return (
    new Intl.NumberFormat("pt-AO", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(valor || 0)) + " Kz"
  );
}

export default function ResumoFinanceiro() {
  const [balancos, setBalancos] = useState<Balanco[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarBalancos() {
      try {
        const resposta = await fetch("/api/balancos", {
          cache: "no-store",
        });

        if (!resposta.ok) {
          throw new Error("Não foi possível carregar os relatórios.");
        }

        const dados = await resposta.json();
        setBalancos(dados.balancos || []);
      } catch {
        setErro("Ocorreu um erro ao carregar os dados financeiros.");
      } finally {
        setCarregando(false);
      }
    }

    carregarBalancos();
  }, []);

  if (carregando) {
    return (
      <div className="mt-8 rounded-xl bg-white p-6 shadow-sm">
        A carregar os dados financeiros...
      </div>
    );
  }

  if (erro) {
    return (
      <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
        {erro}
      </div>
    );
  }

  const patrimonial = balancos.find(
    (item) => item.tipo_balanco === "PATRIMONIAL"
  );

  const financeiro = balancos.find(
    (item) => item.tipo_balanco === "FINANCEIRO"
  );

  const resultados = balancos.find(
    (item) => item.tipo_balanco === "RESULTADOS"
  );

  const relatorios = [
    {
      titulo: "Balanço Patrimonial",
      negocio: patrimonial?.nome_negocio,
      periodo: patrimonial?.periodo,
      valores: [
        {
          nome: "Total de activos",
          valor: patrimonial?.total_activos,
        },
        {
          nome: "Total de passivos",
          valor: patrimonial?.total_passivos,
        },
        {
          nome: "Capital próprio",
          valor: patrimonial?.capital_proprio,
        },
      ],
    },
    {
      titulo: "Balanço Financeiro",
      negocio: financeiro?.nome_negocio,
      periodo: financeiro?.periodo,
      valores: [
        {
          nome: "Total de entradas",
          valor: financeiro?.total_entradas,
        },
        {
          nome: "Total de saídas",
          valor: financeiro?.total_saidas,
        },
        {
          nome: "Saldo financeiro",
          valor: financeiro?.saldo_financeiro,
        },
      ],
    },
    {
      titulo: "Demonstração de Resultados",
      negocio: resultados?.nome_negocio,
      periodo: resultados?.periodo,
      valores: [
        {
          nome: "Receitas",
          valor: resultados?.receitas,
        },
        {
          nome: "Custos",
          valor: resultados?.custos,
        },
        {
          nome: "Despesas",
          valor: resultados?.despesas,
        },
        {
          nome: "Resultado líquido",
          valor: resultados?.resultado_liquido,
        },
      ],
    },
  ];

  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-gray-900">
        Resumo financeiro
      </h2>

      <p className="mt-2 text-gray-600">
        Consulte os dados mais recentes dos seus balanços.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {relatorios.map((relatorio) => (
          <article
            key={relatorio.titulo}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
          >
            <h3 className="text-lg font-bold text-[#123c2b]">
              {relatorio.titulo}
            </h3>

            {relatorio.negocio ? (
              <>
                <p className="mt-2 text-sm text-gray-500">
                  Negócio: {relatorio.negocio}
                </p>

                <p className="text-sm text-gray-500">
                  Período: {relatorio.periodo}
                </p>

                <div className="mt-5 space-y-4 border-t border-gray-100 pt-4">
                  {relatorio.valores.map((item) => (
                    <div
                      key={item.nome}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-sm text-gray-600">
                        {item.nome}
                      </span>

                      <span className="text-right text-sm font-bold text-gray-900">
                        {formatarValor(item.valor || 0)}
                      </span>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-4 rounded-lg bg-gray-50 p-4 text-sm text-gray-500">
                Ainda não existem registos deste tipo.
              </p>
            )}
          </article>
        ))}
      </div>

      <p className="mt-5 text-xs text-gray-500">
        Os valores apresentados correspondem ao registo mais recente de cada
        tipo de balanço.
      </p>
    </section>
  );
}
