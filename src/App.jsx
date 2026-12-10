import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Lock,
  Mail,
  Menu,
  MessageCircle,
  Unlock,
  X,
} from 'lucide-react';
import { PORTFOLIO_COPY, PROJECTS, TIMELINE } from './data/portfolioData';
import {
  BlockWipeReveal,
  FullScreenMenu,
  MagneticCursor,
  RollingButton,
  ScrambleText,
  TelemetryPreloader,
} from './components/MotionPrimitives';
import { GlobalShaderBackground, InteractiveAIConsole, LandoHeroPortrait, NeuralFieldCanvas } from './components/InteractiveAI';
import { ProjectVisual } from './components/ProjectVisuals';

const JOURNEY_CARDS = [
  { loc: 'CHICHAOUA, 2024', title: 'BTS Valedictorian', sub: 'Major de Promotion • Mention Très Bien', color: false },
  { loc: 'KHOURIBGA, 2025', title: 'Licence AI & SI', sub: 'Vice-President Club Al Khawarizmi (50+ students)', color: true },
  { loc: 'CASABLANCA, 2025–2026', title: 'Atlas Ascenseur', sub: 'Full Stack Web, SQL & AI Automation in Production', color: false },
  { loc: 'SPARK / MAI LAB, 2026', title: 'MRI Deep Learning', sub: '33.23 dB PSNR • Residual U-Net in PyTorch', color: true },
  { loc: 'MERZOGA, 2026', title: 'Rally IA 2nd Place', sub: 'ANYS Multilingual AI (FR / AR / Darija)', color: true },
];

const STACK_MARQUEE = [
  'PYTORCH', 'FASTAPI', 'TENSORFLOW', 'NEXT.JS', 'TYPESCRIPT', 'ORACLE 19C',
  'POSTGRESQL', 'DOCKER', 'APACHE SPARK', 'KAFKA', 'OPENCV', 'LLAMA', 'SCIKIT-LEARN',
];

