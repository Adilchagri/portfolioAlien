import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import { Cpu, Play, Terminal } from 'lucide-react';

/**
 * Persistent full-website WebGL GLSL Shader Background (reacts to time, cursor, and scroll)
 */
export function GlobalShaderBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uRes: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec2 uMouse;
        uniform float uScroll;
        uniform vec2 uRes;
        varying vec2 vUv;

        void main() {
          vec2 uv = vUv;
          float aspect = uRes.x / max(uRes.y, 1.0);
          vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
          vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

          float dist = length(p - m);
          float ripple = sin(dist * 14.0 - uTime * 2.2) * exp(-dist * 2.4);

          float wave1 = sin(p.x * 4.5 + uTime * 0.45 + uScroll * 6.0) * cos(p.y * 4.0 - uTime * 0.35);
          float wave2 = sin((p.x + p.y) * 6.0 - uTime * 0.6 + ripple * 2.5);
          float contour = smoothstep(0.12, 0.16, abs(fract((wave1 + wave2) * 1.4) - 0.5));

          vec3 cyan = vec3(0.0, 0.96, 0.83);
          vec3 teal = vec3(0.0, 0.55, 0.58);
          vec3 col = mix(teal, cyan, 0.5 + 0.5 * sin(uTime * 0.4 + uScroll * 4.0));

          float glow = exp(-dist * 2.8) * 0.28;
          float alpha = (1.0 - contour) * 0.14 + glow;
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
    scene.add(quad);

    let targetX = 0.5;
    let targetY = 0.5;
    const onMove = (e) => {
      targetX = e.clientX / window.innerWidth;
      targetY = 1.0 - e.clientY / window.innerHeight;
    };
    const onScroll = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      uniforms.uScroll.value = window.scrollY / maxScroll;
    };
    const onResize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight);
      uniforms.uRes.value.set(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.x += (targetX - uniforms.uMouse.value.x) * 0.08;
      uniforms.uMouse.value.y += (targetY - uniforms.uMouse.value.y) * 0.08;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none fixed inset-0 z-[15]" />;
}

export function NeuralFieldCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const nodeCount = 85;
    const positions = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4;
      velocities.push({
        x: (Math.random() - 0.5) * 0.008,
        y: (Math.random() - 0.5) * 0.008,
        z: (Math.random() - 0.5) * 0.006,
      });
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x00f5d4,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
    });
    const points = new THREE.Points(pointsGeo, pointsMat);
    scene.add(points);

    const maxLines = nodeCount * 10;
    const linePositions = new Float32Array(maxLines * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00f5d4,
      transparent: true,
      opacity: 0.24,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(lines);

    let mouseX = 0;
    let mouseY = 0;
    const onMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let raf;
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const posAttr = pointsGeo.attributes.position;
      const arr = posAttr.array;

      for (let i = 0; i < nodeCount; i++) {
        arr[i * 3] += velocities[i].x;
        arr[i * 3 + 1] += velocities[i].y;
        arr[i * 3 + 2] += velocities[i].z;

        if (Math.abs(arr[i * 3]) > 4.6) velocities[i].x *= -1;
        if (Math.abs(arr[i * 3 + 1]) > 2.9) velocities[i].y *= -1;
        if (Math.abs(arr[i * 3 + 2]) > 2.1) velocities[i].z *= -1;
      }
      posAttr.needsUpdate = true;

      let lineIdx = 0;
      const threshold = 1.65;
      for (let i = 0; i < nodeCount && lineIdx < maxLines; i++) {
        for (let j = i + 1; j < nodeCount && lineIdx < maxLines; j++) {
          const dx = arr[i * 3] - arr[j * 3];
          const dy = arr[i * 3 + 1] - arr[j * 3 + 1];
          const dz = arr[i * 3 + 2] - arr[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < threshold) {
            linePositions[lineIdx * 6] = arr[i * 3];
            linePositions[lineIdx * 6 + 1] = arr[i * 3 + 1];
            linePositions[lineIdx * 6 + 2] = arr[i * 3 + 2];
            linePositions[lineIdx * 6 + 3] = arr[j * 3];
            linePositions[lineIdx * 6 + 4] = arr[j * 3 + 1];
            linePositions[lineIdx * 6 + 5] = arr[j * 3 + 2];
            lineIdx++;
          }
        }
      }
      lineGeo.setDrawRange(0, lineIdx * 2);
      lineGeo.attributes.position.needsUpdate = true;

      scene.rotation.y += (mouseX * 0.28 - scene.rotation.y) * 0.04;
      scene.rotation.x += (mouseY * 0.18 - scene.rotation.x) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 opacity-75" />;
}

