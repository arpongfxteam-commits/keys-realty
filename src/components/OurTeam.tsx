import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS, type TeamMember } from '../data/keysRealtyData';
import {
  ARCHITECTURAL_EASE,
  ArchitecturalReveal,
  getCappedStaggerDelay,
} from './motion';

function buildOffsets(
  viewportWidth: number,
  cardWidth: number,
  gap: number,
  count: number
): number[] {
  if (viewportWidth <= 0 || count <= 0) return [0];

  const trackWidth = count * cardWidth + Math.max(0, count - 1) * gap;
  const maxTranslate = Math.max(0, Math.round(trackWidth - viewportWidth));
  if (maxTranslate <= 4) return [0];

  const step = cardWidth + gap;
  const offsets: number[] = [0];

  while (true) {
    const last = offsets[offsets.length - 1];
    const next = last + step;

    if (next >= maxTranslate - 36) {
      if (maxTranslate - last > 36) {
        offsets.push(maxTranslate);
      } else if (offsets.length > 1) {
        offsets[offsets.length - 1] = maxTranslate;
      }
      break;
    }

    offsets.push(next);
  }

  return offsets;
}

interface TeamCardProps {
  member: TeamMember;
  isFeatured: boolean;
  isEngaged: boolean;
  prefersReduced: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onFocusCard: () => void;
  onBlurCard: () => void;
  onToggleTap: (pointerType: string) => void;
}

