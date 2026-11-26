import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { PropertyItem } from '../data/keysRealtyData';
import { ARCHITECTURAL_EASE } from './motion';

interface PropertyModalProps {
  property: PropertyItem | null;
  onClose: () => void;
  onRequestInspection: () => void;
}

export function PropertyModal({
  property,
  onClose,
  onRequestInspection,
}: PropertyModalProps) {
  const [enquired, setEnquired] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setEnquired(false);
  }, [property?.id]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setEnquired(true);
  };

  return (
    <AnimatePresence>
      {property && (
        <motion.div
          key={property.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.25, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label={property.title}
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: ARCHITECTURAL_EASE }}
            className="w-full max-w-[720px] bg-white rounded-[20px] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[260px] sm:h-[320px] w-full">
              <img
                src={property.image}
                alt={property.title}
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ backgroundImage: 'var(--kr-scrim-property)' }}
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close property details"
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-black/50 hover:bg-black/70 transition-colors text-white text-lg flex items-center justify-center cursor-pointer"
              >
                ×
              </button>
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="inline-block bg-[var(--kr-accent-cyan)] px-3 py-1 rounded-full text-[10px] font-semibold tracking-[1.4px] text-white mb-2">
                    {property.status}
                  </span>
                  <h3 className="font-medium text-[20px] tracking-[1.6px] text-white">
                    {property.title}
                  </h3>
                  <p className="text-[12px] tracking-[1.6px] text-white/80">{property.suburb}</p>
                </div>
                <p className="font-semibold text-[20px] text-white">{property.price}</p>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col gap-5">
              <p className="text-[15px] leading-[24px] text-[var(--kr-text-slate)]">
                {property.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {property.features.map((feat) => (
                  <span
                    key={feat}
                    className="px-3 py-1.5 rounded-full bg-[var(--kr-bg-surface)] text-[12px] font-medium text-[var(--kr-text-navy)]"
                  >
                    {feat}
                  </span>
                ))}
              </div>

              <div className="border-t border-[var(--kr-border-navy-10)] pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-[12px] uppercase tracking-[1.4px] text-[var(--kr-accent-cyan)] font-medium">
                    Listing Specialist
                  </p>
                  <p className="text-[15px] font-medium text-[var(--kr-text-navy)]">
                    {property.agentName} · {property.agentPhone}
                  </p>
                </div>

                {enquired ? (
                  <p className="text-[14px] font-medium text-[var(--kr-accent-cyan)]">
                    Inspection request sent — we’ll call within 1 business day.
                  </p>
                ) : (
                  <form onSubmit={handleSubmit} className="flex gap-3">
                    <button
                      type="button"
                      onClick={onRequestInspection}
                      className="px-5 py-3 rounded-full border border-[var(--kr-border-navy-12)] text-[13px] font-medium text-[var(--kr-text-navy)] hover:border-[var(--kr-border-navy-40)] transition-colors cursor-pointer"
                    >
                      Book Appraisal
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-full bg-[var(--kr-accent-cyan)] hover:bg-[#0f8eb6] transition-colors text-[13px] font-medium text-white cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
