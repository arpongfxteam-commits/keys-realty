import { useEffect, useState, type FormEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ARCHITECTURAL_EASE } from './motion';

interface AppraisalModalProps {
  mode: 'sale' | 'rental' | 'contact' | null;
  onClose: () => void;
}

export function AppraisalModal({ mode, onClose }: AppraisalModalProps) {
  const [appraisalType, setAppraisalType] = useState<'Sale appraisal' | 'Rental appraisal'>(
    mode === 'rental' ? 'Rental appraisal' : 'Sale appraisal',
  );
  const [address, setAddress] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (mode) {
      setAppraisalType(mode === 'rental' ? 'Rental appraisal' : 'Sale appraisal');
      setSubmitted(false);
      setAddress('');
      setName('');
      setPhone('');
    }
  }, [mode]);

  const isContact = mode === 'contact';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          key="appraisal-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReduced ? 0 : 0.25, ease: ARCHITECTURAL_EASE }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-[2px] p-4"
          role="dialog"
          aria-modal="true"
          aria-label={isContact ? 'Contact Keys Realty' : 'Request Free Appraisal'}
          onClick={onClose}
        >
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: prefersReduced ? 0 : 0.35, ease: ARCHITECTURAL_EASE }}
            className="w-full max-w-[520px] bg-white rounded-[24px] p-6 sm:p-8 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 h-9 w-9 rounded-full bg-[var(--kr-bg-surface)] hover:bg-[var(--kr-bg-input)] transition-colors text-[var(--kr-text-navy)] flex items-center justify-center cursor-pointer"
            >
              ×
            </button>

            <p className="font-medium text-[11px] tracking-[2.2px] text-[var(--kr-accent-cyan)]">
              {isContact ? 'KEYS REALTY MAIN BEACH' : 'FREE PROPERTY APPRAISAL'}
            </p>
            <h3 className="mt-2 font-semibold text-[26px] leading-[34px] text-[var(--kr-text-navy)]">
              {isContact ? 'Contact our Main Beach office' : 'What’s your property worth?'}
            </h3>
            <p className="mt-2 text-[14px] leading-[22px] text-[var(--kr-text-slate)]">
              3 / 13 Tedder Ave, Main Beach QLD 4217 · (07) 5591 1977 · info@keysrealty.com.au
            </p>

            {submitted ? (
              <div className="mt-6 p-5 rounded-[16px] bg-[var(--kr-bg-surface)]">
                <p className="font-medium text-[16px] text-[var(--kr-text-navy)]">
                  Request received — thank you, {name}.
                </p>
                <p className="mt-1 text-[14px] text-[var(--kr-text-slate)]">
                  Adam Keys or our Main Beach team will call you within 1 business day.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-5 py-2.5 rounded-full bg-[var(--kr-accent-cyan)] text-[13px] font-medium text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                {!isContact && (
                  <div className="grid grid-cols-2 gap-2">
                    {(['Sale appraisal', 'Rental appraisal'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAppraisalType(option)}
                        className={`py-2.5 px-3 rounded-xl text-[13px] font-medium border transition-colors cursor-pointer ${
                          appraisalType === option
                            ? 'bg-[var(--kr-accent-cyan)] text-white border-[var(--kr-accent-cyan)]'
                            : 'bg-white text-[var(--kr-text-navy)] border-[var(--kr-border-navy-12)]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder={isContact ? 'Property or enquiry topic' : 'Property address or building name'}
                  className="h-[48px] px-4 rounded-xl bg-[var(--kr-bg-input)] text-[14px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-80)] focus:outline-none"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name *"
                  className="h-[48px] px-4 rounded-xl bg-[var(--kr-bg-input)] text-[14px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-80)] focus:outline-none"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number *"
                  className="h-[48px] px-4 rounded-xl bg-[var(--kr-bg-input)] text-[14px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-80)] focus:outline-none"
                />

                <button
                  type="submit"
                  className="mt-1 h-[50px] rounded-full bg-[var(--kr-accent-cyan)] hover:bg-[#0f8eb6] transition-colors font-medium text-[15px] text-white cursor-pointer"
                >
                  {isContact ? 'Send Enquiry' : 'Request Free Appraisal'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
