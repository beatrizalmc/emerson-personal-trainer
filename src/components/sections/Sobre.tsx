import { site } from "@/config/site";
import { apresentacao, principios } from "@/data/sobre";
import { isVisible, visibleItems } from "@/lib/content";
import { Picture } from "@/components/ui/Picture";
import { PlateBar } from "@/components/ui/PlateBar";
import { StatusBadge } from "@/components/ui/StatusBadge";

export function Sobre({ number }: { number: string }) {
  const { professional } = site;
  const cref = professional.cref;
  const formacao = visibleItems(professional.education);

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="bg-ink py-20 text-paper lg:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="relative self-start lg:col-span-5" data-reveal>
          <div className="aspect-[4/5] overflow-hidden bg-graphite-2">
            <Picture
              image="sobre"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="size-full object-cover"
            />
          </div>
          <PlateBar className="absolute -bottom-5 left-6 h-11" />
        </div>

        <div className="flex flex-col gap-10 lg:col-span-7 lg:pl-10">
          <div className="flex flex-col gap-5">
            <p className="label text-mist">
              <span className="text-brand">{number}</span> — Sobre
            </p>
            <h2 id="sobre-title" className="display text-[2.375rem] sm:text-5xl lg:text-[4rem]">
              Exigência no treino. <span className="text-mist">Respeito pelo seu processo.</span>
            </h2>
          </div>

          <div className="flex max-w-[640px] flex-col gap-4 text-[17px] leading-relaxed text-mist-light lg:text-lg">
            {apresentacao.paragraphs.map((paragraph, index) => (
              <p key={paragraph.slice(0, 24)}>
                {paragraph}
                {index === 0 && <StatusBadge status={apresentacao.status} />}
              </p>
            ))}
          </div>

          <dl className="grid gap-6 border-t border-graphite-2 pt-8 sm:grid-cols-2">
            <div>
              <dt className="label mb-2 text-xs text-mist">Formação</dt>
              {formacao.map((item) => (
                <dd key={item.id} className="font-semibold">
                  {item.label} · {item.institution}
                  {"note" in item && item.note && (
                    <span className="font-normal text-mist"> ({item.note})</span>
                  )}
                  <StatusBadge status={item.status} />
                </dd>
              ))}
            </div>
            <div>
              <dt className="label mb-2 text-xs text-mist">Experiência</dt>
              <dd className="font-semibold">{professional.experience.summary}</dd>
            </div>
            {isVisible(cref.status) && (
              <div>
                <dt className="label mb-2 text-xs text-mist">Registro profissional</dt>
                <dd className="font-semibold">
                  CREF {cref.number || "[número]"}
                  <StatusBadge status={cref.status} />
                </dd>
              </div>
            )}
          </dl>

          <div className="flex flex-col gap-6">
            <h3 className="label text-paper">Como eu trabalho</h3>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {visibleItems(principios).map((p) => (
                <li key={p.id} className="border-t border-graphite-2 py-5" data-reveal>
                  <p className="text-lg font-bold">
                    {p.title}
                    <StatusBadge status={p.status} />
                  </p>
                  <p className="mt-1.5 leading-relaxed text-mist">{p.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
