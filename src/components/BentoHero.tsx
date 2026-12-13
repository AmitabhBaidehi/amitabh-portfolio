import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, MapPin, Award, Users, Briefcase } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const CountUpNumber: React.FC<{ target: number; suffix: string }> = ({ target, suffix }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 24;
    const interval = setInterval(() => {
      frame += 1;
      const next = Math.round((frame / totalFrames) * target);
      setCount(next);
      if (frame >= totalFrames) {
        setCount(target);
        clearInterval(interval);
      }
    }, 30);
    return () => clearInterval(interval);
  }, [target]);

  return (
    <span className="whitespace-nowrap">
      {`${count}${suffix}`}
    </span>
  );
};

export const BentoHero: React.FC = () => {
  const { profile, bentoStats } = portfolioData;

  return (
    <section className="pt-5 pb-10 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-12">
          {/* 1. Main Intro Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-1 xl:col-span-7 relative overflow-hidden rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] p-5 sm:p-8 shadow-sm flex flex-col justify-between"
          >
            <div className="relative z-10">
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 rounded-2xl sm:rounded-full border border-emerald-200 dark:border-emerald-500/30 bg-emerald-50 dark:bg-emerald-500/10 px-3.5 py-2 sm:py-1.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                  </span>
                  <span>{profile.statusPill}</span>
                </span>
                <span className="hidden sm:inline text-emerald-600/70 dark:text-emerald-400/70">•</span>
                <span className="font-mono text-[11px] pl-4 sm:pl-0 text-emerald-700 dark:text-emerald-300/90">
                  {profile.workModes}
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-zinc-50 sm:text-4xl lg:text-5xl">
                {profile.name}
              </h1>

              <p className="mt-2 font-display text-base font-bold text-[#4F46E5] dark:text-indigo-400 sm:text-lg">
                {profile.headline}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-zinc-400">
                <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
                {profile.location}
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-zinc-300 max-w-2xl">
                {profile.summary}
              </p>
            </div>

            <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                href="#projects"
                aria-label="View Projects"
                title="View Projects"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-md shadow-indigo-500/20 hover:bg-indigo-700 transition-colors"
              >
                <FolderGit2 className="h-5 w-5" />
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-zinc-800">
                  View Projects
                </span>
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect on LinkedIn"
                title="Connect on LinkedIn"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5E7EB] dark:border-white/[0.12] bg-[#FAF9F6] dark:bg-[#09090B] text-slate-800 dark:text-zinc-100 hover:border-[#4F46E5]/50 transition-colors"
              >
                <svg className="h-5 w-5 fill-[#0A66C2]" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-white opacity-0 shadow-md transition-opacity group-hover:opacity-100 dark:bg-zinc-800">
                  Connect on LinkedIn
                </span>
              </motion.a>
            </div>
          </motion.div>

          {/* 2. Portrait & Banner Tile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-1 xl:col-span-5 relative overflow-hidden rounded-[24px] border border-[#E5E7EB] dark:border-white/[0.08] bg-white dark:bg-[#121216] px-5 py-6 sm:p-8 lg:py-10 shadow-sm flex flex-col items-center justify-center text-center"
          >
            <img
              src={profile.bannerImage}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-15 dark:opacity-25"
            />
            <div className="relative z-10 flex flex-col items-center">
              <div className="rounded-full p-1.5 bg-gradient-to-tr from-[#4F46E5] via-[#0D9488] to-[#F97316] shadow-lg">
                <img
                  src={profile.profileImage}
                  alt={profile.name}
                  className="h-28 w-28 sm:h-36 sm:w-36 lg:h-44 lg:w-44 rounded-full object-cover object-top bg-slate-900"
                />
              </div>

              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/[0.1] bg-white/95 dark:bg-[#09090B]/95 px-4 py-1.5 font-mono text-xs font-medium text-slate-700 dark:text-zinc-200 shadow-sm">
                {profile.networkBadge}
              </div>
            </div>
          </motion.div>

          {/* 3 Animated Executive Impact Bento Cards */}
          {/* Card 1 — Mint */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.14 }}
            className="md:col-span-1 xl:col-span-4 rounded-[24px] border border-emerald-200/90 dark:border-emerald-500/25 bg-[#F0FDFA] dark:bg-teal-950/30 p-6 shadow-sm hover:shadow-md hover:border-emerald-400/70 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm">
                <Briefcase className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0D9488] dark:text-teal-300">
                Experience
              </span>
            </div>
            <div className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-zinc-50">
              <CountUpNumber
                target={bentoStats.tenure.countTarget}
                suffix={bentoStats.tenure.suffix}
              />
            </div>
            <h2 className="mt-1 font-display text-sm font-bold text-slate-800 dark:text-zinc-100">
              {bentoStats.tenure.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-teal-900/80 dark:text-teal-200/80">
              {bentoStats.tenure.subtext}
            </p>
          </motion.div>

          {/* Card 2 — Lavender */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:col-span-1 xl:col-span-4 rounded-[24px] border border-indigo-200/90 dark:border-indigo-500/25 bg-[#EEF2FF] dark:bg-indigo-950/30 p-6 shadow-sm hover:shadow-md hover:border-indigo-400/70 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4F46E5] text-white shadow-sm">
                <Users className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#4F46E5] dark:text-indigo-300">
                Leadership
              </span>
            </div>
            <div className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-zinc-50">
              <CountUpNumber
                target={bentoStats.leadership.countTarget}
                suffix={bentoStats.leadership.suffix}
              />
            </div>
            <h2 className="mt-1 font-display text-sm font-bold text-slate-800 dark:text-zinc-100">
              {bentoStats.leadership.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-indigo-900/80 dark:text-indigo-200/80">
              {bentoStats.leadership.subtext}
            </p>
          </motion.div>

          {/* Card 3 — Amber */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.4, delay: 0.26 }}
            className="md:col-span-2 xl:col-span-4 rounded-[24px] border border-amber-200/90 dark:border-amber-500/25 bg-[#FFFBEB] dark:bg-amber-950/30 p-6 shadow-sm hover:shadow-md hover:border-amber-400/70 transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D97706] text-white shadow-sm">
                <Award className="h-5 w-5" />
              </div>
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#D97706] dark:text-amber-300">
                Recognition &amp; AI Edge
              </span>
            </div>
            <div className="mt-4 font-display text-3xl font-extrabold text-slate-900 dark:text-zinc-50">
              <CountUpNumber
                target={bentoStats.awards.countTarget}
                suffix={bentoStats.awards.suffix}
              />
            </div>
            <h2 className="mt-1 font-display text-sm font-bold text-slate-800 dark:text-zinc-100">
              {bentoStats.awards.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-amber-900/80 dark:text-amber-200/80">
              {bentoStats.awards.subtext}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
