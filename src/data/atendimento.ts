import type { ImageKey } from "@/config/images";
import type { WhatsAppTopic } from "@/config/whatsapp";
import type { WithStatus } from "@/types/content";

export interface ServicoPrincipal extends WithStatus {
  id: string;
  label: string;
  title: string;
  description: string;
  items: string[];
  ctaLabel: string;
  topic: WhatsAppTopic;
  image: ImageKey;
}

export interface ServicoAvulso extends WithStatus {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  topic: WhatsAppTopic;
}

/** Acompanhamento contínuo. */
export const servicosPrincipais: ServicoPrincipal[] = [
  {
    id: "presencial",
    label: "Presencial · Pirapozinho/SP",
    title: "Personal trainer presencial",
    description:
      "Treino acompanhado de perto, na academia onde você já treina — qualquer uma de Pirapozinho.",
    items: [
      "Correção de execução em cada exercício",
      "Planejamento ajustado conforme a sua evolução",
      "Presidente Prudente e Tarabai sob consulta",
    ],
    ctaLabel: "Quero o presencial",
    topic: "presencial",
    image: "presencial",
    status: "revisar",
  },
  {
    id: "online",
    label: "On-line · De onde você estiver",
    title: "Consultoria on-line",
    description:
      "Planejamento profissional para quem treina sozinho, com o treino organizado no celular.",
    items: [
      "Treino no aplicativo MFIT Personal",
      "Revisão e novo planejamento a cada 3 meses",
      "Videochamada quando for necessário",
    ],
    ctaLabel: "Quero a consultoria",
    topic: "online",
    image: "online",
    status: "revisar",
  },
];

/** Serviços pontuais, sem acompanhamento contínuo. */
export const servicosAvulsos: ServicoAvulso[] = [
  {
    id: "montagem",
    title: "Montagem de treino",
    description: "Um treino planejado para o seu objetivo, para você seguir por conta própria.",
    ctaLabel: "Pedir montagem de treino",
    topic: "montagem",
    status: "revisar",
  },
  {
    id: "avaliacao",
    title: "Avaliação física",
    description: "Avaliação presencial para conhecer o seu ponto de partida e medir a evolução.",
    ctaLabel: "Agendar avaliação",
    topic: "avaliacao",
    status: "revisar",
  },
];
