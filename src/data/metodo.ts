import type { WithStatus } from "@/types/content";

export interface EtapaMetodo extends WithStatus {
  id: string;
  title: string;
  description: string;
}

/** Jornada do aluno. Proposta inicial — validar com o Emerson. */
export const metodo: EtapaMetodo[] = [
  {
    id: "conversa",
    title: "Conversa inicial",
    description:
      "Pelo WhatsApp ou outro meio: seu objetivo, sua rotina e o seu histórico com treino.",
    status: "revisar",
  },
  {
    id: "avaliacao",
    title: "Avaliação",
    description: "Ponto de partida, limitações e experiência — para treinar com segurança.",
    status: "revisar",
  },
  {
    id: "planejamento",
    title: "Planejamento",
    description: "Um treino montado para o seu nível e para a agenda que você tem.",
    status: "revisar",
  },
  {
    id: "treino",
    title: "Treino orientado",
    description: "Na academia, com correção de execução — ou no app MFIT, na consultoria.",
    status: "revisar",
  },
  {
    id: "progressao",
    title: "Revisão e progressão",
    description: "O plano evolui com você. Na consultoria, revisão a cada 3 meses.",
    status: "revisar",
  },
];
