"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { fillEffect } from "@/components/ui/ButtonLink";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/icons";

/**
 * Botão flutuante do WhatsApp — só no celular (no desktop o header já tem o CTA).
 * Aparece depois que o hero sai da tela e some quando a chamada final ou o
 * rodapé estão visíveis, para não duplicar botões nem cobrir conteúdo.
 */
export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const targets = ["inicio", "contato", "rodape"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0 || !("IntersectionObserver" in window)) return;

    const onScreen = new Set<string>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) onScreen.add(entry.target.id);
        else onScreen.delete(entry.target.id);
      }
      setVisible(onScreen.size === 0);
    });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={getWhatsAppUrl("geral")}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-testid="floating-whatsapp"
      className={cn(
        "fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 inline-flex min-h-14 items-center gap-2.5 rounded-[2px] bg-action px-5 font-semibold text-white shadow-[0_8px_24px_rgba(15,15,16,0.35)] transition-[opacity,transform] duration-300 before:bg-action-deep lg:hidden",
        fillEffect,
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <WhatsAppIcon size={20} />
      WhatsApp <span className="sr-only">(abre em nova aba)</span>
    </a>
  );
}
