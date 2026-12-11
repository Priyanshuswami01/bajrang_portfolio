import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

const FOOTER_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#intro' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
];

const SOCIAL_CARDS = [
  {
    label: 'WhatsApp',
    sub: RESUME_PROFILE.phoneDisplay,
    href: RESUME_PROFILE.whatsappUrl,
    external: true,
  },
  {
    label: 'Instagram',
    sub: '@rajawat__802',
    href: RESUME_PROFILE.instagramUrl,
    external: true,
  },
  {
    label: 'Phone',
    sub: RESUME_PROFILE.phoneRaw,
    href: `tel:+91${RESUME_PROFILE.phoneRaw}`,
    external: false,
  },
  {
    label: 'Email',
    sub: RESUME_PROFILE.email,
    href: `mailto:${RESUME_PROFILE.email}`,
    external: false,
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 pt-16 sm:pt-20 overflow-hidden bg-[#050505]">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12">
        {/* Top Row */}
        <div className="flex flex-wrap items-center justify-between gap-6 pb-12">
          <nav className="flex flex-wrap items-center gap-6 sm:gap-8">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-mono uppercase tracking-widest text-[#9A9A9A] hover:text-[#C8FF00] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full border border-white/20 hover:border-[#C8FF00] text-xs font-mono uppercase tracking-widest text-white hover:text-[#C8FF00] transition-colors cursor-pointer"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Middle Social Grid */}
        <div className="border-y border-white/10 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {SOCIAL_CARDS.map((card) => (
            <a
              key={card.label}
              href={card.href}
              target={card.external ? '_blank' : undefined}
              rel={card.external ? 'noreferrer' : undefined}
              className="group p-6 sm:p-8 flex items-center justify-between gap-3 hover:bg-white/[0.02] border-transparent hover:border-[#C8FF00] transition-colors"
            >
              <div className="min-w-0">
                <p className="font-display text-xl sm:text-2xl text-white group-hover:text-[#C8FF00] transition-colors">
                  {card.label}
                </p>
                <p className="text-[11px] font-mono text-[#5C5C5C] truncate mt-1">
                  {card.sub}
                </p>
              </div>
              <ArrowUpRight className="w-5 h-5 text-[#C8FF00] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>

        {/* Copyright Strip */}
        <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-[0.22em] text-[#5C5C5C]">
          <span>© 2026 {RESUME_PROFILE.fullName} • ALL RIGHTS RESERVED</span>
          <span>{RESUME_PROFILE.bottomQuote}</span>
        </div>
      </div>

      {/* Giant Bottom-Cropped Watermark */}
      <div className="relative pt-4 overflow-hidden select-none pointer-events-none">
        <div className="absolute inset-x-0 bottom-0 h-40 bg-emerald-500/10 blur-[140px]" />
        <div
          className="font-display text-center leading-[0.76] tracking-tight text-white/[0.06] whitespace-nowrap translate-y-[14%]"
          style={{ fontSize: 'clamp(4rem, 13.5vw, 15rem)' }}
        >
          {RESUME_PROFILE.shortWatermark}
        </div>
      </div>
    </footer>
  );
}
