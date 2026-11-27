import { PROOF, type HeroTab } from '../data/keysRealtyData';
import { ArchitecturalReveal } from './motion';
import { StarRow } from './StarRow';

interface WelcomeProps {
  onSelectCategory: (tab: HeroTab) => void;
  onOpenAppraisal: () => void;
}

export function Welcome({ onSelectCategory, onOpenAppraisal }: WelcomeProps) {
  const handleCategoryClick = (tab: HeroTab) => {
    onSelectCategory(tab);
    document.querySelector('#featured-properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="welcome"
      className="w-full bg-[var(--kr-bg-navy-deep)] py-16 md:py-24 lg:py-[120px] px-6 md:px-10"
      data-node-id="26:28"
    >
      <div
        className="mx-auto w-full max-w-[1120px] flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12 lg:gap-10"
        data-node-id="26:29"
      >
        {/* Left Statement Column */}
        <ArchitecturalReveal className="w-full max-w-[700px] flex flex-col items-start">
          <div className="w-full flex flex-col items-start" data-node-id="26:30">
            <p
              className="font-medium text-[11px] leading-normal tracking-[2.2px] text-[var(--kr-accent-cyan)]"
              data-node-id="26:31"
            >
              FOR MAIN BEACH SELLERS
            </p>

            <div className="h-[18px] shrink-0" />

            <h2 className="font-normal text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.15] tracking-[-0.4px] text-white">
              Know your price before
              <br className="hidden sm:block" /> you choose your agent.
            </h2>

            <div className="h-[22px] shrink-0" />

            <p
              className="font-light text-[17px] sm:text-[19px] lg:text-[21px] leading-[28px] lg:leading-[34px] text-white/80"
              data-node-id="26:33"
            >
              Selling up and moving on can be fraught with stress, but with Keys Realty the journey
              is a smooth one. Our agency is designed to achieve the highest price for your property
              with a minimum of fuss — clear-cut strategy, powerful marketing, and a team that keeps
              you in the loop every step of the way.
            </p>

            <div className="h-[36px] shrink-0" />

            <div className="flex flex-wrap items-start gap-8 sm:gap-[40px]" data-node-id="26:35">
              <button
                type="button"
                onClick={onOpenAppraisal}
                className="group flex items-center gap-[12px] pb-[8px] border-b border-[var(--kr-border-white-35)] hover:border-white/75 transition-colors duration-[260ms] ease-kr-silk cursor-pointer"
                data-node-id="26:36"
              >
                <span className="font-semibold text-[12px] leading-normal tracking-[1.92px] text-white whitespace-nowrap">
                  GET A FREE APPRAISAL
                </span>
                <img
                  src="/assets/icon-arrow-right-cyan.svg"
                  alt=""
                  width={16}
                  height={10}
                  className="w-[16px] h-[10px] shrink-0 transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[4px]"
                />
              </button>

              <button
                type="button"
                onClick={() => handleCategoryClick('SOLD')}
                className="group flex items-center gap-[12px] pb-[8px] border-b border-[var(--kr-border-white-35)] hover:border-white/75 transition-colors duration-[260ms] ease-kr-silk cursor-pointer"
                data-node-id="26:40"
              >
                <span className="font-semibold text-[12px] leading-normal tracking-[1.92px] text-white whitespace-nowrap">
                  SEE RECENT SALES
                </span>
                <img
                  src="/assets/icon-arrow-right-cyan.svg"
                  alt=""
                  width={16}
                  height={10}
                  className="w-[16px] h-[10px] shrink-0 transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[4px]"
                />
              </button>
            </div>

            <div className="h-12 lg:h-[64px] shrink-0" />

            {/* Proof: only the figure we can verify publicly */}
            <a
              href={PROOF.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8 border-t border-white/15 pt-8"
              data-node-id="26:45"
            >
              <div className="flex items-baseline gap-4">
                <p className="font-light text-[52px] lg:text-[60px] leading-none text-white">
                  {PROOF.rating}
                </p>
                <StarRow size={18} className="text-[#f5c451]" />
              </div>
              <div className="flex flex-col gap-[6px]">
                <p className="font-normal text-[16px] leading-[24px] text-white">
                  from {PROOF.reviewCount} reviews on {PROOF.source}
                </p>
                <p className="flex items-center gap-2 font-medium text-[11px] leading-normal tracking-[1.76px] text-[var(--kr-accent-cyan)]">
                  READ THE REVIEWS
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-[260ms] ease-kr-silk group-hover:translate-x-[4px]"
                  >
                    →
                  </span>
                  <span className="font-normal tracking-[0.6px] text-white/45">
                    · checked {PROOF.checked}
                  </span>
                </p>
              </div>
            </a>
          </div>
        </ArchitecturalReveal>

        {/* Right Featured Director Card */}
        <ArchitecturalReveal
          delay={0.14}
          className="flex items-center justify-center lg:h-[521px] shrink-0"
        >
          <div
            className="group relative flex flex-col items-center justify-end h-[400px] w-[290px] sm:w-[319px] rounded-[18px] overflow-hidden pb-[28px] px-[20px] gap-[6px] border border-white/10 transition-colors duration-[260ms] ease-kr-silk hover:border-white/25"
            data-node-id="48:285"
          >
            <img
              src="/assets/team-jim-welcome.png"
              alt="Jim Keys, Director at Keys Realty"
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[700ms] ease-kr-arch group-hover:scale-[1.04] motion-reduce:transition-none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{ backgroundImage: 'var(--kr-scrim-team)' }}
            />
            <p className="relative z-10 font-medium text-[20px] leading-normal text-white whitespace-nowrap">
              Jim Keys
            </p>
            <p className="relative z-10 font-normal text-[13px] leading-normal tracking-[1.95px] text-[var(--kr-text-white-70)] whitespace-nowrap">
              DIRECTOR
            </p>
          </div>
        </ArchitecturalReveal>
      </div>
    </section>
  );
}
