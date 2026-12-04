
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { obterSessao } from "@/lib/auth";

export const instant = false;

const tiposValidos = [
  "PATRIMONIAL",
  "FINANCEIRO",
  "RESULTADOS",
] as const;

type TipoBalanco = (typeof tiposValidos)[number];

function obterValor(valor: unknown): number | null {
  if (valor === undefined || valor === null || valor === "") {
    return 0;
  }

  const numero = Number(valor);

  if (!Number.isFinite(numero) || numero < 0) {
    return null;
  }

  return numero;
}

export async function GET() {
  try {
    const sessao = await obterSessao();

    if (!sessao) {
      return NextResponse.json(
        { erro: "Deves iniciar sessão." },
        { status: 401 }
      );
    }

    const [balancos] = await db.execute(
      `SELECT
        b.id_balanco,
        b.tipo_balanco,
        b.nome_negocio,
        b.periodo,
        b.observacoes,
        b.data_criacao,
        d.total_activos,
        d.total_passivos,
        d.capital_proprio,
        d.total_entradas,
        d.total_saidas,
        d.saldo_financeiro,
        d.receitas,
        d.custos,
        d.despesas,
        d.resultado_liquido
      FROM balancos b
      LEFT JOIN dados_balancos d
        ON b.id_balanco = d.id_balanco
      WHERE b.id_utilizador = ?
      ORDER BY b.data_criacao DESC`,
      [sessao.id_utilizador]
    );

    return NextResponse.json({ balancos });
  } catch (erro) {
    console.error("Erro ao consultar balanços:", erro);

    return NextResponse.json(
      { erro: "Não foi possível consultar os balanços." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const sessao = await obterSessao();

    if (!sessao) {
      return NextResponse.json(
        { erro: "Deves iniciar sessão." },
        { status: 401 }
      );
    }

    const dados = await request.json();

    const tipo = dados.tipo_balanco as TipoBalanco;
    const nomeNegocio = String(dados.nome_negocio ?? "").trim();
    const periodo = String(dados.periodo ?? "").trim();
    const observacoes = String(dados.observacoes ?? "").trim();

    if (!tiposValidos.includes(tipo)) {
      return NextResponse.json(
        { erro: "Tipo de balanço inválido." },
        { status: 400 }
      );
    }

    if (!nomeNegocio || !periodo) {
      return NextResponse.json(
        { erro: "O nome do negócio e o período são obrigatórios." },
        { status: 400 }
      );
    }

    if (nomeNegocio.length > 180 || periodo.length > 100) {
      return NextResponse.json(
        { erro: "O nome do negócio ou o período são demasiado longos." },
        { status: 400 }
      );
    }

    const valores = {
      total_activos: obterValor(dados.total_activos),
      total_passivos: obterValor(dados.total_passivos),
      total_entradas: obterValor(dados.total_entradas),
      total_saidas: obterValor(dados.total_saidas),
      receitas: obterValor(dados.receitas),
      custos: obterValor(dados.custos),
      despesas: obterValor(dados.despesas),
    };

    if (Object.values(valores).some((valor) => valor === null)) {
      return NextResponse.json(
        { erro: "Os valores financeiros devem ser números iguais ou superiores a zero." },
        { status: 400 }
      );
    }

    const activos = valores.total_activos ?? 0;
    const passivos = valores.total_passivos ?? 0;
    const entradas = valores.total_entradas ?? 0;
    const saidas = valores.total_saidas ?? 0;
    const receitas = valores.receitas ?? 0;
    const custos = valores.custos ?? 0;
    const despesas = valores.despesas ?? 0;

    const capitalProprio = activos - passivos;
    const saldoFinanceiro = entradas - saidas;
    const resultadoLiquido = receitas - custos - despesas;

    const connection = await db.getConnection();

    try {
      await connection.beginTransaction();

      const [resultado] = await connection.execute(
        `INSERT INTO balancos
          (id_utilizador, tipo_balanco, nome_negocio, periodo, observacoes)
         VALUES (?, ?, ?, ?, ?)`,
        [
          sessao.id_utilizador,
          tipo,
          nomeNegocio,
          periodo,
          observacoes || null,
        ]
      );

      const idBalanco = (resultado as { insertId: number }).insertId;

      await connection.execute(
        `INSERT INTO dados_balancos (
          id_balanco,
          total_activos,
          total_passivos,
          capital_proprio,
          total_entradas,
          total_saidas,
          saldo_financeiro,
          receitas,
          custos,
          despesas,
          resultado_liquido
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          idBalanco,
          activos,
          passivos,
          capitalProprio,
          entradas,
          saidas,
          saldoFinanceiro,
          receitas,
          custos,
          despesas,
          resultadoLiquido,
        ]
      );

      await connection.commit();

      return NextResponse.json(
        {
          mensagem: "Balanço guardado com sucesso.",
          id_balanco: idBalanco,
        },
        { status: 201 }
      );
    } catch (erro) {
      await connection.rollback();
      throw erro;
    } finally {
      connection.release();
    }
  } catch (erro) {
    console.error("Erro ao guardar balanço:", erro);

    return NextResponse.json(
      { erro: "Não foi possível guardar o balanço." },
      { status: 500 }
    );
  }
}
