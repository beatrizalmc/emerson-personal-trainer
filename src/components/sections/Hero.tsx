import type { CSSProperties } from "react";
import { site } from "@/config/site";
import { isVisible } from "@/lib/content";
import { Picture } from "@/components/ui/Picture";
import { PlateBar } from "@/components/ui/PlateBar";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { TextLink } from "@/components/ui/TextLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  const { professional, location } = site;
  const cref = professional.cref;
  const credentials = [
    {
      label: "Formação",
      value: "Bacharel em Educação Física · Unesp",
      status: professional.education[0].status,
    },
    {
      label: "Experiência",
      value: professional.experience.summary,
      status: professional.experience.status,
    },
    { label: "Registro", value: `CREF ${cref.number || "[número]"}`, status: cref.status },
  ].filter((c) => isVisible(c.status));

  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-ink text-paper"
    >
      {/* Foto: no topo no celular; coluna da direita, de ponta a ponta, no desktop. */}
      <div className="hero-photo relative aspect-[4/4.2] max-h-[540px] w-full overflow-hidden sm:aspect-[16/11] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:max-h-none lg:w-[46%]">
        <Picture
          image="hero"
          priority
          sizes="(min-width: 1024px) 46vw, 100vw"
          className="absolute inset-0 size-full object-cover object-[center_25%]"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/80 to-transparent lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink to-transparent lg:hidden"
        />
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 hidden w-32 bg-gradient-to-r from-ink to-transparent lg:block"
        />
      </div>

      <div className="container-site relative pt-4 pb-16 sm:pt-8 lg:flex lg:min-h-[min(100svh,960px)] lg:flex-col lg:justify-center lg:pt-32 lg:pb-20">
        <div className="flex max-w-[720px] flex-col gap-6 lg:gap-8">
          <h1
            id="hero-title"
            className="hero-rise display text-[2.625rem] sm:text-6xl lg:text-[5.25rem]"
          >
            Treino com direção, do primeiro dia à <span className="text-brand">próxima meta.</span>
          </h1>
          <p
            className="hero-rise max-w-[560px] text-base leading-relaxed text-mist-light sm:text-lg lg:text-[19px]"
            style={{ "--d": "120ms" } as CSSProperties}
          >
            Personal em {location.city} e região e consultoria on-line. Seu treino é planejado a
            partir do seu nível, da sua rotina e do que você quer alcançar — seja começar do zero,
            ganhar massa muscular ou correr melhor.
          </p>
          <div
            className="hero-rise flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-6"
            style={{ "--d": "240ms" } as CSSProperties}
          >
            <WhatsAppButton size="lg">Conversar no WhatsApp</WhatsAppButton>
            <TextLink href="#metodo" className="self-center sm:self-auto">
              Ver como funciona
            </TextLink>
          </div>
        </div>

        <div
          className="hero-rise mt-14 flex flex-col gap-8 sm:flex-row sm:items-end sm:gap-10 lg:mt-20"
          style={{ "--d": "380ms" } as CSSProperties}
        >
          <PlateBar className="hidden h-11 sm:flex" />
          <dl className="grid gap-6 text-[15px] sm:flex sm:flex-wrap sm:gap-10">
            {credentials.map((c) => (
              <div key={c.label}>
                <dt className="label mb-1.5 text-xs text-mist">{c.label}</dt>
                <dd className="font-semibold">
                  {c.value}
                  <StatusBadge status={c.status} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
