import React, { useState } from 'react';
import { Copy, Check, Download, Send } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface FooterContactProps {
  onToast: (message: string) => void;
  onCopyEmail: () => void;
}

export const FooterContact: React.FC<FooterContactProps> = ({ onToast, onCopyEmail }) => {
  const { profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onToast('Please fill in all fields before sending.');
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n---\nFrom: ${formData.name} (${formData.email})`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    onToast(`Opening your mail app to send to ${profile.email}...`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <footer id="contact" className="pt-8 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#1E1B4B] p-5 sm:p-8 lg:p-12 text-white shadow-xl">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left: Headline & One-Click Recruiter Actions */}
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold text-indigo-200">
                DIRECT RECRUITER CONTACT
              </span>

              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl leading-snug">
                Let’s build reliable software together.
              </h2>

              <p className="text-sm sm:text-base text-indigo-200/90 leading-relaxed">
                Available for Technical Lead, Senior .NET Engineer, and AI-Augmented Engineering roles (Bengaluru / Hybrid / Remote).
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect on LinkedIn"
                  title="Connect on LinkedIn"
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#1E1B4B] hover:bg-indigo-50 transition-colors"
                >
                  <svg className="h-5 w-5 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                  <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    Connect on LinkedIn
                  </span>
                </a>

                <a
                  href={profile.resumeUrl}
                  download="Amitabh_Baidehi_Resume.pdf"
                  aria-label="Download Resume"
                  title="Download Resume"
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316] text-white hover:bg-orange-600 transition-colors"
                >
                  <Download className="h-5 w-5" />
                  <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    Download Resume
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label="Copy Email"
                  title="Copy Email"
                  className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-5 w-5 text-emerald-400" /> : <Copy className="h-5 w-5" />}
                  <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                    {copied ? 'Copied!' : 'Copy Email'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right: Quick-Message Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-6 rounded-2xl border border-white/10 bg-white/5 p-6 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-indigo-200/60 focus:border-indigo-400 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="Your Email"
                  aria-label="Your Email"
                  className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-indigo-200/60 focus:border-indigo-400 focus:outline-none"
                />
              </div>

              <textarea
                rows={3}
                required
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Quick message about a role, architecture challenge, or collaboration..."
                aria-label="Quick message"
                className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-indigo-200/60 focus:border-indigo-400 focus:outline-none resize-none"
              />

              <button
                type="submit"
                aria-label="Send Quick Message"
                title="Send Quick Message"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F97316] text-white hover:bg-orange-600 transition-colors cursor-pointer"
              >
                <Send className="h-5 w-5" />
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100">
                  Send Quick Message
                </span>
              </button>
            </form>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs text-indigo-200/75">
            <p>© {new Date().getFullYear()} {profile.name} • Bengaluru, India</p>
            <p>Enterprise .NET Architecture &amp; AI-Augmented Engineering</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
