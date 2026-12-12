import { site } from "@/config/site";
import { whatsappMessages, type WhatsAppTopic } from "@/config/whatsapp";

/** Remove tudo que não for dígito: "+55 (18) 99663-3295" → "5518996633295". */
export function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

/**
 * Monta um link https://wa.me com mensagem opcional.
 * A mensagem é codificada com encodeURIComponent (acentos, espaços, "&", "?"
 * e emojis chegam intactos). Lança erro se o número for inválido, para que um
 * telefone errado quebre o build em vez de ir para o ar.
 */
export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = normalizePhone(phone);
  // Padrão internacional E.164: até 15 dígitos, incluindo o código do país.
  if (!/^\d{10,15}$/.test(digits)) {
    throw new Error(`Número de WhatsApp inválido: "${phone}". Use o formato 55 + DDD + número.`);
  }
  const text = message?.trim();
  return text
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${digits}`;
}

/** Link do WhatsApp do Emerson com a mensagem correspondente à origem do clique. */
export function getWhatsAppUrl(topic: WhatsAppTopic = "geral"): string {
  return buildWhatsAppUrl(site.contact.whatsapp, whatsappMessages[topic]);
}
