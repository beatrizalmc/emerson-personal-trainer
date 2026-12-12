/**
 * Dados estruturados (Schema.org em JSON-LD) para buscadores.
 * Tudo vem das mesmas fontes que a página exibe: nada aqui pode ser inventado
 * (sem endereço de rua, avaliações ou preços que não existam).
 */
import { instagramUrl, site } from "@/config/site";
import { faq } from "@/data/faq";
import { servicosAvulsos, servicosPrincipais } from "@/data/atendimento";
import { visibleItems } from "@/lib/content";

const id = (fragment: string) => `${site.url}/#${fragment}`;

export function buildStructuredData(dev?: boolean) {
  const { professional, location, contact } = site;
  const cref = professional.cref;
  const cities = [location.city, ...location.nearby].map((name) => ({
    "@type": "City",
    name,
    containedInPlace: { "@type": "State", name: "São Paulo" },
  }));
  const servicos = [
    ...visibleItems(servicosPrincipais, dev),
    ...visibleItems(servicosAvulsos, dev),
  ];

  const person = {
    "@type": "Person",
    "@id": id("emerson"),
    name: professional.firstName,
    jobTitle: "Personal Trainer",
    alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade Estadual Paulista (Unesp)" },
    sameAs: [instagramUrl],
    worksFor: { "@id": id("negocio") },
    ...(cref.number && cref.status !== "pendente"
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: "Registro profissional",
            name: `CREF ${cref.number}`,
          },
        }
      : {}),
  };

  const business = {
    "@type": "LocalBusiness",
    "@id": id("negocio"),
    name: site.name,
    description: site.description,
    url: `${site.url}/`,
    image: `${site.url}/opengraph-image.png`,
    telephone: `+${contact.whatsapp}`,
    sameAs: [instagramUrl],
    founder: { "@id": id("emerson") },
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.state,
      addressCountry: location.country,
    },
    areaServed: cities,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Serviços",
      itemListElement: servicos.map((servico) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: servico.title, description: servico.description },
      })),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": id("site"),
    url: `${site.url}/`,
    name: site.name,
    inLanguage: site.language,
    publisher: { "@id": id("negocio") },
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": id("duvidas"),
    mainEntity: visibleItems(faq, dev).map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return { "@context": "https://schema.org", "@graph": [website, business, person, faqPage] };
}

/** Serializa para <script type="application/ld+json">, escapando "<" (evita injeção de HTML). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
