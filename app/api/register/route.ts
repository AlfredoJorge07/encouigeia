
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const { nome, email, palavra_passe } = await request.json();

    if (
      typeof nome !== "string" ||
      typeof email !== "string" ||
      typeof palavra_passe !== "string"
    ) {
      return NextResponse.json(
        { erro: "Preenche todos os campos corretamente." },
        { status: 400 }
      );
    }

    const nomeLimpo = nome.trim();
    const emailLimpo = email.trim().toLowerCase();

    if (!nomeLimpo || !emailLimpo || !palavra_passe) {
      return NextResponse.json(
        { erro: "Todos os campos são obrigatórios." },
        { status: 400 }
      );
    }

    if (palavra_passe.length < 8) {
      return NextResponse.json(
        { erro: "A palavra-passe deve ter pelo menos 8 caracteres." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailLimpo)) {
      return NextResponse.json(
        { erro: "Introduz um e-mail válido." },
        { status: 400 }
      );
    }

    const [existentes] = await pool.execute(
      "SELECT id_utilizador FROM utilizadores WHERE email = ? LIMIT 1",
      [emailLimpo]
    );

    if ((existentes as any[]).length > 0) {
      return NextResponse.json(
        { erro: "Este e-mail já está registado." },
        { status: 409 }
      );
    }

    const senhaHash = await bcrypt.hash(palavra_passe, 12);

    const [resultado] = await pool.execute(
      `INSERT INTO utilizadores
       (nome, email, palavra_passe, perfil)
       VALUES (?, ?, ?, 'UTILIZADOR')`,
      [nomeLimpo, emailLimpo, senhaHash]
    );

    const id = (resultado as any).insertId;

    return NextResponse.json(
      {
        mensagem: "Conta criada com sucesso!",
        utilizador: {
          id_utilizador: id,
          nome: nomeLimpo,
          email: emailLimpo,
          perfil: "UTILIZADOR",
        },
      },
      { status: 201 }
    );
  } catch (erro) {
    console.error("Erro no registo:", erro);

    return NextResponse.json(
      { erro: "Não foi possível criar a conta. Tenta novamente." },
      { status: 500 }
    );
  }
}
