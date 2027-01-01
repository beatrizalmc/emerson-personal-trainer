import { apresentacao } from "@/data/sobre";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

/**
 * Sobre: título no topo (como nas demais seções) e, abaixo, foto + apresentação.
 * No desktop o texto fica centralizado na altura da foto; o primeiro parágrafo
 * ganha destaque para não deixar a coluna vazia ao lado de uma foto alta.
 */
export function Sobre({ number }: { number: string }) {
  const [destaque, ...demais] = apresentacao.paragraphs;

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-ink py-20 text-paper lg:py-32">
      <div className="container-site flex flex-col gap-12 lg:gap-16">
        <SectionHeader
          number={number}
          label="Sobre"
          title={
            <>
              Exigência no treino. <span className="text-mist">Respeito pelo seu processo.</span>
            </>
          }
          titleId="sobre-title"
          tone="dark"
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="group overflow-hidden bg-graphite-2 lg:col-span-5" data-reveal>
            <div className="aspect-[4/5]">
              <Picture
                image="sobre"
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
              />
            </div>
          </div>

          <div
            className="flex max-w-[640px] flex-col gap-6 lg:col-span-7 lg:col-start-7 lg:pl-4"
            data-reveal
          >
            {destaque && (
              <p className="text-xl leading-relaxed text-paper sm:text-2xl lg:text-[1.75rem] lg:leading-snug">
                {destaque}
                <StatusBadge status={apresentacao.status} />
              </p>
            )}
            {demais.map((paragraph) => (
              <p
                key={paragraph.slice(0, 24)}
                className="text-[17px] leading-relaxed text-mist-light lg:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
