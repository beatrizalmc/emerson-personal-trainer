import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "dark" | "outline-light";
export type ButtonSize = "md" | "lg";

export interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Abre em nova aba com rel="noopener noreferrer" e avisa leitores de tela. */
  external?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

/**
 * Cada variante define a cor de fundo e a cor que "preenche" o botão no hover
 * (o pseudo-elemento ::before, que cresce da esquerda para a direita).
 */
const variants: Record<ButtonVariant, string> = {
  primary: "bg-action text-white before:bg-action-deep",
  dark: "bg-ink text-paper before:bg-action hover:text-white focus-visible:text-white",
  "outline-light":
    "border border-paper/35 text-paper before:bg-action hover:border-action hover:text-white focus-visible:border-action focus-visible:text-white",
};

/**
 * Preenchimento animado (o elemento que usa precisa ter position: relative ou fixed).
 * Com "reduzir movimento" ativado, vira uma troca de cor instantânea.
 */
export const fillEffect =
  "isolate overflow-hidden before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out-soft hover:before:scale-x-100 focus-visible:before:scale-x-100 active:before:scale-x-100";

const sizes: Record<ButtonSize, string> = {
  md: "min-h-12 px-5 text-[15px]",
  lg: "min-h-14 px-7 text-[17px]",
};

/** Link com aparência de botão (navegação ou ação externa, como o WhatsApp). */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  external = false,
  icon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "group/btn relative inline-flex items-center justify-center gap-3 rounded-[2px] font-semibold transition-[color,border-color] duration-300",
        fillEffect,
        variants[variant],
        sizes[size],
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {icon}
      {children}
      {external && (
        <>
          {" "}
          <span className="sr-only">(abre em nova aba)</span>
        </>
      )}
    </a>
  );
}
