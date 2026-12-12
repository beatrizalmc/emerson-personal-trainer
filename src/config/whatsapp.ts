/**
 * Mensagens prontas do WhatsApp, uma para cada origem do clique.
 * O Emerson já recebe a conversa sabendo o que a pessoa procura.
 *
 * Para criar uma nova origem, adicione uma chave aqui e use-a em
 * <WhatsAppButton topic="nova-chave" />.
 */
export const whatsappMessages = {
  geral: "Olá, Emerson! Conheci seu trabalho pelo site e gostaria de saber mais.",
  presencial:
    "Olá, Emerson! Conheci seu trabalho através do site e gostaria de saber mais sobre o atendimento presencial.",
  online:
    "Olá, Emerson! Tenho interesse na sua consultoria on-line e gostaria de entender melhor como funciona.",
  montagem: "Olá, Emerson! Gostaria de saber mais sobre a montagem de treino.",
  avaliacao: "Olá, Emerson! Gostaria de agendar uma avaliação física.",
  corrida: "Olá, Emerson! Gostaria de saber mais sobre seu acompanhamento para corrida.",
  futebol: "Olá, Emerson! Gostaria de saber mais sobre a preparação física para futebol.",
  adaptado:
    "Olá, Emerson! Gostaria de saber mais sobre treino adaptado (idade, deficiência ou retorno após reabilitação).",
  planos: "Olá, Emerson! Gostaria de conhecer seus planos de acompanhamento.",
  duvida: "Olá, Emerson! Vi o site e fiquei com uma dúvida.",
} as const;

export type WhatsAppTopic = keyof typeof whatsappMessages;
