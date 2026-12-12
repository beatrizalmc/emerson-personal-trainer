import { depoimentos, resultados } from "@/data/historias";
import { visibleItems } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

/** Só itens com autorização registrada entram na página. */
export function getHistorias() {
  return {
    depoimentos: visibleItems(depoimentos).filter((d) => d.autorizado === true),
    resultados: visibleItems(resultados).filter((r) => r.autorizado === true),
  };
}

export function hasHistorias(): boolean {
  const { depoimentos: d, resultados: r } = getHistorias();
  return d.length + r.length > 0;
}

/**
 * Depoimentos e resultados reais de alunos. Não renderiza nada enquanto não
 * houver itens autorizados em src/data/historias.ts.
 */
export function Historias({ number }: { number: string }) {
  const { depoimentos: lista, resultados: conquistas } = getHistorias();
  if (lista.length + conquistas.length === 0) return null;

  return (
    <section
      id="historias"
      aria-labelledby="historias-title"
      className="bg-linen py-20 text-ink lg:py-32"
    >
      <div className="container-site flex flex-col gap-14">
        <SectionHeader
          number={number}
          label="Alunos"
          title="Histórias de quem treina comigo."
          titleId="historias-title"
          description="Relatos e conquistas compartilhados com autorização dos alunos."
        />

        {conquistas.length > 0 && (
          <ul className="grid gap-x-10 md:grid-cols-2 lg:grid-cols-3">
            {conquistas.map((r) => (
              <li key={r.id} className="border-t-2 border-ink py-6" data-reveal>
                <p className="label text-xs text-stone">{r.name}</p>
                <h3 className="mt-2 text-[1.375rem] font-bold">
                  {r.title}
                  <StatusBadge status={r.status} />
                </h3>
                <p className="mt-2 leading-relaxed text-stone-dark">{r.description}</p>
              </li>
            ))}
          </ul>
        )}

        {lista.length > 0 && (
          <div className="grid gap-10 md:grid-cols-2">
            {lista.map((d) => (
              <figure
                key={d.id}
                className="flex flex-col gap-5 border-t border-ink/15 pt-6"
                data-reveal
              >
                <blockquote className="text-xl leading-relaxed lg:text-[1.375rem]">
                  “{d.text}”
                </blockquote>
                <figcaption className="text-[15px]">
                  <span className="font-bold">{d.name}</span>
                  <span className="text-stone">
                    {" · "}
                    {d.modalidade}
                    {d.objetivo && ` · ${d.objetivo}`}
                  </span>
                  <StatusBadge status={d.status} />
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
