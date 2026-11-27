import { PROOF, REVIEWS } from '../data/keysRealtyData';
import { ArchitecturalReveal, StaggerGrid, StaggerItem } from './motion';
import { StarRow } from './StarRow';

interface ReviewsProps {
  onOpenAppraisal: () => void;
}

export function Reviews({ onOpenAppraisal }: ReviewsProps) {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="w-full bg-white pt-16 pb-6 lg:pt-[120px] lg:pb-[20px] px-6 md:px-10"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <ArchitecturalReveal>
          <div className="flex flex-col items-start gap-[24px]">
            <div className="inline-flex items-center px-[18px] py-[9px] rounded-full border border-[var(--kr-border-navy-40)]">
              <span className="font-medium text-[11px] leading-normal tracking-[1.76px] text-[var(--kr-text-navy)]">
                REVIEWS
              </span>
            </div>
            <h2
              id="reviews-heading"
              className="font-normal text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.22] lg:leading-[54px] tracking-[-0.44px] text-[var(--kr-text-navy)]"
            >
              Don&rsquo;t take our word for it.
              <br className="hidden sm:block" /> Take {PROOF.reviewCount} of theirs.
            </h2>
          </div>
        </ArchitecturalReveal>

        <div className="mt-[48px] grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] items-stretch gap-[20px]">
          {/* Rating summary */}
          <ArchitecturalReveal delay={0.06} className="h-full">
            <div className="relative flex h-full flex-col justify-between gap-10 overflow-hidden rounded-[18px] bg-[var(--kr-bg-navy-deep)] p-8 sm:p-10 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-28 -top-28 h-[340px] w-[340px] rounded-full opacity-60 blur-3xl"
                style={{ background: 'radial-gradient(circle, rgba(19,161,205,0.45), transparent 70%)' }}
              />

              <div className="relative">
                <p className="font-medium text-[11px] tracking-[2.2px] text-[var(--kr-accent-cyan)]">
                  AVERAGE RATING
                </p>
                <div className="mt-4 flex items-end gap-5">
                  <p className="font-light text-[84px] sm:text-[96px] leading-[0.85] tracking-[-2px]">
                    {PROOF.rating}
                  </p>
                  <div className="pb-[6px]">
                    <StarRow size={20} className="text-[#f5c451]" />
                    <p className="mt-2 text-[14px] leading-[20px] text-white/80">
                      <span className="font-medium text-white">{PROOF.reviewCount} reviews</span> on{' '}
                      {PROOF.source}
                    </p>
                  </div>
                </div>
              </div>

              <div className="relative flex flex-col gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[12px] leading-[18px] tracking-[0.3px] text-white/50">
                  Source: {PROOF.source} agency profile
                  <br />
                  Checked {PROOF.checked}
                </p>
                <a
                  href={PROOF.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex h-[48px] shrink-0 items-center justify-center gap-2 self-start rounded-full border border-white/30 px-6 font-semibold text-[12px] tracking-[1.4px] text-white transition-colors duration-[260ms] ease-kr-silk hover:border-white/80 hover:bg-white/10 sm:self-auto"
                >
                  READ ALL {PROOF.reviewCount} REVIEWS
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                </a>
              </div>
            </div>
          </ArchitecturalReveal>

          {/* Seller CTA */}
          <ArchitecturalReveal delay={0.12} className="h-full">
            <div className="flex h-full flex-col justify-between gap-8 rounded-[18px] border border-[var(--kr-border-navy-12)] bg-[var(--kr-bg-surface)] p-8 sm:p-10">
              <div>
                <p className="font-medium text-[11px] tracking-[2.2px] text-[var(--kr-accent-cyan)]">
                  THINKING OF SELLING?
                </p>
                <p className="mt-4 font-normal text-[24px] leading-[32px] text-[var(--kr-text-navy)]">
                  Get the same team on your home, starting with a free appraisal.
                </p>
                <p className="mt-3 text-[14px] leading-[22px] text-[var(--kr-text-navy)]/65">
                  No cost and no obligation, just a realistic price range for your property.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenAppraisal}
                className="group inline-flex h-[52px] items-center justify-center gap-3 self-start rounded-full bg-[var(--kr-accent-cyan)] px-7 font-semibold text-[12px] tracking-[1.5px] text-white transition-[background-color,transform] duration-[260ms] ease-kr-silk hover:bg-[#0f8fb8] hover:-translate-y-[1px] cursor-pointer"
              >
                GET A FREE APPRAISAL
                <span
                  aria-hidden="true"
                  className="transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[3px]"
                >
                  →
                </span>
              </button>
            </div>
          </ArchitecturalReveal>
        </div>

        {/* Verbatim review cards — render only once real reviews are added */}
        {REVIEWS.length > 0 && (
          <StaggerGrid className="mt-[20px] grid grid-cols-1 md:grid-cols-3 gap-[20px]">
            {REVIEWS.slice(0, 3).map((review, index) => (
              <StaggerItem key={`${review.name}-${review.date}`} index={index}>
                <figure className="flex h-full flex-col justify-between gap-6 rounded-[18px] border border-[var(--kr-border-navy-12)] bg-white p-7">
                  <div>
                    <StarRow size={14} className="text-[#f5c451]" />
                    <blockquote className="mt-4 text-[15px] leading-[25px] text-[var(--kr-text-navy)]">
                      &ldquo;{review.text}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="text-[13px] leading-[20px] text-[var(--kr-text-navy)]/65">
                    <span className="font-medium text-[var(--kr-text-navy)]">{review.name}</span>,{' '}
                    {review.role} · {review.location}
                    <br />
                    {review.date} · for {review.agent} · via {PROOF.source}
                  </figcaption>
                </figure>
              </StaggerItem>
            ))}
          </StaggerGrid>
        )}
      </div>
    </section>
  );
}
