import { Atendimento } from "@/components/sections/Atendimento";
import { CtaFinal } from "@/components/sections/CtaFinal";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Historias, hasHistorias } from "@/components/sections/Historias";
import { Metodo } from "@/components/sections/Metodo";
import { Objetivos } from "@/components/sections/Objetivos";
import { Sobre } from "@/components/sections/Sobre";
import { buildStructuredData, serializeJsonLd } from "@/lib/schema";

/**
 * Página inicial. É um Server Component: roda só no build e vira HTML pronto.
 * As seções seguem a jornada do visitante: descoberta → identificação →
 * profissional → serviços → método → prova social → dúvidas → contato.
 */
export default function HomePage() {
  // Numeração das seções calculada aqui: se "Histórias" estiver oculta, não sobra buraco (04 → 06).
  const sections = [
    { key: "objetivos", Component: Objetivos },
    { key: "sobre", Component: Sobre },
    { key: "atendimento", Component: Atendimento },
    { key: "metodo", Component: Metodo },
    ...(hasHistorias() ? [{ key: "historias", Component: Historias }] : []),
    { key: "faq", Component: Faq },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildStructuredData()) }}
      />
      <main id="conteudo">
        <Hero />
        {sections.map(({ key, Component }, index) => (
          <Component key={key} number={String(index + 1).padStart(2, "0")} />
        ))}
        <CtaFinal />
      </main>
    </>
  );
}
