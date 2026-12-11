import { MARQUEE_ROWS, RESUME_PROFILE } from '../data/resumeData';

export default function Marquee() {
  return (
    <section className="border-y border-white/[0.06] py-16 sm:py-20 overflow-hidden">
      {/* Top Label Row */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="w-2 h-2 rounded-full bg-[#C8FF00]" />
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-white">
            SKILLS, TOOLS &amp; DESIGN EXPERTISE
          </span>
        </div>
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#5C5C5C]">
          PHOTOSHOP • ILLUSTRATOR • CORELDRAW • AFTER EFFECTS • PREMIERE PRO • CANVA
        </span>
      </div>

      {/* Tool Pills Quick Strip */}
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 mb-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {RESUME_PROFILE.tools.map((tool) => (
          <div
            key={tool.name}
            className="rounded-2xl bg-white/[0.03] border border-white/[0.08] px-4 py-3.5 flex items-center gap-3 hover:border-[#C8FF00]/40 transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-[#C8FF00]/10 border border-[#C8FF00]/30 flex items-center justify-center font-display text-lg text-[#C8FF00] shrink-0">
              {tool.code}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{tool.name}</p>
              <p className="text-[10px] text-[#9A9A9A] truncate">{tool.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 4 Infinite Horizontal Ticker Rows */}
      <div className="space-y-4">
        {MARQUEE_ROWS.map((row, rowIndex) => {
          const doubled = [...row.items, ...row.items];
          return (
            <div key={rowIndex} className="group-marquee mask-marquee overflow-hidden w-full">
              <div
                className={`flex w-max items-center ${
                  row.direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
                }`}
                style={{ '--marquee-speed': row.speed }}
              >
                {doubled.map((item, idx) => (
                  <div key={`${item}-${idx}`} className="flex items-center">
                    <span className="px-4 sm:px-6 font-mono text-sm sm:text-base uppercase tracking-[0.25em] text-[#9A9A9A] hover:text-[#C8FF00] transition-colors whitespace-nowrap">
                      {item}
                    </span>
                    <span className="text-[#C8FF00]/40 font-mono text-sm">/</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
