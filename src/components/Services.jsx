import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/resumeData';

export default function Services() {
  const [activeId, setActiveId] = useState('02');

  return (
    <section
      id="services"
      className="reveal-section py-20 sm:py-28 px-6 sm:px-12 max-w-[1400px] mx-auto"
    >
      {/* Right-Aligned Header */}
      <div className="flex flex-col items-end text-right mb-14 sm:mb-16">
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C8FF00] mb-3">
          CAPABILITIES &amp; DESIGN EXPERTISE
        </span>
        <h2
          className="font-display leading-[0.88] tracking-tight select-none"
          style={{ fontSize: 'clamp(4.2rem, 11vw, 11rem)' }}
        >
          <span className="block text-metallic">WHAT I</span>
          <span className="block text-metallic-dim">CAN DO</span>
        </h2>
      </div>

      {/* Interactive Accordion Rows */}
      <div className="border-t border-white/10">
        {SERVICES.map((service) => {
          const isActive = activeId === service.id;
          return (
            <div
              key={service.id}
              onClick={() => setActiveId(isActive ? null : service.id)}
              className={`border-b border-white/10 transition-colors duration-300 cursor-pointer ${
                isActive ? 'bg-[#C8FF00] text-black' : 'bg-transparent text-white hover:bg-white/[0.02]'
              }`}
            >
              <div className="px-4 sm:px-8 py-6 sm:py-8 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-5 sm:gap-10 min-w-0">
                  <span
                    className={`font-mono text-xs sm:text-sm tracking-widest shrink-0 ${
                      isActive ? 'text-black/70 font-bold' : 'text-[#5C5C5C]'
                    }`}
                  >
                    {service.id}
                  </span>
                  <h3 className="font-display text-2xl sm:text-4xl md:text-5xl tracking-tight uppercase truncate">
                    {service.title}
                  </h3>
                </div>

                <div
                  className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isActive
                      ? 'bg-black border-black text-[#C8FF00] scale-110'
                      : 'border-white/10 text-[#C8FF00]'
                  }`}
                >
                  {isActive ? (
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}
                </div>
              </div>

              {/* Expandable Drawer */}
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 sm:px-8 pb-7 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                    <div className="lg:col-span-6 lg:pl-14 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-black/10 border border-black/15 text-xs font-mono font-medium text-black"
                        >
                          <span className="w-1.5 h-1.5 bg-black rounded-xs" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="lg:col-span-6 text-sm sm:text-base text-black/80 leading-relaxed font-medium">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
