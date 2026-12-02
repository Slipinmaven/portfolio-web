"use client";

import { useEffect } from "react";

const revealSelector = [
  ".portfolio-project-page .portfolio-project-stack",
  ".portfolio-project-page .portfolio-project-story > .portfolio-project-section-label",
  ".portfolio-project-page .portfolio-project-story .markdown-content > *",
  ".portfolio-project-page .portfolio-project-gallery-section > .portfolio-project-section-label",
  ".portfolio-project-page .portfolio-project-gallery-grid > li",
  ".portfolio-project-page .portfolio-project-resources > .portfolio-project-section-label",
  ".portfolio-project-page .portfolio-project-resources > ul > li",
  ".portfolio-project-page .portfolio-project-footer",
].join(", ");

export function ProjectScrollReveal({
  projectSlug,
}: {
  projectSlug: string;
}) {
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

          (entry.target as HTMLElement).dataset.projectScrollReveal = "visible";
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
        element.dataset.projectScrollReveal = "visible";
        return;
      }

      element.dataset.projectScrollReveal = "pending";
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      targets.forEach((element) => {
        delete element.dataset.projectScrollReveal;
      });
    };
  }, [projectSlug]);

  return null;
}
