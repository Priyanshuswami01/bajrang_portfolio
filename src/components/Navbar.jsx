import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#intro' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      if (currentY > 140 && currentY > lastY) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'
      } ${
        scrolled
          ? 'bg-[#050505]/80 backdrop-blur-md border-b border-white/[0.08] py-4'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 flex items-center justify-between">
        <a
          href="#hero"
          className="flex items-center gap-2.5 group"
          onClick={() => setMobileOpen(false)}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#C8FF00] animate-pulse shadow-lime-sm" />
          <span className="font-display text-lg sm:text-xl tracking-wide text-white group-hover:text-[#C8FF00] transition-colors">
            {RESUME_PROFILE.fullName}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-mono uppercase tracking-widest text-[#9A9A9A] hover:text-[#C8FF00] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 h-[40px] px-5 rounded-full border border-white/20 text-xs font-mono uppercase tracking-widest text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-all"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            aria-label="Toggle Navigation Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:border-[#C8FF00] hover:text-[#C8FF00] transition-colors"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#050505]/95 backdrop-blur-xl border-t border-white/10 px-6 py-6 animate-fadeIn">
          <div className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-mono uppercase tracking-widest text-[#9A9A9A] hover:text-[#C8FF00] py-2 border-b border-white/[0.06]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#C8FF00] text-black text-xs font-mono font-bold uppercase tracking-widest"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
