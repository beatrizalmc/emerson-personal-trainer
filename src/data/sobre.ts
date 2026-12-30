import type { WithStatus } from "@/types/content";

/** Texto de apresentação (primeira pessoa, voz do Emerson). */
export const apresentacao: WithStatus & { paragraphs: string[] } = {
  paragraphs: [
    "Sou o Emerson, profissional de Educação Física formado pela Unesp de Presidente Prudente. Há 6 anos trabalho como instrutor da academia Life Fit e, há 4, também como personal trainer em Pirapozinho.",
    "Acompanho desde quem está começando até quem treina para correr ou jogar melhor — além de alunos idosos, com deficiência e em retorno após reabilitação. Em comum, todos têm um treino pensado para eles.",
  ],
  status: "revisar",
};

export interface Principio extends WithStatus {
  id: string;
  title: string;
  description: string;
}

/** Princípios de trabalho (diferenciais). Propostas — validar com o Emerson. */
export const principios: Principio[] = [];
