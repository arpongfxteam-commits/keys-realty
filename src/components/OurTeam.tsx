import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS, type TeamMember } from '../data/keysRealtyData';
import {
  ARCHITECTURAL_EASE,
  ArchitecturalReveal,
  getCappedStaggerDelay,
} from './motion';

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
  const memberCount = TEAM_MEMBERS.length;
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  // Infinite loop: the list is rendered three times and we translate within the middle copy.
  const [position, setPosition] = useState<number>(0);
  const [instantJump, setInstantJump] = useState<boolean>(false);
  const [step, setStep] = useState<number>(300);

  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);
  const isAnimatingRef = useRef<boolean>(false);

  const cardsInView = useInView(viewportRef, { once: true, amount: 0.1 });
  const prefersReduced = useReducedMotion() ?? false;

  const loopedMembers = [0, 1, 2].flatMap((copy) =>
    TEAM_MEMBERS.map((member, index) => ({
      member,
      index,
      copy,
      key: `${copy}-${member.id}`,
    })),
  );

  const measureStep = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl) return;
    const first = trackEl.children[0] as HTMLElement | undefined;
    const second = trackEl.children[1] as HTMLElement | undefined;
    if (first && second) {
      const next = second.offsetLeft - first.offsetLeft;
      if (next > 0) setStep(next);
    }
  }, []);

  useEffect(() => {
    measureStep();

    const viewportEl = viewportRef.current;
    if (!viewportEl) return;

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => measureStep());
      observer.observe(viewportEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', measureStep);
    return () => window.removeEventListener('resize', measureStep);
  }, [measureStep]);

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

  const lockTimerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(lockTimerRef.current), []);

  const handleStep = (direction: 'prev' | 'next') => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setTappedId(null);
    setHoveredId(null);
    setInstantJump(false);
    setPosition((prev) => prev + (direction === 'next' ? 1 : -1));

    // After the slide (550ms) finishes, silently snap back into the middle copy
    // (visually identical) and unlock the controls.
    window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      setInstantJump(true);
      setPosition((prev) => ((prev % memberCount) + memberCount) % memberCount);
      isAnimatingRef.current = false;
    }, 650);
  };

  const handleToggleTap = (cardKey: string, pointerType: string) => {
    const isCoarseOrCompact =
      pointerType !== 'mouse' ||
      window.innerWidth < 1024 ||
      window.matchMedia('(hover: none)').matches;

    if (!isCoarseOrCompact) return;
    setTappedId((prev) => (prev === cardKey ? null : cardKey));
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
              onClick={() => handleStep('prev')}
              className="group h-[56px] w-[56px] rounded-full border border-transparent bg-[var(--kr-accent-cyan)] hover:bg-[#0f8fb8] active:scale-95 flex items-center justify-center cursor-pointer transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none"
              data-node-id="36:239"
            >
              <img
                src="/assets/icon-arrow-prev.svg"
                alt=""
                width={20}
                height={20}
                className="w-[20px] h-[20px] transition-transform duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none group-hover:-translate-x-[2px]"
              />
            </button>

            <button
              type="button"
              aria-label="Next team members"
              onClick={() => handleStep('next')}
              className="group h-[56px] w-[56px] rounded-full border border-transparent bg-[var(--kr-accent-cyan)] hover:bg-[#0f8fb8] active:scale-95 flex items-center justify-center cursor-pointer transition-all duration-[220ms] ease-kr-silk motion-reduce:transition-none"
              data-node-id="36:242"
            >
              <img
                src="/assets/icon-arrow-next.svg"
                alt=""
                width={20}
                height={20}
                className="w-[20px] h-[20px] transition-transform duration-[220ms] ease-kr-silk motion-reduce:transition-none motion-reduce:transform-none group-hover:translate-x-[2px]"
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
          if (deltaX <= -44) handleStep('next');
          if (deltaX >= 44) handleStep('prev');
        }}
      >
        <div
          className="py-[36px] -my-[36px] px-[20px] -mx-[20px] overflow-hidden"
          data-node-id="36:245"
        >
          <motion.div
            ref={trackRef}
            className="flex items-start gap-[20px] w-max will-change-transform"
            animate={{ x: -(memberCount + position) * step }}
            transition={
              instantJump
                ? { duration: 0 }
                : prefersReduced
                  ? { duration: 0.01 }
                  : { duration: 0.55, ease: ARCHITECTURAL_EASE }
            }            data-node-id="36:246"
          >
            {loopedMembers.map(({ member, index, copy, key }) => {
              const isEngaged =
                hoveredId === key || focusedId === key || tappedId === key;

              return (
                <motion.div
                  key={key}
                  aria-hidden={copy !== 1 ? true : undefined}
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
                    onMouseEnter={() => setHoveredId(key)}
                    onMouseLeave={() =>
                      setHoveredId((prev) => (prev === key ? null : prev))
                    }
                    onFocusCard={() => setFocusedId(key)}
                    onBlurCard={() =>
                      setFocusedId((prev) => (prev === key ? null : prev))
                    }
                    onToggleTap={(pointerType) =>
                      handleToggleTap(key, pointerType)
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
