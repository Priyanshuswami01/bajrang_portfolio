import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESUME_PROFILE } from '../data/resumeData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    window.location.href = `mailto:${RESUME_PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section
      id="contact"
      className="reveal-section relative py-20 sm:py-28 px-6 sm:px-12 overflow-hidden"
    >
      {/* Subtle Radial Dot Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] opacity-40" />

      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-14 sm:mb-16">
          <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C8FF00] block mb-3">
            CONTACT &amp; INQUIRIES
          </span>
          <h2
            className="font-display leading-[0.88] tracking-tight text-metallic"
            style={{ fontSize: 'clamp(4rem, 10vw, 10rem)' }}
          >
            GET IN TOUCH
          </h2>
        </div>

        {/* 12-Col Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Minimalist Bottom-Border Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A9A9A] mb-2"
                >
                  YOUR NAME *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full bg-transparent border-b border-white/15 focus:border-[#C8FF00] outline-none py-3 text-white placeholder-[#444] transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A9A9A] mb-2"
                >
                  EMAIL ADDRESS *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-transparent border-b border-white/15 focus:border-[#C8FF00] outline-none py-3 text-white placeholder-[#444] transition-colors"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#9A9A9A] mb-2"
              >
                YOUR MESSAGE *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your branding, social media, poster, or motion design project..."
                className="w-full bg-transparent border-b border-white/15 focus:border-[#C8FF00] outline-none py-3 text-white placeholder-[#444] resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex items-center gap-2 h-12 px-8 rounded-full bg-white hover:bg-[#C8FF00] text-black text-xs font-mono font-bold uppercase tracking-widest transition-all cursor-pointer"
              >
                <span>Send Message</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              {submitted && (
                <span className="text-xs font-mono text-[#C8FF00] animate-fadeIn">
                  Email composer opened for {RESUME_PROFILE.email}
                </span>
              )}
            </div>
          </form>

          {/* Right: Direct Communication Glass Card */}
          <div className="lg:col-span-5 rounded-3xl bg-white/[0.03] border border-white/[0.08] p-8 sm:p-10 backdrop-blur-md space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C8FF00] block">
              DIRECT COMMUNICATION
            </span>

            <h3 className="font-display text-3xl sm:text-4xl text-white uppercase leading-tight">
              {RESUME_PROFILE.topQuote}
            </h3>

            <div className="space-y-4 pt-2 text-sm text-[#9A9A9A]">
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#C8FF00] shrink-0" />
                <span>{RESUME_PROFILE.location} (IST)</span>
              </div>

              <a
                href={`tel:+91${RESUME_PROFILE.phoneRaw}`}
                className="flex items-center gap-3 text-white hover:text-[#C8FF00] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#C8FF00] shrink-0" />
                <span className="font-mono">{RESUME_PROFILE.phoneDisplay}</span>
              </a>

              <a
                href={`mailto:${RESUME_PROFILE.email}`}
                className="flex items-center gap-3 text-white hover:text-[#C8FF00] transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-[#C8FF00] shrink-0" />
                <span className="font-mono text-xs sm:text-sm">{RESUME_PROFILE.email}</span>
              </a>
            </div>

            <a
              href={RESUME_PROFILE.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#C8FF00] hover:bg-[#A9D900] text-black text-xs font-mono font-bold uppercase tracking-widest shadow-lime-sm transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Bottom Primary Inbox Strip */}
        <div className="mt-16 sm:mt-24 pt-12 border-t border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#5C5C5C] block mb-3">
              CLICK TO COPY PRIMARY INBOX
            </span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex items-center gap-3 sm:gap-4 text-left cursor-pointer max-w-full"
            >
              <span
                className="font-display text-white group-hover:text-[#C8FF00] transition-colors uppercase break-all leading-none"
                style={{ fontSize: 'clamp(1.6rem, 4.4vw, 4.2rem)' }}
              >
                {RESUME_PROFILE.email.toUpperCase()}
              </span>
              <span className="w-10 h-10 rounded-full border border-white/15 group-hover:border-[#C8FF00] flex items-center justify-center text-[#C8FF00] shrink-0 transition-colors">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </span>
            </button>
            {copied && (
              <p className="text-xs font-mono text-[#C8FF00] mt-2 animate-fadeIn">
                Copied to clipboard!
              </p>
            )}
          </div>

          <a
            href={`mailto:${RESUME_PROFILE.email}`}
            className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-white hover:bg-[#C8FF00] text-black text-xs font-mono font-bold uppercase tracking-widest transition-all shrink-0 self-start lg:self-end"
          >
            <span>Compose Email</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
