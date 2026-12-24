'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Star,
  Mic2,
  Users,
  Code,
  Trophy,
  Cpu,
  TrendingUp,
  Briefcase,
  Globe,
  GraduationCap,
  FileText,
} from 'lucide-react';
import { achievements, sessionStats, type Achievement } from '@/data/portfolio';

const ICON_MAP: Record<Achievement['iconName'], React.ElementType> = {
  Award,
  Star,
  Mic2,
  Users,
  Code,
  Trophy,
  Cpu,
  TrendingUp,
  Briefcase,
  Globe,
  GraduationCap,
  FileText,
};

export default function AchievementsSection() {
  return (
    <div
      className="flex flex-col h-full rounded-xl border bg-slate-900/40 overflow-hidden"
      style={{ borderColor: '#1e293b' }}
    >
      <div
        className="px-3 py-2 flex items-center gap-3 border-b shrink-0"
        style={{ background: '#0a0f1a', borderColor: '#1e293b' }}
      >
        <div className="w-2 h-2 rounded-full bg-emerald-400 led-pulse" />
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
          Session Achievements
        </span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, #10b98130, transparent)' }} />
        <span className="text-[9px] font-mono text-slate-600">{achievements.length} unlocked</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Dynamic stat badges */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: 'Projects Showcased', value: sessionStats.projectsShowcased, color: '#f97316' },
            { label: 'Patents Published', value: sessionStats.patents, color: '#22d3ee' },
            { label: 'Certifications', value: sessionStats.certifications, color: '#06b6d4' },
            { label: 'Experiences', value: sessionStats.experiences, color: '#a78bfa' },
            { label: 'Live Shows', value: sessionStats.performances, color: '#f59e0b' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="p-3 rounded-lg border bg-black/40 text-center"
              style={{ borderColor: '#1e293b' }}
            >
              <div className="text-xl font-black font-mono" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Achievement cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] ?? Award;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.05, 0.4) }}
                className="group p-4 rounded-lg border bg-slate-900/60 transition-colors relative overflow-hidden"
                style={{ borderColor: '#1e293b' }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                  style={{ background: `linear-gradient(135deg, ${item.color}, transparent)` }}
                />

                <div className="flex items-start gap-4 relative z-10">
                  <div
                    className="w-10 h-10 rounded bg-slate-800 flex items-center justify-center shrink-0 border"
                    style={{ borderColor: '#2d3a4f' }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-0.5">
                      {item.category}
                    </div>
                    <h3 className="text-sm font-semibold text-slate-200 leading-snug">{item.title}</h3>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5 truncate">{item.subtitle}</p>
                    {item.description && (
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* LED Status line */}
                <div className="absolute top-0 bottom-0 left-0 w-1" style={{ background: item.color }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
