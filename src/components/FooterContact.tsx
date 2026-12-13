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
    onToast(`Thanks ${formData.name}! Your message has been queued.`);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <footer id="contact" className="pt-8 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-[#1E1B4B] p-8 sm:p-12 text-white shadow-xl">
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
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#1E1B4B] hover:bg-indigo-50 transition-colors"
                >
                  Connect on LinkedIn
                </a>

                <a
                  href={profile.resumeUrl}
                  download="Amitabh_Baidehi_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-4 py-2.5 text-xs font-bold text-white hover:bg-orange-600 transition-colors"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download Resume
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Email Copied!' : 'Copy Email'}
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
                className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-bold text-white hover:bg-orange-600 transition-colors cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Send Quick Message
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
