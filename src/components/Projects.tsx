import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { portfolioData, type Project } from '../data/portfolioData';
import { ProjectMockup } from './ProjectMockup';

const badgeStyles: Record<Project['accent'], string> = {
  indigo: 'bg-[#EEF2FF] text-[#4F46E5] border-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30',
  emerald: 'bg-[#F0FDFA] text-[#0D9488] border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-500/30',
  amber: 'bg-[#FFFBEB] text-[#D97706] border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  coral: 'bg-orange-50 text-[#F97316] border-orange-200 dark:bg-orange-500/15 dark:text-orange-300 dark:border-orange-500/30',
  slate: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-white/10 dark:text-zinc-300 dark:border-white/15',
};

const hoverGlowStyles: Record<Project['accent'], string> = {
  indigo: 'hover:border-indigo-400/70 hover:shadow-indigo-500/10',
  emerald: 'hover:border-teal-400/70 hover:shadow-teal-500/10',
  amber: 'hover:border-amber-400/70 hover:shadow-amber-500/10',
  coral: 'hover:border-orange-400/70 hover:shadow-orange-500/10',
  slate: 'hover:border-slate-400/70 hover:shadow-slate-500/10',
};

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-10 sm:py-16 lg:py-20 border-t border-slate-200/80 dark:border-white/[0.06]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-[#EEF2FF] dark:bg-indigo-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-[#4F46E5] dark:text-indigo-300">
            SELECTED WORK
          </span>
          <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-zinc-50 sm:text-3xl lg:text-4xl">
            Engineering Platforms &amp; AI Tools
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-zinc-400">
            Production enterprise systems and developer tools built across .NET, SQL Server, local LLMs, and multi-agent workflows.
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          {portfolioData.projects.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className={`rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] p-4 sm:p-6 lg:p-7 shadow-sm hover:shadow-lg transition-all flex flex-col justify-between ${hoverGlowStyles[project.accent]}`}
            >
              <div className="space-y-5">
                <ProjectMockup type={project.mockupType} />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 font-mono text-xs font-semibold ${
                        badgeStyles[project.accent]
                      }`}
                    >
                      {project.badge}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-zinc-50 leading-snug">
                    {project.title}
                  </h3>

                  {project.tagline && (
                    <p className="mt-1 font-mono text-xs font-semibold text-[#0D9488] dark:text-teal-400">
                      {project.tagline}
                    </p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-300">
                    {project.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.capabilities.map((cap) => (
                      <li
                        key={cap}
                        className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5] dark:text-indigo-400" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-white/[0.06] flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 dark:border-white/[0.08] bg-[#FAF9F6] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
