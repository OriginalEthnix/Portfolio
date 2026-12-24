'use client';

import { motion } from 'framer-motion';
import { profile, sessionStats } from '@/data/portfolio';
import { useEffect, useState } from 'react';
import { useStudioStore } from '@/stores/useStudioStore';

function AnimatedCounter({ value, suffix = '' }: { value: number | string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const numericValue =
    typeof value === 'string' ? parseInt(value.replace(/[^0-9]/g, ''), 10) || 0 : value;
  const actualSuffix = typeof value === 'string' ? value.replace(/[0-9]/g, '') : suffix;

  useEffect(() => {
    let startTimestamp: number | null = null;
    let rafId = 0;
    const duration = 1600;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * numericValue));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };
    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [numericValue]);

  return (
    <>
      {count}
      {actualSuffix}
    </>
  );
}

const LOG_ENTRIES = [
  'Portfolio Loaded',
  `${sessionStats.projectsShowcased} Projects Active`,
  `${sessionStats.certifications} Certs Verified`,
  'Music Module Ready',
  'Session Running',
];

function ActivityMonitor() {
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const timeouts: ReturnType<typeof setTimeout>[] = [];
    LOG_ENTRIES.forEach((entry, i) => {
      const timeout = setTimeout(() => {
        setLogs((prev) => {
          const newEntry = `✓ ${entry}`;
          if (prev.includes(newEntry)) return prev;
          return [...prev, newEntry];
        });
      }, (i + 1) * 550);
      timeouts.push(timeout);
    });
    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div
      className="mt-6 px-3 pb-3 pt-10 bg-slate-900/80 rounded-lg border flex flex-col justify-start h-32 sm:h-40 relative overflow-hidden"
      style={{ borderColor: '#1e293b' }}
    >
      <div className="absolute top-3 left-3 text-[8px] font-mono text-slate-500 uppercase tracking-widest">
        Session Log
      </div>
      <div className="flex flex-col gap-1.5 z-10 font-mono text-[10px] leading-relaxed">
        {logs.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-emerald-400 truncate"
          >
            {log}
          </motion.div>
        ))}
        <motion.div
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-1.5 h-3 bg-amber-500 mt-0.5"
        />
      </div>
    </div>
  );
}

function WaveformBar({ delay }: { delay: number }) {
  return (
    <motion.div
      className="w-0.5 rounded-full"
      style={{ background: 'rgba(245, 158, 11, 0.4)', minHeight: 4 }}
      animate={{ height: ['4px', '20px', '8px', '16px', '4px'] }}
      transition={{ duration: 1.8, repeat: Infinity, delay, ease: 'easeInOut' }}
      whileHover={{ scaleY: 1.8, background: 'rgba(245, 158, 11, 0.9)' }}
    />
  );
}

