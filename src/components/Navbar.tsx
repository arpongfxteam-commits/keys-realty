import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { NAV_LEFT_LINKS, NAV_RIGHT_LINKS, type HeroTab } from '../data/keysRealtyData';
import { ARCHITECTURAL_EASE } from './motion';

interface NavbarProps {
  onSelectTab: (tab: HeroTab) => void;
  onOpenAppraisal: (mode: 'sale' | 'rental' | 'contact') => void;
}

export function Navbar({ onSelectTab, onOpenAppraisal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const prefersReduced = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const isPastThreshold = latest > 40;
    if (isPastThreshold !== scrolled) {
      setScrolled(isPastThreshold);
    }
  });

  const handleLinkClick = (item: {
    label: string;
    href: string;
    tab?: HeroTab;
    action?: 'appraisal' | 'contact';
  }) => {
    setMobileMenuOpen(false);
    if (item.action === 'appraisal') {
      onOpenAppraisal('sale');
      return;
    }
    if (item.action === 'contact') {
      onOpenAppraisal('contact');
      return;
    }
    if (item.tab) {
      onSelectTab(item.tab);
    }
    if (item.href.startsWith('#')) {
      const el = document.querySelector(item.href);
      el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const navLinkClasses =
    'group relative py-[8px] font-medium text-[13px] leading-normal tracking-[1.82px] text-[var(--kr-text-navy)] whitespace-nowrap transition-colors duration-[240ms] ease-kr-silk hover:text-[var(--kr-accent-cyan)] cursor-pointer';

  const underlineSpan = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-0 bottom-[2px] h-px w-full origin-left scale-x-0 bg-[var(--kr-accent-cyan)] transition-transform duration-[260ms] ease-kr-silk group-hover:scale-x-100 motion-reduce:transition-none"
    />
  );

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 w-full border-b transition-[background-color,box-shadow,backdrop-filter,border-color] duration-[320ms] ease-kr-silk motion-reduce:transition-none ${
        scrolled
          ? 'bg-white/[0.72] backdrop-blur-xl backdrop-saturate-150 border-white/40 shadow-[0_8px_32px_rgba(19,46,80,0.10)] supports-[not(backdrop-filter:blur(0))]:bg-white/[0.95]'
          : 'bg-[var(--kr-bg-white)] border-[var(--kr-border-navy-12)] shadow-none'
      }`}
      data-node-id="21:5"
    >
      {/* Desktop Navbar (1024px+) */}
      <div className="hidden lg:flex h-[96px] w-full items-center px-6 xl:px-[56px] 2xl:px-[72px]">
        <nav
          aria-label="Primary left navigation"
          className="flex flex-1 min-w-0 items-center gap-5 xl:gap-8 2xl:gap-[44px]"
          data-node-id="21:6"
        >
          {NAV_LEFT_LINKS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item)}
              className={navLinkClasses}
            >
              {item.label}
              {underlineSpan}
            </button>
          ))}
        </nav>

        <a
          href="#top"
          aria-label="Keys Realty Gold Coast Home"
          className="relative shrink-0 h-[40px] w-[160px] xl:h-[46px] xl:w-[186px] 2xl:h-[50px] 2xl:w-[206px] mx-4 xl:mx-6 block transition-transform duration-[260ms] ease-kr-silk hover:scale-[1.01] motion-reduce:transition-none"
          data-node-id="21:15"
        >
          <img
            src="/assets/logo-keys-realty.png"
            alt="Keys Realty Gold Coast"
            className="h-full w-full object-contain"
          />
        </a>

        <nav
          aria-label="Primary right navigation"
          className="flex flex-1 min-w-0 items-center justify-end gap-5 xl:gap-8 2xl:gap-[44px]"
          data-node-id="21:16"
        >
          {NAV_RIGHT_LINKS.map((item) =>
            item.href.startsWith('tel:') ? (
              <a key={item.label} href={item.href} className={navLinkClasses}>
                {item.label}
                {underlineSpan}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item)}
                className={navLinkClasses}
              >
                {item.label}
                {underlineSpan}
              </button>
            ),
          )}
        </nav>
      </div>

      {/* Mobile / Tablet Navbar (< 1024px) */}
      <div className="flex lg:hidden h-[72px] w-full items-center justify-between px-4 sm:px-6">
        <a
          href="#top"
          aria-label="Keys Realty Gold Coast Home"
          className="h-[38px] w-[156px] block shrink-0"
        >
          <img
            src="/assets/logo-keys-realty.png"
            alt="Keys Realty Gold Coast"
            className="h-full w-full object-contain object-left"
          />
        </a>

        <div className="flex items-center gap-2">
          <a
            href="tel:0755911977"
            className="h-11 px-3 flex items-center justify-center text-[12px] font-medium tracking-[1.2px] text-[var(--kr-text-navy)] whitespace-nowrap"
          >
            (07) 5591 1977
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="h-12 w-12 flex flex-col items-center justify-center gap-[5px] border border-[var(--kr-border-navy-12)] rounded-md text-[var(--kr-text-navy)] cursor-pointer"
          >
            <span
              className={`block h-[1.5px] w-5 bg-[var(--kr-text-navy)] transition-transform duration-[240ms] ease-kr-silk ${
                mobileMenuOpen ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[var(--kr-text-navy)] transition-opacity duration-[200ms] ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[1.5px] w-5 bg-[var(--kr-text-navy)] transition-transform duration-[240ms] ease-kr-silk ${
                mobileMenuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer (uses transform + opacity + clip-path only) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            animate={
              prefersReduced
                ? { opacity: 1 }
                : { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
            }
            exit={
              prefersReduced
                ? { opacity: 0 }
                : { opacity: 0, y: -8, clipPath: 'inset(0% 0% 100% 0%)' }
            }
            transition={{ duration: prefersReduced ? 0 : 0.32, ease: ARCHITECTURAL_EASE }}
            className="lg:hidden absolute left-0 right-0 top-full border-t border-[var(--kr-border-navy-12)] border-b bg-white/[0.98] backdrop-blur-md shadow-lg px-6 py-5"
          >
            <div className="flex flex-col gap-1">
              {[...NAV_LEFT_LINKS, ...NAV_RIGHT_LINKS].map((item) =>
                item.href.startsWith('tel:') ? (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-3 font-medium text-[13px] tracking-[1.82px] text-[var(--kr-accent-cyan)] border-b border-[var(--kr-border-navy-10)]"
                  >
                    CALL {item.label}
                  </a>
                ) : (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleLinkClick(item)}
                    className="py-3 text-left font-medium text-[13px] tracking-[1.82px] text-[var(--kr-text-navy)] border-b border-[var(--kr-border-navy-10)] last:border-b-0"
                  >
                    {item.label}
                  </button>
                ),
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
