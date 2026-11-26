import { useState, type FormEvent } from 'react';
import { ArchitecturalReveal } from './motion';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setEmail('');
  };

  return (
    <section
      id="newsletter"
      className="w-full bg-[var(--kr-bg-surface)] py-16 lg:py-[140px] px-6 md:px-10"
      data-node-id="42:241"
    >
      <ArchitecturalReveal className="mx-auto w-full max-w-[1000px] xl:max-w-[1060px] 2xl:max-w-[1283.774px]">
        <div
          className="group w-full bg-white rounded-[24px] lg:rounded-[27.509px] shadow-kr-newsletter overflow-hidden flex flex-col lg:flex-row lg:h-[440px] 2xl:h-[504.34px]"
          data-node-id="44:242"
        >
          {/* Left Content */}
          <div
            className="flex-1 min-w-0 flex flex-col items-start justify-center px-6 py-10 sm:px-12 lg:py-0 lg:pl-[56px] lg:pr-[44px] 2xl:pl-[82.528px] 2xl:pr-[64.189px]"
            data-node-id="44:243"
          >
            <p
              className="font-medium text-[12.608px] leading-normal tracking-[2.5217px] text-[var(--kr-accent-cyan)]"
              data-node-id="44:244"
            >
              KEYS REALTY NEWS
            </p>

            <div className="h-[18.34px] shrink-0" />

            <h2
              className="font-semibold text-[32px] sm:text-[40px] lg:text-[45.849px] leading-[1.18] lg:leading-[55.019px] tracking-[-0.4585px] text-[var(--kr-text-navy)]"
              data-node-id="44:246"
            >
              Subscribe to our
              <br />
              newsletter
            </h2>

            <div className="h-[18.34px] shrink-0" />

            <p
              className="font-normal text-[16px] lg:text-[17.193px] leading-[26px] lg:leading-[28.656px] text-[var(--kr-text-slate)] max-w-[504.34px]"
              data-node-id="44:248"
            >
              New listings, recent sales and Gold Coast market updates from the Keys Realty team,
              delivered straight to your inbox.
            </p>

            <div className="h-7 lg:h-[36.679px] shrink-0" />

            <form
              onSubmit={handleSubmit}
              className="w-full max-w-[550.189px] bg-[var(--kr-bg-input)] rounded-[16.047px] min-h-[68.774px] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-[13.755px] p-2 sm:pl-[22.925px] sm:pr-[6.877px] sm:py-0 border border-transparent focus-within:border-[var(--kr-accent-cyan)]/40 transition-colors duration-[240ms] ease-kr-silk"
              data-node-id="44:250"
              noValidate
            >
              <div className="flex flex-1 min-w-0 items-center gap-[13.755px] pl-3 sm:pl-0 h-[48px] sm:h-auto">
                <img
                  src="/assets/icon-mail-slate.svg"
                  alt=""
                  width={23}
                  height={23}
                  className="w-[22.925px] h-[22.925px] shrink-0"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Enter your email address"
                  aria-label="Enter your email address"
                  className="w-full bg-transparent font-normal text-[15px] lg:text-[17.193px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-80)] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="h-[52px] sm:h-[55.019px] sm:w-[136px] 2xl:w-[151.302px] shrink-0 bg-[var(--kr-accent-cyan)] hover:bg-[#0f8eb6] transition-colors duration-[260ms] ease-kr-silk rounded-[11.462px] flex items-center justify-center font-medium text-[15px] 2xl:text-[16.047px] text-white cursor-pointer"
                data-node-id="44:255"
              >
                Subscribe
              </button>
            </form>

            <div className="h-[16.047px] shrink-0" />

            {status === 'error' ? (
              <p className="text-[13.755px] text-red-600">
                Please enter a valid email address to subscribe.
              </p>
            ) : status === 'success' ? (
              <p className="text-[13.755px] font-medium text-[var(--kr-accent-cyan)]">
                Thank you — you’re subscribed to Keys Realty News.
              </p>
            ) : (
              <p
                className="font-normal text-[13.755px] leading-normal text-[var(--kr-text-slate-85)]"
                data-node-id="44:258"
              >
                *Unsubscribe anytime. We don’t send spam.
              </p>
            )}
          </div>

          {/* Right Photo */}
          <div
            className="relative w-full h-[260px] sm:h-[340px] lg:w-[440px] 2xl:w-[573.113px] lg:h-full shrink-0 overflow-hidden"
            data-node-id="44:259"
          >
            <img
              src="/assets/prop-11-3554-main-beach.png"
              alt="Ocean balcony and palms at Main Beach, Gold Coast"
              className="h-full w-full object-cover transition-transform duration-[700ms] ease-kr-arch group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        </div>
      </ArchitecturalReveal>
    </section>
  );
}
