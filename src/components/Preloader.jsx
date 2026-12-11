import { useEffect, useState } from 'react';
import { RESUME_PROFILE } from '../data/resumeData';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1100;

    let frameId;
    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setClosing(true);
        setTimeout(() => {
          onComplete?.();
        }, 380);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#050505] px-6 py-8 sm:px-12 sm:py-10 transition-opacity duration-500 ${
        closing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.25em]">
        <span className="text-white/80">{RESUME_PROFILE.fullName}</span>
        <span className="text-[#C8FF00]">PORTFOLIO © 2026</span>
      </div>

      <div className="flex flex-col items-center justify-center text-center">
        <div className="font-display text-7xl sm:text-9xl tracking-tight text-white">
          {RESUME_PROFILE.initials}
        </div>
        <div className="mt-2 font-serif text-3xl sm:text-4xl italic text-[#C8FF00]">
          {RESUME_PROFILE.roleTitle}
        </div>
      </div>

      <div className="w-full">
        <div className="h-[1px] w-full bg-white/10 overflow-hidden mb-4">
          <div
            className="h-full bg-[#C8FF00] transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex items-end justify-between">
          <span className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#5C5C5C]">
            INITIALIZING VISUAL ARCHITECTURE...
          </span>
          <span className="font-display text-4xl sm:text-5xl text-[#C8FF00] leading-none">
            {progress}%
          </span>
        </div>
      </div>
    </div>
  );
}
