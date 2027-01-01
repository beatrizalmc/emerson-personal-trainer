import { objetivos } from "@/data/objetivos";
import { visibleItems } from "@/lib/content";
import { revealDelay } from "@/lib/motion";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";

export function Objetivos({ number }: { number: string }) {
  const items = visibleItems(objetivos);
  return (
    <section
      id="objetivos"
      aria-labelledby="objetivos-title"
      className="bg-paper py-20 text-ink lg:py-32"
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-10 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionHeader
            number={number}
            label="Objetivos"
            title="Para onde você quer levar o seu treino?"
            titleId="objetivos-title"
            description="Do primeiro treino à preparação para o esporte: o planejamento muda conforme o objetivo — e o ponto de partida é sempre o seu."
            layout="stacked"
          />
          <div className="border-t-2 border-ink pt-6" data-reveal>
            <p className="text-xl font-bold">Nunca treinou?</p>
            <p className="mt-2 max-w-sm leading-relaxed text-stone">
              É um ótimo ponto de partida. Tudo começa pela técnica, no seu ritmo — sem pressa e sem
              comparação.
            </p>
          </div>
        </div>

        <ol className="lg:col-span-7 lg:col-start-6">
          {items.map((item, index) => (
            <li
              key={item.id}
              className="group grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-ink/15 py-8 last:border-b sm:grid-cols-[3.5rem_1fr]"
              data-reveal
              style={revealDelay(index, 70)}
            >
              <span className="label pt-2 text-action">{String(index + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-bold transition-[translate] duration-500 ease-out-soft lg:text-[1.75rem] lg:group-hover:translate-x-2">
                  {item.title}
                  <StatusBadge status={item.status} />
                </h3>
                <p className="max-w-[560px] text-[17px] leading-relaxed text-stone-dark">
                  {item.description}
                </p>
                {item.cta && (
                  <TextLink
                    href={getWhatsAppUrl(item.cta.topic)}
                    external
                    className="self-start text-[15px]"
                  >
                    {item.cta.label}
                  </TextLink>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
