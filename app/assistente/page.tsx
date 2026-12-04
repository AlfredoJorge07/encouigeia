
"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

type Mensagem = {
  tipo: "utilizador" | "assistente";
  texto: string;
};

type Conversa = {
  id_conversa: number;
  titulo: string | null;
  data_inicio: string;
};

const mensagemInicial: Mensagem = {
  tipo: "assistente",
  texto:
    "Olá! Sou o EconUíge AI, o teu assistente inteligente especializado em economia, empreendedorismo e investimento na província do Uíge. Estou aqui para ajudar-te a identificar oportunidades, desenvolver ideias de negócio e tomar decisões económicas mais informadas. Como posso ajudar-te hoje?",
};

const sugestoes = [
  {
    icon: "📊",
    titulo: "Oportunidades de negócio",
    descricao: "Descobre negócios com potencial no Uíge.",
    pergunta:
      "Quais são as oportunidades de negócio mais promissoras na província do Uíge?",
  },
  {
    icon: "🚀",
    titulo: "Empreendedorismo",
    descricao: "Transforma uma ideia num negócio.",
    pergunta:
      "Como posso começar um pequeno negócio na província do Uíge?",
  },
  {
    icon: "💰",
    titulo: "Análise financeira",
    descricao: "Calcula custos, receitas e lucros.",
    pergunta: "Ajuda-me a calcular o lucro de um pequeno negócio.",
  },
  {
    icon: "📈",
    titulo: "Investimento",
    descricao: "Conhece possibilidades de investimento.",
    pergunta:
      "Quais são os sectores mais interessantes para investir no Uíge?",
  },
];

