
export type Oportunidade = {
  numero: string;
  titulo: string;
  descricao: string;
  investimento: string;
  potencial: string;
  simbolo: string;
};

type Props = {
  oportunidades: Oportunidade[];
};

export default function ListaOportunidades({ oportunidades }: Props) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold text-gray-900">
        Explorar oportunidades
      </h2>

      <p className="mt-2 text-gray-600">
        Conheça os principais sectores com potencial de desenvolvimento económico.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {oportunidades.map((item) => (
          <article
            key={item.numero}
            className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <span className="text-3xl">{item.simbolo}</span>
              <span className="text-sm font-semibold text-gray-400">
                {item.numero}
              </span>
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900">
              {item.titulo}
            </h3>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              {item.descricao}
            </p>

            <div className="mt-5 border-t border-gray-100 pt-4">
              <p className="text-xs font-semibold uppercase text-gray-500">
                Investimento indicativo
              </p>
              <p className="mt-1 font-semibold text-[#123c2b]">
                {item.investimento}
              </p>

              <p className="mt-3 text-xs font-semibold uppercase text-gray-500">
                Área de oportunidade
              </p>
              <p className="mt-1 text-sm text-gray-700">
                {item.potencial}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
