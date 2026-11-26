import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)'],
      },
      colors: {
        kr: {
          white: 'var(--kr-bg-white)',
          surface: 'var(--kr-bg-surface)',
          navyDeep: 'var(--kr-bg-navy-deep)',
          navy: 'var(--kr-bg-navy)',
          selectTint: 'var(--kr-bg-select-tint)',
          input: 'var(--kr-bg-input)',
          placeholder: 'var(--kr-bg-placeholder)',
          cyan: 'var(--kr-accent-cyan)',
          cyanMuted: 'var(--kr-accent-cyan-muted)',
          slate: 'var(--kr-text-slate)',
          slateDark: 'var(--kr-text-slate-dark)',
        },
      },
      borderRadius: {
        'kr-property': 'var(--kr-radius-property)',
        'kr-team': 'var(--kr-radius-team)',
        'kr-newsletter': 'var(--kr-radius-newsletter)',
        'kr-newsletter-input': 'var(--kr-radius-newsletter-input)',
        'kr-newsletter-btn': 'var(--kr-radius-newsletter-btn)',
        'kr-footer': 'var(--kr-radius-footer)',
        'kr-pill': 'var(--kr-radius-pill)',
      },
      boxShadow: {
        'kr-property': 'var(--kr-shadow-property)',
        'kr-newsletter': 'var(--kr-shadow-newsletter)',
        'kr-footer': 'var(--kr-shadow-footer)',
        'kr-cta-primary': 'var(--kr-shadow-cta-primary)',
        'kr-cta-secondary': 'var(--kr-shadow-cta-secondary)',
        'kr-pill-input': 'var(--kr-shadow-pill-input)',
      },
      transitionTimingFunction: {
        'kr-arch': 'var(--ease-architectural)',
        'kr-silk': 'var(--ease-silk)',
      },
    },
  },
  plugins: [],
}

export default config
