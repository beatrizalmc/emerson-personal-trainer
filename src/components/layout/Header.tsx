"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import logoHorizontal from "@/assets/brand/logo-horizontal-escuro.svg";
import { instagramUrl, site } from "@/config/site";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/cn";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { CloseIcon, InstagramIcon, MenuIcon, WhatsAppIcon } from "@/components/ui/icons";

/**
 * Header fixo. Client Component porque reage à rolagem (ganha fundo sólido
 * depois do topo) e controla o menu mobile.
 *
 * O menu mobile usa <dialog> nativo com showModal(): o navegador já cuida de
 * prender o foco dentro do menu, fechar com Esc e devolver o foco ao botão.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-300",
        scrolled
          ? "border-graphite-2 bg-ink/95 backdrop-blur-sm"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link
          href="/#inicio"
          className="flex shrink-0 items-center"
          aria-label={`${site.name} — início`}
        >
          <Image src={logoHorizontal} alt="" loading="eager" className="h-7 w-auto lg:h-10" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-[15px] font-medium text-paper">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 after:absolute after:inset-x-0 after:bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out-soft hover:after:scale-x-100 focus-visible:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <div className="hidden lg:block">
            <WhatsAppButton variant="outline-light">Falar no WhatsApp</WhatsAppButton>
          </div>
          <a
            href={getWhatsAppUrl("geral")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex size-11 items-center justify-center text-paper lg:hidden"
            aria-label="Falar no WhatsApp (abre em nova aba)"
          >
            <WhatsAppIcon size={22} />
          </a>
          <button
            type="button"
            onClick={openMenu}
            className="flex size-11 items-center justify-center text-paper lg:hidden"
            aria-label="Abrir menu"
            aria-haspopup="dialog"
          >
            <MenuIcon size={24} />
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-paper backdrop:bg-ink lg:hidden"
        onClick={(event) => {
          // Fecha ao tocar num link do menu (a navegação pela âncora continua normalmente).
          if ((event.target as HTMLElement).closest("a[href^='/#']")) closeMenu();
        }}
      >
        <div className="flex min-h-full flex-col">
          <div className="container-site flex h-16 items-center justify-between">
            <Image src={logoHorizontal} alt={site.name} className="h-7 w-auto" />
            <button
              type="button"
              onClick={closeMenu}
              className="flex size-11 items-center justify-center"
              aria-label="Fechar menu"
              autoFocus
            >
              <CloseIcon size={24} />
            </button>
          </div>
          <nav aria-label="Menu principal" className="container-site flex-1 pt-8">
            <ul className="flex flex-col">
              {navigation.map((item, index) => (
                <li key={item.href} className="border-t border-graphite-2">
                  <a href={item.href} className="flex items-baseline gap-4 py-4">
                    <span className="label text-brand">{String(index + 1).padStart(2, "0")}</span>
                    <span className="display text-[2.5rem]">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="container-site flex flex-col gap-4 pt-8 pb-[max(2rem,env(safe-area-inset-bottom))]">
            <WhatsAppButton size="lg" className="w-full">
              Conversar no WhatsApp
            </WhatsAppButton>
            <ButtonLink
              href={instagramUrl}
              external
              variant="outline-light"
              size="lg"
              className="w-full"
              icon={<InstagramIcon size={18} />}
            >
              @{site.contact.instagram}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </header>
  );
}
