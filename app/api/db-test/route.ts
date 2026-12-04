
import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const [resultado] = await pool.query(
      "SELECT DATABASE() AS base_dados, NOW() AS horario"
    );

    return NextResponse.json({
      sucesso: true,
      mensagem: "Ligação à base de dados estabelecida!",
      dados: resultado,
    });
  } catch (erro) {
    console.error("Erro na ligação MySQL:", erro);

    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Não foi possível ligar à base de dados.",
        erro: erro instanceof Error ? erro.message : "Erro desconhecido",
      },
      { status: 500 }
    );
  }
}
