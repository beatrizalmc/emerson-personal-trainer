import { instagramUrl, site } from "@/config/site";
import { InstagramIcon } from "@/components/ui/icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/** Anilhas grandes de fundo (decorativas), ecoando o monograma. */
const plates = [120, 200, 280, 360];

export function CtaFinal() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative isolate overflow-hidden bg-ink py-24 text-paper lg:py-40"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 right-[-4rem] -z-10 hidden items-center gap-5 md:flex lg:right-[6%]"
      >
        {plates.map((h, i) => (
          <span
            key={h}
            className={i === 3 ? "w-6 bg-action/70" : "w-6 bg-graphite"}
            style={{ height: h }}
          />
        ))}
      </div>

      <div className="container-site flex max-w-[1320px] flex-col gap-8">
        <p className="label text-mist">Vamos começar</p>
        <h2
          id="contato-title"
          className="display max-w-[880px] text-[2.75rem] sm:text-6xl lg:text-[5.5rem]"
        >
          Vamos conversar sobre o <span className="text-brand">seu objetivo?</span>
        </h2>
        <p className="max-w-[560px] text-[17px] leading-relaxed text-mist-light lg:text-lg">
          Me conte onde você está e aonde quer chegar. Eu respondo pelo WhatsApp e, juntos,
          definimos o melhor formato para você.
        </p>
        <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:gap-8">
          <WhatsAppButton size="lg">Conversar no WhatsApp</WhatsAppButton>
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 self-center font-semibold underline-offset-[6px] hover:underline sm:self-auto"
          >
            <InstagramIcon size={18} />
            Ver o Instagram @{site.contact.instagram}{" "}
            <span className="sr-only">(abre em nova aba)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
