
import { NextResponse } from "next/server";
import db from "@/lib/db";
import { obterSessao } from "@/lib/auth";

export const instant = false;

export async function GET() {
  try {
    const sessao = await obterSessao();

    if (!sessao) {
      return NextResponse.json(
        { erro: "Deves iniciar sessão." },
        { status: 401 }
      );
    }

    const [resultados] = await db.execute(
      `SELECT
        b.id_balanco,
        b.nome_negocio,
        b.periodo,
        b.data_criacao,
        d.receitas,
        d.custos,
        d.despesas,
        d.resultado_liquido
      FROM balancos b
      INNER JOIN dados_balancos d
        ON b.id_balanco = d.id_balanco
      WHERE b.id_utilizador = ?
        AND b.tipo_balanco = 'RESULTADOS'
      ORDER BY b.data_criacao DESC`,
      [sessao.id_utilizador]
    );

    return NextResponse.json({ resultados });
  } catch (erro) {
    console.error("Erro ao consultar demonstrações de resultados:", erro);

    return NextResponse.json(
      { erro: "Não foi possível carregar os resultados financeiros." },
      { status: 500 }
    );
  }
}
