/**
 * Informações gerais do site e do profissional.
 * É aqui que se troca nome, contatos, cidade, formação e registro profissional.
 */
import type { ContentStatus } from "@/types/content";

export const site = {
  name: "Emerson Personal Trainer",
  /** Endereço público do site. Defina NEXT_PUBLIC_SITE_URL no Cloudflare ao trocar de domínio. */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://emerson-personal.pages.dev").replace(
    /\/$/,
    "",
  ),
  locale: "pt_BR",
  language: "pt-BR",
  title: "Emerson Personal Trainer | Personal em Pirapozinho/SP e consultoria on-line",
  description:
    "Personal trainer presencial em Pirapozinho/SP e consultoria on-line. Treino planejado para musculação, hipertrofia, condicionamento, corrida e futebol — do iniciante ao avançado.",
  themeColor: "#0F0F10",

  location: {
    city: "Pirapozinho",
    state: "SP",
    country: "BR",
    /** Cidades onde o atendimento presencial também pode ser combinado. */
    nearby: ["Presidente Prudente", "Tarabai"],
  },

  contact: {
    /** Número no formato internacional, só dígitos: 55 (Brasil) + DDD + número. */
    whatsapp: "5518996633295",
    whatsappDisplay: "(18) 99663-3295",
    instagram: "emerson_personaltrainer",
  },

  professional: {
    firstName: "Emerson",
    education: [
      {
        id: "bacharelado",
        label: "Bacharel em Educação Física",
        institution: "Unesp",
        status: "aprovado",
      },
      {
        id: "licenciatura",
        label: "Licenciatura em Educação Física",
        institution: "Unesp",
        // Ao concluir o curso, troque o rótulo para "Licenciado em Educação Física" e remova a observação.
        note: "em conclusão",
        status: "revisar",
      },
    ],
    experience: {
      summary: "6 anos em academia, 4 como personal",
      long: "Há 6 anos trabalho como instrutor de musculação e, há 4, também como personal trainer.",
      status: "aprovado" as ContentStatus,
    },
    /** Registro no Conselho Regional de Educação Física. Preencha `number` e mude para "aprovado". */
    cref: { number: "", status: "pendente" as ContentStatus },
  },

  /** Crédito de desenvolvimento no rodapé. Deixe `name` vazio para não exibir. */
  developer: { name: "", url: "" },
} as const;

export const instagramUrl = `https://www.instagram.com/${site.contact.instagram}/`;
