import { servicosAvulsos, servicosPrincipais } from "@/data/atendimento";
import { visibleItems } from "@/lib/content";
import { revealDelay } from "@/lib/motion";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ArrowRightIcon } from "@/components/ui/icons";
import { Picture } from "@/components/ui/Picture";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Atendimento({ number }: { number: string }) {
  return (
    <section
      id="atendimento"
      aria-labelledby="atendimento-title"
      className="bg-paper py-20 text-ink lg:py-32"
    >
      <div className="container-site flex flex-col gap-14 lg:gap-16">
        <SectionHeader
          number={number}
          label="Atendimento"
          title="Escolha como você quer treinar."
          titleId="atendimento-title"
        />

        <div className="grid gap-14 md:grid-cols-2 md:gap-10">
          {visibleItems(servicosPrincipais).map((servico, index) => (
            <article
              key={servico.id}
              className="group flex flex-col gap-6"
              aria-labelledby={`servico-${servico.id}`}
              data-reveal
              style={revealDelay(index)}
            >
              <div className="aspect-video overflow-hidden bg-linen">
                <Picture
                  image={servico.image}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="size-full object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col gap-2">
                {/* O rótulo é opcional: vazio em src/data/atendimento.ts, não ocupa espaço. */}
                {servico.label && <p className="label text-xs text-stone">{servico.label}</p>}
                <h3
                  id={`servico-${servico.id}`}
                  className="text-[1.75rem] leading-tight font-bold lg:text-[2.125rem]"
                >
                  {servico.title}
                  <StatusBadge status={servico.status} />
                </h3>
              </div>
              <p className="text-[17px] leading-relaxed text-stone-dark">{servico.description}</p>
              <ul className="border-b border-ink/12">
                {servico.items.map((item) => (
                  <li key={item} className="border-t border-ink/12 py-3.5">
                    {item}
                  </li>
                ))}
              </ul>
              <WhatsAppButton topic={servico.topic} variant="dark" className="self-start">
                {servico.ctaLabel}
                <ArrowRightIcon
                  size={18}
                  className="text-brand transition-[color,translate] duration-300 group-hover/btn:translate-x-1 group-hover/btn:text-white"
                />
              </WhatsAppButton>
            </article>
          ))}
        </div>

        <div className="grid gap-10 border-t-2 border-ink pt-8 md:grid-cols-3">
          <div>
            <p className="label mb-2.5 text-xs text-stone">Serviços avulsos</p>
            <p className="text-[1.375rem] leading-snug font-bold">Para começar com algo pontual.</p>
          </div>
          {visibleItems(servicosAvulsos).map((servico, index) => (
            <div
              key={servico.id}
              className="flex flex-col gap-3"
              data-reveal
              style={revealDelay(index + 1)}
            >
              <h3 className="text-[1.375rem] font-bold">
                {servico.title}
                <StatusBadge status={servico.status} />
              </h3>
              <p className="leading-relaxed text-stone-dark">{servico.description}</p>
              <TextLink href={getWhatsAppUrl(servico.topic)} external className="self-start">
                {servico.ctaLabel}
              </TextLink>
            </div>
          ))}
        </div>

        <p className="text-stone">
          Valores conforme formato e frequência.{" "}
          <a
            href={getWhatsAppUrl("planos")}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline underline-offset-[5px] hover:text-action-deep"
          >
            Peça uma proposta pelo WhatsApp <span className="sr-only">(abre em nova aba)</span>
          </a>
          .
        </p>
      </div>
    </section>
  );
}
