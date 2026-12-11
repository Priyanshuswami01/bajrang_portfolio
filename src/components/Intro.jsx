import { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Briefcase,
  Sparkles,
  Star,
} from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

export default function Intro() {
  const [expanded, setExpanded] = useState(true);

  return (
    <section
      id="intro"
      className="reveal-section relative py-20 sm:py-28 px-6 sm:px-12 max-w-[1400px] mx-auto"
    >
      {/* Right-Aligned Metallic INTRO Header */}
      <div className="flex flex-col items-end text-right mb-10 sm:mb-14">
        <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C8FF00] mb-2">
          ABOUT ME &amp; EXPERIENCE
        </span>
        <h2
          className="font-display leading-[0.85] tracking-tight text-metallic select-none"
          style={{ fontSize: 'clamp(5rem, 13vw, 13rem)' }}
        >
          INTRO
        </h2>
      </div>

      {/* 12-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Portrait Card */}
        <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col gap-5">
          <div className="relative flex-1 min-h-[420px] sm:min-h-[500px] rounded-3xl overflow-hidden border border-white/10 bg-[#0B0B0B] group">
            <img
              src="./images/bajrang-portrait.jpg"
              alt={RESUME_PROFILE.fullName}
              className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/20 to-transparent" />

            {/* Floating Bottom Glass Badge */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-6 bg-black/75 backdrop-blur-md border border-white/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#C8FF00]">
                  {RESUME_PROFILE.education.degree} • {RESUME_PROFILE.education.period}
                </p>
                <p className="font-display text-lg sm:text-xl tracking-wide text-white mt-0.5">
                  {RESUME_PROFILE.education.institution.toUpperCase()}
                </p>
                <p className="text-xs text-[#9A9A9A] mt-0.5">
                  {RESUME_PROFILE.education.location}
                </p>
              </div>
              <div className="w-11 h-11 rounded-full bg-[#C8FF00]/10 border border-[#C8FF00]/30 flex items-center justify-center text-[#C8FF00] shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>
          </div>

          {/* Resume Quote Strip */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/[0.08] p-5 flex items-center justify-between gap-4">
            <p className="font-serif italic text-xl sm:text-2xl text-white/90 leading-snug">
              &ldquo;{RESUME_PROFILE.sideQuote}&rdquo;
            </p>
            <div className="hidden sm:flex flex-col text-right text-[10px] font-mono uppercase tracking-[0.2em] text-[#C8FF00] shrink-0">
              {RESUME_PROFILE.mantra.map((word) => (
                <span key={word}>{word}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Biography & Resume Glass Card */}
        <div className="lg:col-span-7 order-1 lg:order-2 rounded-[24px] bg-white/[0.04] backdrop-blur-[24px] border border-white/[0.08] p-7 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between">
          <div>
            {/* Card Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#9A9A9A]">
                BIOGRAPHY &amp; RESUME OVERVIEW
              </span>
              <span className="px-3.5 py-1 rounded-full bg-[#C8FF00]/10 border border-[#C8FF00]/30 text-[11px] font-mono uppercase tracking-widest text-[#C8FF00]">
                {RESUME_PROFILE.location.toUpperCase()}
              </span>
            </div>

            {/* Bio Paragraphs */}
            <div className="space-y-4 text-sm sm:text-base text-[#9A9A9A] leading-[1.8]">
              <p>
                Creative and detail-oriented{' '}
                <strong className="text-white font-semibold">Graphic Designer</strong> with
                hands-on experience in creating impactful visual content for{' '}
                <strong className="text-white font-semibold">digital and print media</strong>.
              </p>
              <p>
                Skilled in crafting engaging designs for{' '}
                <strong className="text-white font-semibold">
                  social media, branding, promotional campaigns, and marketing materials
                </strong>
                . Proficient in{' '}
                <span className="text-[#C8FF00] font-medium">
                  Adobe Photoshop, Illustrator, CorelDRAW, After Effects, and Canva
                </span>
                .
              </p>
              <p>
                Passionate about{' '}
                <strong className="text-white font-semibold">visual storytelling</strong> and
                always focused on delivering designs that communicate ideas effectively and leave a
                lasting impression.
              </p>
            </div>

            {/* 4 Core Traits */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {RESUME_PROFILE.coreTraits.map((trait) => (
                <div
                  key={trait.title}
                  className="rounded-xl bg-black/40 border border-white/[0.06] p-3"
                >
                  <p className="text-xs font-semibold text-white">{trait.title}</p>
                  <p className="text-[11px] text-[#9A9A9A] mt-0.5">{trait.subtitle}</p>
                </div>
              ))}
            </div>

            {/* Expandable Internship, Education & Key Strengths Drawer */}
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="w-full flex items-center justify-between px-5 py-3.5 rounded-xl bg-black/40 border border-white/10 hover:border-[#C8FF00]/50 text-xs font-mono uppercase tracking-widest text-white transition-all"
              >
                <span>
                  {expanded
                    ? 'Hide Internship, Education & Key Strengths'
                    : 'View Internship, Education & Key Strengths'}
                </span>
                {expanded ? (
                  <ChevronUp className="w-4 h-4 text-[#C8FF00]" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-[#C8FF00]" />
                )}
              </button>

              {expanded && (
                <div className="mt-4 space-y-4 animate-fadeIn">
                  {/* Internship */}
                  <div className="rounded-xl bg-black/40 border border-white/[0.06] p-5">
                    <div className="flex items-center gap-2 text-[#C8FF00] text-xs font-mono uppercase tracking-widest mb-3">
                      <Briefcase className="w-4 h-4" />
                      <span>Internship Experience</span>
                    </div>
                    <h4 className="font-display text-xl tracking-wide text-white">
                      {RESUME_PROFILE.internship.company.toUpperCase()}
                    </h4>
                    <p className="text-xs font-mono text-[#9A9A9A] uppercase tracking-wider mt-0.5 mb-3">
                      {RESUME_PROFILE.internship.role}
                      {RESUME_PROFILE.internship.duration
                        ? ` | ${RESUME_PROFILE.internship.duration}`
                        : ''}
                    </p>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#9A9A9A]">
                      {RESUME_PROFILE.internship.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#C8FF00] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Education + Key Strengths */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="rounded-xl bg-black/40 border border-white/[0.06] p-5">
                      <div className="flex items-center gap-2 text-[#C8FF00] text-xs font-mono uppercase tracking-widest mb-2.5">
                        <GraduationCap className="w-4 h-4" />
                        <span>Education</span>
                      </div>
                      <h4 className="font-display text-lg text-white">
                        {RESUME_PROFILE.education.institution.toUpperCase()}
                      </h4>
                      <p className="text-xs text-[#9A9A9A] mt-1">
                        {RESUME_PROFILE.education.degree} • {RESUME_PROFILE.education.period}
                      </p>
                      <p className="text-xs text-[#5C5C5C] mt-0.5">
                        {RESUME_PROFILE.education.location}
                      </p>
                    </div>

                    <div className="rounded-xl bg-black/40 border border-white/[0.06] p-5">
                      <div className="flex items-center gap-2 text-[#C8FF00] text-xs font-mono uppercase tracking-widest mb-2.5">
                        <Star className="w-4 h-4" />
                        <span>Key Strengths</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {RESUME_PROFILE.keyStrengths.map((strength) => (
                          <span
                            key={strength}
                            className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-[#9A9A9A]"
                          >
                            {strength}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 4-Column Metric Row + CTAs */}
          <div className="mt-8 pt-7 border-t border-white/10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 mb-7">
              {RESUME_PROFILE.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="font-display text-4xl sm:text-5xl text-white leading-none">
                    {metric.value}
                  </div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A9A9A] mt-1.5">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#C8FF00] hover:bg-[#A9D900] text-black text-xs font-mono font-bold uppercase tracking-widest shadow-lime-sm transition-all"
              >
                <span>Explore Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full border border-white/20 hover:border-[#C8FF00] text-white hover:text-[#C8FF00] text-xs font-mono uppercase tracking-widest transition-all"
              >
                <span>Hire Me</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
