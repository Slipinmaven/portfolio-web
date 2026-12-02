import Link from "next/link";

export default function NotFound() {
  return (
    <section className="portfolio-site flex min-h-[min(74vh,54rem)] w-full items-center px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="portfolio-eyebrow">
            <span aria-hidden="true" className="portfolio-eyebrow-mark" />
            404 / Page not found
          </p>
          <h1 className="portfolio-display mt-7 max-w-[10ch] text-[clamp(3.75rem,8vw,7.5rem)] leading-[0.88]">
            A wrong
            <span className="portfolio-display-accent mt-2 block">
              turn, perhaps.
            </span>
          </h1>
          <p className="mt-7 max-w-lg font-serif text-lg leading-relaxed text-muted sm:text-xl">
            There&apos;s nothing at this address. The page may have moved, or
            the link might be out of date.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="portfolio-button portfolio-button-primary" href="/">
              Back to the homepage <span aria-hidden="true">↗</span>
            </Link>
            <Link
              className="portfolio-button portfolio-button-quiet"
              href="/projects"
            >
              Explore the work <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="mt-10 font-mono text-[11px] tracking-wide text-muted">
            ERROR 404 <span aria-hidden="true">/</span> ROUTE NOT FOUND
          </p>
        </div>

        <div
          aria-hidden="true"
          className="portfolio-hero-art relative isolate flex min-h-[19rem] items-center justify-center overflow-hidden rounded-[2rem] sm:min-h-[25rem] lg:min-h-[32rem]"
        >
          <svg
            className="portfolio-orbit-art absolute inset-0 h-full w-full"
            fill="none"
            viewBox="0 0 520 520"
          >
            <circle cx="260" cy="260" r="205" stroke="currentColor" />
            <circle cx="260" cy="260" r="156" stroke="currentColor" />
            <circle cx="260" cy="260" r="105" stroke="currentColor" />
            <path d="M56 260h408M260 56v408" stroke="currentColor" />
            <path d="m113 113 294 294m0-294L113 407" stroke="currentColor" />
            <circle cx="260" cy="260" r="7" fill="currentColor" />
            <circle cx="407" cy="113" r="5" fill="currentColor" />
            <circle cx="113" cy="407" r="5" fill="currentColor" />
          </svg>
          <div className="relative text-center">
            <p className="font-mono text-[11px] tracking-[0.24em] text-white/60">
              SIGNAL LOST
            </p>
            <p className="portfolio-display mt-2 text-[clamp(6rem,16vw,11rem)] leading-none text-[#c9ef5c]">
              404
            </p>
            <div className="mx-auto mt-5 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
              <span className="size-1.5 rounded-full bg-[#c9ef5c]" />
              Let&apos;s get you back
            </div>
          </div>
          <span className="portfolio-art-stamp absolute right-5 top-5 sm:right-8 sm:top-8">
            404
          </span>
        </div>
      </div>
    </section>
  );
}