export default function AssistentePage() {
  const [pergunta, setPergunta] = useState("");
  const [aCarregar, setACarregar] = useState(false);
  const [conversationId, setConversationId] = useState<number | null>(null);

  const [mensagens, setMensagens] = useState<Mensagem[]>([
    mensagemInicial,
  ]);

  const [conversas, setConversas] = useState<Conversa[]>([]);
  const [aCarregarHistorico, setACarregarHistorico] = useState(true);
  const [conversaSelecionada, setConversaSelecionada] = useState<number | null>(
    null
  );

  const areaMensagens = useRef<HTMLDivElement>(null);

  // CARREGAR A LISTA DE CONVERSAS
  const carregarConversas = useCallback(async () => {
    try {
      const resposta = await fetch("/api/conversas", {
        cache: "no-store",
      });

      if (!resposta.ok) {
        throw new Error("Não foi possível carregar o histórico.");
      }

      const dados = await resposta.json();

      if (dados.sucesso) {
        setConversas(dados.conversas || []);
      }
    } catch (erro) {
      console.error("Erro ao carregar histórico:", erro);
    } finally {
      setACarregarHistorico(false);
    }
  }, []);

  // CARREGAR HISTÓRICO QUANDO A PÁGINA ABRIR
  useEffect(() => {
    void carregarConversas();
  }, [carregarConversas]);

  // DESCER AUTOMATICAMENTE ATÉ À ÚLTIMA MENSAGEM
  useEffect(() => {
    if (areaMensagens.current) {
      areaMensagens.current.scrollTop =
        areaMensagens.current.scrollHeight;
    }
  }, [mensagens]);

  // ABRIR UMA CONVERSA ANTIGA
  async function abrirConversa(id: number) {
    if (aCarregar) return;

    try {
      const resposta = await fetch(
        `/api/conversas?conversationId=${id}`,
        { cache: "no-store" }
      );

      const dados = await resposta.json();

      if (!resposta.ok || !dados.sucesso) {
        throw new Error(
          dados.mensagem || "Não foi possível abrir esta conversa."
        );
      }

      const mensagensRecuperadas: Mensagem[] = (
        dados.mensagens || []
      ).map(
        (mensagem: {
          remetente: "UTILIZADOR" | "AGENTE";
          conteudo: string;
        }) => ({
          tipo:
            mensagem.remetente === "UTILIZADOR"
              ? "utilizador"
              : "assistente",
          texto: mensagem.conteudo,
        })
      );

      setConversationId(id);
      setConversaSelecionada(id);
      setMensagens(
        mensagensRecuperadas.length > 0
          ? mensagensRecuperadas
          : [mensagemInicial]
      );
      setPergunta("");
    } catch (erro) {
      alert(
        erro instanceof Error
          ? erro.message
          : "Erro ao abrir a conversa."
      );
    }
  }

  // ENVIAR MENSAGEM PARA O AGENTE
  async function enviarMensagem(
    e?: FormEvent<HTMLFormElement>,
    textoAlternativo?: string
  ) {
    e?.preventDefault();

    const texto = (textoAlternativo ?? pergunta).trim();

    if (!texto || aCarregar) return;

    const historicoAnterior = mensagens.filter(
      (mensagem) => mensagem.texto.trim() !== ""
    );

    const novasMensagens: Mensagem[] = [
      ...historicoAnterior,
      { tipo: "utilizador", texto },
      { tipo: "assistente", texto: "" },
    ];

    setMensagens(novasMensagens);
    setPergunta("");
    setACarregar(true);

    try {
      const resposta = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: [
            ...historicoAnterior,
            { tipo: "utilizador", texto },
          ].map((mensagem) => ({
            role:
              mensagem.tipo === "utilizador" ? "user" : "assistant",
            content: mensagem.texto,
          })),
          conversationId,
        }),
      });

      if (!resposta.ok) {
        const erro = await resposta.json();

        throw new Error(
          erro.mensagem ||
            erro.erro ||
            "Não foi possível obter uma resposta do agente."
        );
      }

      const novoId = resposta.headers.get("X-Conversa-Id");

      if (novoId) {
        const id = Number(novoId);
        setConversationId(id);
        setConversaSelecionada(id);
      }

      if (!resposta.body) {
        throw new Error("O servidor não enviou uma resposta.");
      }

      const leitor = resposta.body.getReader();
      const descodificador = new TextDecoder();

      let respostaCompleta = "";

      while (true) {
        const { done, value } = await leitor.read();

        if (done) break;

        respostaCompleta += descodificador.decode(value, {
          stream: true,
        });

        setMensagens((anteriores) => {
          const actualizadas = [...anteriores];

          actualizadas[actualizadas.length - 1] = {
            tipo: "assistente",
            texto: respostaCompleta,
          };

          return actualizadas;
        });
      }

      respostaCompleta += descodificador.decode();

      setMensagens((anteriores) => {
        const actualizadas = [...anteriores];

        actualizadas[actualizadas.length - 1] = {
          tipo: "assistente",
          texto: respostaCompleta.trim()
            ? respostaCompleta
            : "Não foi recebida uma resposta do agente.",
        };

        return actualizadas;
      });
    } catch (erro) {
      const mensagemErro =
        erro instanceof Error
          ? erro.message
          : "Ocorreu um erro inesperado.";

      setMensagens((anteriores) => {
        const actualizadas = [...anteriores];

        actualizadas[actualizadas.length - 1] = {
          tipo: "assistente",
          texto: `Não foi possível responder: ${mensagemErro}`,
        };

        return actualizadas;
      });
    } finally {
      setACarregar(false);
      void carregarConversas();
    }
  }

  // INICIAR UMA NOVA CONVERSA
  function novaConversa() {
    if (aCarregar) return;

    setConversationId(null);
    setConversaSelecionada(null);
    setPergunta("");
    setMensagens([mensagemInicial]);
  }

  // FORMATAR A DATA DA CONVERSA
  function formatarData(data: string) {
    const dataFormatada = new Date(data);

    if (Number.isNaN(dataFormatada.getTime())) {
      return "";
    }

    return dataFormatada.toLocaleDateString("pt-AO", {
      day: "2-digit",
      month: "short",
    });
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#092B20] text-white">

      {/* BARRA LATERAL */}
      <aside className="hidden h-full min-h-0 w-72 shrink-0 flex-col overflow-hidden border-r border-white/10 bg-[#071F18] p-5 md:flex">

        <Link href="/" className="mb-9 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-2xl font-bold text-white shadow-lg">
            E
          </div>

          <div>
            <h1 className="text-xl font-bold text-white">
              EconUíge <span className="text-emerald-400">AI</span>
            </h1>
            <p className="text-xs text-emerald-100/50">
              Inteligência económica
            </p>
          </div>
        </Link>

        <button
          onClick={novaConversa}
          disabled={aCarregar}
          className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50"
        >
          <span className="text-xl">+</span>
          Nova conversa
        </button>

        {/* HISTÓRICO DE CONVERSAS */}
        <div className="mt-8 flex min-h-[180px] flex-1 flex-col">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-100/40">
              Histórico de conversas
            </p>

            <button
              onClick={() => void carregarConversas()}
              title="Atualizar histórico"
              className="rounded-lg px-2 py-1 text-emerald-300 transition hover:bg-white/10"
            >
              ↻
            </button>
          </div>

          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto pr-1">
            {aCarregarHistorico ? (
              <p className="px-2 py-3 text-xs text-emerald-100/40">
                A carregar conversas...
              </p>
            ) : conversas.length === 0 ? (
              <p className="rounded-xl border border-white/5 bg-white/5 px-3 py-4 text-xs leading-relaxed text-emerald-100/40">
                Ainda não existem conversas guardadas.
                Começa uma nova conversa com o EconUíge AI.
              </p>
            ) : (
              conversas.map((conversa) => (
                <button
                  key={conversa.id_conversa}
                  onClick={() => abrirConversa(conversa.id_conversa)}
                  disabled={aCarregar}
                  className={`w-full rounded-xl border px-3 py-3 text-left transition disabled:opacity-50 ${
                    conversaSelecionada === conversa.id_conversa
                      ? "border-emerald-400/30 bg-emerald-500/15"
                      : "border-transparent bg-white/[0.03] hover:border-white/10 hover:bg-white/[0.07]"
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <span className="mt-0.5 text-emerald-400">▤</span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-emerald-50/85">
                        {conversa.titulo || `Conversa #${conversa.id_conversa}`}
                      </p>

                      <p className="mt-1 text-[11px] text-emerald-100/35">
                        {formatarData(conversa.data_inicio)}
                      </p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* NAVEGAÇÃO */}
        <div className="mt-7 border-t border-white/10 pt-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-emerald-100/40">
            Navegação
          </p>

          <nav className="space-y-2">
            <Link
              href="/"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-emerald-50/70 transition hover:bg-white/5 hover:text-white"
            >
              <span>⌂</span>
              Página inicial
            </Link>

            <Link
              href="/dashboard"
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-emerald-50/70 transition hover:bg-white/5 hover:text-white"
            >
              <span>▦</span>
              Dashboard
            </Link>

            <div className="flex items-center gap-3 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              <span>✦</span>
              Assistente inteligente
            </div>
          </nav>
        </div>

        {/* PILARES */}
        <div className="mt-7">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-emerald-100/40">
            Os nossos pilares
          </p>

          <div className="space-y-4 px-3">
            <div className="flex items-center gap-3 text-sm text-emerald-50/70">
              <span className="text-lg">🌍</span>
              Inteligência económica
            </div>

            <div className="flex items-center gap-3 text-sm text-emerald-50/70">
              <span className="text-lg">🚀</span>
              Empreendedorismo
            </div>

            <div className="flex items-center gap-3 text-sm text-emerald-50/70">
              <span className="text-lg">💼</span>
              Investimento
            </div>
          </div>
        </div>

        {/* CARTÃO INSTITUCIONAL */}
        <div className="mt-7 rounded-2xl border border-emerald-400/15 bg-[#103C2C] p-4">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-xl">✦</span>
            <p className="font-semibold text-emerald-300">
              EconUíge AI
            </p>
          </div>

          <p className="text-xs leading-relaxed text-emerald-50/60">
            Transformamos informação em oportunidades económicas para a
            província do Uíge.
          </p>

          <div className="mt-4 border-t border-white/10 pt-3 text-xs text-emerald-100/40">
            Inteligência ao serviço do desenvolvimento.
          </div>
        </div>
      </aside>

      {/* ÁREA PRINCIPAL */}
      <main className="flex min-w-0 flex-1 flex-col">

        {/* CABEÇALHO */}
        <header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#071F18]/70 px-5 py-4 md:px-8">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">
                Assistente EconUíge AI
              </h2>

              <span className="hidden rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2 py-1 text-[10px] font-semibold text-emerald-300 sm:inline">
                INTELIGENTE
              </span>
            </div>

            <div className="mt-1 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              <p className="text-xs text-emerald-100/50">
                Economia · Negócios · Investimento
              </p>
            </div>
          </div>

          <button
            onClick={novaConversa}
            disabled={aCarregar}
            className="rounded-lg border border-white/10 px-3 py-2 text-sm text-emerald-100/70 transition hover:bg-white/5 disabled:opacity-50 md:hidden"
          >
            + Nova conversa
          </button>

          <div className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-xs text-emerald-100/60 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            Uíge, Angola
          </div>
        </header>

        {/* CONTEÚDO */}
        <section className="flex-1 overflow-y-auto px-4 py-7 md:px-8">
          <div className="mx-auto max-w-5xl">

            {/* APRESENTAÇÃO */}
            {mensagens.length === 1 && (
              <>
                <div className="relative mb-8 overflow-hidden rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-[#103C2C] to-[#0B3023] p-7 md:p-10">
                  <div className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-emerald-300/10"></div>
                  <div className="absolute -right-3 -top-3 h-36 w-36 rounded-full border border-emerald-300/10"></div>

                  <div className="relative z-10 max-w-2xl">
                    <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                      <span>✦</span>
                      INTELIGÊNCIA ARTIFICIAL PARA O UÍGE
                    </div>

                    <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
                      Transformamos informação em{" "}
                      <span className="text-emerald-400">
                        oportunidades económicas.
                      </span>
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50/65 md:text-base">
                      Descobre oportunidades de negócio, analisa ideias,
                      calcula resultados financeiros e explora possibilidades
                      de investimento na província do Uíge.
                    </p>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <div className="rounded-lg border border-white/10 bg-black/10 px-4 py-2 text-xs text-emerald-100/70">
                        🌍 Inteligência económica
                      </div>
                      <div className="rounded-lg border border-white/10 bg-black/10 px-4 py-2 text-xs text-emerald-100/70">
                        🚀 Empreendedorismo
                      </div>
                      <div className="rounded-lg border border-white/10 bg-black/10 px-4 py-2 text-xs text-emerald-100/70">
                        💼 Investimento
                      </div>
                    </div>
                  </div>
                </div>

                {/* CARTÕES DE SUGESTÕES */}
                <div className="mb-8">
                  <div className="mb-4">
                    <h2 className="text-lg font-bold text-white">
                      Como posso ajudar-te?
                    </h2>
                    <p className="mt-1 text-sm text-emerald-100/45">
                      Escolhe uma área ou escreve directamente a tua pergunta.
                    </p>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {sugestoes.map((sugestao, indice) => (
                      <button
                        key={indice}
                        onClick={() =>
                          enviarMensagem(undefined, sugestao.pergunta)
                        }
                        disabled={aCarregar}
                        className="group rounded-2xl border border-white/10 bg-[#103C2C] p-5 text-left transition duration-200 hover:-translate-y-1 hover:border-emerald-400/40 hover:bg-[#164A36] disabled:opacity-50"
                      >
                        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-300/10 bg-emerald-500/10 text-xl">
                          {sugestao.icon}
                        </div>

                        <h3 className="font-semibold text-white transition group-hover:text-emerald-300">
                          {sugestao.titulo}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-emerald-50/50">
                          {sugestao.descricao}
                        </p>

                        <div className="mt-4 text-sm text-emerald-400">
                          Explorar área →
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* CONVERSAÇÃO */}
            <div className="rounded-2xl border border-white/10 bg-[#103C2C]/70 p-4 md:p-6">
              <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-semibold text-white">
                    {mensagens.length === 1
                      ? "Assistente virtual"
                      : "A nossa conversa"}
                  </h3>

                  <p className="mt-1 text-xs text-emerald-100/40">
                    EconUíge AI · Assistente económico
                  </p>
                </div>

                <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                  Online
                </span>
              </div>

              <div
                ref={areaMensagens}
                className="max-h-[520px] min-h-[120px] space-y-5 overflow-y-auto pr-1"
              >
                {mensagens.map((mensagem, indice) => (
                  <div
                    key={indice}
                    className={`flex gap-3 ${
                      mensagem.tipo === "utilizador"
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    {mensagem.tipo === "assistente" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-300/20 bg-emerald-500/15 font-bold text-emerald-300">
                        E
                      </div>
                    )}

                    <div
                      className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-7 md:max-w-[80%] ${
                        mensagem.tipo === "utilizador"
                          ? "rounded-br-sm bg-emerald-600 text-white"
                          : "rounded-bl-sm border border-white/10 bg-[#092B20] text-emerald-50/85"
                      }`}
                    >
                      {mensagem.texto ? (
                        <div className="whitespace-pre-wrap break-words">
                          {mensagem.texto}
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-emerald-100/50">
                          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400"></span>
                          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:150ms]"></span>
                          <span className="h-2 w-2 animate-bounce rounded-full bg-emerald-400 [animation-delay:300ms]"></span>
                          <span className="ml-1">A preparar resposta...</span>
                        </div>
                      )}
                    </div>

                    {mensagem.tipo === "utilizador" && (
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#071F18] font-bold text-emerald-200">
                        U
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CAMPO DE MENSAGEM */}
        <footer className="shrink-0 border-t border-white/10 bg-[#071F18] px-4 py-5 md:px-8">
          <form
            onSubmit={enviarMensagem}
            className="mx-auto max-w-5xl"
          >
            <div className="flex items-end gap-3 rounded-2xl border border-white/10 bg-[#103C2C] p-2 transition focus-within:border-emerald-400/40">
              <textarea
                value={pergunta}
                onChange={(e) => setPergunta(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    enviarMensagem();
                  }
                }}
                placeholder="Escreve a tua pergunta ao EconUíge AI..."
                disabled={aCarregar}
                rows={1}
                className="max-h-32 min-h-12 flex-1 resize-y bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-emerald-100/35 disabled:opacity-60"
              />

              <button
                type="submit"
                disabled={!pergunta.trim() || aCarregar}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-xl text-white transition hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-white/10 disabled:text-white/30"
                title="Enviar mensagem"
              >
                ➤
              </button>
            </div>

            <div className="mt-3 flex flex-col justify-between gap-2 text-xs text-emerald-100/35 sm:flex-row">
              <p>
                EconUíge AI · Inteligência económica para o desenvolvimento.
              </p>
              <p>
                As respostas podem conter imprecisões. Confirma informações importantes.
              </p>
            </div>
          </form>
        </footer>
      </main>
    </div>
  );
}
