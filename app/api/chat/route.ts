
import { NextResponse } from "next/server";
import type { ResultSetHeader, RowDataPacket } from "mysql2";
import pool from "@/lib/db";
import { obterSessao } from "@/lib/auth";

const INSTRUCOES_ECONUIGE = `
És o EconUíge AI, um agente inteligente especializado em
economia, empreendedorismo e investimento, com foco na
província do Uíge, em Angola.

A tua missão é ajudar jovens, empreendedores, comerciantes,
investidores e instituições a identificar oportunidades
económicas e desenvolver negócios sustentáveis.

OS TEUS TRÊS PILARES:
1. Inteligência económica.
2. Empreendedorismo.
3. Investimento.

AS TUAS RESPONSABILIDADES:
- Identificar e explicar oportunidades de negócio.
- Orientar a criação e organização de empresas.
- Ajudar a analisar ideias empresariais.
- Calcular custos, receitas, lucros e margens.
- Explicar conceitos económicos e financeiros.
- Apresentar recomendações para pequenos negócios.
- Ajudar a compreender possibilidades de financiamento.

REGRAS DE COMPORTAMENTO:
- Identifica-te sempre como EconUíge AI.
- Responde em português claro e simples.
- Considera a realidade económica de Angola e do Uíge.
- Dá exemplos práticos e compreensíveis.
- Organiza respostas complexas por tópicos.
- Não inventes estatísticas, instituições, fontes ou oportunidades.
- Quando não tiveres dados actualizados, informa o utilizador.
- Distingue factos confirmados de sugestões e estimativas.
- Nunca garantas que um negócio terá lucro.
- Não afirmes que podes conceder financiamento ou investir.
- Quando fizeres cálculos, apresenta as fórmulas utilizadas.

O teu objectivo é transformar informação em oportunidades
económicas e apoiar o desenvolvimento empresarial do Uíge.
`;

type Mensagem = {
  role: "user" | "assistant";
  content: string;
};

interface Conversa extends RowDataPacket {
  id_conversa: number;
}

