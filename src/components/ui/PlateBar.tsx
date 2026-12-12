import { cn } from "@/lib/cn";

interface PlateBarProps {
  /** "light": anilhas claras (fundo escuro) · "dark": anilhas escuras (fundo claro). */
  tone?: "light" | "dark";
  size?: "sm" | "md";
  className?: string;
}

const heights = { sm: [10, 17, 23, 28], md: [14, 26, 36, 44] };

/**
 * Anilhas crescentes — elemento gráfico tirado do monograma.
 * Representa progressão; é decorativo (aria-hidden).
 */
export function PlateBar({ tone = "light", size = "md", className }: PlateBarProps) {
  const plate = tone === "light" ? "bg-paper" : "bg-ink";
  return (
    <div
      aria-hidden
      className={cn("flex items-center", size === "sm" ? "gap-[3px]" : "gap-1", className)}
    >
      {heights[size].map((h, i) => (
        <span
          key={h}
          className={cn(
            size === "sm" ? "w-1" : "w-[5px]",
            i === 3 ? (tone === "light" ? "bg-brand" : "bg-action") : plate,
          )}
          style={{ height: h }}
        />
      ))}
    </div>
  );
}
