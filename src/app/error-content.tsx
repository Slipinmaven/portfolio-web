"use client";

import Link from "next/link";

export function ErrorContent({ retry }: Readonly<{ retry: () => void }>) {
  return (
    <>
      <style>{`
        .site-error {
          --error-background: #f3f0e7;
          --error-foreground: #17241f;
          --error-muted: #64716a;
          --error-surface: #fffdf6;
          --error-border: #d7d9cf;
          --error-accent: #c9ef5c;
          min-height: 100vh;
          display: grid;
          place-items: center;
          padding: 2rem 1.25rem;
          background:
            radial-gradient(ellipse at 12% 10%, rgb(201 239 92 / 10%), transparent 27rem),
            var(--error-background);
          color: var(--error-foreground);
          font-family: var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif;
        }

        @media (prefers-color-scheme: dark) {
          .site-error {
            --error-background: #111713;
            --error-foreground: #f0f3eb;
            --error-muted: #a7b0a7;
            --error-surface: #19221c;
            --error-border: #354138;
            --error-accent: #c9ef5c;
          }
        }

        .site-error *,
        .site-error *::before,
        .site-error *::after {
          box-sizing: border-box;
        }

        .site-error__card {
          width: min(100%, 38rem);
          padding: clamp(2rem, 7vw, 4rem);
          border: 1px solid var(--error-border);
          border-radius: 1.5rem;
          background: color-mix(in srgb, var(--error-surface) 92%, transparent);
          box-shadow: 0 1.5rem 5rem rgb(23 36 31 / 8%);
        }

        .site-error__mark {
          display: grid;
          width: 3rem;
          height: 3rem;
          place-items: center;
          border: 1px solid var(--error-border);
          border-radius: 50%;
          color: var(--error-foreground);
        }

        .site-error__eyebrow {
          margin: 2rem 0 0.75rem;
          color: var(--error-muted);
          font-size: 0.7rem;
          font-weight: 700;
          letter-spacing: 0.16em;
          text-transform: uppercase;
        }

        .site-error__title {
          max-width: 10ch;
          margin: 0;
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(2.75rem, 9vw, 4.5rem);
          font-weight: 400;
          letter-spacing: -0.06em;
          line-height: 0.98;
        }

        .site-error__message {
          max-width: 30rem;
          margin: 1.25rem 0 0;
          color: var(--error-muted);
          font-size: 1rem;
          line-height: 1.7;
        }

        .site-error__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem 1.5rem;
          margin-top: 2rem;
        }

        .site-error__retry {
          min-height: 2.9rem;
          padding: 0.75rem 1.15rem;
          border: 1px solid var(--error-foreground);
          border-radius: 999px;
          background: var(--error-foreground);
          color: var(--error-background);
          cursor: pointer;
          font: inherit;
          font-size: 0.9rem;
          font-weight: 650;
          transition: opacity 150ms ease;
        }

        .site-error__retry:hover {
          opacity: 0.82;
        }

        .site-error__home {
          color: var(--error-foreground);
          font-size: 0.9rem;
          text-decoration-color: var(--error-border);
          text-underline-offset: 0.25em;
        }

        .site-error__retry:focus-visible,
        .site-error__home:focus-visible {
          outline: 3px solid var(--error-accent);
          outline-offset: 4px;
        }

        @media (prefers-reduced-motion: reduce) {
          .site-error__retry {
            transition: none;
          }
        }
      `}</style>
      <main className="site-error" role="alert">
        <section aria-labelledby="site-error-title" className="site-error__card">
          <div aria-hidden="true" className="site-error__mark">
            <svg
              fill="none"
              height="20"
              viewBox="0 0 20 20"
              width="20"
            >
              <path
                d="M10 3.25v7m0 3.5v.1M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
          </div>
          <p className="site-error__eyebrow">A temporary interruption</p>
          <h1 className="site-error__title" id="site-error-title">
            This page didn&apos;t load.
          </h1>
          <p className="site-error__message">
            Something got in the way while loading this page. It may be
            temporary - please try again in a moment.
          </p>
          <div className="site-error__actions">
            <button
              className="site-error__retry"
              onClick={retry}
              type="button"
            >
              Try again
            </button>
            <Link className="site-error__home" href="/">
              Return home
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
