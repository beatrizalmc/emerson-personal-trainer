"use client";

import { useEffect } from "react";

/**
 * Faz os elementos com o atributo `data-reveal` surgirem suavemente quando
 * entram na tela. Um único observador para a página inteira: as seções
 * continuam sendo Server Components (sem JavaScript próprio).
 * Quem prefere menos movimento vê tudo direto (regra no globals.css).
 */
export function RevealObserver() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
