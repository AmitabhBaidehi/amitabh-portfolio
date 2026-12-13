import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { BentoHero } from './components/BentoHero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { TechStack } from './components/TechStack';
import { Certifications } from './components/Certifications';
import { Education } from './components/Education';
import { FooterContact } from './components/FooterContact';
import { portfolioData } from './data/portfolioData';

export function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setIsDark(e.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.profile.email);
      showToast('Email address copied to clipboard!');
    } catch {
      showToast(`Email: ${portfolioData.profile.email}`);
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF9F6] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors">
      {/* Top Scroll-Linked Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#4F46E5] via-[#0D9488] to-[#D97706]"
      />
      <Navbar
        isDark={isDark}
        toggleTheme={() => setIsDark((prev) => !prev)}
        onCopyEmail={handleCopyEmail}
      />

      <main>
        <BentoHero />
        <Projects />
        <Experience />
        <TechStack />
        <Certifications />
        <Education />
      </main>

      <FooterContact onToast={showToast} onCopyEmail={handleCopyEmail} />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-[#121216] px-4 py-3 text-sm font-semibold text-slate-900 dark:text-zinc-100 shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