/**
 * Lando Norris-style centered Hero Portrait with 3D mouse tilt + liquid-blob neural reveal
 */
export function LandoHeroPortrait({ locked = false }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [blobs, setBlobs] = useState([]);

  const handleMove = (e) => {
    if (locked || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    setTilt({
      rx: -((py / 100) - 0.5) * 12,
      ry: ((px / 100) - 0.5) * 12,
    });

    const id = `${Date.now()}-${Math.random()}`;
    setBlobs((prev) => [...prev.slice(-9), { id, x: px, y: py, r: 16 + (prev.length % 3) * 5 }]);
  };

  useEffect(() => {
    if (blobs.length === 0) return;
    const timer = setTimeout(() => {
      setBlobs((prev) => prev.slice(1));
    }, 550);
    return () => clearTimeout(timer);
  }, [blobs]);

  const clipPolygon =
    blobs.length > 0
      ? `circle(${blobs[blobs.length - 1].r}% at ${blobs[blobs.length - 1].x}% ${blobs[blobs.length - 1].y}%)`
      : 'circle(0% at 50% 50%)';

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setTilt({ rx: 0, ry: 0 });
        setBlobs([]);
      }}
      style={{ perspective: 1100 }}
      className="relative mx-auto flex h-[370px] w-[300px] sm:h-[470px] sm:w-[390px] items-end justify-center select-none"
      data-cursor="pointer"
    >
      <motion.div
        animate={{ rotateX: locked ? 0 : tilt.rx, rotateY: locked ? 0 : tilt.ry }}
        transition={{ type: 'spring', stiffness: 190, damping: 22 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full flex items-end justify-center"
      >
        {/* Base Studio Portrait blended seamlessly into Alabaster canvas */}
        <img
          src="/adil-portrait.jpg"
          alt="Adil Chagri"
          className="h-full w-full object-contain object-bottom mix-blend-multiply drop-shadow-[0_20px_35px_rgba(14,20,27,0.18)]"
        />

        {/* Lando-style Liquid-Blob Cyber Neural Reveal Layer */}
        <div
          style={{
            clipPath: clipPolygon,
            transition: 'clip-path 0.14s ease-out',
          }}
          className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden"
        >
          <img
            src="/adil-portrait.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-contain object-bottom contrast-150 saturate-0 invert brightness-95"
          />
          <div className="absolute inset-0 bg-[#00F5D4]/35 mix-blend-screen" />
          <svg
            viewBox="0 0 300 380"
            className="absolute inset-0 h-full w-full opacity-55"
            fill="none"
          >
            <circle cx="150" cy="145" r="95" stroke="#00F5D4" strokeWidth="1.2" strokeDasharray="5 5" />
            <circle cx="150" cy="145" r="128" stroke="#00F5D4" strokeWidth="0.8" strokeDasharray="2 6" />
            <path d="M40 145 H260 M150 30 V270" stroke="#00F5D4" strokeWidth="0.7" opacity="0.7" />
          </svg>
        </div>

        {/* Trailing liquid rings */}
        {blobs.map((b) => (
          <motion.span
            key={b.id}
            initial={{ scale: 0.4, opacity: 0.7 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.55 }}
            style={{ left: `${b.x}%`, top: `${b.y}%` }}
            className="pointer-events-none absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00F5D4]/70"
          />
        ))}
      </motion.div>
    </div>
  );
}

const CONSOLE_PROMPTS = [
  {
    id: 'fit',
    cmd: 'analyze_fit("AI / FullStack PFE")',
    response:
      'MATCH SCORE: 98.4% — Master IA (FPK 2025–2027) + PyTorch MRI Research (33.23 dB PSNR) + Production FastAPI/React at Atlas Ascenseur Maroc. Ready Feb 2027 (4–6 months).',
  },
  {
    id: 'mri',
    cmd: 'inspect_model("SPARK_MRI_UNet")',
    response:
      'ARCHITECTURE: Residual U-Net (PyTorch) | LOSS: L1 + SSIM + Sobel Gradient | RESULT: 33.23 dB PSNR, 0.900 SSIM on 64mT→3T paired clinical MRI + Monte Carlo Dropout uncertainty.',
  },
  {
    id: 'anys',
    cmd: 'run_agent("ANYS_Multilingual")',
    response:
      'STATUS: 2nd Place @ Rally IA Merzoga 2026 | STACK: Python, FastAPI, LLaMA, NLP | LANGUAGES: French, Arabic, Moroccan Darija with real-time hybrid scoring.',
  },
];

