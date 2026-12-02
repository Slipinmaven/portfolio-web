"use client";

import { useEffect } from "react";

const revealSelector = [
  ".portfolio-homepage-sections > section:not(.portfolio-home-hero-block):not(.portfolio-home-markdown):not(.portfolio-home-project-grid)",
  ".portfolio-homepage-sections > section.portfolio-home-markdown .markdown-content > *",
  ".portfolio-homepage-sections > section.portfolio-home-project-grid > header",
  ".portfolio-homepage-sections > section.portfolio-home-project-grid > ul > li",
  ".portfolio-home > section:not(.portfolio-home-hero):not(#projects)",
  ".portfolio-home > #projects > header",
  ".portfolio-home > #projects > .portfolio-project-grid > li",
].join(", ");

export function HomeScrollReveal() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(revealSelector),
    );
    if (targets.length === 0) return;

    const revealOffset = Math.min(96, Math.round(window.innerHeight * 0.12));
    const revealLine = window.innerHeight - revealOffset;
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          (entry.target as HTMLElement).dataset.homeScrollReveal = "visible";
          currentObserver.unobserve(entry.target);
        });
      },
      {
        threshold: 0,
        rootMargin: `0px 0px -${revealOffset}px 0px`,
      },
    );

    targets.forEach((element) => {
      if (element.getBoundingClientRect().top <= revealLine) {
        element.dataset.homeScrollReveal = "visible";
        return;
      }

      element.dataset.homeScrollReveal = "pending";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      targets.forEach((element) => {
        delete element.dataset.homeScrollReveal;
      });
    };
  }, []);

  return null;
}