export default function HeroSection() {
  const setActiveSection = useStudioStore((s) => s.setActiveSection);

  return (
    <div
      className="relative overflow-hidden rounded-xl border min-h-full"
      style={{
        background: 'linear-gradient(135deg, #080c14 0%, #0d1420 50%, #0a0f1a 100%)',
        borderColor: '#1e293b',
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(245,158,11,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,158,11,0.1) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-0 left-1/4 w-48 h-48 sm:w-64 sm:h-64 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(249,115,22,0.08) 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-32 h-32 sm:w-48 sm:h-48 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.08) 0%, transparent 70%)' }}
      />

      <div className="relative z-10 p-4 sm:p-6 md:p-8 flex flex-col lg:flex-row gap-6 md:gap-8 items-center lg:items-start h-full">
        {/* Left: DAW project info */}
        <div className="shrink-0 w-full lg:w-72 max-w-md mx-auto lg:mx-0">
          {/* File header */}
          <div className="flex items-center gap-2 mb-4 overflow-hidden">
            <div className="flex gap-1 shrink-0">
              {['#f97316', '#f59e0b', '#34d399'].map((c) => (
                <div key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
              ))}
            </div>
            <span className="text-[10px] font-mono text-slate-500 truncate">
              Dhruv_Wadhwa_Portfolio.flp
            </span>
          </div>

          {/* Project metadata table */}
          <div
            className="rounded-lg border p-4 space-y-2.5 font-mono text-xs overflow-hidden"
            style={{ background: 'rgba(5,7,13,0.8)', borderColor: '#1e293b' }}
          >
            {[
              { key: 'Project', val: 'Dhruv_Wadhwa_Portfolio.flp', color: '#f59e0b' },
              { key: 'Tempo', val: `${profile.tempo} BPM`, color: '#34d399' },
              { key: 'Genre', val: profile.genre, color: '#a78bfa' },
              { key: 'Status', val: profile.status, color: '#f97316' },
              { key: 'Version', val: profile.version, color: '#60a5fa' },
            ].map(({ key, val, color }) => (
              <div
                key={key}
                className="grid grid-cols-[4rem_auto_minmax(0,1fr)] gap-2 items-baseline"
              >
                <span className="text-slate-600">{key}</span>
                <span className="text-slate-700">:</span>
                <span className="truncate" style={{ color }} title={val}>
                  {val}
                </span>
              </div>
            ))}
          </div>

          {/* Activity Monitor */}
          <ActivityMonitor />
        </div>

        {/* Center: Main title & Artwork */}
        <div className="flex-1 flex flex-col justify-center relative w-full items-center lg:items-start text-center lg:text-left mt-2 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col-reverse lg:flex-row items-center lg:items-center gap-6 lg:gap-8 w-full"
          >
            <div className="flex-1 flex flex-col items-center lg:items-start w-full">
              <div className="text-[10px] font-mono text-slate-500 uppercase tracking-[0.4em] mb-2 text-center lg:text-left">
                Now Opening Session
              </div>
              <h1
                className="text-[clamp(2.25rem,8vw,4.5rem)] font-black tracking-tight leading-none mb-3 text-center lg:text-left"
                style={{
                  background: 'linear-gradient(135deg, #f59e0b, #f97316, #fbbf24)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {profile.title}
              </h1>
              <p className="text-base font-mono text-slate-400 mb-1">{profile.education}</p>
              <p className="text-sm font-mono text-slate-600 mb-6">{profile.university}</p>

              <p className="text-sm text-slate-400 leading-relaxed max-w-lg mb-6">{profile.bio}</p>

              {/* Role tags */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-6">
                {profile.roles.map((role, i) => {
                  const colors = ['#f97316', '#06b6d4', '#a78bfa', '#34d399'];
                  return (
                    <span
                      key={role}
                      className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider border"
                      style={{
                        color: colors[i % colors.length],
                        borderColor: `${colors[i % colors.length]}40`,
                        background: `${colors[i % colors.length]}10`,
                      }}
                    >
                      {role}
                    </span>
                  );
                })}
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-3">
                <motion.button
                  onClick={() => setActiveSection('projects')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 rounded-lg text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
                  style={{
                    background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                    color: '#05070D',
                    boxShadow: '0 0 18px rgba(245, 158, 11, 0.25)',
                  }}
                >
                  Explore Projects ({sessionStats.projectsShowcased})
                </motion.button>
                <motion.button
                  onClick={() => setActiveSection('experience')}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 rounded-lg text-xs font-mono uppercase tracking-wider border cursor-pointer text-slate-300"
                  style={{ borderColor: '#2d3a4f', background: 'rgba(17, 24, 39, 0.7)' }}
                >
                  Experience ({sessionStats.experiences})
                </motion.button>
              </div>
            </div>

            {/* Vinyl Record Artwork */}
            <motion.div
              className="flex w-24 h-24 sm:w-32 sm:h-32 lg:w-40 lg:h-40 shrink-0 rounded-full border-4 border-slate-900 shadow-2xl relative overflow-hidden items-center justify-center mx-auto lg:mx-0 mb-2 lg:mb-0"
              style={{ background: 'linear-gradient(135deg, #111, #222)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            >
              <div className="absolute inset-2 rounded-full border border-slate-700/50" />
              <div className="absolute inset-4 rounded-full border border-slate-700/50" />
              <div className="absolute inset-6 rounded-full border border-slate-700/50" />
              <div className="absolute inset-8 rounded-full border border-slate-700/50" />
              <div className="absolute inset-10 rounded-full border border-slate-700/50" />
              <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center relative">
                <div className="w-3 h-3 rounded-full bg-slate-900" />
                <span className="absolute text-[5px] font-black tracking-widest text-slate-900 font-mono top-1">
                  VIBE
                </span>
                <span className="absolute text-[5px] font-black tracking-widest text-slate-900 font-mono bottom-1">
                  STUDIO
                </span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/10 pointer-events-none rounded-full" />
            </motion.div>
          </motion.div>
        </div>

        {/* Right: Quick nav & Stats */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-6 shrink-0 w-full lg:w-52 mt-4 lg:mt-0 max-w-full lg:mx-0">
          <div className="flex flex-col gap-1 flex-1">
            <span className="text-[9px] font-mono text-slate-600 uppercase tracking-widest mb-1 border-b border-slate-800 pb-1">
              Quick Load
            </span>
            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-1 mt-1 lg:mt-0">
              {[
                { label: 'Projects', id: 'projects' as const, color: '#f97316' },
                { label: 'Patents', id: 'patents' as const, color: '#22d3ee' },
                { label: 'Certs', id: 'certificates' as const, color: '#06b6d4' },
                { label: 'Experience', id: 'experience' as const, color: '#a78bfa' },
                { label: 'Skills', id: 'skills' as const, color: '#34d399' },
                { label: 'Achievements', id: 'achievements' as const, color: '#10b981' },
                { label: 'Music', id: 'music' as const, color: '#ef4444' },
              ].map(({ label, id, color }) => (
                <motion.button
                  key={id}
                  onClick={() => setActiveSection(id)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 text-left px-2 py-1.5 rounded cursor-pointer text-xs font-mono transition-colors"
                  style={{ color: '#475569' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = color;
                    e.currentTarget.style.background = `${color}08`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = '#475569';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <div className="w-1.5 h-3 rounded-sm" style={{ background: color }} />
                  {label}
                </motion.button>
              ))}
            </div>
          </div>

          <div
            className="flex flex-col gap-2 p-3 rounded-lg border bg-slate-900/50 flex-1"
            style={{ borderColor: '#1e293b' }}
          >
            <span className="text-[9px] font-mono text-amber-500 uppercase tracking-widest mb-1 border-b border-amber-500/20 pb-1">
              Session Stats
            </span>
            <div className="grid grid-cols-2 gap-3 text-xs font-mono mt-1">
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Showcased</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.projectsShowcased} />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Skills</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.techStack} />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Certs</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.certifications} />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Shows</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.performances} />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Roles</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.experiences} />
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[9px] uppercase">Awards</span>
                <span className="text-slate-300 font-bold">
                  <AnimatedCounter value={sessionStats.achievements} />
                </span>
              </div>
              <div className="col-span-2 flex items-center justify-between pt-2 mt-1 border-t border-cyan-500/20">
                <span className="text-cyan-400/90 text-[9px] uppercase tracking-wider">Patents Published</span>
                <span className="text-cyan-300 font-bold">
                  <AnimatedCounter value={sessionStats.patents} />
                </span>
              </div>
            </div>
          </div>

          {/* Animated Audio Visualizer */}
          <div className="mt-auto flex flex-col gap-2 flex-1 sm:hidden lg:flex">
            <span className="text-[9px] font-mono text-slate-600 uppercase tracking-widest border-b border-slate-800 pb-1">
              Master Output
            </span>
            <div className="flex items-end gap-[2px] h-12 w-full mt-1">
              {Array.from({ length: 24 }).map((_, i) => (
                <WaveformBar key={i} delay={i * 0.05} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
