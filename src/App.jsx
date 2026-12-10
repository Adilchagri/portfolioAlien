import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_COPY, PROJECTS, TECH_STACK, TIMELINE } from './data/portfolioData';
import {
  MagneticCursor,
  ScrambleText,
  SplitReveal,
  TelemetryPreloader,
  TiltCard,
} from './components/MotionPrimitives';
import {
  InteractiveAIConsole,
  NeuralFieldCanvas,
  PipelineVisualizer,
} from './components/InteractiveAI';

export default function App() {
  const [lang, setLang] = useState('en');
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const t = PORTFOLIO_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const heroParallax = useTransform(scrollYProgress, [0, 0.25], [0, -70]);
  const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.96]);
  const scrubLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const scrubRight = useTransform(scrollYProgress, [0, 1], ['-18%', '0%']);

  const filteredProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F0] relative">
      <TelemetryPreloader />
      <MagneticCursor />

      {/* Top Scroll Telemetry Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#D2FF00]"
      />

      {/* Sticky Non-Overlapping Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#0A0A0B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <a
            href="#top"
            className="font-mono-tech text-sm font-bold tracking-wider text-[#F4F4F0] hover:text-[#D2FF00] transition-colors"
          >
            ADIL <span className="text-[#D2FF00]">//</span> 27
          </a>

          <nav className="hidden md:flex items-center gap-6 font-mono-tech text-xs text-zinc-400">
            <a href="#about" className="hover:text-[#D2FF00] transition-colors">
              {t.nav.about}
            </a>
            <a href="#projects" className="hover:text-[#D2FF00] transition-colors">
              {t.nav.projects}
            </a>
            <a href="#experience" className="hover:text-[#D2FF00] transition-colors">
              {t.nav.experience}
            </a>
            <a href="#contact" className="hover:text-[#D2FF00] transition-colors">
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex rounded-full border border-zinc-800 bg-zinc-950 p-0.5 font-mono-tech text-[11px]">
              {['en', 'fr', 'ar'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition-all ${
                    lang === code
                      ? 'bg-[#D2FF00] font-bold text-[#0A0A0B]'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href="/CV_Adil_Chagri_2027.pdf"
              download="CV_Adil_Chagri_2027.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#D2FF00] px-3.5 py-1.5 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              {t.nav.downloadCv}
            </a>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-zinc-800/80 pt-10 pb-14 sm:pt-16 sm:pb-20"
      >
        <NeuralFieldCanvas />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,rgba(210,255,0,0.09),transparent_55%)]" />
        <motion.div
          style={{ scale: heroScale }}
          className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12"
        >
          <motion.div style={{ y: heroParallax }} className="lg:col-span-6 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.9 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D2FF00]/40 bg-[#D2FF00]/10 px-3.5 py-1.5 font-mono-tech text-xs text-[#D2FF00]"
            >
              <span className="h-2 w-2 rounded-full bg-[#D2FF00] animate-pulse" />
              {t.hero.badge}
            </motion.div>

            <div className="space-y-1">
              <SplitReveal delay={0.95}>
                <h1 className="font-display text-6xl sm:text-8xl lg:text-[7rem] leading-[0.9] tracking-tight text-[#F4F4F0]">
                  {t.hero.firstName}{' '}
                  <span className="text-[#D2FF00]">{t.hero.lastName}</span>
                </h1>
              </SplitReveal>
              <SplitReveal delay={1.05}>
                <p className="font-mono-tech text-sm sm:text-base font-semibold tracking-widest text-zinc-300 pt-2">
                  {t.hero.role}
                </p>
              </SplitReveal>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.15 }}
              className="max-w-xl text-base sm:text-lg text-zinc-400 leading-relaxed"
            >
              {t.hero.bio}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.25 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#D2FF00] px-6 py-3 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:scale-105 hover:bg-white transition-all"
              >
                {t.hero.ctaWork}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/CV_Adil_Chagri_2027.pdf"
                download="CV_Adil_Chagri_2027.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-5 py-3 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-all"
              >
                <Download className="h-4 w-4" />
                {t.nav.downloadCv}
              </a>
              <a
                href="https://github.com/Adilchagri"
                target="_blank"
                rel="noreferrer"
                aria-label="Adil Chagri GitHub"
                className="rounded-full border border-zinc-800 p-3 text-zinc-300 hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/adilchagri/"
                target="_blank"
                rel="noreferrer"
                aria-label="Adil Chagri LinkedIn"
                className="rounded-full border border-zinc-800 p-3 text-zinc-300 hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </motion.div>

            {/* Telemetry Stat Strip */}
            <div className="grid grid-cols-3 gap-4 border-t border-zinc-800/80 pt-6">
              {t.hero.stats.map((st) => (
                <div key={st.label}>
                  <div className="font-display text-2xl sm:text-3xl text-[#D2FF00]">
                    {st.value}
                  </div>
                  <div className="font-mono-tech text-[10px] sm:text-xs text-zinc-500">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 1.0 }}
            className="lg:col-span-6 relative"
          >
            <InteractiveAIConsole />
          </motion.div>
        </motion.div>
      </section>

      {/* DUAL SCROLL-SCRUBBED KINETIC RIBBONS */}
      <div className="overflow-hidden border-b border-zinc-800 bg-[#D2FF00] py-2.5 text-[#0A0A0B]">
        <motion.div
          style={{ x: scrubLeft }}
          className="flex whitespace-nowrap font-display text-xl sm:text-2xl tracking-wider gap-8"
        >
          <span>PYTORCH & DEEP LEARNING</span>
          <span>•</span>
          <span>FASTAPI & PYTHON BACKEND</span>
          <span>•</span>
          <span>NLP & LLM AGENTS</span>
          <span>•</span>
          <span>NEXT.JS & TYPESCRIPT</span>
          <span>•</span>
          <span>COMPUTER VISION</span>
          <span>•</span>
          <span>STAGE PFE 2027</span>
          <span>•</span>
          <span>PYTORCH & DEEP LEARNING</span>
          <span>•</span>
          <span>FASTAPI & PYTHON BACKEND</span>
        </motion.div>
      </div>
      <div className="overflow-hidden border-b border-zinc-800 bg-[#121216] py-2 text-zinc-400">
        <motion.div
          style={{ x: scrubRight }}
          className="flex whitespace-nowrap font-mono-tech text-xs tracking-[0.25em] gap-8"
        >
          <span>33.23 dB PSNR MRI U-NET</span>
          <span>//</span>
          <span>2ND PLACE RALLY IA MERZOGA 2026</span>
          <span>//</span>
          <span>83.6% PIXEL ACC DEEPGLOBE</span>
          <span>//</span>
          <span>AVAILABLE FEBRUARY 2027</span>
          <span>//</span>
          <span>33.23 dB PSNR MRI U-NET</span>
          <span>//</span>
          <span>2ND PLACE RALLY IA MERZOGA 2026</span>
        </motion.div>
      </div>

      {/* SECTION 01: ABOUT & STACK */}
      <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono-tech text-xs text-[#D2FF00]">{t.about.tag}</span>
            <SplitReveal>
              <h2 className="font-display text-4xl sm:text-6xl leading-none text-[#F4F4F0]">
                {t.about.title}
              </h2>
            </SplitReveal>
            <p className="text-zinc-400 leading-relaxed">{t.about.p1}</p>
            <p className="text-zinc-400 leading-relaxed">{t.about.p2}</p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <PipelineVisualizer />
            <div className="font-mono-tech text-xs text-zinc-400">{t.about.stackTitle}</div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {TECH_STACK.map((cat, idx) => (
                <motion.div
                  key={cat.group}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="rounded-2xl border border-zinc-800 bg-[#121215] p-5 hover:border-[#D2FF00]/60 transition-colors"
                >
                  <h3 className="font-mono-tech text-xs font-bold text-[#D2FF00] mb-3">
                    {cat.group.toUpperCase()}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-zinc-800 bg-zinc-900/90 px-2.5 py-1 font-mono-tech text-xs text-zinc-200"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: PROJECTS */}
      <section
        id="projects"
        className="border-y border-zinc-800/80 bg-[#0E0E11] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <span className="font-mono-tech text-xs text-[#D2FF00]">{t.projects.tag}</span>
              <SplitReveal>
                <h2 className="font-display text-4xl sm:text-6xl leading-none text-[#F4F4F0] mt-2">
                  {t.projects.title}
                </h2>
              </SplitReveal>
            </div>

            <div className="flex flex-wrap gap-2">
              {t.projects.filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-1.5 font-mono-tech text-xs transition-all ${
                    filter === f.id
                      ? 'bg-[#D2FF00] font-bold text-[#0A0A0B]'
                      : 'border border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((proj) => (
                <TiltCard
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="group cursor-pointer rounded-2xl border border-zinc-800 bg-[#141418] p-6 flex flex-col justify-between hover:border-[#D2FF00] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[11px] text-zinc-500 mb-3">
                      <span className="text-[#D2FF00] font-bold">{proj.num}</span>
                      <span>{proj.badge}</span>
                    </div>
                    <h3 className="text-xl font-bold text-[#F4F4F0] group-hover:text-[#D2FF00] transition-colors">
                      <ScrambleText text={proj.title} />
                    </h3>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded bg-[#D2FF00]/10 px-2 py-0.5 font-mono-tech text-[11px] text-[#D2FF00]">
                      <Sparkles className="h-3 w-3" />
                      {proj.metric}
                    </div>
                    <p className="mt-3 text-sm text-zinc-400 leading-relaxed line-clamp-3">
                      {proj.summary[lang] || proj.summary.en}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-800/80">
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.stack.map((s) => (
                        <span
                          key={s}
                          className="rounded bg-zinc-900 px-2 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between font-mono-tech text-xs font-bold text-[#D2FF00]">
                      <span>{t.projects.viewBtn}</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>
                </TiltCard>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* SECTION 03: EXPERIENCE & EDUCATION */}
      <section id="experience" className="mx-auto max-w-7xl px-4 py-16 sm:px-8 sm:py-24">
        <span className="font-mono-tech text-xs text-[#D2FF00]">{t.experience.tag}</span>
        <SplitReveal>
          <h2 className="font-display text-4xl sm:text-6xl leading-none text-[#F4F4F0] mt-2 mb-12">
            {t.experience.title}
          </h2>
        </SplitReveal>

        <div className="relative space-y-6 border-l-2 border-zinc-800 pl-6 sm:pl-10">
          {TIMELINE.map((item, idx) => (
            <motion.div
              key={`${item.title}-${idx}`}
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-zinc-800/90 bg-[#121215] p-5 sm:p-6 hover:border-[#D2FF00]/60 transition-colors"
            >
              <span className="absolute -left-[33px] sm:-left-[49px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#0A0A0B] bg-[#D2FF00]" />
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span className="font-mono-tech text-xs font-bold text-[#D2FF00]">
                  {item.period}
                </span>
                <span className="rounded-full border border-zinc-700 px-2.5 py-0.5 font-mono-tech text-[10px] text-zinc-300">
                  {item.type}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#F4F4F0]">{item.title}</h3>
              <div className="font-mono-tech text-xs text-zinc-400 mt-0.5">{item.org}</div>
              <p className="mt-2.5 text-sm text-zinc-400 leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 04: CONTACT */}
      <section
        id="contact"
        className="border-t border-zinc-800 bg-[#111114] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-8">
          <span className="font-mono-tech text-xs text-[#D2FF00]">{t.contact.tag}</span>
          <SplitReveal>
            <h2 className="font-display text-5xl sm:text-7xl leading-none text-[#F4F4F0] mt-3">
              {t.contact.title}
            </h2>
          </SplitReveal>
          <p className="mx-auto mt-5 max-w-2xl text-zinc-400 leading-relaxed">
            {t.contact.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="mailto:adilchagri7@gmail.com"
              className="inline-flex items-center gap-2 rounded-full bg-[#D2FF00] px-6 py-3 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              {t.contact.emailBtn}
            </a>
            <a
              href="https://wa.me/212770498926"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-6 py-3 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contact.waBtn}
            </a>
            <a
              href="/CV_Adil_Chagri_2027.pdf"
              download="CV_Adil_Chagri_2027.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-6 py-3 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
            >
              <Download className="h-4 w-4" />
              {t.contact.cvBtn}
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-900 bg-[#0A0A0B] py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 font-mono-tech text-xs text-zinc-500 sm:flex-row sm:px-8">
          <span>© 2026 ADIL CHAGRI • +212 770 498 926 • adilchagri7@gmail.com</span>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/Adilchagri"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D2FF00]"
            >
              GITHUB
            </a>
            <a
              href="https://www.linkedin.com/in/adilchagri/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#D2FF00]"
            >
              LINKEDIN
            </a>
          </div>
        </div>
      </footer>

      {/* PROJECT MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 12, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-3xl border border-zinc-700 bg-[#141418] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 rounded-full border border-zinc-700 p-2 text-zinc-400 hover:border-[#D2FF00] hover:text-[#D2FF00]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-xs text-[#D2FF00]">
                {selectedProject.num} // {selectedProject.badge}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-[#F4F4F0]">
                {selectedProject.title}
              </h3>
              <div className="mt-2 inline-block rounded bg-[#D2FF00]/15 px-2.5 py-1 font-mono-tech text-xs text-[#D2FF00]">
                {selectedProject.metric}
              </div>
              <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                {selectedProject.summary[lang] || selectedProject.summary.en}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono-tech text-xs text-zinc-200"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-3">
                <a
                  href={selectedProject.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D2FF00] px-5 py-2.5 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
                >
                  <Github className="h-4 w-4" />
                  {t.projects.codeBtn}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
