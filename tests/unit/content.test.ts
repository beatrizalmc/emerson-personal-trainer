import { describe, expect, it } from "vitest";
import manifest from "@/assets/images/manifest.json";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { whatsappMessages } from "@/config/whatsapp";
import { servicosAvulsos, servicosPrincipais } from "@/data/atendimento";
import { faq } from "@/data/faq";
import { depoimentos, resultados } from "@/data/historias";
import { metodo } from "@/data/metodo";
import { navigation } from "@/data/navigation";
import { objetivos } from "@/data/objetivos";
import { principios } from "@/data/sobre";
import { isVisible, visibleItems } from "@/lib/content";
import { buildStructuredData, serializeJsonLd } from "@/lib/schema";

describe("regras de visibilidade", () => {
  it("itens pendentes só aparecem em desenvolvimento", () => {
    expect(isVisible("pendente", true)).toBe(true);
    expect(isVisible("pendente", false)).toBe(false);
    expect(isVisible("revisar", false)).toBe(true);
    expect(isVisible("aprovado", false)).toBe(true);
  });

  it("visibleItems remove pendentes em produção", () => {
    const items = [
      { id: "a", status: "aprovado" as const },
      { id: "b", status: "pendente" as const },
    ];
    expect(visibleItems(items, false).map((i) => i.id)).toEqual(["a"]);
    expect(visibleItems(items, true)).toHaveLength(2);
  });
});

describe("integridade dos dados", () => {
  const lists = {
    objetivos,
    servicosPrincipais,
    servicosAvulsos,
    metodo,
    principios,
    faq,
    depoimentos,
    resultados,
  };

  it.each(Object.entries(lists))("%s não tem ids repetidos", (_, list) => {
    const ids = list.map((item) => item.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("toda origem de WhatsApp usada nos dados existe", () => {
    const topics = [
      ...servicosPrincipais.map((s) => s.topic),
      ...servicosAvulsos.map((s) => s.topic),
      ...objetivos.flatMap((o) => (o.cta ? [o.cta.topic] : [])),
    ];
    for (const topic of topics) expect(whatsappMessages).toHaveProperty(topic);
  });

  it("toda foto configurada foi otimizada (existe no manifesto)", () => {
    for (const img of Object.values(images)) {
      expect(manifest).toHaveProperty(img.name);
      expect(img.alt.length).toBeGreaterThan(10);
    }
  });

  it("depoimentos e resultados exigem autorização", () => {
    for (const item of [...depoimentos, ...resultados]) expect(item.autorizado).toBe(true);
  });

  it("perguntas e respostas não estão vazias", () => {
    for (const item of faq) {
      expect(item.question.trim()).not.toBe("");
      expect(item.answer.trim()).not.toBe("");
    }
  });

  it("a navegação aponta para âncoras da página inicial", () => {
    for (const item of navigation) expect(item.href).toMatch(/^\/#[a-z-]+$/);
  });

  it("o endereço do site não termina com barra", () => {
    expect(site.url).not.toMatch(/\/$/);
  });
});

describe("dados estruturados (JSON-LD)", () => {
  it("não publica CREF enquanto estiver pendente", () => {
    const json = JSON.stringify(buildStructuredData(false));
    if (site.professional.cref.status === "pendente") expect(json).not.toContain("CREF");
  });

  it("FAQPage tem o mesmo texto exibido na página", () => {
    const data = buildStructuredData(false);
    const faqPage = data["@graph"].find((node) => node["@type"] === "FAQPage") as {
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    expect(faqPage.mainEntity.map((q) => q.name)).toEqual(
      visibleItems(faq, false).map((q) => q.question),
    );
  });

  it("não inclui avaliações nem preços inventados", () => {
    const json = JSON.stringify(buildStructuredData(false));
    expect(json).not.toMatch(/aggregateRating|"review"|"price"/);
  });

  it("escapa '<' para não fechar a tag <script>", () => {
    expect(serializeJsonLd({ a: "</script>" })).toBe('{"a":"\\u003c/script>"}');
  });
});
