/**
 * Depoimentos e resultados de alunos.
 *
 * A seção "Histórias de alunos" só aparece quando houver pelo menos um item.
 * Cada item EXIGE `autorizado: true` — confirme a autorização do aluno (por
 * escrito, pode ser pelo WhatsApp) antes de publicar nome, foto ou resultado.
 * Nunca publique dados de menores de idade.
 *
 * Fotos: coloque em src/assets/images/ (ex.: aluno-joao.jpg) e use o nome sem
 * extensão no campo `photo` (ex.: "aluno-joao").
 */
import type { WithStatus } from "@/types/content";

export interface Depoimento extends WithStatus {
  id: string;
  name: string;
  /** Ex.: "Consultoria on-line" ou "Personal presencial". */
  modalidade: string;
  /** Objetivo do aluno (opcional), ex.: "Voltar a correr". */
  objetivo?: string;
  text: string;
  /** Nome do arquivo da foto em src/assets/images/, sem extensão (opcional). */
  photo?: string;
  autorizado: true;
}

export interface Resultado extends WithStatus {
  id: string;
  name: string;
  /** Resumo curto do progresso, sem números inventados. */
  title: string;
  description: string;
  /** Fotos de evolução (opcional): nomes em src/assets/images/, sem extensão. */
  photos?: { before: string; after: string };
  autorizado: true;
}

export const depoimentos: Depoimento[] = [
  // Exemplo (remova as barras // para usar):
  // {
  //   id: "joao",
  //   name: "João S.",
  //   modalidade: "Personal presencial",
  //   objetivo: "Ganhar massa muscular",
  //   text: "Texto do depoimento exatamente como o aluno escreveu.",
  //   autorizado: true,
  //   status: "aprovado",
  // },
];

export const resultados: Resultado[] = [
  // Exemplo:
  // {
  //   id: "maria",
  //   name: "Maria P.",
  //   title: "Primeira prova de 5 km",
  //   description: "Começou do zero e completou sua primeira corrida de rua.",
  //   autorizado: true,
  //   status: "aprovado",
  // },
];
