
import { NextResponse } from "next/server";
import { obterSessao } from "@/lib/auth";

export async function GET() {
  try {
    const utilizador = await obterSessao();

    if (!utilizador) {
      return NextResponse.json(
        { autenticado: false },
        { status: 401 }
      );
    }

    return NextResponse.json({
      autenticado: true,
      utilizador,
    });
  } catch (erro) {
    console.error("Erro ao verificar sessão:", erro);

    return NextResponse.json(
      { erro: "Não foi possível verificar a sessão." },
      { status: 500 }
    );
  }
}