export function InteractiveAIConsole() {
  const [activeId, setActiveId] = useState('fit');
  const [typed, setTyped] = useState('');

  const current = CONSOLE_PROMPTS.find((p) => p.id === activeId) || CONSOLE_PROMPTS[0];

  useEffect(() => {
    let idx = 0;
    const text = current.response;
    const timer = setInterval(() => {
      idx += 2;
      setTyped(text.slice(0, idx));
      if (idx >= text.length) clearInterval(timer);
    }, 14);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <div className="rounded-2xl border border-[#0E141B]/15 bg-[#080B0F] p-5 sm:p-6 text-[#F3F5F7] shadow-2xl">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
        <div className="flex items-center gap-2 font-mono-tech text-xs text-[#00F5D4]">
          <Terminal className="h-4 w-4" />
          <span>ADIL_AI_AGENT // INTERACTIVE</span>
        </div>
        <span className="inline-flex items-center gap-1.5 font-mono-tech text-[10px] text-[#00F5D4]">
          <span className="h-2 w-2 rounded-full bg-[#00F5D4] animate-ping" />
          INFERENCE READY
        </span>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {CONSOLE_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveId(p.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-tech text-[11px] transition-all ${
              activeId === p.id
                ? 'bg-[#00F5D4] font-bold text-[#080B0F]'
                : 'border border-zinc-800 bg-zinc-900/90 text-zinc-300 hover:border-[#00F5D4]/60'
            }`}
          >
            <Play className="h-3 w-3" />
            {p.cmd}
          </button>
        ))}
      </div>

      <div className="min-h-[96px] rounded-xl border border-zinc-800/90 bg-[#05070A] p-4 font-mono-tech text-xs leading-relaxed text-zinc-200">
        <div className="text-[#00F5D4] mb-1.5">$ {current.cmd}</div>
        <div>
          {typed}
          <span className="inline-block w-2 h-3.5 bg-[#00F5D4] ml-1 animate-pulse align-middle" />
        </div>
      </div>
    </div>
  );
}

const PIPELINE_STAGES = [
  {
    id: 'ingest',
    step: '01',
    title: 'DATA & SIGNALS',
    tools: 'SQL • Oracle 19c • PostgreSQL • Pandas • OpenCV',
    proof: 'Structured clinical MRI volumes, satellite tiles, and enterprise maintenance databases.',
  },
  {
    id: 'model',
    step: '02',
    title: 'DEEP LEARNING & NLP',
    tools: 'PyTorch • Residual U-Net • DeepLabV3+ • LLaMA',
    proof: '33.23 dB PSNR on 64mT→3T MRI enhancement & 83.6% Pixel Accuracy on DeepGlobe.',
  },
  {
    id: 'eval',
    step: '03',
    title: 'UNCERTAINTY & EVAL',
    tools: 'Monte Carlo Dropout • Hybrid Loss • Hybrid Scoring',
    proof: 'Epistemic uncertainty estimation & real-time multilingual scoring (2nd Place Rally IA).',
  },
  {
    id: 'deploy',
    step: '04',
    title: 'PRODUCTION API & UI',
    tools: 'FastAPI • Next.js • React • TypeScript • Docker',
    proof: 'Shipped CODReal SaaS, Atlas Ascenseur platforms, and automated AI workflows.',
  },
];

export function PipelineVisualizer() {
  const [active, setActive] = useState(0);

  return (
    <div className="rounded-3xl border border-zinc-800 bg-[#121216] p-6">
      <div className="flex items-center justify-between mb-5">
        <span className="font-mono-tech text-xs text-[#D2FF00] flex items-center gap-2">
          <Cpu className="h-4 w-4" />
          INTERACTIVE ML ENGINEERING PIPELINE (CLICK STAGES)
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {PIPELINE_STAGES.map((st, idx) => (
          <button
            key={st.id}
            type="button"
            onClick={() => setActive(idx)}
            className={`relative rounded-xl p-3 text-left transition-all border ${
              active === idx
                ? 'border-[#D2FF00] bg-[#D2FF00]/10 shadow-[0_0_25px_rgba(210,255,0,0.15)]'
                : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-600'
            }`}
          >
            <div className="font-mono-tech text-[10px] text-[#D2FF00]">{st.step}</div>
            <div className="font-mono-tech text-xs font-bold text-[#F4F4F0] mt-1">
              {st.title}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={PIPELINE_STAGES[active].id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="rounded-2xl border border-zinc-800 bg-[#09090B] p-4"
        >
          <div className="font-mono-tech text-xs text-[#D2FF00]">
            {PIPELINE_STAGES[active].tools}
          </div>
          <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
            {PIPELINE_STAGES[active].proof}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