function TeamCard({
  member,
  isFeatured,
  isEngaged,
  prefersReduced,
  onMouseEnter,
  onMouseLeave,
  onFocusCard,
  onBlurCard,
  onToggleTap,
}: TeamCardProps) {
  const lastPointerTypeRef = useRef<string>('mouse');

  return (
    <motion.article
      tabIndex={0}
      aria-label={`${member.name}, ${member.role}`}
      aria-expanded={isEngaged}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocusCard}
      onBlur={(e) => {
        if (
          !e.relatedTarget ||
          !(e.relatedTarget instanceof Node) ||
          !e.currentTarget.contains(e.relatedTarget)
        ) {
          onBlurCard();
        }
      }}
      onPointerDown={(e) => {
        lastPointerTypeRef.current = e.pointerType;
      }}
      onClick={() => onToggleTap(lastPointerTypeRef.current)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onToggleTap('keyboard');
        }
      }}
      animate={prefersReduced ? undefined : { scale: isEngaged ? 1.025 : 1 }}
      transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
      className="relative w-[280px] h-[400px] rounded-kr-team cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kr-accent-cyan)] focus-visible:ring-offset-4"
      data-node-id={isEngaged ? '65:294' : isFeatured ? '36:266' : undefined}
    >
      {/* Opacity-animated elevation shadow for 60fps compositing without clipping */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 rounded-kr-team transition-opacity duration-[480ms] ease-kr-arch motion-reduce:transition-none ${
          isEngaged ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          boxShadow:
            '0 24px 48px -12px rgba(10, 20, 36, 0.28), 0 10px 24px -6px rgba(19, 161, 205, 0.28)',
        }}
      />

      {/* Inner clipped card frame matching Figma 36:245 (rest) & 65:294 (active) */}
      <div
        className={`relative w-full h-full rounded-kr-team overflow-hidden border transition-colors duration-[480ms] ease-kr-arch motion-reduce:transition-none ${
          isEngaged ? 'border-white/25' : 'border-transparent'
        }`}
      >
        {/* Layer 1: Portrait Photography + Gentle Zoom/Soft-Focus on Engage */}
        <motion.div
          aria-hidden="true"
          className={`absolute inset-0 ${member.hasBackgroundFill ? 'bg-[#dbdee5]' : ''}`}
          animate={
            prefersReduced
              ? { opacity: isEngaged ? 0.15 : 1 }
              : {
                  scale: isEngaged ? 1.04 : 1,
                  opacity: isEngaged ? 0.22 : 1,
                  filter: isEngaged ? 'blur(6px)' : 'blur(0px)',
                }
          }
          transition={{ duration: 0.5, ease: ARCHITECTURAL_EASE }}
        >
          {member.image && (
            <img
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              className={
                isFeatured
                  ? 'w-full h-full object-cover object-top scale-[1.12] origin-[48%_14%]'
                  : 'w-full h-full object-cover object-top'
              }
            />
          )}

          {/* Figma resting gradient scrim: transparent 50% -> 0.6 at 78% -> 0.95 at 100% */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10, 20, 36, 0) 50%, rgba(10, 20, 36, 0.6) 78%, rgba(10, 20, 36, 0.95) 100%)',
            }}
          />
        </motion.div>

        {/* Layer 2: Resting Name & Role (Node 36:245) */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center justify-end gap-[6px] pb-[28px] px-[20px] text-center"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: isEngaged ? 0 : 1 }
              : {
                  opacity: isEngaged ? 0 : 1,
                  y: isEngaged ? 6 : 0,
                  filter: isEngaged ? 'blur(3px)' : 'blur(0px)',
                }
          }
          transition={{ duration: 0.34, ease: ARCHITECTURAL_EASE }}
        >
          <p
            className={`font-medium leading-normal text-white whitespace-nowrap ${
              isFeatured ? 'text-[22px]' : 'text-[20px]'
            }`}
          >
            {member.name}
          </p>
          <p
            className={`font-normal text-[13px] leading-normal whitespace-nowrap ${
              isFeatured ? 'text-white/80' : 'text-white/70'
            }`}
          >
            {member.role}
          </p>
        </motion.div>

        {/* Layer 3: Frosted Cyan Glass Transition Backdrop + Settled #13a1cd Surface (Node 65:294) */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-kr-team"
          initial={false}
          animate={
            prefersReduced
              ? { opacity: isEngaged ? 1 : 0 }
              : {
                  opacity: isEngaged ? 1 : 0,
                  backdropFilter: isEngaged ? 'blur(16px)' : 'blur(0px)',
                }
          }
          transition={{ duration: 0.48, ease: ARCHITECTURAL_EASE }}
          style={{
            background:
              'linear-gradient(180deg, rgba(255, 255, 255, 0.08) 0%, rgba(19, 161, 205, 0) 42%), rgba(19, 161, 205, 0.94)',
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-kr-team bg-[var(--kr-accent-cyan)]"
          initial={false}
          animate={{ opacity: isEngaged ? 0.96 : 0 }}
          transition={{
            duration: prefersReduced ? 0.01 : 0.45,
            delay: prefersReduced ? 0 : isEngaged ? 0.05 : 0,
            ease: ARCHITECTURAL_EASE,
          }}
        />

        {/* Layer 4: Active Details & Contact Links (Node 65:294) */}
        <div
          className={`relative z-10 flex flex-col items-start justify-between h-full p-[28px] ${
            isEngaged ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          aria-hidden={!isEngaged}
        >
          <motion.div
            className="flex flex-col items-start w-full overflow-hidden"
            initial={false}
            animate={
              prefersReduced
                ? { opacity: isEngaged ? 1 : 0 }
                : {
                    opacity: isEngaged ? 1 : 0,
                    y: isEngaged ? 0 : 8,
                    filter: isEngaged ? 'blur(0px)' : 'blur(6px)',
                  }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 0.46,
              delay: prefersReduced ? 0 : isEngaged ? 0.04 : 0,
              ease: ARCHITECTURAL_EASE,
            }}
          >
            <h3 className="font-medium text-[22px] leading-normal text-white whitespace-nowrap">
              {member.name}
            </h3>
            <div className="h-[6px] shrink-0" aria-hidden="true" />
            <p className="font-normal text-[13px] leading-normal text-white/80 whitespace-nowrap">
              {member.role}
            </p>
            <div className="h-[24px] shrink-0" aria-hidden="true" />
            <p className="font-normal text-[14px] leading-[22px] text-white/[0.85]">
              {member.bio}
            </p>
          </motion.div>

          <motion.div
            className="flex items-center gap-[10px]"
            initial={false}
            animate={
              prefersReduced
                ? { opacity: isEngaged ? 1 : 0 }
                : {
                    opacity: isEngaged ? 1 : 0,
                    y: isEngaged ? 0 : 8,
                    filter: isEngaged ? 'blur(0px)' : 'blur(5px)',
                  }
            }
            transition={{
              duration: prefersReduced ? 0.01 : 0.46,
              delay: prefersReduced ? 0 : isEngaged ? 0.08 : 0,
              ease: ARCHITECTURAL_EASE,
            }}
          >
            <a
              href={member.phone}
              aria-label={`Call ${member.name}`}
              tabIndex={isEngaged ? 0 : -1}
              onClick={(e) => e.stopPropagation()}
              className="w-[40px] h-[40px] rounded-full bg-white/[0.16] hover:bg-white/[0.28] hover:scale-[1.06] transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none flex items-center justify-center"
            >
              <img
                src="/assets/icon-phone.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px]"
              />
            </a>
            <a
              href={member.email}
              aria-label={`Email ${member.name}`}
              tabIndex={isEngaged ? 0 : -1}
              onClick={(e) => e.stopPropagation()}
              className="w-[40px] h-[40px] rounded-full bg-white/[0.16] hover:bg-white/[0.28] hover:scale-[1.06] transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none flex items-center justify-center"
            >
              <img
                src="/assets/icon-mail-white.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px]"
              />
            </a>
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              tabIndex={isEngaged ? 0 : -1}
              onClick={(e) => e.stopPropagation()}
              className="w-[40px] h-[40px] rounded-full bg-white/[0.16] hover:bg-white/[0.28] hover:scale-[1.06] transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none flex items-center justify-center"
            >
              <img
                src="/assets/icon-linkedin.svg"
                alt=""
                width={18}
                height={18}
                className="w-[18px] h-[18px]"
              />
            </a>
          </motion.div>
        </div>
      </div>
    </motion.article>
  );
}

export function OurTeam() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [offsets, setOffsets] = useState<number[]>([0]);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const cardsInView = useInView(viewportRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion() ?? false;

  const recalculateOffsets = useCallback(() => {
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!viewportEl || !trackEl) return;

    const viewportWidth = viewportEl.clientWidth;
    const firstCard = trackEl.firstElementChild as HTMLElement | null;
    const cardWidth = firstCard ? firstCard.getBoundingClientRect().width : 280;
    const computedStyle = window.getComputedStyle(trackEl);
    const parsedGap = parseFloat(computedStyle.columnGap || computedStyle.gap || '20');
    const gap = Number.isFinite(parsedGap) ? parsedGap : 20;

    const nextOffsets = buildOffsets(viewportWidth, cardWidth, gap, TEAM_MEMBERS.length);
    setOffsets(nextOffsets);
    setCurrentIndex((prev) => Math.min(prev, Math.max(0, nextOffsets.length - 1)));
  }, []);

  useEffect(() => {
    recalculateOffsets();

    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => recalculateOffsets());
      observer.observe(viewportEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', recalculateOffsets);
    return () => window.removeEventListener('resize', recalculateOffsets);
  }, [recalculateOffsets]);

  useEffect(() => {
    if (!tappedId) return;

    const handleOutsidePointer = (e: PointerEvent) => {
      if (!viewportRef.current?.contains(e.target as Node)) {
        setTappedId(null);
      }
    };

    document.addEventListener('pointerdown', handleOutsidePointer);
    return () => document.removeEventListener('pointerdown', handleOutsidePointer);
  }, [tappedId]);

  const maxIndex = Math.max(0, offsets.length - 1);
  const canPrev = currentIndex > 0;
  const canNext = currentIndex < maxIndex;
  const currentOffset = offsets[Math.min(currentIndex, maxIndex)] ?? 0;

  const handleStep = (direction: 'prev' | 'next') => {
    setTappedId(null);
    setCurrentIndex((prev) => {
      if (direction === 'prev') return Math.max(0, prev - 1);
      return Math.min(maxIndex, prev + 1);
    });
  };

  const handleToggleTap = (memberId: string, pointerType: string) => {
    const isCoarseOrCompact =
      pointerType !== 'mouse' ||
      window.innerWidth < 1024 ||
      window.matchMedia('(hover: none)').matches;

    if (!isCoarseOrCompact) return;
    setTappedId((prev) => (prev === memberId ? null : memberId));
  };

  return (
    <section
      id="our-team"
      className="w-full bg-white pt-16 pb-20 lg:pt-[120px] lg:pb-[130px] px-6 md:px-10 xl:px-[56px] 2xl:px-[70px] overflow-x-clip"
      data-node-id="36:232"
    >
      {/* Header + Deterministic Slider Controls */}
      <ArchitecturalReveal className="relative z-30 mx-auto w-full max-w-[1780px]">
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          data-node-id="36:233"
        >
          <div className="flex flex-col items-start gap-[24px]" data-node-id="36:234">
            <div
              className="inline-flex items-center px-[18px] py-[9px] rounded-full border border-[var(--kr-border-navy-40)]"
              data-node-id="36:235"
            >
              <span className="font-medium text-[11px] leading-normal tracking-[1.76px] text-[var(--kr-text-navy)] whitespace-nowrap">
                OUR TEAM
              </span>
            </div>

            <h2
              className="font-normal text-[32px] sm:text-[38px] lg:text-[44px] leading-[1.22] lg:leading-[54px] tracking-[-0.44px] text-[var(--kr-text-navy)]"
              data-node-id="36:237"
            >
              Local experts who know
              <br />
              Main Beach street by street
            </h2>
          </div>

          {/* Carousel Controls */}
          <div
            className="relative z-30 flex items-center gap-[12px] shrink-0 pointer-events-auto"
            data-node-id="36:238"
          >
            <button
              type="button"
              aria-label="Previous team members"
              disabled={!canPrev}
              onClick={() => handleStep('prev')}
              className={`group h-[56px] w-[56px] rounded-full border flex items-center justify-center transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none ${
                canPrev
                  ? 'bg-[var(--kr-accent-cyan)] border-transparent hover:bg-[#0f8fb8] cursor-pointer'
                  : 'bg-[var(--kr-accent-cyan-muted)] border-transparent cursor-not-allowed'
              }`}
              data-node-id="36:239"
            >
              <img
                src="/assets/icon-arrow-prev.svg"
                alt=""
                width={20}
                height={20}
                className={`w-[20px] h-[20px] transition-transform duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none ${
                  canPrev ? 'group-hover:-translate-x-[2px]' : 'opacity-90'
                }`}
              />
            </button>

            <button
              type="button"
              aria-label="Next team members"
              disabled={!canNext}
              onClick={() => handleStep('next')}
              className={`group h-[56px] w-[56px] rounded-full border flex items-center justify-center transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none ${
                canNext
                  ? 'bg-[var(--kr-accent-cyan)] border-transparent hover:bg-[#0f8fb8] cursor-pointer'
                  : 'bg-[var(--kr-accent-cyan-muted)] border-transparent cursor-not-allowed'
              }`}
              data-node-id="36:242"
            >
              <img
                src="/assets/icon-arrow-next.svg"
                alt=""
                width={20}
                height={20}
                className={`w-[20px] h-[20px] transition-transform duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none ${
                  canNext ? 'group-hover:translate-x-[2px]' : 'opacity-90'
                }`}
              />
            </button>
          </div>
        </div>
      </ArchitecturalReveal>

      {/* Slider Viewport — generous vertical & horizontal padding prevents clipping hover pop/shadows */}
      <div
        ref={viewportRef}
        className="mx-auto mt-[56px] w-full max-w-[1780px]"
        onTouchStart={(e) => {
          touchStartXRef.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          const startX = touchStartXRef.current;
          touchStartXRef.current = null;
          if (startX === null) return;
          const endX = e.changedTouches[0]?.clientX ?? startX;
          const deltaX = endX - startX;
          if (deltaX <= -44 && canNext) handleStep('next');
          if (deltaX >= 44 && canPrev) handleStep('prev');
        }}
      >
        <div
          className="py-[36px] -my-[36px] px-[20px] -mx-[20px] overflow-hidden"
          data-node-id="36:245"
        >
          <motion.div
            ref={trackRef}
            className="flex items-start gap-[20px] w-max will-change-transform"
            animate={{ x: -currentOffset }}
            transition={
              prefersReduced
                ? { duration: 0.01 }
                : { duration: 0.55, ease: ARCHITECTURAL_EASE }
            }
            data-node-id="36:246"
          >
            {TEAM_MEMBERS.map((member, index) => {
              const isEngaged =
                hoveredId === member.id ||
                focusedId === member.id ||
                tappedId === member.id;

              return (
                <motion.div
                  key={member.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  animate={
                    prefersReduced || cardsInView
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 24 }
                  }
                  transition={{
                    duration: prefersReduced ? 0.01 : 0.72,
                    delay: prefersReduced ? 0 : getCappedStaggerDelay(index),
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className={`relative shrink-0 ${isEngaged ? 'z-30' : 'z-0'}`}
                >
                  <TeamCard
                    member={member}
                    isFeatured={index === 0}
                    isEngaged={isEngaged}
                    prefersReduced={prefersReduced}
                    onMouseEnter={() => setHoveredId(member.id)}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === member.id ? null : prev))
                    }
                    onFocusCard={() => setFocusedId(member.id)}
                    onBlurCard={() =>
                      setFocusedId((prev) => (prev === member.id ? null : prev))
                    }
                    onToggleTap={(pointerType) =>
                      handleToggleTap(member.id, pointerType)
                    }
                  />
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
