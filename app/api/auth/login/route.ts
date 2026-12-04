
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";
import { criarSessao } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const { email, palavra_passe } = await request.json();

    if (
      typeof email !== "string" ||
      typeof palavra_passe !== "string" ||
      !email.trim() ||
      !palavra_passe
    ) {
      return NextResponse.json(
        { erro: "Introduz o e-mail e a palavra-passe." },
        { status: 400 }
      );
    }

    const emailLimpo = email.trim().toLowerCase();

    const [linhas] = await pool.execute(
      `SELECT id_utilizador, nome, email, palavra_passe, perfil
       FROM utilizadores
       WHERE email = ?
       LIMIT 1`,
      [emailLimpo]
    );

    const utilizadores = linhas as any[];

    if (utilizadores.length === 0) {
      return NextResponse.json(
        { erro: "E-mail ou palavra-passe incorretos." },
        { status: 401 }
      );
    }

    const utilizador = utilizadores[0];

    const senhaValida = await bcrypt.compare(
      palavra_passe,
      utilizador.palavra_passe
    );

    if (!senhaValida) {
      return NextResponse.json(
        { erro: "E-mail ou palavra-passe incorretos." },
        { status: 401 }
      );
    }

    await criarSessao({
      id_utilizador: utilizador.id_utilizador,
      nome: utilizador.nome,
      email: utilizador.email,
      perfil: utilizador.perfil,
    });

    return NextResponse.json({
      mensagem: "Login efetuado com sucesso!",
      utilizador: {
        id_utilizador: utilizador.id_utilizador,
        nome: utilizador.nome,
        email: utilizador.email,
        perfil: utilizador.perfil,
      },
    });
  } catch (erro) {
    console.error("Erro no login:", erro);

    return NextResponse.json(
      { erro: "Não foi possível iniciar sessão." },
      { status: 500 }
    );
  }
}
