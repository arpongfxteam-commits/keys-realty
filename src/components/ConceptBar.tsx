const BOOKING_URL =
  'https://zenlyx.cc/?utm_source=concept&utm_medium=banner&utm_campaign=keys-realty';

/**
 * Slim top bar marking this page as an unofficial concept, so nobody mistakes it
 * for the agency's live website.
 */
export function ConceptBar() {
  return (
    <div
      role="note"
      aria-label="Concept notice"
      className="relative z-50 w-full bg-[var(--kr-bg-navy-deep)] text-white"
    >
      <div className="mx-auto flex min-h-[40px] w-full max-w-[1780px] flex-wrap items-center justify-center gap-x-5 gap-y-1.5 px-4 py-2 text-center sm:justify-between sm:text-left">
        <p className="text-[12px] leading-[18px] tracking-[0.2px] text-white/80">
          <span className="mr-2 inline-flex items-center rounded-full border border-white/25 px-2 py-[1px] text-[10px] font-semibold tracking-[1.4px] text-white">
            CONCEPT
          </span>
          Concept homepage for Keys Realty by Zenlyx. Not live.
        </p>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-[5px] text-[11px] font-semibold tracking-[1px] text-[var(--kr-text-navy)] transition-colors duration-[220ms] ease-kr-silk hover:bg-[var(--kr-accent-cyan)] hover:text-white"
        >
          Book a 15-min call
          <span
            aria-hidden="true"
            className="transition-transform duration-[220ms] ease-kr-silk group-hover:translate-x-[2px]"
          >
            →
          </span>
        </a>
      </div>
    </div>
  );
}
