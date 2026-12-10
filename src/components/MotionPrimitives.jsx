import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';

export function TelemetryPreloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 850;
    let raf;
    const tick = (now) => {
      const pct = Math.min(100, Math.round(((now - start) / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 160);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.65, 0.05, 0, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#00F5D4] p-6 sm:p-10 text-[#080B0F]"
        >
          <div className="flex items-center justify-between font-mono-tech text-xs font-bold">
            <span>AC // NEURAL ARCHITECTURE</span>
            <span>PFE 2027</span>
          </div>
          <div className="flex items-end justify-between">
            <div className="font-display text-6xl sm:text-9xl leading-none tracking-tight">
              ADIL CHAGRI
            </div>
            <div className="font-mono-tech text-3xl sm:text-5xl font-bold">
              {String(progress).padStart(3, '0')}%
            </div>
          </div>
          <div className="h-1 w-full bg-[#080B0F]/20 overflow-hidden">
            <div
              className="h-full bg-[#080B0F] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function MagneticCursor() {
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 450, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 450, damping: 32 });
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      const target = e.target.closest('a, button, [data-cursor="pointer"]');
      setHovered(Boolean(target));
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [cursorX, cursorY]);

  return (
    <motion.div
      style={{ x: springX, y: springY }}
      animate={{
        scale: hovered ? 2.1 : 1,
        borderColor: hovered ? '#00F5D4' : 'rgba(0, 245, 212, 0.55)',
      }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 mix-blend-difference"
    />
  );
}

/**
 * Lando Norris-style solid rectangular block-wipe text reveal
 */
export function BlockWipeReveal({
  children,
  blockColor = '#00F5D4',
  delay = 0,
  className = '',
}) {
  return (
    <div className={`relative inline-block overflow-hidden ${className}`}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.01, delay: delay + 0.28 }}
      >
        {children}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        whileInView={{
          scaleX: [0, 1, 1, 0],
          originX: [0, 0, 1, 1],
        }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{
          duration: 0.65,
          delay,
          times: [0, 0.45, 0.55, 1],
          ease: [0.65, 0.05, 0, 1],
        }}
        style={{ backgroundColor: blockColor }}
        className="pointer-events-none absolute inset-0 z-10"
      />
    </div>
  );
}

/**
 * Magnetic Pull + Rolling SplitText button on hover
 */
