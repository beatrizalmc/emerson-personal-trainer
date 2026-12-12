import { faq } from "@/data/faq";
import { visibleItems } from "@/lib/content";
import { PlusIcon } from "@/components/ui/icons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/**
 * Accordion com <details>/<summary> nativos: acessível por teclado e leitor de
 * tela sem JavaScript. O atributo `name` igual em todos faz o navegador manter
 * só uma pergunta aberta por vez.
 *
 * Ordem no celular: título → perguntas → convite para perguntar.
 * No desktop, o convite sobe para a coluna da esquerda, abaixo do título.
 */
export function Faq({ number }: { number: string }) {
  return (
    <section
      id="duvidas"
      aria-labelledby="duvidas-title"
      className="bg-paper py-20 text-ink lg:py-32"
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-10">
        <div className="lg:col-span-5">
          <SectionHeader
            number={number}
            label="Dúvidas"
            title="Perguntas frequentes"
            titleId="duvidas-title"
            description="O que normalmente me perguntam antes de começar."
            layout="stacked"
          />
        </div>

        <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
          {visibleItems(faq).map((item) => (
            <details
              key={item.id}
              name="faq"
              className="group border-t border-ink/15 last:border-b"
            >
              <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-6 py-6 text-lg font-semibold lg:text-xl [&::-webkit-details-marker]:hidden">
                <span>
                  {item.question}
                  <StatusBadge status={item.status} />
                </span>
                <PlusIcon
                  size={22}
                  className="mt-0.5 shrink-0 text-action transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="max-w-[620px] pb-7 text-[17px] leading-relaxed text-stone-dark">
                {item.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 self-start border-t-2 border-ink pt-6 lg:col-span-5">
          <p className="text-xl font-bold">Não encontrou a sua dúvida?</p>
          <WhatsAppButton topic="duvida" variant="dark">
            Perguntar no WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
