'use client';

import { motion } from 'framer-motion';
import {
  profile,
  contactInfo,
  socialLinks,
  projects,
  patents,
  experiences,
  leadership,
  certificates,
  achievements,
  skills,
  sessionStats,
} from '@/data/portfolio';
import { useStudioStore } from '@/stores/useStudioStore';

export default function RecruiterView() {
  const { isRecruiterMode, toggleRecruiterMode } = useStudioStore();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-white text-gray-900 p-6 sm:p-10 md:p-14 max-w-4xl mx-auto relative"
      style={{ fontFamily: 'Georgia, serif' }}
    >
      <div className="fixed top-4 right-4 md:top-8 md:right-8 z-50 flex items-center gap-2 bg-slate-900/90 px-3 py-2 rounded-xl border border-slate-700 shadow-xl backdrop-blur-md print:hidden">
        <span className="text-[10px] font-mono uppercase tracking-widest text-slate-300">Vibe Mode</span>
        <motion.button
          onClick={toggleRecruiterMode}
          className="relative w-12 h-6 rounded-full border cursor-pointer shrink-0"
          style={{
            backgroundColor: !isRecruiterMode ? '#1a0a00' : '#374151',
            borderColor: !isRecruiterMode ? '#f59e0b80' : '#6b7280',
            boxShadow: !isRecruiterMode ? '0 0 8px rgba(245,158,11,0.3)' : 'none',
          }}
          whileTap={{ scale: 0.95 }}
          title="Toggle Vibe Mode (DAW UI)"
        >
          <motion.div
            className="absolute top-[3px] w-4 h-4 rounded-full"
            style={{ backgroundColor: !isRecruiterMode ? '#f59e0b' : '#9ca3af' }}
            animate={{ left: !isRecruiterMode ? '26px' : '3px' }}
            transition={{ type: 'spring', stiffness: 600, damping: 35 }}
          />
        </motion.button>
      </div>

      <header className="mb-8 pb-6 border-b-2 border-gray-900 text-center mt-14 md:mt-0">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">{profile.name}</h1>
        <p className="text-base sm:text-lg text-gray-700 mb-1">
          {profile.education} — {profile.university}
        </p>
        <p className="text-xs sm:text-sm text-gray-600 mb-3">
          {contactInfo.location} ·{' '}
          <a href={`mailto:${contactInfo.email}`} className="underline">
            {contactInfo.email}
          </a>
          {contactInfo.phone ? ` · ${contactInfo.phone}` : ''} ·{' '}
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="underline">
            GitHub
          </a>{' '}
          ·{' '}
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="underline">
            LinkedIn
          </a>
        </p>
        <p className="text-sm text-gray-700 max-w-2xl mx-auto italic">{profile.bio}</p>

        {/* Compact dynamic summary bar */}
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-1 text-xs text-gray-600">
          <span>
            <strong className="text-gray-900">{sessionStats.projectsShowcased}</strong> Projects Showcased
          </span>
          <span>
            <strong className="text-gray-900">{sessionStats.patents}</strong> Published Patent{sessionStats.patents === 1 ? '' : 's'}
          </span>
          <span>
            <strong className="text-gray-900">{sessionStats.experiences}</strong> Experiences
          </span>
          <span>
            <strong className="text-gray-900">{sessionStats.certifications}</strong> Certifications
          </span>
          <span>
            <strong className="text-gray-900">{sessionStats.techStack}</strong> Skills
          </span>
          <span>
            <strong className="text-gray-900">{sessionStats.performances}</strong> Live Shows
          </span>
        </div>
      </header>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Patents &amp; Research ({patents.length})
        </h2>
        <div className="space-y-4">
          {patents.map((patent) => {
            const pubMonthYear = patent.publicationDate.replace(/^\d+\s+/, '');
            return (
              <div key={patent.id} className="break-inside-avoid">
                <h3 className="text-base font-bold text-gray-900">{patent.title}</h3>
                <p className="text-sm text-gray-700">
                  {patent.role} | Indian Patent Application{' '}
                  {patent.status === 'PUBLISHED'
                    ? 'Published'
                    : patent.status === 'GRANTED'
                      ? 'Granted'
                      : 'Filed'}
                </p>
                <p className="text-xs text-gray-600">
                  Application No. {patent.applicationNumber} | {pubMonthYear}
                </p>
                <p className="text-xs text-gray-600">{patent.applicant}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Key Highlights & Achievements
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 list-disc list-inside text-sm text-gray-700">
          {achievements.map((item) => (
            <li key={item.id}>
              <span className="font-semibold text-gray-900">{item.title}</span>
              <span className="text-gray-500"> — {item.subtitle}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Technical & Professional Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Frontend & Backend</h3>
            <p className="text-gray-700 leading-relaxed">
              {skills.frontend.map((s) => s.name).join(', ')} ·{' '}
              {skills.backend.map((s) => s.name).join(', ')}
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">Databases, AI/ML & Tools</h3>
            <p className="text-gray-700 leading-relaxed">
              {skills.databases.map((s) => s.name).join(', ')} ·{' '}
              {skills.aiml.map((s) => s.name).join(', ')} ·{' '}
              {skills.tools.map((s) => s.name).join(', ')}
            </p>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-semibold text-gray-800 mb-1">Business & Professional</h3>
            <p className="text-gray-700 leading-relaxed">
              {skills.business.map((s) => s.name).join(', ')}
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Projects ({projects.length} Showcased)
        </h2>
        <div className="space-y-5">
          {projects.map((project) => (
            <div key={project.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  {project.title}{' '}
                  <span className="text-sm font-normal text-gray-600">— {project.subtitle}</span>
                </h3>
                <span className="text-xs text-gray-500">{project.category}</span>
              </div>
              {project.stack.length > 0 && (
                <p className="text-xs text-gray-600 italic mb-1.5">{project.stack.join(' · ')}</p>
              )}
              <p className="text-sm text-gray-700 leading-relaxed mb-1.5">{project.desc}</p>
              <ul className="list-disc list-inside text-sm text-gray-700 ml-2 space-y-0.5">
                {project.outcome && (
                  <li>
                    <span className="font-semibold">Outcome:</span> {project.outcome}
                  </li>
                )}
                {project.features.slice(0, 2).map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Professional Experience & Leadership
        </h2>
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div key={exp.id} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-gray-900">
                  {exp.role} <span className="font-normal text-gray-600">— {exp.org}</span>
                </h3>
                <span className="text-xs text-gray-500">{exp.duration}</span>
              </div>
              {exp.description && (
                <p className="text-sm text-gray-700 mt-0.5">{exp.description}</p>
              )}
              <ul className="list-disc list-inside text-sm text-gray-700 ml-2 mt-1 space-y-0.5">
                {exp.achievements.slice(0, 2).map((ach) => (
                  <li key={ach}>{ach}</li>
                ))}
                {exp.responsibilities.slice(0, 2).map((resp) => (
                  <li key={resp}>{resp}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-4 border-t border-gray-200">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-700 mb-2">
            Leadership Summary ({leadership.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-700">
            {leadership.map((lead) => (
              <div key={lead.id}>
                <span className="font-semibold text-gray-900">{lead.role}</span> — {lead.org} (
                {lead.duration})
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-lg font-bold mb-3 uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-1.5">
          Certifications ({certificates.length})
        </h2>
        <ul className="list-disc list-inside text-sm text-gray-700 space-y-1.5 ml-2">
          {certificates.map((cert) => (
            <li key={cert.id}>
              <span className="font-semibold text-gray-900">{cert.name}</span> — {cert.issuer} (
              {cert.date})
              {cert.credentialId ? ` · ID: ${cert.credentialId}` : ''}
            </li>
          ))}
        </ul>
      </section>

      <footer className="pt-6 border-t border-gray-300 text-center text-xs text-gray-500">
        <p>
          Minimal print-friendly resume view. Toggle &quot;Vibe Mode&quot; for the full interactive DAW
          portfolio experience.
        </p>
        <p className="mt-1">Generated from VIBE STUDIO v{profile.version}</p>
      </footer>
    </motion.div>
  );
}
