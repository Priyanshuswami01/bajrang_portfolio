import { useEffect, useState } from 'react';
import { ArrowDownLeft } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

const LETTERS = 'PORTFOLIO'.split('');

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = Math.min(scrollY * 0.16, 120);
  const titleOpacity = Math.max(1 - scrollY / 700, 0.2);

  return (
    <section
      id="hero"
      className="relative h-screen min-h-[700px] max-h-[1080px] flex flex-col justify-between overflow-hidden pt-24 pb-8 sm:pb-12 px-6 sm:px-12"
    >
      {/* Ambient Emerald / Lime Glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] rounded-full bg-emerald-500/10 blur-[140px]" />

      {/* Top Subtle Resume Tagline Row */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#5C5C5C]">
        <span>{RESUME_PROFILE.tagline}</span>
        <span className="hidden sm:inline">{RESUME_PROFILE.topQuote}</span>
      </div>

      {/* Center Visual Stack: Giant Metallic PORTFOLIO + Foreground Portrait */}
      <div className="relative flex-1 flex items-center justify-center max-w-[1400px] w-full mx-auto">
        <div
          className="relative z-0 -translate-y-20 sm:translate-y-0"
          style={{
            transform: `translate3d(0, ${parallaxOffset}px, 0)`,
            opacity: titleOpacity,
          }}
        >
          <h1
            aria-label="PORTFOLIO"
            className="select-none font-display leading-none tracking-tight flex items-center justify-center whitespace-nowrap -translate-y-16 sm:translate-y-0"
            style={{
              fontSize: 'clamp(5.2rem, 19vw, 22rem)',
            }}
          >
            {LETTERS.map((letter, idx) => (
              <span
                key={`${letter}-${idx}`}
                className="portfolio-letter text-metallic inline-block transition-transform duration-300"
              >
                {letter}
              </span>
            ))}
          </h1>
        </div>

        {/* Foreground Portrait */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center items-end h-[70%] sm:h-[84%]">
          <div className="relative h-full max-w-[540px] w-full flex items-end justify-center">
            <img
              src="./images/bajrang-cutout.png"
              alt={`${RESUME_PROFILE.fullName} — ${RESUME_PROFILE.roleTitle}`}
              className="h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_0_45px_rgba(200,255,0,0.12)]"
              style={{
                maskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 72%, transparent 100%)',
              }}
            />
          </div>
        </div>

        {/* Bottom Blend Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 z-10 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 max-w-[1400px] w-full mx-auto flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#C8FF00]" />
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#9A9A9A]">
              BASED IN {RESUME_PROFILE.shortLocation.toUpperCase()}
            </span>
          </div>
          <div className="flex flex-wrap items-baseline gap-x-3">
            <span className="font-display text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-none">
              GRAPHIC
            </span>
            <span className="font-serif italic text-4xl sm:text-5xl md:text-6xl text-[#C8FF00] leading-none">
              designer
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#intro"
            aria-label="Scroll to Intro"
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            <ArrowDownLeft className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="h-10 px-6 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono uppercase tracking-widest text-white hover:border-[#C8FF00] hover:bg-[#C8FF00] hover:text-black transition-all"
          >
            CONTACT
          </a>
        </div>
      </div>
    </section>
  );
}
