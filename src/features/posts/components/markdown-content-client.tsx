"use client";

import { useEffect, useRef, useState } from "react";

const copyStatusTimers = new WeakMap<HTMLButtonElement, number>();

type ContentHeading = {
  id: string;
  level: number;
  title: string;
};

function showCopyStatus(button: HTMLButtonElement, status: string) {
  const label = button.querySelector<HTMLElement>(
    "[data-markdown-code-copy-label]",
  );
  if (!label) return;

  const previousTimer = copyStatusTimers.get(button);
  if (previousTimer !== undefined) window.clearTimeout(previousTimer);

  label.textContent = status;
  button.setAttribute(
    "aria-label",
    status === "Copied" ? "Code copied" : status,
  );
  button.title = status === "Copied" ? "Code copied" : status;

  const timer = window.setTimeout(() => {
    label.textContent = "Copy";
    button.setAttribute("aria-label", "Copy code");
    button.title = "Copy code";
  }, 1800);
  copyStatusTimers.set(button, timer);
}

function headingSlug(title: string): string {
  return (
    title
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "section"
  );
}

function getContentHeadings(container: HTMLElement): ContentHeading[] {
  const headings = Array.from(
    container.querySelectorAll<HTMLElement>("h2, h3, h4, h5, h6"),
  ).filter((heading) => heading.textContent?.trim());
  const headingSet = new Set(headings);
  const headingIds = new Set(
    headings.map((heading) => heading.id).filter(Boolean),
  );
  const usedIds = new Set(
    Array.from(document.querySelectorAll<HTMLElement>("[id]"))
      .filter((element) => !headingSet.has(element))
      .map((element) => element.id),
  );
  const sections: ContentHeading[] = [];

  for (const heading of headings) {
    const title = heading.textContent?.trim();
    if (!title) continue;

    const existingId = heading.id;
    if (existingId && !usedIds.has(existingId)) {
      usedIds.add(existingId);
      sections.push({
        id: existingId,
        level: Number(heading.tagName.slice(1)),
        title,
      });
      continue;
    }

    const baseId = headingSlug(title);
    let id = baseId;
    let suffix = 2;
    while (usedIds.has(id) || headingIds.has(id)) {
      id = `${baseId}-${suffix}`;
      suffix += 1;
    }
    usedIds.add(id);
    heading.id = id;
    sections.push({
      id,
      level: Number(heading.tagName.slice(1)),
      title,
    });
  }

  return sections;
}

export function MarkdownContentClient({
  html,
  showTableOfContents = false,
}: {
  html: string;
  showTableOfContents?: boolean;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const sectionListRef = useRef<HTMLOListElement>(null);
  const sectionLinkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const [sections, setSections] = useState<ContentHeading[]>([]);
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  useEffect(() => {
    const container = contentRef.current;
    if (!container) return;

    const contentHeadings = showTableOfContents
      ? getContentHeadings(container)
      : [];
    const hashSection = contentHeadings.find(
      (section) =>
        `#${encodeURIComponent(section.id)}` === window.location.hash,
    );
    setSections(contentHeadings);
    setActiveSectionId(hashSection?.id ?? contentHeadings[0]?.id ?? null);

    async function handleCopy(event: MouseEvent) {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLButtonElement>(
        "[data-markdown-code-copy]",
      );
      if (!button || !contentRef.current?.contains(button)) return;

      const code = button
        .closest(".markdown-code-block")
        ?.querySelector("pre code")?.textContent;
      if (code === undefined || !navigator.clipboard?.writeText) {
        showCopyStatus(button, "Copy unavailable");
        return;
      }

      try {
        await navigator.clipboard.writeText(code);
        showCopyStatus(button, "Copied");
      } catch {
        showCopyStatus(button, "Copy failed");
      }
    }

    container.addEventListener("click", handleCopy);
    return () => container.removeEventListener("click", handleCopy);
  }, [html, showTableOfContents]);

  useEffect(() => {
    if (!sections.length) return;

    const headings = sections
      .map((section) => ({
        id: section.id,
        element: document.getElementById(section.id),
      }))
      .filter(
        (heading): heading is { id: string; element: HTMLElement } =>
          heading.element !== null,
      );
    let frameId: number | null = null;

    function updateActiveSection() {
      if (frameId !== null) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        const activationLine = Math.min(window.innerHeight * 0.34, 260);
        let currentSectionId = headings[0]?.id ?? null;

        for (const heading of headings) {
          if (heading.element.getBoundingClientRect().top > activationLine) break;
          currentSectionId = heading.id;
        }

        setActiveSectionId((current) =>
          current === currentSectionId ? current : currentSectionId,
        );
      });
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [sections]);

  useEffect(() => {
    if (!activeSectionId || !window.matchMedia("(max-width: 1279px)").matches) {
      return;
    }

    const list = sectionListRef.current;
    const link = sectionLinkRefs.current.get(activeSectionId);
    if (!list || !link) return;

    const listBounds = list.getBoundingClientRect();
    const linkBounds = link.getBoundingClientRect();
    const nextScrollLeft =
      linkBounds.left < listBounds.left
        ? list.scrollLeft + linkBounds.left - listBounds.left
        : linkBounds.right > listBounds.right
          ? list.scrollLeft + linkBounds.right - listBounds.right
          : list.scrollLeft;

    if (nextScrollLeft !== list.scrollLeft) {
      list.scrollTo({
        left: nextScrollLeft,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    }
  }, [activeSectionId]);

  return (
    <>
      {sections.length > 0 && (
        <nav
          aria-label="Project story sections"
          className="portfolio-project-toc"
        >
          <div className="portfolio-project-toc-heading">
            <span>Project guide</span>
            <span className="portfolio-project-toc-count">
              {activeSectionId
                ? `${String(sections.findIndex((section) => section.id === activeSectionId) + 1).padStart(2, "0")} / ${String(sections.length).padStart(2, "0")}`
                : `${sections.length} ${sections.length === 1 ? "section" : "sections"}`}
            </span>
          </div>
          <ol ref={sectionListRef}>
            {sections.map((section, index) => (
              <li data-level={section.level} key={section.id}>
                <a
                  aria-current={
                    activeSectionId === section.id ? "location" : undefined
                  }
                  href={`#${encodeURIComponent(section.id)}`}
                  ref={(link) => {
                    if (link) {
                      sectionLinkRefs.current.set(section.id, link);
                    } else {
                      sectionLinkRefs.current.delete(section.id);
                    }
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="portfolio-project-toc-index"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    {section.title}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div
        className="markdown-content"
        dangerouslySetInnerHTML={{ __html: html }}
        ref={contentRef}
      />
    </>
  );
}
