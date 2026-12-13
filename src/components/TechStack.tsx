import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData, type SkillCategory } from '../data/portfolioData';

const cardAccents: Record<SkillCategory['accent'], string> = {
  indigo: 'border-indigo-200/80 dark:border-indigo-500/25 bg-[#EEF2FF]/60 dark:bg-indigo-950/20',
  emerald: 'border-teal-200/80 dark:border-teal-500/25 bg-[#F0FDFA]/60 dark:bg-teal-950/20',
  amber: 'border-amber-200/80 dark:border-amber-500/25 bg-[#FFFBEB]/60 dark:bg-amber-950/20',
  coral: 'border-orange-200/80 dark:border-orange-500/25 bg-orange-50/60 dark:bg-orange-950/20',
};

const titleAccents: Record<SkillCategory['accent'], string> = {
  indigo: 'text-[#4F46E5] dark:text-indigo-300',
  emerald: 'text-[#0D9488] dark:text-teal-300',
  amber: 'text-[#D97706] dark:text-amber-300',
  coral: 'text-[#F97316] dark:text-orange-300',
};

export const TechStack: React.FC = () => {
  return (
    <section id="skills" className="py-10 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-orange-50 dark:bg-orange-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#F97316] dark:text-orange-300">
            CORE TECHNICAL EXPERTISE
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-zinc-50 sm:text-3xl lg:text-4xl">
            Core Technical Expertise
          </h2>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {portfolioData.skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`rounded-[24px] border p-4 sm:p-6 shadow-sm ${cardAccents[category.accent]}`}
            >
              <h3 className={`font-display text-base font-extrabold ${titleAccents[category.accent]}`}>
                {category.title}
              </h3>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-slate-200/80 dark:border-white/[0.1] bg-white dark:bg-[#09090B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-800 dark:text-zinc-200 shadow-2xs"
                  >
                    {skill}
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
