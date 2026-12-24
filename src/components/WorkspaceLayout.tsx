'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useStudioStore } from '@/stores/useStudioStore';
import { Mic2, X } from 'lucide-react';
import HeroSection from './HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import PatentsSection from './sections/PatentsSection';
import CertificatesSection from './sections/CertificatesSection';
import ExperienceSection from './sections/ExperienceSection';
import LeadershipSection from './sections/LeadershipSection';
import SkillsSection from './sections/SkillsSection';
import HobbiesSection from './sections/HobbiesSection';
import MusicSection from './sections/MusicSection';
import ContactSection from './sections/ContactSection';
import AchievementsSection from './sections/AchievementsSection';

const sections = {
  hero: HeroSection,
  projects: ProjectsSection,
  patents: PatentsSection,
  certificates: CertificatesSection,
  experience: ExperienceSection,
  leadership: LeadershipSection,
  skills: SkillsSection,
  hobbies: HobbiesSection,
  music: MusicSection,
  achievements: AchievementsSection,
  contact: ContactSection,
};

export default function WorkspaceLayout() {
  const activeSection = useStudioStore((s) => s.activeSection);
  const isArtistMode = useStudioStore((s) => s.isArtistMode);
  const setArtistMode = useStudioStore((s) => s.setArtistMode);

  const CurrentSection = sections[activeSection] || HeroSection;

  return (
    <div className="flex-1 flex flex-col overflow-hidden relative" style={{ background: '#05070D' }}>
      {/* Background Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Easter egg: Artist Mode Banner */}
      <AnimatePresence>
        {isArtistMode && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="relative z-20 shrink-0 px-3 py-1.5 flex items-center justify-between gap-2 border-b text-[10px] font-mono uppercase tracking-widest"
            style={{
              background: 'linear-gradient(90deg, rgba(239,68,68,0.18), rgba(245,158,11,0.12), rgba(239,68,68,0.18))',
              borderColor: 'rgba(239,68,68,0.4)',
              color: '#fca5a5',
            }}
          >
            <div className="flex items-center gap-2 truncate">
              <Mic2 size={12} className="text-red-400 shrink-0" />
              <span className="truncate">WADHWAVE Artist Mode Unlocked — Where Code Meets Culture</span>
            </div>
            <button
              onClick={() => setArtistMode(false)}
              className="p-0.5 rounded hover:bg-red-500/20 text-red-300 cursor-pointer shrink-0"
              aria-label="Exit Artist Mode"
            >
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 p-2 md:p-4 overflow-hidden flex justify-center">
        <motion.div
          layout
          className="w-full max-w-[1400px] h-full rounded-xl border flex flex-col overflow-hidden relative bg-[#0a0f1a]"
          style={{
            borderColor: isArtistMode ? 'rgba(239,68,68,0.55)' : '#1e293b',
            boxShadow: isArtistMode
              ? '0 20px 50px rgba(239,68,68,0.18)'
              : '0 20px 40px rgba(0,0,0,0.4)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full h-full overflow-y-auto overflow-x-hidden"
            >
              <CurrentSection />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
