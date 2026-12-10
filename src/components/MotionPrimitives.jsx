import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';

export function TelemetryPreloader({ onDone }) {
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
        setTimeout(() => {
          setVisible(false);
          onDone?.();
        }, 180);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.65, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0A0A0B] p-6 sm:p-10 border-b-2 border-[#D2FF00]"
        >
          <div className="flex items-center justify-between font-mono-tech text-xs text-[#D2FF00]">
            <span>ADIL CHAGRI // SYSTEM BOOT</span>
            <span>PFE 2027</span>
          </div>
          <div className="flex items-end justify-between">
            <div className="font-display text-6xl sm:text-8xl tracking-tight text-[#F4F4F0]">
              LOADING<span className="text-[#D2FF00]">.</span>
            </div>
            <div className="font-mono-tech text-4xl sm:text-6xl font-bold text-[#D2FF00]">
              {String(progress).padStart(3, '0')}%
            </div>
          </div>
          <div className="h-1 w-full bg-zinc-900 overflow-hidden">
            <div
              className="h-full bg-[#D2FF00] transition-all duration-75"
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
        borderColor: hovered ? '#D2FF00' : 'rgba(210, 255, 0, 0.55)',
      }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden md:block h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 mix-blend-difference"
    />
  );
}

export function SplitReveal({ children, delay = 0, className = '' }) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '110%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function TiltCard({ children, className = '', onClick }) {
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: -(py - 0.5) * 9,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  return (
    <motion.div
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt((t) => ({ ...t, rx: 0, ry: 0, active: false }))}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      style={{
        transformStyle: 'preserve-3d',
        backgroundImage: tilt.active
          ? `radial-gradient(280px circle at ${tilt.mx}% ${tilt.my}%, rgba(210, 255, 0, 0.14), transparent 70%)`
          : undefined,
      }}
      className={className}
      data-cursor="pointer"
    >
      {children}
    </motion.div>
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
          .map((ch, i) => (ch === ' ' || i < step ? text[i] : CHARS[Math.floor(Math.random() * CHARS.length)]))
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

export function WireframeGlobe() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 320;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 3.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const geo = new THREE.IcosahedronGeometry(1.15, 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xd2ff00,
      wireframe: true,
      transparent: true,
      opacity: 0.38,
    });
    const sphere = new THREE.Mesh(geo, mat);
    scene.add(sphere);

    const innerGeo = new THREE.IcosahedronGeometry(0.75, 1);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0xf4f4f0,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const inner = new THREE.Mesh(innerGeo, innerMat);
    scene.add(inner);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    };
    window.addEventListener('mousemove', onMove);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      sphere.rotation.y += 0.004 + mouseX * 0.01;
      sphere.rotation.x += 0.002 + mouseY * 0.01;
      inner.rotation.y -= 0.005;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="h-64 w-64 sm:h-80 sm:w-80 mx-auto opacity-90" />;
}
