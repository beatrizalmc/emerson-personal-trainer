import type { WithStatus } from "@/types/content";

export interface Pergunta extends WithStatus {
  id: string;
  question: string;
  answer: string;
}

/**
 * Perguntas frequentes (respostas na voz do Emerson).
 * Também alimentam os dados estruturados FAQPage — o texto precisa ser idêntico
 * ao exibido, por isso fica num lugar só.
 */
export const faq: Pergunta[] = [
  {
    id: "iniciante",
    question: "Nunca treinei. Posso começar mesmo assim?",
    answer:
      "Pode, e é um ótimo ponto de partida. O treino começa do seu nível atual, com foco em aprender a técnica dos exercícios antes de aumentar a intensidade.",
    status: "revisar",
  },
  {
    id: "individualizado",
    question: "O treino é individualizado?",
    answer:
      "Sim. O planejamento considera seu objetivo, seu nível, sua rotina e eventuais limitações. Ninguém recebe um treino pronto.",
    status: "revisar",
  },
  {
    id: "presencial",
    question: "Como funciona o atendimento presencial?",
    answer:
      "Acompanho seu treino na academia em que você já treina, em Pirapozinho, orientando a execução de cada exercício. Atendimentos em Presidente Prudente e Tarabai podem ser combinados.",
    status: "revisar",
  },
  {
    id: "online",
    question: "Como funciona a consultoria on-line?",
    answer:
      "Depois de entender seu objetivo e sua rotina, monto seu treino no aplicativo MFIT Personal. O planejamento é revisado a cada 3 meses e, quando necessário, conversamos por videochamada.",
    status: "revisar",
  },
  {
    id: "avulsos",
    question: "Posso fazer só a avaliação física ou só a montagem do treino?",
    answer:
      "Sim. Os dois serviços podem ser contratados separadamente, sem acompanhamento contínuo.",
    status: "revisar",
  },
  {
    id: "corrida",
    question: "Você acompanha corredores?",
    answer:
      "Sim. Monto o planejamento de treino para corrida — para quem quer começar a correr ou melhorar o desempenho — junto com o fortalecimento muscular que dá suporte à corrida.",
    status: "revisar",
  },
  {
    id: "adaptado",
    question:
      "Você atende idosos, pessoas com deficiência ou quem está saindo de uma reabilitação?",
    answer:
      "Sim. Hoje acompanho alunos idosos, com deficiência e em retorno após reabilitação. O treino é adaptado às suas condições e, quando necessário, começa após a liberação do médico ou do fisioterapeuta.",
    status: "revisar",
  },
  {
    id: "valores",
    question: "Como conheço os planos e valores?",
    answer:
      "Os valores variam conforme o formato e a frequência. Me chame no WhatsApp e eu envio uma proposta para o seu caso.",
    status: "revisar",
  },
  {
    id: "comecar",
    question: "Como faço para começar?",
    answer:
      "É só me chamar no WhatsApp e contar o seu objetivo. A partir daí, combinamos os próximos passos.",
    status: "revisar",
  },
];
