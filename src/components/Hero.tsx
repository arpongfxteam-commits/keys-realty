import { useEffect, useRef, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FILTER_OPTIONS,
  HERO_TABS,
  type HeroTab,
} from '../data/keysRealtyData';
import { ARCHITECTURAL_EASE, ArchitecturalReveal, LineMaskReveal, SILK_EASE } from './motion';

export interface SearchFilters {
  tab: HeroTab;
  listingType: string;
  query: string;
  minPrice: string;
  maxPrice: string;
  beds: string;
  baths: string;
  cars: string;
}

interface HeroProps {
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onSubmitSearch: () => void;
}

interface CustomDropdownProps {
  label: string;
  value: string;
  options: string[];
  onChange: (val: string) => void;
  caretSrc: string;
  buttonClassName: string;
  menuClassName?: string;
}

function CustomDropdown({
  label,
  value,
  options,
  onChange,
  caretSrc,
  buttonClassName,
  menuClassName = 'bg-[#132e50] text-white border border-white/15',
}: CustomDropdownProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        type="button"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full flex items-center justify-between pl-[22px] pr-[20px] cursor-pointer transition-colors duration-[220ms] ease-kr-silk focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kr-accent-cyan)] ${buttonClassName}`}
      >
        <span className="truncate whitespace-nowrap">{value}</span>
        <img
          src={caretSrc}
          alt=""
          width={10}
          height={6}
          className={`w-[10px] h-[6px] shrink-0 transition-transform duration-[240ms] ease-kr-silk ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            aria-label={label}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: prefersReduced ? 0 : 0.22, ease: SILK_EASE }}
            className={`absolute left-0 top-[calc(100%+4px)] z-30 w-full min-w-[140px] py-1 shadow-xl ${menuClassName}`}
          >
            {options.map((opt) => (
              <li key={opt}>
                <button
                  type="button"
                  role="option"
                  aria-selected={opt === value}
                  onClick={() => {
                    onChange(opt);
                    setOpen(false);
                  }}
                  className={`w-full px-[22px] py-2.5 text-left text-[12px] tracking-[1px] font-medium transition-colors duration-[180ms] ${
                    opt === value
                      ? 'bg-[var(--kr-accent-cyan)] text-white'
                      : 'hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Hero({ filters, onChangeFilters, onSubmitSearch }: HeroProps) {
  const [localQuery, setLocalQuery] = useState(filters.query);
  const prefersReduced = useReducedMotion();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onChangeFilters({ ...filters, query: localQuery });
    onSubmitSearch();
  };

  const handleTabSelect = (tab: HeroTab) => {
    const mappedType = tab === 'SALES' ? 'BUY' : tab === 'RENTALS' ? 'RENT' : 'SOLD';
    onChangeFilters({ ...filters, tab, listingType: mappedType });
  };

  return (
    <section
      className="relative w-full min-h-[640px] lg:h-[880px] flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 py-16 lg:py-0"
      data-node-id="24:57"
    >
      {/* Background image with signature 1.2s settle */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.img
          src="/assets/hero-main-beach.png"
          alt="Keys Realty Main Beach office storefront"
          initial={prefersReduced ? { scale: 1 } : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: prefersReduced ? 0 : 1.2, ease: ARCHITECTURAL_EASE }}
          className="h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: 'var(--kr-scrim-hero)' }}
        />
      </div>

      {/* Centered Hero Content */}
      <div
        className="relative z-10 flex flex-col items-center w-full max-w-[852px]"
        data-node-id="24:58"
      >
        {/* Tabs (stagger step 1) */}
        <ArchitecturalReveal immediate delay={0.04} yOffset={14} duration={0.65} className="w-full">
          <div
            className="flex items-center justify-between w-full gap-4 sm:gap-8"
            data-node-id="24:59"
            role="tablist"
            aria-label="Property search category"
          >
            {HERO_TABS.map((tab) => {
              const isActive = filters.tab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabSelect(tab)}
                  className="flex items-center gap-3 sm:gap-[20px] cursor-pointer py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kr-accent-cyan)]"
                >
                  <span
                    className={`block h-px w-8 sm:w-[64px] transition-colors duration-[260ms] ease-kr-silk ${
                      isActive
                        ? 'bg-[var(--kr-overlay-tab-active)]'
                        : 'bg-[var(--kr-overlay-tab-inactive)]'
                    }`}
                  />
                  <span
                    className={`font-semibold text-[12px] sm:text-[13px] leading-normal tracking-[1.04px] whitespace-nowrap transition-colors duration-[260ms] ease-kr-silk ${
                      isActive
                        ? 'text-white'
                        : 'text-[var(--kr-text-white-55)] hover:text-white/85'
                    }`}
                  >
                    {tab}
                  </span>
                </button>
              );
            })}
          </div>
        </ArchitecturalReveal>

        <div className="h-7 sm:h-[44px] shrink-0" />

        {/* Masked Headline Line-Rise (0.75s, settles cleanly within 900ms) */}
        <LineMaskReveal immediate delay={0.06} duration={0.75}>
          <h1
            className="font-medium text-[28px] sm:text-[38px] lg:text-[48px] leading-[1.2] lg:leading-normal text-center text-white tracking-[1.2px] lg:tracking-[1.92px]"
            data-node-id="24:70"
          >
            YOUR GOLD COAST HOME AWAITS
          </h1>
        </LineMaskReveal>

        <div className="h-7 sm:h-[40px] shrink-0" />

        {/* Staggered Search Bar + Filters (100ms offset) */}
        <ArchitecturalReveal immediate delay={0.16} yOffset={18} duration={0.7} className="w-full">
          <form onSubmit={handleSubmit} className="w-full" data-node-id="24:72">
            <div className="flex flex-col sm:flex-row w-full">
              <div className="w-full sm:w-[128px] shrink-0" data-node-id="24:73">
                <CustomDropdown
                  label="Listing type"
                  value={filters.listingType}
                  options={FILTER_OPTIONS.listingType}
                  onChange={(val) => {
                    const tab: HeroTab =
                      val === 'RENT' ? 'RENTALS' : val === 'SOLD' ? 'SOLD' : 'SALES';
                    onChangeFilters({ ...filters, listingType: val, tab });
                  }}
                  caretSrc="/assets/icon-caret-down-navy.svg"
                  buttonClassName="h-[56px] bg-[var(--kr-bg-select-tint)] font-medium text-[13px] leading-normal tracking-[1.04px] text-[var(--kr-text-navy)] hover:bg-[#c8d5ea]"
                  menuClassName="bg-[#eef3fb] text-[#132e50] border border-[#132e50]/15"
                />
              </div>

              <div className="relative flex flex-1 min-w-0 h-[56px] bg-white items-center">
                <input
                  type="text"
                  value={localQuery}
                  onChange={(e) => {
                    setLocalQuery(e.target.value);
                    onChangeFilters({ ...filters, query: e.target.value });
                  }}
                  placeholder="Search by suburb or postcode"
                  aria-label="Search by suburb or postcode"
                  className="w-full h-full bg-transparent pl-[22px] pr-[54px] font-normal text-[15px] tracking-[0.15px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-dark)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search properties"
                  className="group absolute right-[14px] h-10 w-10 flex items-center justify-center cursor-pointer"
                >
                  <img
                    src="/assets/icon-search.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="w-[20px] h-[20px] transition-transform duration-[220ms] ease-kr-silk group-hover:scale-110"
                  />
                </button>
              </div>
            </div>

            <div className="h-[8px] shrink-0" />

            {/* Filter Dropdowns */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-[1.4fr_1.4fr_1fr_1fr_1fr] lg:flex gap-[6px] w-full"
              data-node-id="24:83"
            >
              <div className="lg:w-[210px] shrink-0" data-node-id="24:53">
                <CustomDropdown
                  label="Minimum price"
                  value={filters.minPrice}
                  options={FILTER_OPTIONS.minPrice}
                  onChange={(minPrice) => onChangeFilters({ ...filters, minPrice })}
                  caretSrc="/assets/icon-caret-down-white.svg"
                  buttonClassName="h-[48px] bg-[var(--kr-bg-navy)] hover:bg-[#193a64] font-semibold text-[13px] leading-normal tracking-[1.04px] text-white"
                />
              </div>
              <div className="lg:w-[210px] shrink-0">
                <CustomDropdown
                  label="Maximum price"
                  value={filters.maxPrice}
                  options={FILTER_OPTIONS.maxPrice}
                  onChange={(maxPrice) => onChangeFilters({ ...filters, maxPrice })}
                  caretSrc="/assets/icon-caret-down-white.svg"
                  buttonClassName="h-[48px] bg-[var(--kr-bg-navy)] hover:bg-[#193a64] font-semibold text-[13px] leading-normal tracking-[1.04px] text-white"
                />
              </div>
              <div className="lg:w-[136px] shrink-0">
                <CustomDropdown
                  label="Bedrooms"
                  value={filters.beds}
                  options={FILTER_OPTIONS.beds}
                  onChange={(beds) => onChangeFilters({ ...filters, beds })}
                  caretSrc="/assets/icon-caret-down-white.svg"
                  buttonClassName="h-[48px] bg-[var(--kr-bg-navy)] hover:bg-[#193a64] font-semibold text-[13px] leading-normal tracking-[1.04px] text-white"
                />
              </div>
              <div className="lg:w-[136px] shrink-0">
                <CustomDropdown
                  label="Bathrooms"
                  value={filters.baths}
                  options={FILTER_OPTIONS.baths}
                  onChange={(baths) => onChangeFilters({ ...filters, baths })}
                  caretSrc="/assets/icon-caret-down-white.svg"
                  buttonClassName="h-[48px] bg-[var(--kr-bg-navy)] hover:bg-[#193a64] font-semibold text-[13px] leading-normal tracking-[1.04px] text-white"
                />
              </div>
              <div className="col-span-2 sm:col-span-1 lg:w-[136px] shrink-0">
                <CustomDropdown
                  label="Car spaces"
                  value={filters.cars}
                  options={FILTER_OPTIONS.cars}
                  onChange={(cars) => onChangeFilters({ ...filters, cars })}
                  caretSrc="/assets/icon-caret-down-white.svg"
                  buttonClassName="h-[48px] bg-[var(--kr-bg-navy)] hover:bg-[#193a64] font-semibold text-[13px] leading-normal tracking-[1.04px] text-white"
                />
              </div>
            </div>
          </form>
        </ArchitecturalReveal>
      </div>

      {/* Bottom Location Badge (staggered 100ms after search) */}
      <ArchitecturalReveal
        immediate
        delay={0.26}
        yOffset={12}
        duration={0.65}
        className="relative z-10 mt-10 lg:mt-0 lg:absolute lg:top-[769.37px] lg:left-1/2 lg:-translate-x-1/2"
      >
        <div className="flex items-center gap-[10px]" data-node-id="24:104">
          <img
            src="/assets/icon-sun.svg"
            alt=""
            width={18}
            height={18}
            className="w-[18px] h-[18px] shrink-0"
          />
          <p className="font-medium text-[12px] sm:text-[13px] leading-normal tracking-[1.04px] text-[var(--kr-text-white-90)] whitespace-pre">
            {'MAIN BEACH, GOLD COAST    24° C'}
          </p>
        </div>
      </ArchitecturalReveal>
    </section>
  );
}
