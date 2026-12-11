import { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, RESUME_PROFILE } from '../data/resumeData';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="projects"
      className="reveal-section py-20 sm:py-28 px-6 sm:px-12 max-w-[1400px] mx-auto"
    >
      {/* Header */}
      <div className="border-b border-white/10 pb-14 sm:pb-20 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C8FF00] block mb-3">
            CREATIVE WORK &amp; CASE STUDIES
          </span>
          <h2
            className="font-display leading-[0.88] tracking-tight"
            style={{ fontSize: 'clamp(3.6rem, 9vw, 9rem)' }}
          >
            <span className="text-metallic">SELECTED </span>
            <span className="font-serif italic text-[#C8FF00] font-normal">work</span>
          </h2>
        </div>

        <div className="max-w-md space-y-5">
          <p className="text-sm sm:text-base text-[#9A9A9A] leading-relaxed">
            A curated collection of digital and print design work spanning social campaigns, brand
            identities, promotional posters, and AI-assisted creative workflows.{' '}
            <span className="text-white font-medium">{RESUME_PROFILE.bottomQuote}.</span>
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#C8FF00] hover:bg-[#A9D900] text-black text-xs font-mono font-bold uppercase tracking-widest shadow-lime-sm transition-all"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Alternating Zig-Zag Showcase Rows */}
      <div>
        {PROJECTS.map((project, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <article
              key={project.index}
              className="py-16 sm:py-24 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
            >
              {/* Text Block */}
              <div
                className={`lg:col-span-6 space-y-6 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-[#C8FF00]/10 border border-[#C8FF00]/25 text-xs font-mono font-semibold text-[#C8FF00]">
                    {project.index}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#5C5C5C]">
                    {project.category}
                  </span>
                </div>

                <h3 className="font-display text-3xl sm:text-5xl md:text-6xl uppercase tracking-tight text-white leading-[0.95]">
                  {project.title}
                </h3>

                <p className="text-sm sm:text-base text-[#9A9A9A] leading-[1.8]">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-xs font-mono text-[#9A9A9A]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#C8FF00] hover:bg-[#A9D900] text-black text-xs font-mono font-bold uppercase tracking-widest shadow-lime-sm transition-all cursor-pointer"
                  >
                    <span>View Scope</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/20 hover:border-[#C8FF00] text-white hover:text-[#C8FF00] text-xs font-mono uppercase tracking-widest transition-all"
                  >
                    <span>Request Similar</span>
                  </a>
                </div>
              </div>

              {/* Preview Card */}
              <div
                className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="relative w-full aspect-[16/10] rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 bg-[#0B0B0B] group block text-left cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C8FF00] text-black text-[11px] font-mono font-bold uppercase tracking-widest opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-lime-sm">
                    <span>EXPLORE</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Case Study Scope Modal */}
      {selectedProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0B0B0B] border border-white/15 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-72 bg-black">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  aria-label="Close modal"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/75 border border-white/20 text-white hover:border-[#C8FF00] hover:text-[#C8FF00] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-[#C8FF00]/10 border border-[#C8FF00]/30 text-xs font-mono text-[#C8FF00]">
                    {selectedProject.index}
                  </span>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#9A9A9A]">
                    {selectedProject.category}
                  </span>
                </div>

                <h4 className="font-display text-3xl sm:text-4xl text-white uppercase">
                  {selectedProject.title}
                </h4>

                <p className="text-sm text-[#9A9A9A] leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#C8FF00]">
                    KEY DELIVERABLES
                  </p>
                  {selectedProject.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                      <CheckCircle2 className="w-4 h-4 text-[#C8FF00] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap justify-between items-center gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] font-mono text-[#9A9A9A]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                  <a
                    href="#contact"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center gap-1.5 h-10 px-5 rounded-full bg-[#C8FF00] hover:bg-[#A9D900] text-black text-xs font-mono font-bold uppercase tracking-widest"
                  >
                    <span>Collaborate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
