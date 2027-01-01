import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ArrowRightIcon } from "./icons";

interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  external?: boolean;
  children: ReactNode;
}

/** Link de texto com seta (ação secundária). */
export function TextLink({ href, external = false, className, children, ...props }: TextLinkProps) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-1 underline-offset-[6px] transition-[text-decoration-color] hover:decoration-2",
        className,
      )}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
      <ArrowRightIcon
        size={18}
        className="transition-[translate] duration-300 ease-out-soft group-hover:translate-x-1.5"
      />
      {external && (
        <>
          {" "}
          <span className="sr-only">(abre em nova aba)</span>
        </>
      )}
    </a>
  );
}
