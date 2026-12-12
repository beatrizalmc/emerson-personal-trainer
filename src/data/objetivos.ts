import type { WhatsAppTopic } from "@/config/whatsapp";
import type { WithStatus } from "@/types/content";

export interface Objetivo extends WithStatus {
  id: string;
  title: string;
  description: string;
  /** Link específico para o WhatsApp (opcional). */
  cta?: { label: string; topic: WhatsAppTopic };
}

/** Áreas de atuação. Descrições sem promessa de resultado. */
export const objetivos: Objetivo[] = [
  {
    id: "musculacao",
    title: "Musculação",
    description:
      "Base de força e técnica para qualquer idade e nível — inclusive para quem nunca pisou numa academia.",
    status: "revisar",
  },
  {
    id: "hipertrofia",
    title: "Hipertrofia",
    description:
      "Treino estruturado para ganho de massa muscular, com progressão de carga planejada ciclo a ciclo.",
    status: "revisar",
  },
  {
    id: "condicionamento",
    title: "Condicionamento físico",
    description:
      "Mais fôlego e disposição para o dia a dia, o trabalho e o esporte que você pratica.",
    status: "revisar",
  },
  {
    id: "corrida",
    title: "Corrida",
    description:
      "Planejamento para começar a correr ou melhorar o seu tempo, com fortalecimento que dá suporte à corrida.",
    cta: { label: "Falar sobre corrida", topic: "corrida" },
    status: "revisar",
  },
  {
    id: "futebol",
    title: "Preparação física para futebol",
    description:
      "Força, velocidade e resistência trabalhadas para quem joga — no campo ou no society.",
    cta: { label: "Falar sobre futebol", topic: "futebol" },
    status: "revisar",
  },
  {
    id: "adaptado",
    title: "Treino adaptado",
    description:
      "Para idosos, pessoas com deficiência e quem está voltando após uma reabilitação, sempre respeitando a liberação médica.",
    cta: { label: "Falar sobre treino adaptado", topic: "adaptado" },
    status: "revisar",
  },
];
