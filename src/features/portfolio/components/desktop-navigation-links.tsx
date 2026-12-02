"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { NavigationPublicItem } from "@/features/navigation/api/navigation-api";
import { isNavigationPathActive } from "./navigation-path";

export function DesktopNavigationLinks({
  items,
}: Readonly<{ items: readonly NavigationPublicItem[] }>) {
  const pathname = usePathname() ?? "/";

  return (
    <div className="portfolio-nav-links hidden w-full items-center gap-5 text-xs font-medium sm:gap-7 sm:text-sm lg:flex lg:w-auto">
      {items.map((item) => {
        if (item.children.length > 0) {
          const hasActiveChild = item.children.some(
            (child) =>
              child.href && isNavigationPathActive(pathname, child.href),
          );
          return (
            <details key={item.id} className="portfolio-nav-dropdown shrink-0">
              <summary
                className="portfolio-nav-dropdown-trigger"
                data-active={hasActiveChild ? "true" : undefined}
              >
                {item.label}
                <svg
                  aria-hidden="true"
                  fill="none"
                  height="12"
                  viewBox="0 0 16 16"
                  width="12"
                >
                  <path
                    d="m4 6 4 4 4-4"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                  />
                </svg>
              </summary>
              <div className="portfolio-nav-dropdown-menu">
                {item.children.map((child) =>
                  child.href ? (
                    <Link
                      key={child.id}
                      aria-current={
                        isNavigationPathActive(pathname, child.href)
                          ? "page"
                          : undefined
                      }
                      className="portfolio-nav-dropdown-item"
                      href={child.href}
                    >
                      {child.label}
                    </Link>
                  ) : null,
                )}
              </div>
            </details>
          );
        }

        if (!item.href) return null;
        return (
          <Link
            key={item.id}
            aria-current={
              isNavigationPathActive(pathname, item.href) ? "page" : undefined
            }
            className="portfolio-nav-link shrink-0"
            href={item.href}
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}
