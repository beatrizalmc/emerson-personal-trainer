import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeaderProps {
  /** Número da seção (01, 02...). */
  number: string;
  label: string;
  title: ReactNode;
  /** id do título, usado em aria-labelledby da seção. */
  titleId: string;
  description?: ReactNode;
  tone?: "light" | "dark";
  /** "split": título à esquerda e texto à direita · "stacked": um abaixo do outro. */
  layout?: "split" | "stacked";
  className?: string;
}

export function SectionHeader({
  number,
  label,
  title,
  titleId,
  description,
  tone = "light",
  layout = "split",
  className,
}: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <div
      data-reveal
      className={cn(
        "flex flex-col gap-6",
        layout === "split" && "lg:flex-row lg:items-end lg:justify-between lg:gap-10",
        className,
      )}
    >
      <div className="flex flex-col gap-5 lg:max-w-[760px]">
        <p className={cn("label", dark ? "text-mist" : "text-stone")}>
          <span className={dark ? "text-brand" : "text-action"}>{number}</span> — {label}
        </p>
        <h2 id={titleId} className="display text-[2.375rem] sm:text-5xl lg:text-[4rem]">
          {title}
        </h2>
      </div>
      {description && (
        <p
          className={cn(
            "text-[17px] leading-relaxed lg:text-lg",
            layout === "split" && "lg:max-w-[420px]",
            dark ? "text-mist" : "text-stone",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
