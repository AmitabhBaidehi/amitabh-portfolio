import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-10 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-[#F0FDFA] dark:bg-teal-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#0D9488] dark:text-teal-300">
            COMPLETE WORK EXPERIENCE
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-zinc-50 sm:text-3xl lg:text-4xl">
            Work Experience
          </h2>
        </div>

        <div className="relative mt-8 sm:mt-10 space-y-4 sm:space-y-6 pl-5 sm:pl-8 before:absolute before:left-[9px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#0D9488] before:via-[#4F46E5]/50 before:to-transparent">
          {portfolioData.experience.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="relative rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] p-4 sm:p-6 lg:p-7 shadow-sm"
            >
              {/* Timeline dot */}
              <span
                aria-hidden="true"
                className="absolute -left-[25px] sm:-left-[29px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#0D9488] bg-[#FAF9F6] dark:bg-[#09090B]"
              >
                <span className="h-2 w-2 rounded-full bg-[#0D9488]" />
              </span>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0FDFA] dark:bg-teal-500/15 text-[#0D9488] dark:text-teal-300">
                    <Briefcase className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-slate-900 dark:text-zinc-50">
                      {item.company}
                    </h3>
                    <p className="text-sm font-bold text-[#0D9488] dark:text-teal-400">
                      {item.role} <span className="font-normal text-slate-500 dark:text-zinc-400">• {item.employmentType}</span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 font-mono text-xs text-slate-500 dark:text-zinc-400">
                  <span className="font-semibold text-slate-700 dark:text-zinc-200">{item.period}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                </div>
              </div>

              {item.projectNote && (
                <div className="mt-3 inline-block rounded-lg bg-[#EEF2FF] dark:bg-indigo-500/15 px-3 py-1 font-mono text-xs font-semibold text-[#4F46E5] dark:text-indigo-300">
                  {item.projectNote}
                </div>
              )}

              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D9488]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-200 dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-zinc-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
