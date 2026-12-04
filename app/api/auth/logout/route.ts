
import { NextResponse } from "next/server";
import { encerrarSessao } from "@/lib/auth";

export async function POST() {
  try {
    await encerrarSessao();

    return NextResponse.json({
      mensagem: "Sessão terminada com sucesso!",
    });
  } catch (erro) {
    console.error("Erro ao terminar sessão:", erro);

    return NextResponse.json(
      { erro: "Não foi possível terminar a sessão." },
      { status: 500 }
    );
  }
}