function FanCard({ item, idx, fanSpread }) {
  const offset = idx - 2;
  const rotate = useTransform(fanSpread, [0, 1], [0, offset * 4.5]);
  return (
    <motion.div
      style={{
        rotate,
        y: Math.abs(offset) * 10,
      }}
      whileHover={{ y: -14, rotate: 0, zIndex: 20 }}
      className={`w-full sm:w-64 lg:w-56 lg:-mx-2 shrink-0 rounded-2xl border p-5 text-left shadow-lg transition-colors ${
        idx % 2 === 0
          ? 'bg-[#0E141B] text-[#F3F5F7] border-[#00F5D4]/50'
          : 'bg-white text-[#0E141B] border-[#0E141B]/15'
      }`}
    >
      <div className="font-mono-tech text-[10px] font-bold text-[#00A896]">
        {item.period} • {item.type}
      </div>
      <div className="mt-2 text-base font-bold leading-snug">{item.title}</div>
      <div className="mt-1 font-mono-tech text-[11px] opacity-70">{item.org}</div>
      <p className="mt-3 text-xs opacity-80 leading-relaxed">{item.detail}</p>
    </motion.div>
  );
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [menuOpen, setMenuOpen] = useState(false);
  const [heroLocked, setHeroLocked] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeBlade, setActiveBlade] = useState(0);
  const [activeSection, setActiveSection] = useState('top');

  const t = PORTFOLIO_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    let raf;
    const tick = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  // Horizontal story track scroll
  const trackRef = useRef(null);
  const { scrollYProgress: trackProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });
  const horizontalX = useTransform(trackProgress, [0, 1], ['4%', '-58%']);

  // Radial fan-out cards scroll
  const fanRef = useRef(null);
  const { scrollYProgress: fanProgress } = useScroll({
    target: fanRef,
    offset: ['start end', 'center center'],
  });
  const fanSpread = useTransform(fanProgress, [0, 1], [0, 1]);

  const scrollTo = (id) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F3F5F7] text-[#0E141B] relative">
      <GlobalShaderBackground />
      <TelemetryPreloader />
      <MagneticCursor />
      <FullScreenMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={scrollTo}
      />

      {/* Top Telemetry Progress */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left bg-[#00F5D4]"
      />

      {/* ADAPTIVE STICKY HEADER */}
      <header className="fixed top-0 left-0 right-0 z-40 px-4 py-3 sm:px-8 pointer-events-none">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="pointer-events-auto flex items-center gap-3">
            <RollingButton
              href="/CV_Adil_Chagri_2027.pdf"
              download="CV_Adil_Chagri_2027.pdf"
              className="bg-[#00F5D4] px-4 py-2 font-mono-tech text-xs font-bold text-[#080B0F] shadow-sm"
              icon={<Download className="h-3.5 w-3.5" />}
            >
              {t.nav.downloadCv}
            </RollingButton>
          </div>

          <a
            href="#top"
            className="pointer-events-auto hidden sm:flex items-center gap-2 rounded-full bg-[#0E141B]/90 px-4 py-1.5 font-mono-tech text-xs font-bold text-[#F3F5F7] backdrop-blur-md"
          >
            <span className="text-[#00F5D4]">AC</span>
            <span>//</span>
            <span>ADIL CHAGRI</span>
          </a>

          <div className="pointer-events-auto flex items-center gap-2">
            <div className="flex rounded-full border border-[#0E141B]/15 bg-[#0E141B]/90 p-0.5 font-mono-tech text-[11px] backdrop-blur-md">
              {['en', 'fr', 'ar'].map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`rounded-full px-2.5 py-1 uppercase transition-all ${
                    lang === code
                      ? 'bg-[#00F5D4] font-bold text-[#080B0F]'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[#0E141B]/20 bg-[#0E141B] text-[#00F5D4] hover:bg-[#00F5D4] hover:text-[#080B0F] transition-colors"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* 01 // STICKY HERO WITH NEURAL WEBGL CANVAS & CHAMFERED TELEMETRY */}
      <section
        id="top"
        className="relative z-10 flex min-h-screen flex-col justify-between overflow-hidden bg-[#F3F5F7]/85 bg-contours-light pt-20 pb-8"
      >
        {!heroLocked && <NeuralFieldCanvas />}

        {/* Faint Giant Crest Behind */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center select-none">
          <span className="font-display text-[22vw] leading-none text-[#0E141B]/[0.04]">
            AC//27
          </span>
        </div>

        <div className="relative z-10 mx-auto my-auto max-w-7xl px-4 text-center sm:px-8 flex flex-col items-center">
          <div className="font-mono-tech text-xs font-bold tracking-[0.25em] text-[#0E141B]/65 mb-2">
            MASTER IA & SI • FPK • SINCE 2024
          </div>

          <h1 className="font-display text-[13vw] sm:text-[7.5rem] lg:text-[9rem] leading-[0.86] tracking-tight text-[#0E141B]">
            {t.hero.firstName}{' '}
            <span className="font-serif-editorial italic font-normal text-[#00A896]">
              {t.hero.lastName}
            </span>
          </h1>

          <p className="mx-auto mt-2 max-w-2xl font-mono-tech text-[11px] sm:text-xs font-semibold tracking-widest text-[#0E141B]/75">
            {t.hero.role}
          </p>

          <div className="mt-2">
            <LandoHeroPortrait locked={heroLocked} />
          </div>
        </div>

        {/* Bottom Chamfered Telemetry Card + Tap to Lock */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-4 px-4 sm:px-8">
          <div className="chamfer-card bg-[#0E141B] px-5 py-4 text-[#F3F5F7] shadow-lg">
            <div className="font-mono-tech text-[10px] text-[#00F5D4]">NEXT MILESTONE</div>
            <div className="font-display text-2xl tracking-wide mt-0.5">
              STAGE PFE 2027
            </div>
            <div className="font-mono-tech text-[11px] text-zinc-400">
              FEB 2027 • 4–6 MONTHS • AI / FULL STACK
            </div>
          </div>

          <button
            type="button"
            onClick={() => setHeroLocked((v) => !v)}
            className="inline-flex items-center gap-2 bg-[#00F5D4] px-4 py-2.5 font-mono-tech text-xs font-bold text-[#080B0F] shadow-md hover:bg-[#0E141B] hover:text-[#00F5D4] transition-colors"
          >
            {heroLocked ? <Unlock className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
            {heroLocked ? 'UNLOCK NEURAL FIELD' : 'TAP TO LOCK'}
          </button>
        </div>
      </section>

      {/* 02 // MANIFESTO STATEMENT (MIDNIGHT SLATE + BLOCK WIPE REVEALS) */}
      <section
        id="manifesto"
        className="relative z-10 bg-[#0E141B]/90 bg-contours-dark py-24 sm:py-32 text-[#F3F5F7]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center">
            <div className="mx-auto mb-8 inline-flex items-center gap-3 border border-[#00F5D4]/40 bg-[#00F5D4]/10 px-4 py-1.5 font-mono-tech text-[11px] tracking-[0.2em] text-[#00F5D4]">
              <span>MARRAKECH / KHOURIBGA</span>
              <span>•</span>
              <span>AI & FULL STACK</span>
            </div>

            <div className="space-y-3">
              <div>
                <BlockWipeReveal blockColor="#00F5D4">
                  <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-wide">
                    REDEFINING{' '}
                    <span className="font-serif-editorial italic font-normal text-[#00F5D4]">
                      MODELS
                    </span>
                    , SHIPPING
                  </h2>
                </BlockWipeReveal>
              </div>
              <div>
                <BlockWipeReveal blockColor="#00F5D4" delay={0.1}>
                  <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-wide">
                    REAL{' '}
                    <span className="font-serif-editorial italic font-normal text-[#00F5D4]">
                      SYSTEMS
                    </span>
                    , BRIDGING
                  </h2>
                </BlockWipeReveal>
              </div>
              <div>
                <BlockWipeReveal blockColor="#00F5D4" delay={0.2}>
                  <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl leading-[1.04] tracking-wide">
                    RESEARCH &{' '}
                    <span className="font-serif-editorial italic font-normal text-[#00F5D4]">
                      PRODUCTION
                    </span>
                    .
                  </h2>
                </BlockWipeReveal>
              </div>
            </div>
          </div>

          {/* 3 Scannable Editorial Pillars instead of a dense paragraph */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                num: '01',
                tag: 'APPLIED AI RESEARCH',
                metric: '33.23 dB PSNR • 0.900 SSIM',
                text: 'Low-field MRI super-resolution in PyTorch (Residual U-Net + Monte Carlo Dropout) at SPARK Academy 2026 / MAI Lab.',
              },
              {
                num: '02',
                tag: 'PRODUCTION ENGINEERING',
                metric: '2ND PLACE • RALLY IA 2026',
                text: 'Built Full Stack platforms & AI automation at Atlas Ascenseur Maroc, CODReal SaaS, and ANYS multilingual LLM agent.',
              },
              {
                num: '03',
                tag: 'ACADEMIC EXCELLENCE',
                metric: 'MASTER IA 2025–2027',
                text: "Pursuing Master's in Information Systems & AI at FPK after graduating Valedictorian (BTS) and leading Club Al Khawarizmi.",
              },
            ].map((pillar, i) => (
              <motion.div
                key={pillar.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group border-t-2 border-zinc-800 bg-[#080B0F]/70 p-6 hover:border-[#00F5D4] transition-all"
              >
                <div className="flex items-center justify-between font-mono-tech text-xs">
                  <span className="text-[#00F5D4] font-bold">
                    {pillar.num} // {pillar.tag}
                  </span>
                </div>
                <div className="mt-3 inline-block bg-[#00F5D4]/15 px-2.5 py-1 font-mono-tech text-[11px] font-semibold text-[#00F5D4]">
                  {pillar.metric}
                </div>
                <p className="mt-4 text-sm sm:text-base text-zinc-200 leading-relaxed">
                  {pillar.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 // HORIZONTAL SCROLL STORY TRACK (TITANIUM MIST) */}
      <section ref={trackRef} className="relative z-10 h-[220vh] bg-[#E2E7EC]/85 text-[#0E141B]">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 mb-6 flex items-center justify-between">
            <span className="font-mono-tech text-xs font-bold tracking-widest">
              03 // HORIZONTAL TRAJECTORY
            </span>
            <span className="font-mono-tech text-xs text-black/60">SCROLL →</span>
          </div>

          <motion.div
            style={{ x: horizontalX }}
            className="flex items-center gap-8 px-8 will-change-transform"
          >
            {JOURNEY_CARDS.map((card, i) => (
              <div
                key={card.loc}
                className={`shrink-0 w-[300px] sm:w-[360px] p-7 border transition-all ${
                  i % 2 === 0 ? '-translate-y-4' : 'translate-y-6'
                } ${
                  card.color
                    ? 'bg-[#0E141B] text-[#F3F5F7] border-[#00F5D4]'
                    : 'bg-[#F3F5F7] text-[#0E141B] border-[#0E141B]/20'
                }`}
              >
                <div
                  className={`font-mono-tech text-[11px] font-bold ${
                    card.color ? 'text-[#00F5D4]' : 'text-black/55'
                  }`}
                >
                  {card.loc}
                </div>
                <div className="mt-4 font-display text-3xl sm:text-4xl leading-none">
                  {card.title}
                </div>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    card.color ? 'text-zinc-300' : 'text-black/75'
                  }`}
                >
                  {card.sub}
                </p>
              </div>
            ))}

            {/* Culminating Quote + Signature */}
            <div className="shrink-0 w-[360px] sm:w-[480px] px-6">
              <p className="font-serif-editorial italic text-3xl sm:text-5xl leading-tight text-[#0E141B]">
                &ldquo;From low-field MRI enhancement to production SaaS — every line of code ships with purpose.&rdquo;
              </p>
              <svg viewBox="0 0 220 50" className="mt-4 h-10 w-44 text-[#00A896]" fill="none">
                <path
                  d="M10 38 C 28 8, 45 8, 52 34 C 58 20, 75 18, 88 30 C 102 42, 125 14, 150 26 C 170 35, 192 18, 210 22"
                  stroke="currentColor"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 04 // DUAL DOMAIN SPLIT (AI RESEARCH / FULL STACK) */}
      <section className="relative z-10 bg-[#F3F5F7]/85 py-20 sm:py-28 border-y border-[#0E141B]/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-8 md:grid-cols-2">
          <div className="relative border border-[#0E141B]/15 bg-white p-8 sm:p-12 flex flex-col justify-between min-h-[280px]">
            <div>
              <span className="font-mono-tech text-xs text-[#00A896] font-bold">
                DOMAIN 01
              </span>
              <h3 className="mt-2 font-display text-5xl sm:text-6xl leading-none">
                AI{' '}
                <span className="font-serif-editorial italic font-normal text-[#00A896]">
                  RESEARCH
                </span>
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#0E141B]/75">
                PyTorch, Residual U-Net, DeepLabV3+, LLaMA, NLP/TALN, and Monte Carlo Dropout uncertainty estimation.
              </p>
            </div>
            <div className="mt-8">
              <RollingButton
                onClick={() => scrollTo('systems')}
                className="bg-[#00F5D4] px-5 py-3 font-mono-tech text-xs font-bold text-[#080B0F]"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                EXPLORE AI MODELS
              </RollingButton>
            </div>
          </div>

          <div className="relative border border-[#0E141B]/15 bg-[#0E141B] text-[#F3F5F7] p-8 sm:p-12 flex flex-col justify-between min-h-[280px]">
            <div>
              <span className="font-mono-tech text-xs text-[#00F5D4] font-bold">
                DOMAIN 02
              </span>
              <h3 className="mt-2 font-display text-5xl sm:text-6xl leading-none">
                FULL STACK{' '}
                <span className="font-serif-editorial italic font-normal text-[#64DFDF]">
                  SYSTEMS
                </span>
              </h3>
              <p className="mt-4 text-sm sm:text-base text-zinc-300">
                Python, FastAPI, Next.js, React, TypeScript, PostgreSQL, Oracle 19c, and Dockerized production APIs.
              </p>
            </div>
            <div className="mt-8">
              <RollingButton
                onClick={() => scrollTo('console')}
                className="bg-[#00F5D4] px-5 py-3 font-mono-tech text-xs font-bold text-[#080B0F]"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                RUN AI CONSOLE
              </RollingButton>
            </div>
          </div>
        </div>
      </section>

      {/* 05 // DEPLOYED SYSTEMS HALL OF FAME (VOID OBSIDIAN + CHAMFERED GRID) */}
      <section id="systems" className="relative z-10 bg-[#080B0F]/90 py-24 sm:py-32 text-[#F3F5F7]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <span className="font-mono-tech text-xs text-[#00F5D4]">
                05 // DEPLOYED SYSTEMS
              </span>
              <BlockWipeReveal blockColor="#00F5D4">
                <h2 className="font-display text-5xl sm:text-7xl leading-none mt-2">
                  SYSTEMS{' '}
                  <span className="font-serif-editorial italic font-normal text-[#64DFDF]">
                    HALL OF FAME
                  </span>
                </h2>
              </BlockWipeReveal>
            </div>
            <p className="max-w-md text-sm text-zinc-400">
              Click any chamfered system card to inspect its architecture, metrics, and verified GitHub repository.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-3 lg:h-[520px]">
            {PROJECTS.map((proj, idx) => {
              const isOpen = activeBlade === idx;
              return (
                <motion.div
                  key={proj.id}
                  layout
                  layoutId={isOpen ? `system-card-${proj.id}` : undefined}
                  onMouseEnter={() => setActiveBlade(idx)}
                  onClick={() => {
                    if (isOpen) {
                      setSelectedProject(proj);
                    } else {
                      setActiveBlade(idx);
                    }
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={`relative cursor-pointer overflow-hidden border transition-colors ${
                    isOpen
                      ? 'lg:flex-[4.2] border-[#00F5D4] bg-[#0E141B] shadow-[0_0_45px_rgba(0,245,212,0.14)]'
                      : 'lg:flex-[0.75] border-zinc-800 bg-[#0B0F15] hover:border-zinc-600'
                  }`}
                  data-cursor="pointer"
                >
                  {!isOpen ? (
                    /* Collapsed Kinetic Blade */
                    <div className="flex lg:flex-col items-center justify-between h-full p-4 lg:py-6">
                      <span className="font-display text-2xl lg:text-3xl text-[#00F5D4]">
                        {proj.num}
                      </span>
                      <span className="font-mono-tech text-xs font-bold tracking-widest text-zinc-300 lg:[writing-mode:vertical-rl] lg:rotate-180 truncate max-w-[200px] lg:max-h-[280px]">
                        {proj.title.split('—')[0].trim().toUpperCase()}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-[#00F5D4]/60" />
                    </div>
                  ) : (
                    /* Expanded Interactive Showcase Blade */
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full flex-col justify-between p-6 sm:p-8"
                    >
                      <div className="flex items-center justify-between font-mono-tech text-xs">
                        <span className="text-[#00F5D4] font-bold">
                          {proj.num} // {proj.badge}
                        </span>
                        <span className="bg-[#00F5D4]/15 px-2.5 py-1 text-[11px] text-[#00F5D4]">
                          {proj.metric}
                        </span>
                      </div>

                      <div className="my-4">
                        <ProjectVisual projectId={proj.id} />
                      </div>

                      <div>
                        <h3 className="font-display text-2xl sm:text-4xl text-[#F3F5F7] leading-tight">
                          <ScrambleText text={proj.title} />
                        </h3>
                        <p className="mt-2 text-sm text-zinc-300 leading-relaxed line-clamp-2">
                          {proj.story?.impact || proj.summary[lang] || proj.summary.en}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {proj.stack.map((s) => (
                            <span
                              key={s}
                              className="bg-[#080B0F] border border-zinc-800 px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-300"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between pt-4 border-t border-zinc-800/80 font-mono-tech text-xs">
                        <span className="text-[#00F5D4] font-bold">
                          CLICK AGAIN FOR FULL STORY
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#00F5D4]" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 // INTERACTIVE AI CONSOLE SHOWCASE */}
      <section id="console" className="relative z-10 bg-[#F3F5F7]/85 bg-contours-light py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <span className="font-mono-tech text-xs font-bold text-[#00A896]">
              06 // LIVE TELEMETRY
            </span>
            <BlockWipeReveal blockColor="#0E141B">
              <h2 className="font-display text-5xl sm:text-6xl leading-[0.92]">
                INTERACTIVE{' '}
                <span className="font-serif-editorial italic font-normal text-[#00A896]">
                  AI AGENT
                </span>
              </h2>
            </BlockWipeReveal>
            <p className="text-base text-[#0E141B]/75 leading-relaxed">
              Test my profile fit, inspect my PyTorch MRI architecture, or query my Rally IA award-winning NLP agent directly from the console.
            </p>
            <div className="pt-2">
              <RollingButton
                href="/CV_Adil_Chagri_2027.pdf"
                download="CV_Adil_Chagri_2027.pdf"
                className="bg-[#00F5D4] px-6 py-3.5 font-mono-tech text-xs font-bold text-[#080B0F]"
                icon={<Download className="h-4 w-4" />}
              >
                {t.contact.cvBtn}
              </RollingButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InteractiveAIConsole />
          </div>
        </div>
      </section>

      {/* 07 // TECH ECOSYSTEM & DUAL-DIRECTION MARQUEE */}
      <section className="relative z-10 overflow-hidden bg-[#E2E7EC]/85 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 relative">
          <div className="pointer-events-none font-serif-editorial italic text-7xl sm:text-9xl text-[#00F5D4]/60 -rotate-3 select-none">
            Tech Stack
          </div>
          <h2 className="-mt-10 sm:-mt-14 font-display text-4xl sm:text-6xl text-[#0E141B] relative z-10">
            TOOLS & FRAMEWORKS
          </h2>
        </div>

        <div className="mt-10 space-y-3 overflow-hidden">
          <div className="animate-marquee font-display text-3xl sm:text-5xl text-[#0E141B]/85 gap-10">
            {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10">
                <span>{item}</span>
                <span className="text-[#00A896]">•</span>
              </span>
            ))}
          </div>
          <div className="animate-marquee-reverse font-mono-tech text-sm sm:text-base font-bold text-[#0E141B]/55 gap-8">
            {[...STACK_MARQUEE, ...STACK_MARQUEE].map((item, i) => (
              <span key={`rev-${item}-${i}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span>//</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 08 // RADIAL FAN-OUT EXPERIENCE & ACHIEVEMENTS */}
      <section id="experience" ref={fanRef} className="relative z-10 bg-[#F3F5F7]/85 py-24 sm:py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-8">
          <span className="font-mono-tech text-xs font-bold text-[#00A896]">
            08 // TRACK RECORD
          </span>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl">
            EXPERIENCE{' '}
            <span className="font-serif-editorial italic font-normal text-[#00A896]">
              & MILESTONES
            </span>
          </h2>

          <div className="mt-14 flex flex-wrap lg:flex-nowrap items-center justify-center gap-4 lg:gap-0">
            {TIMELINE.map((item, idx) => (
              <FanCard
                key={item.title}
                item={item}
                idx={idx}
                fanSpread={fanSpread}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 09 // NOTCHED CYAN-FRAMED FOOTER */}
      <footer id="contact" className="relative z-10 bg-[#00F5D4]/95 p-3 sm:p-5 text-[#F3F5F7]">
        <div className="relative mx-auto max-w-7xl bg-[#0E141B] bg-contours-dark px-6 py-16 sm:px-12 sm:py-20">
          {/* Top-center notch */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-b-xl bg-[#00F5D4] px-6 py-1 font-mono-tech text-[11px] font-bold text-[#080B0F]">
            ADIL CHAGRI // PFE 2027
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-center text-center lg:text-left">
            <div className="lg:col-span-5 space-y-4">
              <BlockWipeReveal blockColor="#00F5D4">
                <h2 className="font-display text-5xl sm:text-6xl leading-[0.88]">
                  ALWAYS{' '}
                  <span className="font-serif-editorial italic font-normal text-[#64DFDF]">
                    BUILDING
                  </span>{' '}
                  THE FUTURE.
                </h2>
              </BlockWipeReveal>
              <p className="max-w-lg text-sm sm:text-base text-zinc-400 mx-auto lg:mx-0">
                {t.contact.subtitle}
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
                <RollingButton
                  href="mailto:adilchagri7@gmail.com"
                  className="bg-[#00F5D4] px-6 py-3.5 font-mono-tech text-xs font-bold text-[#080B0F]"
                  icon={<Mail className="h-4 w-4" />}
                >
                  {t.contact.emailBtn}
                </RollingButton>
                <RollingButton
                  href="https://wa.me/212770498926"
                  className="border border-zinc-700 px-6 py-3.5 font-mono-tech text-xs font-bold text-[#F3F5F7] hover:border-[#00F5D4]"
                  icon={<MessageCircle className="h-4 w-4" />}
                >
                  {t.contact.waBtn}
                </RollingButton>
              </div>
            </div>

            <div className="lg:col-span-3 flex justify-center">
              <div className="chamfer-card h-56 w-44 overflow-hidden border border-[#00F5D4]/40 bg-[#F3F5F7]">
                <img
                  src="/adil-portrait.jpg"
                  alt="Adil Chagri"
                  className="h-full w-full object-cover object-top mix-blend-multiply"
                />
              </div>
            </div>

            <div className="lg:col-span-2 space-y-2 font-mono-tech text-xs">
              <div className="text-[#00F5D4] font-bold mb-3">SECTIONS</div>
              <button type="button" onClick={() => scrollTo('top')} className="block hover:text-[#00F5D4] mx-auto lg:mx-0">
                HOME
              </button>
              <button type="button" onClick={() => scrollTo('manifesto')} className="block hover:text-[#00F5D4] mx-auto lg:mx-0">
                MANIFESTO
              </button>
              <button type="button" onClick={() => scrollTo('systems')} className="block hover:text-[#00F5D4] mx-auto lg:mx-0">
                SYSTEMS
              </button>
              <button type="button" onClick={() => scrollTo('experience')} className="block hover:text-[#00F5D4] mx-auto lg:mx-0">
                TRACK RECORD
              </button>
            </div>

            <div className="lg:col-span-2 space-y-2 font-mono-tech text-xs">
              <div className="text-[#00F5D4] font-bold mb-3">CONNECT</div>
              <a href="https://github.com/Adilchagri" target="_blank" rel="noreferrer" className="flex items-center justify-center lg:justify-start gap-2 hover:text-[#00F5D4]">
                <Github className="h-3.5 w-3.5" /> GITHUB
              </a>
              <a href="https://www.linkedin.com/in/adilchagri/" target="_blank" rel="noreferrer" className="flex items-center justify-center lg:justify-start gap-2 hover:text-[#00F5D4]">
                <Linkedin className="h-3.5 w-3.5" /> LINKEDIN
              </a>
              <div className="text-zinc-400 pt-2">+212 770 498 926</div>
              <div className="text-zinc-400">adilchagri7@gmail.com</div>
            </div>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 pt-3 font-mono-tech text-[11px] font-bold text-[#080B0F]">
          <span>© 2026 ADIL CHAGRI. ALL RIGHTS RESERVED.</span>
          <span>MARRAKECH / KHOURIBGA • MOROCCO</span>
        </div>
      </footer>

      {/* CASE STUDY MODAL */}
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
              layoutId={`system-card-${selectedProject.id}`}
              initial={{ opacity: 0.9 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="chamfer-card relative w-full max-w-xl border border-[#00F5D4]/40 bg-[#0E141B] p-6 sm:p-8 text-[#F3F5F7]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="absolute right-5 top-5 border border-zinc-700 p-2 text-zinc-400 hover:border-[#00F5D4] hover:text-[#00F5D4]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono-tech text-xs text-[#00F5D4]">
                {selectedProject.num} // {selectedProject.badge}
              </span>
              <h3 className="mt-2 mb-4 text-2xl font-bold">{selectedProject.title}</h3>

              <ProjectVisual projectId={selectedProject.id} />

              {selectedProject.story ? (
                <div className="mt-5 space-y-3 text-sm leading-relaxed">
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold text-[#00F5D4]">
                      01 // THE CHALLENGE
                    </span>
                    <p className="text-zinc-300 mt-0.5">{selectedProject.story.challenge}</p>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold text-[#00F5D4]">
                      02 // THE ARCHITECTURE
                    </span>
                    <p className="text-zinc-300 mt-0.5">{selectedProject.story.solution}</p>
                  </div>
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold text-[#00F5D4]">
                      03 // THE IMPACT
                    </span>
                    <p className="text-zinc-100 font-medium mt-0.5">{selectedProject.story.impact}</p>
                  </div>
                </div>
              ) : (
                <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed">
                  {selectedProject.summary[lang] || selectedProject.summary.en}
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                {selectedProject.stack.map((s) => (
                  <span
                    key={s}
                    className="border border-zinc-700 bg-[#080B0F] px-2.5 py-1 font-mono-tech text-xs text-zinc-200"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-7">
                <RollingButton
                  href={selectedProject.repo}
                  className="bg-[#00F5D4] px-5 py-3 font-mono-tech text-xs font-bold text-[#080B0F]"
                  icon={<Github className="h-4 w-4" />}
                >
                  {t.projects.codeBtn}
                </RollingButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
