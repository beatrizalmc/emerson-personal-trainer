import type { ReactNode } from "react";
import type { WhatsAppTopic } from "@/config/whatsapp";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink, type ButtonSize, type ButtonVariant } from "./ButtonLink";
import { WhatsAppIcon } from "./icons";

interface WhatsAppButtonProps {
  /** Origem do clique: define a mensagem pronta (src/config/whatsapp.ts). */
  topic?: WhatsAppTopic;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
}

export function WhatsAppButton({
  topic = "geral",
  variant = "primary",
  size = "md",
  className,
  children,
}: WhatsAppButtonProps) {
  return (
    <ButtonLink
      href={getWhatsAppUrl(topic)}
      external
      variant={variant}
      size={size}
      className={className}
      icon={<WhatsAppIcon size={size === "lg" ? 20 : 18} />}
      data-whatsapp-topic={topic}
    >
      {children}
    </ButtonLink>
  );
}
