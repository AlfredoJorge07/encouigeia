
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { obterSessao } from "@/lib/auth";
import type { RowDataPacket } from "mysql2";

interface Conversa extends RowDataPacket {
  id_conversa: number;
  titulo: string | null;
  data_inicio: Date;
}

interface Mensagem extends RowDataPacket {
  id_mensagem: number;
  id_conversa: number;
  remetente: "UTILIZADOR" | "AGENTE";
  conteudo: string;
  data_envio: Date;
}

export async function GET(request: Request) {
  try {
    // 1. Verificar se o utilizador iniciou sessão
    const sessao = await obterSessao();

    if (!sessao) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem: "É necessário iniciar sessão.",
        },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const conversationId = searchParams.get("conversationId");

    // 2. Buscar apenas as conversas deste utilizador
    const [conversas] = await pool.query<Conversa[]>(
      `
        SELECT
          id_conversa,
          titulo,
          data_inicio
        FROM conversas
        WHERE id_utilizador = ?
        ORDER BY data_inicio DESC
      `,
      [sessao.id_utilizador]
    );

    // 3. Se não foi indicado um ID, devolver a lista
    if (!conversationId) {
      return NextResponse.json({
        sucesso: true,
        conversas,
      });
    }

    // 4. Validar o ID da conversa
    const id = Number(conversationId);

    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem: "Identificador de conversa inválido.",
        },
        { status: 400 }
      );
    }

    // 5. Confirmar que a conversa pertence a este utilizador
    const [conversaRows] = await pool.query<Conversa[]>(
      `
        SELECT
          id_conversa,
          titulo,
          data_inicio
        FROM conversas
        WHERE id_conversa = ?
          AND id_utilizador = ?
        LIMIT 1
      `,
      [id, sessao.id_utilizador]
    );

    if (conversaRows.length === 0) {
      return NextResponse.json(
        {
          sucesso: false,
          mensagem: "Conversa não encontrada.",
        },
        { status: 404 }
      );
    }

    // 6. Recuperar as mensagens apenas da conversa autorizada
    const [mensagens] = await pool.query<Mensagem[]>(
      `
        SELECT
          id_mensagem,
          id_conversa,
          remetente,
          conteudo,
          data_envio
        FROM mensagens
        WHERE id_conversa = ?
        ORDER BY data_envio ASC, id_mensagem ASC
      `,
      [id]
    );

    return NextResponse.json({
      sucesso: true,
      conversa: conversaRows[0],
      mensagens,
    });
  } catch (erro) {
    console.error("Erro ao recuperar conversas:", erro);

    return NextResponse.json(
      {
        sucesso: false,
        mensagem: "Não foi possível recuperar as conversas.",
        erro: erro instanceof Error ? erro.message : "Erro desconhecido",
      },
      { status: 500 }
    );
  }
}
