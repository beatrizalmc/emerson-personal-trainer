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
// export const principios: Principio[] = [
//   {
//     id: "tecnica",
//     title: "Técnica antes de carga",
//     description: "Executar bem vem primeiro. A carga acompanha a sua evolução.",
//     status: "revisar",
//   },
//   {
//     id: "rotina",
//     title: "Treino que cabe na rotina",
//     description: "O plano parte da agenda que você tem, não da ideal.",
//     status: "revisar",
//   },
//   {
//     id: "ponto-de-partida",
//     title: "Respeito ao seu ponto de partida",
//     description: "Iniciante, atleta, idoso ou em retorno: cada um começa de onde está.",
//     status: "revisar",
//   },
//   {
//     id: "progressao",
//     title: "Progressão acompanhada",
//     description: "Ajustes planejados para o treino evoluir junto com você.",
//     status: "revisar",
//   },
// ];
