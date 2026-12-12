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

const variants: Record<ButtonVariant, string> = {
  primary: "bg-action text-white hover:bg-action-deep active:bg-action-deep",
  dark: "bg-ink text-paper hover:bg-graphite active:bg-graphite",
  "outline-light": "border border-paper/35 text-paper hover:border-paper hover:bg-paper/5",
};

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
        "inline-flex items-center justify-center gap-3 rounded-[2px] font-semibold transition-colors duration-200",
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
