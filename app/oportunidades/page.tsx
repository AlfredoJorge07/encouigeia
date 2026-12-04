
import Link from "next/link";
import ListaOportunidades from "./lista-oportunidades";

export const instant = false;

const oportunidades = [
  {
    numero: "01",
    titulo: "Agricultura e Agronegócio",
    descricao:
      "Produção e comercialização de milho, feijão, mandioca, café e produtos hortícolas.",
    investimento: "Baixo a elevado",
    potencial: "Produção e transformação agrícola",
    simbolo: "🌱",
  },
  {
    numero: "02",
    titulo: "Comércio e Distribuição",
    descricao:
      "Criação de estabelecimentos comerciais para venda e distribuição de produtos de primeira necessidade.",
    investimento: "Baixo a médio",
    potencial: "Comércio local e distribuição",
    simbolo: "🏪",
  },
  {
    numero: "03",
    titulo: "Pecuária",
    descricao:
      "Criação de aves, suínos, caprinos e bovinos para fornecimento de carne, ovos e outros produtos.",
    investimento: "Médio a elevado",
    potencial: "Produção animal e abastecimento",
    simbolo: "🐄",
  },
  {
    numero: "04",
    titulo: "Tecnologia e Serviços Digitais",
    descricao:
      "Desenvolvimento de soluções digitais, assistência informática, formação e serviços tecnológicos.",
    investimento: "Baixo a médio",
    potencial: "Digitalização de negócios",
    simbolo: "💻",
  },
  {
    numero: "05",
    titulo: "Transformação Alimentar",
    descricao:
      "Processamento e conservação de produtos agrícolas para comercialização nos mercados locais.",
    investimento: "Médio",
    potencial: "Agregação de valor aos produtos",
    simbolo: "🏭",
  },
  {
    numero: "06",
    titulo: "Turismo e Hotelaria",
    descricao:
      "Criação de serviços de alojamento, restauração e experiências turísticas.",
    investimento: "Médio a elevado",
    potencial: "Serviços e turismo local",
    simbolo: "🏨",
  },
];

export default function OportunidadesPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/dashboard"
          className="text-sm font-medium text-[#123c2b] hover:underline"
        >
          ← Voltar ao Dashboard
        </Link>

        <section className="mt-8 rounded-2xl bg-[#123c2b] p-8 text-white md:p-12">
          <p className="text-sm font-semibold uppercase tracking-wider text-green-200">
            EconUíge AI
          </p>

          <h1 className="mt-3 text-3xl font-bold md:text-4xl">
            Oportunidades de Negócio
          </h1>

          <p className="mt-4 max-w-3xl leading-7 text-green-50">
            Descobre sectores económicos com potencial, identifica ideias de
            investimento e explora oportunidades para desenvolver negócios
            em Angola, com atenção especial à província do Uíge.
          </p>

          <Link
            href="/assistente"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-[#123c2b] transition hover:bg-green-100"
          >
            🤖 Consultar o Agente EconUíge AI →
          </Link>
        </section>

        <ListaOportunidades oportunidades={oportunidades} />

        <section className="mt-10 rounded-xl border border-green-200 bg-green-50 p-6">
          <h2 className="text-lg font-bold text-[#123c2b]">
            Nota importante
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-700">
            Os sectores apresentados são sugestões iniciais de exploração
            empresarial, não oportunidades de investimento verificadas nem
            garantias de rentabilidade. Antes de investir, é necessário avaliar
            o mercado, os custos, os riscos e a procura local.
          </p>
        </section>
      </div>
    </main>
  );
}