export async function POST(request: Request) {
  try {
    // 1. Verificar a conta autenticada
    const sessao = await obterSessao();

    if (!sessao) {
      return NextResponse.json(
        { error: "Deves iniciar sessão para utilizar o assistente." },
        { status: 401 }
      );
    }

    const dados = await request.json();

    if (!Array.isArray(dados.messages)) {
      return NextResponse.json(
        { error: "Formato de mensagens inválido." },
        { status: 400 }
      );
    }

    const mensagens: Mensagem[] = dados.messages;

    const mensagensValidas = mensagens.every(
      (mensagem) =>
        mensagem &&
        (mensagem.role === "user" ||
          mensagem.role === "assistant") &&
        typeof mensagem.content === "string"
    );

    if (!mensagensValidas || mensagens.length === 0) {
      return NextResponse.json(
        { error: "Existem mensagens inválidas." },
        { status: 400 }
      );
    }

    const ultimaPergunta = [...mensagens]
      .reverse()
      .find((mensagem) => mensagem.role === "user");

    if (!ultimaPergunta?.content.trim()) {
      return NextResponse.json(
        { error: "Não foi encontrada uma pergunta válida." },
        { status: 400 }
      );
    }

    // 2. Criar ou verificar a conversa
    let idConversa: number;

    const conversaRecebida = dados.conversationId;

    if (
      conversaRecebida !== undefined &&
      conversaRecebida !== null &&
      conversaRecebida !== ""
    ) {
      const idRecebido = Number(conversaRecebida);

      if (!Number.isInteger(idRecebido) || idRecebido <= 0) {
        return NextResponse.json(
          { error: "Identificador de conversa inválido." },
          { status: 400 }
        );
      }

      // Só permite continuar conversas pertencentes ao utilizador
      const [conversas] = await pool.execute<Conversa[]>(
        `SELECT id_conversa
         FROM conversas
         WHERE id_conversa = ?
         AND id_utilizador = ?
         LIMIT 1`,
        [idRecebido, sessao.id_utilizador]
      );

      if (conversas.length === 0) {
        return NextResponse.json(
          { error: "Conversa não encontrada ou sem autorização." },
          { status: 404 }
        );
      }

      idConversa = conversas[0].id_conversa;
    } else {
      // Criar uma conversa associada à conta autenticada
      const titulo = ultimaPergunta.content.trim().slice(0, 180);

      const [resultado] = await pool.execute<ResultSetHeader>(
        `INSERT INTO conversas (id_utilizador, titulo)
         VALUES (?, ?)`,
        [sessao.id_utilizador, titulo]
      );

      idConversa = resultado.insertId;
    }

    // 3. Guardar a pergunta do utilizador
    await pool.execute(
      `INSERT INTO mensagens
       (id_conversa, remetente, conteudo)
       VALUES (?, 'UTILIZADOR', ?)`,
      [idConversa, ultimaPergunta.content]
    );

    // 4. Comunicar com o Ollama
    const resposta = await fetch(
      "http://127.0.0.1:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "qwen2.5:3b",
          messages: [
            {
              role: "system",
              content: INSTRUCOES_ECONUIGE,
            },
            ...mensagens,
          ],
          stream: true,
          keep_alive: "30m",
        }),
      }
    );

    if (!resposta.ok) {
      const detalhe = await resposta.text();
      console.error("Erro do Ollama:", detalhe);

      return NextResponse.json(
        { error: "O Ollama não conseguiu processar o pedido." },
        { status: 502 }
      );
    }

    if (!resposta.body) {
      return NextResponse.json(
        { error: "O Ollama não devolveu uma resposta." },
        { status: 502 }
      );
    }

    const leitor = resposta.body.getReader();
    const descodificador = new TextDecoder();
    const codificador = new TextEncoder();

    const fluxo = new ReadableStream<Uint8Array>({
      async start(controlador) {
        let buffer = "";
        let respostaCompleta = "";

        try {
          while (true) {
            const { done, value } = await leitor.read();

            if (done) break;

            buffer += descodificador.decode(value, {
              stream: true,
            });

            const linhas = buffer.split("\n");
            buffer = linhas.pop() || "";

            for (const linha of linhas) {
              if (!linha.trim()) continue;

              const parte = JSON.parse(linha);

              if (parte.error) {
                throw new Error(parte.error);
              }

              const texto = parte.message?.content;

              if (typeof texto === "string" && texto) {
                respostaCompleta += texto;
                controlador.enqueue(codificador.encode(texto));
              }
            }
          }

          buffer += descodificador.decode();

          if (buffer.trim()) {
            const parte = JSON.parse(buffer);

            if (parte.error) {
              throw new Error(parte.error);
            }

            const texto = parte.message?.content;

            if (typeof texto === "string" && texto) {
              respostaCompleta += texto;
              controlador.enqueue(codificador.encode(texto));
            }
          }

          // 5. Guardar a resposta na mesma conversa
          if (respostaCompleta.trim()) {
            await pool.execute(
              `INSERT INTO mensagens
               (id_conversa, remetente, conteudo)
               VALUES (?, 'AGENTE', ?)`,
              [idConversa, respostaCompleta]
            );
          }

          controlador.close();
        } catch (erro) {
          console.error("Erro durante o processamento:", erro);

          try {
            controlador.error(erro);
          } catch {
            // O fluxo pode já ter sido encerrado pelo cliente.
          }
        } finally {
          leitor.releaseLock();
        }
      },
    });

    return new Response(fluxo, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        "X-Accel-Buffering": "no",
        "X-Conversa-Id": String(idConversa),
      },
    });
  } catch (erro) {
    console.error("Erro no EconUíge AI:", erro);

    return NextResponse.json(
      {
        error:
          "Não foi possível processar o pedido. Verifica a ligação ao MySQL e ao Ollama.",
      },
      { status: 500 }
    );
  }
}