export function RollingButton({
  href,
  onClick,
  download,
  children,
  className = '',
  icon,
}) {
  const btnRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 320, damping: 20 });
  const sy = useSpring(my, { stiffness: 320, damping: 20 });

  const handleMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    mx.set((e.clientX - (rect.left + rect.width / 2)) * 0.25);
    my.set((e.clientY - (rect.top + rect.height / 2)) * 0.25);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const inner = (
    <span className="relative inline-flex items-center gap-2 overflow-hidden h-5">
      <span className="inline-flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.65,0.05,0,1)] group-hover:-translate-y-full">
        {children}
        {icon}
      </span>
      <span
        aria-hidden="true"
        className="absolute left-0 top-full inline-flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.65,0.05,0,1)] group-hover:-translate-y-full"
      >
        {children}
        {icon}
      </span>
    </span>
  );

  if (href) {
    return (
      <motion.a
        ref={btnRef}
        style={{ x: sx, y: sy }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        href={href}
        download={download}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer' : undefined}
        className={`group inline-flex items-center justify-center ${className}`}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={btnRef}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center justify-center ${className}`}
    >
      {inner}
    </motion.button>
  );
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

export function ScrambleText({ text, className = '' }) {
  const [display, setDisplay] = useState(text);

  const trigger = () => {
    let step = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, i) =>
            ch === ' ' || i < step
              ? text[i]
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join('')
      );
      step += 0.65;
      if (step >= text.length) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, 24);
  };

  return (
    <span onMouseEnter={trigger} className={className}>
      {display}
    </span>
  );
}

const MENU_PREVIEWS = [
  { label: 'AI RESEARCH', metric: '33.23 dB PSNR', sub: 'SPARK MRI U-NET' },
  { label: 'NLP & AGENTS', metric: '2ND PLACE', sub: 'RALLY IA MERZOGA' },
  { label: 'FULL STACK', metric: 'PRODUCTION', sub: 'CODREAL & ATLAS' },
  { label: 'DATA & ORACLE', metric: '83.6% ACC', sub: 'DEEPGLOBE & SQL' },
];

export function FullScreenMenu({ open, onClose, activeSection, onNavigate }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.65, ease: [0.65, 0.05, 0, 1] }}
          className="fixed inset-0 z-[80] bg-[#0E141B] bg-contours-dark text-[#F3F5F7] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono-tech text-xs font-bold text-[#00F5D4]">
              ADIL CHAGRI // NAVIGATION
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-11 w-11 items-center justify-center border border-[#00F5D4]/40 text-[#00F5D4] hover:bg-[#00F5D4] hover:text-[#080B0F] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="my-auto grid grid-cols-1 gap-10 lg:grid-cols-12 items-center py-8">
            {/* Left 2x2 Visual Domain Grid */}
            <div className="hidden lg:grid lg:col-span-5 grid-cols-2 gap-4">
              {MENU_PREVIEWS.map((card, i) => (
                <div
                  key={card.label}
                  className={`border p-5 transition-all ${
                    i === 0
                      ? 'border-[#00F5D4] bg-[#00F5D4]/10 text-[#F3F5F7]'
                      : 'border-zinc-800 bg-[#080B0F]/70 text-zinc-400 hover:border-[#00F5D4]/50 hover:text-white'
                  }`}
                >
                  <div className="font-mono-tech text-[10px] text-[#00F5D4]">
                    0{i + 1} // {card.label}
                  </div>
                  <div className="mt-4 font-display text-2xl">{card.metric}</div>
                  <div className="font-mono-tech text-[11px] mt-1">{card.sub}</div>
                </div>
              ))}
            </div>

            {/* Right Oversized Stacked Links */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-3">
              {[
                { id: 'top', label: 'HOME' },
                { id: 'manifesto', label: 'MANIFESTO' },
                { id: 'systems', label: 'SYSTEMS HALL OF FAME' },
                { id: 'console', label: 'AI AGENT & STACK' },
                { id: 'experience', label: 'TRACK RECORD' },
              ].map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => {
                      onNavigate(link.id);
                      onClose();
                    }}
                    className="group relative text-left"
                  >
                    <span
                      className={`font-display text-4xl sm:text-6xl lg:text-7xl tracking-tight transition-colors ${
                        isActive ? 'text-[#00F5D4]' : 'text-[#F3F5F7] group-hover:text-[#00F5D4]'
                      }`}
                    >
                      {link.label}
                    </span>
                    {isActive && (
                      <svg
                        viewBox="0 0 220 14"
                        className="mt-1 h-3 w-44 text-[#00F5D4]"
                        fill="none"
                      >
                        <path
                          d="M2 7 Q 28 1, 55 7 T 110 7 T 165 7 T 218 7"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </button>
                );
              })}

              <div className="pt-6">
                <RollingButton
                  href="mailto:adilchagri7@gmail.com"
                  className="bg-[#00F5D4] px-6 py-3 font-mono-tech text-xs font-bold text-[#080B0F]"
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  HIRE FOR PFE 2027
                </RollingButton>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800 pt-4 font-mono-tech text-xs text-zinc-400">
            <span>adilchagri7@gmail.com • +212 770 498 926</span>
            <div className="flex gap-5">
              <a
                href="https://github.com/Adilchagri"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#00F5D4]"
              >
                GITHUB
              </a>
              <a
                href="https://www.linkedin.com/in/adilchagri/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#00F5D4]"
              >
                LINKEDIN
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
