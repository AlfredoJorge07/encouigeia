
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import pool from "@/lib/db";

export async function POST(request: Request) {
  try {
    const dados = await request.json();

    const nome = String(dados.nome || "").trim();
    const email = String(dados.email || "").trim().toLowerCase();
    const palavraPasse = String(dados.palavra_passe || "");

    if (!nome || !email || !palavraPasse) {
      return NextResponse.json(
        { erro: "Preenche todos os campos." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { erro: "Introduz um endereço de e-mail válido." },
        { status: 400 }
      );
    }

    if (palavraPasse.length < 8) {
      return NextResponse.json(
        { erro: "A palavra-passe deve ter pelo menos 8 caracteres." },
        { status: 400 }
      );
    }

    const [utilizadoresExistentes] = await pool.execute(
      "SELECT id_utilizador FROM utilizadores WHERE email = ? LIMIT 1",
      [email]
    );

    if ((utilizadoresExistentes as any[]).length > 0) {
      return NextResponse.json(
        { erro: "Este e-mail já está registado." },
        { status: 409 }
      );
    }

    const palavraPasseHash = await bcrypt.hash(palavraPasse, 12);

    await pool.execute(
      `INSERT INTO utilizadores
       (nome, email, palavra_passe, perfil)
       VALUES (?, ?, ?, 'UTILIZADOR')`,
      [nome, email, palavraPasseHash]
    );

    return NextResponse.json(
      {
        mensagem: "Conta criada com sucesso.",
      },
      { status: 201 }
    );

  } catch (erro) {
    console.error("Erro no registo:", erro);

    return NextResponse.json(
      { erro: "Ocorreu um erro ao criar a conta." },
      { status: 500 }
    );
  }
}
