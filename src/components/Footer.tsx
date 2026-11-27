import { useState, type FormEvent } from 'react';
import { FOOTER_COLUMNS, type HeroTab } from '../data/keysRealtyData';
import { ArchitecturalReveal, LineMaskReveal, MagneticButton } from './motion';

interface FooterProps {
  onSelectTab: (tab: HeroTab) => void;
  onOpenAppraisal: (mode: 'sale' | 'rental' | 'contact') => void;
}

export function Footer({ onSelectTab, onOpenAppraisal }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleFooterAction = (
    label: string,
    action?: 'appraisal' | 'contact' | 'properties',
    href?: string,
  ) => {
    if (action === 'appraisal') {
      onOpenAppraisal('sale');
      return;
    }
    if (action === 'contact') {
      onOpenAppraisal('contact');
      return;
    }
    if (action === 'properties') {
      const tab: HeroTab =
        label === 'Rent' ? 'RENTALS' : label === 'Sold' ? 'SOLD' : 'SALES';
      onSelectTab(tab);
    }
    if (href && href.startsWith('#')) {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="footer"
      className="w-full pt-16 lg:pt-[108px] pb-10 lg:pb-[48px] px-4 sm:px-8 lg:px-[56px] flex flex-col items-center gap-12 lg:gap-[72px]"
      style={{ backgroundImage: 'var(--kr-footer-backdrop)' }}
      data-node-id="47:245"
    >
      {/* Top CTA */}
      <div className="flex flex-col items-center gap-[20px] max-w-[780px]" data-node-id="47:246">
        <LineMaskReveal duration={0.8}>
          <h2
            className="font-semibold text-[32px] sm:text-[44px] lg:text-[54px] leading-[1.18] lg:leading-[64px] tracking-[-1.08px] text-[var(--kr-text-navy-deep)] text-center"
            data-node-id="47:247"
          >
            Ready to Make Your
            <br />
            Next Gold Coast Move?
          </h2>
        </LineMaskReveal>

        <ArchitecturalReveal delay={0.1}>
          <p
            className="font-normal text-[16px] lg:text-[17px] leading-[26px] lg:leading-[28px] text-[var(--kr-text-slate)] text-center max-w-[620px]"
            data-node-id="47:248"
          >
            Local Main Beach expertise for sales, rentals, and appraisals —
            <br className="hidden sm:inline" /> clear strategy and personal care from start to
            settlement.
          </p>
        </ArchitecturalReveal>

        <div className="h-[8px] shrink-0" />

        <ArchitecturalReveal delay={0.18}>
          <div
            className="flex flex-wrap items-center justify-center gap-[14px]"
            data-node-id="47:250"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => onOpenAppraisal('sale')}
                className="bg-[var(--kr-accent-cyan)] hover:bg-[#0f8eb6] transition-colors duration-[260ms] ease-kr-silk px-[28px] py-[14px] rounded-full shadow-kr-cta-primary font-medium text-[15px] leading-[22px] text-white whitespace-nowrap cursor-pointer"
              >
                Request Appraisal
              </button>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => onOpenAppraisal('contact')}
                className="bg-white border border-[var(--kr-border-navy-10)] hover:border-[var(--kr-border-navy-40)] transition-colors duration-[260ms] ease-kr-silk px-[28px] py-[14px] rounded-full shadow-kr-cta-secondary font-medium text-[15px] leading-[22px] text-[var(--kr-text-navy)] whitespace-nowrap cursor-pointer"
              >
                Contact Us
              </button>
            </MagneticButton>
          </div>
        </ArchitecturalReveal>
      </div>

      {/* Rounded White Footer Card */}
      <ArchitecturalReveal className="w-full max-w-[1808px]">
        <div
          className="w-full bg-[var(--kr-bg-footer-card)] border border-[var(--kr-border-white-90)] rounded-[24px] lg:rounded-[32px] shadow-kr-footer px-6 py-10 sm:px-10 lg:pt-[56px] lg:pb-[38px] lg:px-[40px] xl:px-[56px] 2xl:px-[64px] flex flex-col items-start gap-10 lg:gap-[44px]"
          data-node-id="47:255"
        >
          {/* Brand Logo Row */}
          <div className="w-full flex items-center" data-node-id="47:256">
            <a href="#top" className="h-[46px] w-[190px] block shrink-0" data-node-id="47:257">
              <img
                src="/assets/logo-keys-realty.png"
                alt="Keys Realty Gold Coast"
                className="h-full w-full object-contain object-left"
              />
            </a>
          </div>

          {/* Main Row */}
          <div
            className="w-full flex flex-col xl:flex-row items-start justify-between gap-12 xl:gap-[32px] 2xl:gap-[64px]"
            data-node-id="47:258"
          >
            {/* Left Subscribe Column */}
            <div
              className="w-full max-w-[412px] xl:w-[300px] 2xl:w-[412px] shrink-0 flex flex-col gap-[18px]"
              data-node-id="47:259"
            >
              <p className="font-medium text-[15px] leading-[24px] text-[var(--kr-text-navy)]">
                Sign up to receive Main Beach market updates.
              </p>

              <form
                onSubmit={handleSubmit}
                className="w-full h-[60px] bg-white border border-[var(--kr-border-navy-10)] focus-within:border-[var(--kr-accent-cyan)]/50 transition-colors duration-[240ms] rounded-full shadow-kr-pill-input pl-[24px] pr-[6px] py-[6px] flex items-center justify-between gap-3"
                data-node-id="47:261"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email"
                  aria-label="Footer email address"
                  className="flex-1 min-w-0 bg-transparent font-normal text-[14px] leading-[20px] text-[var(--kr-text-navy)] placeholder:text-[var(--kr-text-slate-85)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[var(--kr-bg-navy-deep)] hover:bg-[var(--kr-bg-navy)] transition-colors duration-[240ms] ease-kr-silk px-[26px] py-[13px] rounded-full font-medium text-[14px] leading-[20px] text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {subscribed ? 'Sent' : 'Submit'}
                </button>
              </form>

              <p className="font-normal text-[13px] leading-[20px] text-[var(--kr-text-slate)]">
                {subscribed
                  ? 'Thank you — Main Beach market updates will be sent to your inbox.'
                  : 'By subscribing you agree to our Privacy Policy and provide consent to receive updates from Keys Realty.'}
              </p>
            </div>

            {/* Right 5 Columns */}
            <div
              className="w-full xl:flex-1 min-w-0 flex flex-wrap lg:flex-nowrap items-start justify-between gap-x-5 gap-y-8 xl:gap-x-6 2xl:gap-[64px]"
              data-node-id="47:266"
            >
              {FOOTER_COLUMNS.map((col) => (
                <div key={col.title} className="w-auto shrink-0 flex flex-col items-start gap-[14px]">
                  <p className="font-normal text-[14px] leading-[20px] text-[var(--kr-text-slate-85)] whitespace-nowrap">
                    {col.title}
                  </p>
                  <div className="flex flex-col items-start gap-[12px]">
                    {col.links.map((item) =>
                      item.href.startsWith('tel:') || item.href.startsWith('mailto:') ? (
                        <a
                          key={item.label}
                          href={item.href}
                          className="font-normal text-[14px] leading-[22px] text-[var(--kr-text-navy)] hover:text-[var(--kr-accent-cyan)] transition-colors duration-[220ms] whitespace-nowrap"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => handleFooterAction(item.label, item.action, item.href)}
                          className="font-normal text-[14px] leading-[22px] text-[var(--kr-text-navy)] hover:text-[var(--kr-accent-cyan)] transition-colors duration-[220ms] text-left whitespace-nowrap cursor-pointer"
                        >
                          {item.label}
                        </button>
                      ),
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Divider & Copyright */}
          <div className="w-full flex flex-col items-center gap-[28px]" data-node-id="47:322">
            <div className="w-full h-px bg-[var(--kr-border-navy-10)]" data-node-id="47:323" />
            <p
              className="font-normal text-[13px] leading-[20px] text-[var(--kr-text-slate)] text-center"
              data-node-id="47:324"
            >
              Unofficial concept homepage by Zenlyx. Not the Keys Realty live website.
              Logos and photography belong to Keys Realty.
            </p>
          </div>
        </div>
      </ArchitecturalReveal>
    </footer>
  );
}
