import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO_COPY, PROJECTS, TECH_STACK, TIMELINE } from './data/portfolioData';
import {
  MagneticCursor,
  ScrambleText,
  SplitReveal,
  TelemetryPreloader,
} from './components/MotionPrimitives';
import { NeuralFieldCanvas } from './components/InteractiveAI';

function ProjectStageDiagram({ project }) {
  const nodes = project.stack.slice(0, 4);
  return (
    <div className="mt-6 rounded-xl border border-zinc-800 bg-[#070709] p-4">
      <div className="font-mono-tech text-[10px] text-zinc-500 mb-3">
        SYSTEM PIPELINE // {project.id.toUpperCase()}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {nodes.map((n, i) => (
          <div key={n} className="flex items-center gap-2">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.07 }}
              className="rounded-md border border-[#D2FF00]/40 bg-[#D2FF00]/10 px-2.5 py-1 font-mono-tech text-xs text-[#D2FF00]"
            >
              {n}
            </motion.div>
            {i < nodes.length - 1 && (
              <span className="font-mono-tech text-xs text-zinc-600">→</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [activeProjIdx, setActiveProjIdx] = useState(0);
  const [activePipeline, setActivePipeline] = useState(0);

  const t = PORTFOLIO_COPY[lang];
  const activeProj = PROJECTS[activeProjIdx] || PROJECTS[0];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const heroParallax = useTransform(scrollYProgress, [0, 0.25], [0, -60]);
  const scrubLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-22%']);

  const experiences = TIMELINE.filter((item) => item.type === 'EXP');
  const education = TIMELINE.filter((item) => item.type === 'EDU');

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F4F0] relative">
      <TelemetryPreloader />
      <MagneticCursor />

      {/* Top Scroll Telemetry Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#D2FF00]"
      />

      {/* Minimal Sticky Navbar */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/70 bg-[#0A0A0B]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
          <a
            href="#top"
            className="font-mono-tech text-sm font-bold tracking-wider text-[#F4F4F0] hover:text-[#D2FF00] transition-colors"
          >
            ADIL <span className="text-[#D2FF00]">//</span> 27
          </a>

          <nav className="hidden md:flex items-center gap-7 font-mono-tech text-xs text-zinc-400">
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

      {/* 00 // FULL-VIEWPORT HERO WITH 3D NEURAL FIELD */}
      <section
        id="top"
        className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-[#0A0A0B] pt-10 pb-8"
      >
        <NeuralFieldCanvas />
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-display text-[18vw] leading-none text-white/[0.025]">
          AI ENGINEER
        </div>

        <motion.div
          style={{ y: heroParallax }}
          className="relative z-10 mx-auto my-auto w-full max-w-7xl px-4 sm:px-8"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
            className="inline-flex items-center gap-2 border-l-2 border-[#D2FF00] pl-3 font-mono-tech text-xs text-[#D2FF00]"
          >
            {t.hero.badge}
          </motion.div>

          <div className="mt-6">
            <SplitReveal delay={0.95}>
              <h1 className="font-display text-[17vw] sm:text-[11rem] lg:text-[13rem] leading-[0.85] tracking-tight text-[#F4F4F0]">
                {t.hero.firstName}{' '}
                <span className="text-[#D2FF00]">{t.hero.lastName}</span>
              </h1>
            </SplitReveal>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-zinc-800/80 pt-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-6 space-y-4">
              <p className="font-mono-tech text-xs sm:text-sm font-bold tracking-widest text-[#D2FF00]">
                {t.hero.role}
              </p>
              <p className="max-w-xl text-base sm:text-lg text-zinc-300 leading-relaxed">
                {t.hero.bio}
              </p>
            </div>

            <div className="md:col-span-6 flex flex-wrap items-center md:justify-end gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-[#D2FF00] px-7 py-4 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
              >
                {t.hero.ctaWork}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="/CV_Adil_Chagri_2027.pdf"
                download="CV_Adil_Chagri_2027.pdf"
                className="inline-flex items-center gap-2 border border-zinc-700 px-6 py-4 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
              >
                <Download className="h-4 w-4" />
                {t.nav.downloadCv}
              </a>
              <a
                href="https://github.com/Adilchagri"
                target="_blank"
                rel="noreferrer"
                aria-label="Adil Chagri GitHub"
                className="border border-zinc-800 p-4 text-zinc-300 hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/adilchagri/"
                target="_blank"
                rel="noreferrer"
                aria-label="Adil Chagri LinkedIn"
                className="border border-zinc-800 p-4 text-zinc-300 hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Telemetry Strip */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-8">
          <div className="grid grid-cols-3 gap-4 border-t border-zinc-900 pt-4">
            {t.hero.stats.map((st) => (
              <div key={st.label}>
                <div className="font-display text-2xl sm:text-4xl text-[#D2FF00]">
                  {st.value}
                </div>
                <div className="font-mono-tech text-[10px] sm:text-xs text-zinc-500">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 // HIGH-CONTRAST ACID LIME EDITORIAL MANIFESTO */}
      <section id="about" className="bg-[#D2FF00] text-[#0A0A0B] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex items-center justify-between border-b border-black/20 pb-4 font-mono-tech text-xs font-bold">
            <span>{t.about.tag}</span>
            <span>MARRAKECH / KHOURIBGA, MA</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-6">
              <SplitReveal>
                <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.9]">
                  {t.about.title}
                </h2>
              </SplitReveal>
              <p className="text-base sm:text-lg font-medium text-black/80 leading-relaxed">
                {t.about.p1}
              </p>
              <p className="text-base sm:text-lg text-black/75 leading-relaxed">
                {t.about.p2}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-xs font-bold uppercase tracking-widest mb-4">
                  {t.about.stackTitle} (INTERACTIVE)
                </div>
                <div className="divide-y divide-black/20 border-y border-black/20">
                  {TECH_STACK.map((cat, idx) => (
                    <div key={cat.group} className="py-4">
                      <button
                        type="button"
                        onClick={() => setActivePipeline(idx)}
                        className="flex w-full items-center justify-between text-left"
                      >
                        <span className="font-display text-2xl sm:text-3xl tracking-tight">
                          0{idx + 1}. {cat.group.toUpperCase()}
                        </span>
                        <span className="font-mono-tech text-xs font-bold">
                          {activePipeline === idx ? '—' : '+'}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {activePipeline === idx && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 flex flex-wrap gap-2">
                              {cat.items.map((item) => (
                                <span
                                  key={item}
                                  className="bg-[#0A0A0B] px-3 py-1 font-mono-tech text-xs text-[#D2FF00]"
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL-SCRUBBED KINETIC DIVIDER */}
      <div className="overflow-hidden border-y border-zinc-800 bg-[#0A0A0B] py-4">
        <motion.div
          style={{ x: scrubLeft }}
          className="flex whitespace-nowrap font-display text-4xl sm:text-6xl tracking-wider text-zinc-800 gap-10"
        >
          <span>PYTORCH • FASTAPI • COMPUTER VISION • NLP • NEXT.JS • ORACLE 19C • DOCKER •</span>
          <span>PYTORCH • FASTAPI • COMPUTER VISION • NLP • NEXT.JS • ORACLE 19C • DOCKER •</span>
        </motion.div>
      </div>

      {/* 02 // INTERACTIVE SPLIT SHOWCASE STAGE (NO CARD GRID!) */}
      <section id="projects" className="bg-[#0A0A0B] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="mb-12">
            <span className="font-mono-tech text-xs text-[#D2FF00]">{t.projects.tag}</span>
            <SplitReveal>
              <h2 className="font-display text-5xl sm:text-7xl leading-none text-[#F4F4F0] mt-2">
                {t.projects.title}
              </h2>
            </SplitReveal>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Left: Interactive Index List */}
            <div className="lg:col-span-6 divide-y divide-zinc-800 border-y border-zinc-800">
              {PROJECTS.map((proj, idx) => {
                const isSelected = idx === activeProjIdx;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onMouseEnter={() => setActiveProjIdx(idx)}
                    onClick={() => setActiveProjIdx(idx)}
                    className={`group flex w-full items-center justify-between py-5 text-left transition-all ${
                      isSelected ? 'pl-4 border-l-4 border-[#D2FF00]' : 'hover:pl-2'
                    }`}
                  >
                    <div>
                      <div className="font-mono-tech text-[11px] text-zinc-500">
                        <span className={isSelected ? 'text-[#D2FF00] font-bold' : ''}>
                          {proj.num}
                        </span>{' '}
                        // {proj.badge}
                      </div>
                      <div
                        className={`mt-1 text-xl sm:text-2xl font-bold transition-colors ${
                          isSelected ? 'text-[#D2FF00]' : 'text-[#F4F4F0] group-hover:text-zinc-300'
                        }`}
                      >
                        <ScrambleText text={proj.title} />
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isSelected
                          ? 'text-[#D2FF00] translate-x-0.5 -translate-y-0.5'
                          : 'text-zinc-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Live Telemetry Stage */}
            <div className="lg:col-span-6 lg:sticky lg:top-24">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProj.id}
                  initial={{ opacity: 0, y: 16, clipPath: 'inset(0 0 12% 0)' }}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="border border-zinc-800 bg-[#111114] p-7 sm:p-9"
                >
                  <div className="flex items-center justify-between font-mono-tech text-xs text-[#D2FF00]">
                    <span className="inline-flex items-center gap-2">
                      <Terminal className="h-4 w-4" />
                      CASE STUDY {activeProj.num}
                    </span>
                    <span className="bg-[#D2FF00]/15 px-2.5 py-1 text-[11px]">
                      {activeProj.metric}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl sm:text-4xl text-[#F4F4F0] leading-tight">
                    {activeProj.title}
                  </h3>

                  <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                    {activeProj.summary[lang] || activeProj.summary.en}
                  </p>

                  <ProjectStageDiagram project={activeProj} />

                  <div className="mt-7 flex items-center justify-between border-t border-zinc-800 pt-5">
                    <a
                      href={activeProj.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#D2FF00] px-5 py-3 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
                    >
                      <Github className="h-4 w-4" />
                      {t.projects.codeBtn}
                    </a>
                    <span className="font-mono-tech text-[11px] text-zinc-500">
                      GITHUB VERIFIED
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 03 // CRISP OFF-WHITE MAGAZINE SPREAD (EXPERIENCE & EDUCATION) */}
      <section id="experience" className="bg-[#F4F4F0] text-[#0A0A0B] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex items-baseline justify-between border-b-2 border-[#0A0A0B] pb-4">
            <span className="font-mono-tech text-xs font-bold">{t.experience.tag}</span>
            <span className="font-display text-4xl sm:text-5xl text-black/15">03</span>
          </div>

          <SplitReveal>
            <h2 className="font-display text-5xl sm:text-7xl leading-none mt-6 mb-12">
              {t.experience.title}
            </h2>
          </SplitReveal>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-black/50">
                EXPERIENCE
              </div>
              {experiences.map((exp, idx) => (
                <motion.div
                  key={exp.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="border-t border-black/20 pt-6"
                >
                  <div className="font-mono-tech text-xs font-bold text-black/60">
                    {exp.period}
                  </div>
                  <h3 className="mt-1 text-2xl font-bold">{exp.title}</h3>
                  <div className="font-mono-tech text-xs font-semibold text-black/70 mt-1">
                    {exp.org}
                  </div>
                  <p className="mt-3 text-sm sm:text-base text-black/75 leading-relaxed">
                    {exp.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-5 space-y-6 bg-[#0A0A0B] p-7 sm:p-9 text-[#F4F4F0]">
              <div className="font-mono-tech text-xs font-bold uppercase tracking-widest text-[#D2FF00]">
                EDUCATION & LEADERSHIP
              </div>
              <div className="divide-y divide-zinc-800">
                {education.map((edu) => (
                  <div key={edu.title} className="py-4 first:pt-0 last:pb-0">
                    <div className="font-mono-tech text-[11px] text-[#D2FF00]">
                      {edu.period}
                    </div>
                    <div className="mt-1 text-base font-bold">{edu.title}</div>
                    <div className="font-mono-tech text-xs text-zinc-400 mt-0.5">
                      {edu.org}
                    </div>
                    <p className="mt-2 text-xs text-zinc-400 leading-relaxed">
                      {edu.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 // OBSIDIAN FINALE & MAGNETIC CTA */}
      <section id="contact" className="bg-[#0A0A0B] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-8">
          <span className="font-mono-tech text-xs text-[#D2FF00]">{t.contact.tag}</span>
          <SplitReveal>
            <h2 className="font-display text-6xl sm:text-8xl lg:text-9xl leading-[0.88] text-[#F4F4F0] mt-4">
              {t.contact.title}
            </h2>
          </SplitReveal>
          <p className="mx-auto mt-6 max-w-2xl text-zinc-400 leading-relaxed">
            {t.contact.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="mailto:adilchagri7@gmail.com"
              className="inline-flex items-center gap-2 bg-[#D2FF00] px-8 py-4 font-mono-tech text-xs font-bold text-[#0A0A0B] hover:bg-white transition-colors"
            >
              <Mail className="h-4 w-4" />
              {t.contact.emailBtn}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/212770498926"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-zinc-700 px-8 py-4 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contact.waBtn}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="/CV_Adil_Chagri_2027.pdf"
              download="CV_Adil_Chagri_2027.pdf"
              className="inline-flex items-center gap-2 border border-zinc-700 px-8 py-4 font-mono-tech text-xs font-semibold text-[#F4F4F0] hover:border-[#D2FF00] hover:text-[#D2FF00] transition-colors"
            >
              <Download className="h-4 w-4" />
              {t.contact.cvBtn}
            </motion.a>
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
    </div>
  );
}
