import { motion } from 'framer-motion';

export function ProjectVisual({ projectId }) {
  switch (projectId) {
    case 'spark-mri':
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] flex items-center justify-between px-4">
          {/* Simulated Brain MRI Scan Circles */}
          <div className="relative h-24 w-24 rounded-full border border-zinc-700/80 flex items-center justify-center">
            <div className="h-16 w-16 rounded-full border border-dashed border-[#00F5D4]/60 animate-spin" style={{ animationDuration: '14s' }} />
            <div className="absolute h-8 w-8 rounded-full bg-[#00F5D4]/20 blur-sm" />
            <span className="font-mono-tech text-[9px] text-[#00F5D4]">64mT→3T</span>
          </div>
          {/* Sweeping Laser Scanline */}
          <motion.div
            animate={{ x: ['-100%', '220%'] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-[#00F5D4]/30 to-transparent"
          />
          <div className="text-right font-mono-tech">
            <div className="text-[10px] text-zinc-500">RESIDUAL U-NET</div>
            <div className="text-lg font-bold text-[#00F5D4]">33.23 dB</div>
            <div className="text-[10px] text-zinc-300">SSIM 0.900</div>
          </div>
        </div>
      );

    case 'anys-ai':
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] flex flex-col justify-between p-3.5">
          <div className="flex items-center justify-between font-mono-tech text-[10px]">
            <span className="text-[#00F5D4]">FR • AR • DARIJA</span>
            <span className="text-zinc-400">LLaMA + NLP</span>
          </div>
          <div className="flex items-end gap-1.5 h-12">
            {[42, 78, 55, 95, 68, 88, 48, 92, 74, 60, 85, 50].map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: [`${h * 0.45}%`, `${h}%`, `${h * 0.55}%`] }}
                transition={{ duration: 1.4, delay: i * 0.08, repeat: Infinity, ease: 'easeInOut' }}
                className="flex-1 rounded-t bg-[#00F5D4]/80"
              />
            ))}
          </div>
          <div className="font-mono-tech text-[10px] text-zinc-400">
            HYBRID SCORING • 2ND PLACE RALLY IA
          </div>
        </div>
      );

    case 'codreal':
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] flex flex-col justify-between p-3.5">
          <div className="flex items-center justify-between font-mono-tech text-[10px]">
            <span className="text-zinc-400">REAL ROAS TELEMETRY</span>
            <span className="text-[#00F5D4] font-bold">+34.8% NET</span>
          </div>
          <svg viewBox="0 0 240 60" className="h-14 w-full" fill="none">
            <motion.path
              d="M4 50 L40 42 L78 46 L116 26 L154 30 L195 14 L236 6"
              stroke="#00F5D4"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
            />
          </svg>
          <div className="font-mono-tech text-[10px] text-zinc-500">
            NEXT.JS • FASTAPI • POSTGRESQL
          </div>
        </div>
      );

    case 'deepglobe':
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] p-3 flex items-center justify-between gap-4">
          <div className="grid grid-cols-4 gap-1 w-28 h-24 shrink-0">
            {[
              '#00F5D4', '#164E63', '#00F5D4', '#0F766E',
              '#164E63', '#00F5D4', '#1E293B', '#00F5D4',
              '#0F766E', '#1E293B', '#00F5D4', '#164E63',
            ].map((c, idx) => (
              <motion.div
                key={idx}
                animate={{ opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, delay: idx * 0.12, repeat: Infinity }}
                style={{ backgroundColor: c }}
                className="rounded-sm"
              />
            ))}
          </div>
          <div className="text-right font-mono-tech">
            <div className="text-[10px] text-zinc-500">7 LAND CLASSES</div>
            <div className="text-lg font-bold text-[#00F5D4]">83.6% ACC</div>
            <div className="text-[10px] text-zinc-300">0.550 mIoU</div>
          </div>
        </div>
      );

    case 'oracle-payments':
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] flex flex-col justify-between p-3.5 font-mono-tech">
          <div className="text-[10px] text-[#00F5D4]">ORACLE 19C // PL-SQL AUDIT</div>
          <div className="flex items-center justify-between text-[10px] text-zinc-300">
            <span className="border border-zinc-700 px-2 py-1">TX</span>
            <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity }} className="text-[#00F5D4]">→</motion.span>
            <span className="border border-[#00F5D4]/60 px-2 py-1 text-[#00F5D4]">TRIGGER</span>
            <motion.span animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, delay: 0.3, repeat: Infinity }} className="text-[#00F5D4]">→</motion.span>
            <span className="border border-zinc-700 px-2 py-1">CSV</span>
          </div>
          <div className="text-[10px] text-zinc-500">STORED PROCEDURES & ANALYTICS</div>
        </div>
      );

    default:
      return (
        <div className="relative h-32 w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#05080C] flex flex-col justify-between p-3.5 font-mono-tech">
          <div className="text-[10px] text-[#00F5D4]">PHP 8 MVC // HARDENED</div>
          <div className="flex items-center gap-2">
            {['PDO', 'CSRF', 'BCRYPT'].map((badge, i) => (
              <motion.span
                key={badge}
                animate={{ borderColor: ['#27272A', '#00F5D4', '#27272A'] }}
                transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                className="border px-2.5 py-1 text-[11px] text-zinc-200"
              >
                {badge}
              </motion.span>
            ))}
          </div>
          <div className="text-[10px] text-zinc-500">CATALOG • FILTERS • ADMIN</div>
        </div>
      );
  }
}
