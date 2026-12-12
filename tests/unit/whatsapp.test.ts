import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { whatsappMessages, type WhatsAppTopic } from "@/config/whatsapp";
import { buildWhatsAppUrl, getWhatsAppUrl, normalizePhone } from "@/lib/whatsapp";

describe("normalizePhone", () => {
  it("mantém só os dígitos", () => {
    expect(normalizePhone("+55 (18) 99663-3295")).toBe("5518996633295");
  });
});

describe("buildWhatsAppUrl", () => {
  it("gera link wa.me sem mensagem", () => {
    expect(buildWhatsAppUrl("5518996633295")).toBe("https://wa.me/5518996633295");
  });

  it("codifica acentos, espaços e caracteres especiais da mensagem", () => {
    const url = buildWhatsAppUrl("5518996633295", "Olá, Emerson! Treino & corrida? 100%");
    expect(url).toBe(
      "https://wa.me/5518996633295?text=Ol%C3%A1%2C%20Emerson!%20Treino%20%26%20corrida%3F%20100%25",
    );
    // A mensagem volta intacta ao decodificar.
    expect(decodeURIComponent(new URL(url).search.slice("?text=".length))).toBe(
      "Olá, Emerson! Treino & corrida? 100%",
    );
  });

  it("ignora mensagem vazia", () => {
    expect(buildWhatsAppUrl("5518996633295", "   ")).toBe("https://wa.me/5518996633295");
  });

  it.each(["", "123", "abc", "55 18 9966 3329 5123 456"])(
    "rejeita número inválido: %j",
    (phone) => {
      expect(() => buildWhatsAppUrl(phone)).toThrow(/inválido/);
    },
  );
});

describe("getWhatsAppUrl", () => {
  const topics = Object.keys(whatsappMessages) as WhatsAppTopic[];

  it.each(topics)("monta o link da origem %s com o número do site", (topic) => {
    const url = new URL(getWhatsAppUrl(topic));
    expect(url.origin + url.pathname).toBe(`https://wa.me/${site.contact.whatsapp}`);
    expect(url.searchParams.get("text")).toBe(whatsappMessages[topic]);
  });

  it("usa a mensagem geral por padrão", () => {
    expect(getWhatsAppUrl()).toBe(getWhatsAppUrl("geral"));
  });

  it("todas as mensagens se dirigem ao Emerson", () => {
    for (const message of Object.values(whatsappMessages))
      expect(message).toMatch(/^Olá, Emerson!/);
  });
});
