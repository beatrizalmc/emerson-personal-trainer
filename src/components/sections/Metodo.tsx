import type { CSSProperties } from "react";
import { metodo } from "@/data/metodo";
import { visibleItems } from "@/lib/content";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

/**
 * Método em etapas desenhado como uma barra que recebe anilhas: cada etapa é
 * uma anilha maior que a anterior (progressão de carga). A última é vermelha.
 * Desktop: anilhas verticais sobre uma barra horizontal.
 * Celular: lista vertical, com a anilha deitada ganhando largura a cada etapa.
 */
export function Metodo({ number }: { number: string }) {
  const etapas = visibleItems(metodo);
  const total = etapas.length;

  return (
    <section
      id="metodo"
      aria-labelledby="metodo-title"
      className="bg-ink py-20 text-paper lg:py-32"
    >
      <div className="container-site flex flex-col gap-14 lg:gap-[4.5rem]">
        <SectionHeader
          number={number}
          label="Método"
          title="Cada etapa acrescenta carga."
          titleId="metodo-title"
          description="Do primeiro contato à progressão: um processo claro, para você saber o que esperar desde o início."
          tone="dark"
        />

        <div className="relative">
          {/* Barra (desktop) */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-[69px] hidden h-0.5 bg-graphite-2 lg:block"
          />
          <ol
            className="grid gap-10 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-8"
            style={{ "--steps": total } as CSSProperties}
          >
            {etapas.map((etapa, index) => {
              const last = index === total - 1;
              const progress = (index + 1) / total;
              return (
                <li
                  key={etapa.id}
                  className="flex flex-col gap-3"
                  style={{ "--progress": progress } as CSSProperties}
                  data-reveal
                >
                  {/* Anilha: deitada no celular, em pé no desktop */}
                  <div aria-hidden className="mb-3 flex h-3 items-center lg:mb-8 lg:h-[140px]">
                    <span
                      className={`block h-3 w-[calc(var(--progress)*100%)] lg:h-[calc(44px+var(--progress)*96px)] lg:w-3 ${last ? "bg-brand" : "bg-paper"}`}
                    />
                  </div>
                  <span className="label text-brand">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-[1.375rem] font-bold">
                    {etapa.title}
                    <StatusBadge status={etapa.status} />
                  </h3>
                  <p className="max-w-[420px] text-[15px] leading-relaxed text-mist">
                    {etapa.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
