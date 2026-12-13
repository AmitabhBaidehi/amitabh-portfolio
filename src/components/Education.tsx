import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Globe } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-10 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-slate-100 dark:bg-white/10 px-3.5 py-1 font-mono text-xs font-semibold text-slate-700 dark:text-zinc-300">
            ACADEMIC &amp; LANGUAGES
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-zinc-50 sm:text-3xl lg:text-4xl">
            Education &amp; Languages
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
          {portfolioData.education.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className="rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] p-4 sm:p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] dark:bg-indigo-500/15 text-[#4F46E5] dark:text-indigo-300">
                <GraduationCap className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900 dark:text-zinc-50">
                {edu.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-zinc-300">
                {edu.degree}
              </p>
              <p className="mt-2 font-mono text-xs text-slate-500 dark:text-zinc-400">
                {edu.period}
              </p>
            </motion.div>
          ))}

          {/* Languages Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -3 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] p-6 shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F0FDFA] dark:bg-teal-500/15 text-[#0D9488] dark:text-teal-300">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-extrabold text-slate-900 dark:text-zinc-50">
              Languages
            </h3>
            <ul className="mt-3 space-y-2.5">
              {portfolioData.languages.map((lang) => (
                <li key={lang.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 text-sm">
                  <span className="font-semibold text-slate-800 dark:text-zinc-200">{lang.name}</span>
                  <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">{lang.level}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
