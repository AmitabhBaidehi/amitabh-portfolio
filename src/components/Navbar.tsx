import React, { useState } from 'react';
import { Moon, Sun, Download, Copy, Check, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
  onCopyEmail: () => void;
}

const navLinks = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Awards & Certs', href: '#awards' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme, onCopyEmail }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 dark:border-white/[0.08] bg-[#FAF9F6]/85 dark:bg-[#09090B]/85 backdrop-blur-xl transition-colors">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Monogram + Name */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-base font-extrabold tracking-tight text-slate-900 dark:text-zinc-100"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4F46E5] to-[#0D9488] font-mono text-sm font-bold text-white shadow-sm">
            {portfolioData.profile.monogram}
          </span>
          <span>{portfolioData.profile.name}</span>
        </a>

        {/* Center: Desktop Anchor Links (lg and up only) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-xs xl:text-sm font-semibold text-slate-600 hover:text-[#4F46E5] dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right: Icon-only Copy Email + Download Resume + Theme Toggle + Hamburger */}
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            aria-label="Copy Email"
            title="Copy Email"
            className="group relative inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#121216] text-slate-700 dark:text-zinc-200 hover:border-[#F97316]/50 hover:text-[#F97316] transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
            <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-zinc-800">
              {copied ? 'Copied!' : 'Copy Email'}
            </span>
          </button>

          <a
            href={portfolioData.profile.resumeUrl}
            download="Amitabh_Baidehi_Resume.pdf"
            aria-label="Download Resume"
            title="Download Resume"
            className="group relative hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F97316] text-white shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-colors"
          >
            <Download className="h-4 w-4" />
            <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-zinc-800">
              Download Resume
            </span>
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#121216] text-slate-700 dark:text-zinc-300 hover:border-[#4F46E5]/40 transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 dark:border-white/[0.1] bg-white dark:bg-[#121216] text-slate-700 dark:text-zinc-300 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-white/[0.08] bg-white dark:bg-[#09090B] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-[#121216]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={() => {
                handleCopy();
                setMobileOpen(false);
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-slate-200 dark:border-white/[0.1] px-3 py-2.5 text-xs font-semibold text-slate-700 dark:text-zinc-200"
            >
              <Copy className="h-3.5 w-3.5" />
              Copy Email
            </button>
            <a
              href={portfolioData.profile.resumeUrl}
              download="Amitabh_Baidehi_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-[#F97316] px-3 py-2.5 text-xs font-semibold text-white"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
