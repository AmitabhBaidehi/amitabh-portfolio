import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Certifications: React.FC = () => {
  return (
    <section id="awards" className="py-10 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-[#FFFBEB] dark:bg-amber-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#D97706] dark:text-amber-300">
            HONORS, AWARDS &amp; CERTIFICATIONS
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-zinc-50 sm:text-3xl lg:text-4xl">
            Recognition &amp; Verified Credentials
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: Honors & Awards */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <Award className="h-5 w-5 text-[#D97706]" />
              Honors &amp; Awards (Issued by Wipro)
            </h3>
            <div className="space-y-4">
              {portfolioData.awards.map((award, idx) => (
                <motion.div
                  key={award.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="rounded-[24px] border border-amber-200/90 dark:border-amber-500/25 bg-[#FFFBEB] dark:bg-amber-950/25 p-4 sm:p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#D97706] dark:text-amber-300">
                      {award.issuer}
                    </span>
                    {award.date && (
                      <span className="rounded-full bg-amber-200/70 dark:bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                        {award.date}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-2 font-display text-lg font-extrabold text-slate-900 dark:text-zinc-50">
                    {award.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                    {award.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Licenses & Certifications */}
          <div className="space-y-4">
            <h3 className="font-display text-lg font-extrabold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
              <BadgeCheck className="h-5 w-5 text-[#4F46E5]" />
              Licenses &amp; Certifications (Issued by Wipro)
            </h3>
            <div className="space-y-4">
              {portfolioData.certifications.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -3 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="rounded-[24px] border border-indigo-200/90 dark:border-indigo-500/25 bg-[#EEF2FF] dark:bg-indigo-950/25 p-4 sm:p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[#4F46E5] dark:text-indigo-300">
                      {cert.issuer}
                    </span>
                    {cert.date && (
                      <span className="font-mono text-[11px] font-semibold text-indigo-800 dark:text-indigo-200">
                        {cert.date}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-1.5 font-display text-base font-extrabold text-slate-900 dark:text-zinc-50">
                    {cert.title}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-zinc-300">
                    {cert.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
