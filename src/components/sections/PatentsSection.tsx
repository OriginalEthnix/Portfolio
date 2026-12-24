'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { patents, type Patent, type PatentStatus } from '@/data/portfolio';
import { useStudioStore } from '@/stores/useStudioStore';
import { useLofiEngine } from '@/stores/useLofiEngine';
import {
  FileText,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Play,
  Square,
  Building2,
  Users,
  Calendar,
  Cpu,
  ShieldCheck,
  FileSearch,
} from 'lucide-react';

const STATUS_STYLES: Record<
  PatentStatus,
  { badge: string; dot: string; border: string; bg: string; text: string; glow: string }
> = {
  PUBLISHED: {
    badge: 'PATENT PUBLISHED',
    dot: '#22d3ee',
    border: 'rgba(6, 182, 212, 0.55)',
    bg: 'rgba(6, 182, 212, 0.14)',
    text: '#67e8f9',
    glow: '0 0 18px rgba(6, 182, 212, 0.35)',
  },
  FILED: {
    badge: 'APPLICATION FILED',
    dot: '#fbbf24',
    border: 'rgba(245, 158, 11, 0.55)',
    bg: 'rgba(245, 158, 11, 0.14)',
    text: '#fcd34d',
    glow: '0 0 18px rgba(245, 158, 11, 0.3)',
  },
  GRANTED: {
    badge: 'PATENT GRANTED',
    dot: '#34d399',
    border: 'rgba(52, 211, 153, 0.55)',
    bg: 'rgba(52, 211, 153, 0.14)',
    text: '#6ee7b7',
    glow: '0 0 18px rgba(52, 211, 153, 0.35)',
  },
};

function PatentCard({ patent, index }: { patent: Patent; index: number }) {
  const { expandedPatents, toggleExpandPatent, currentVoiceId, setCurrentVoiceId } = useStudioStore();
  const { interruptForVoiceover, resumeFromVoiceover } = useLofiEngine();
  const [copied, setCopied] = useState(false);

  const isExpanded = expandedPatents.has(patent.id);
  const isPlaying = currentVoiceId === patent.id;
  const statusStyle = STATUS_STYLES[patent.status];
  const hasDocUrl = Boolean(patent.documentUrl && patent.documentUrl !== '#');
  const hasVerifyUrl = Boolean(patent.verifyUrl && patent.verifyUrl !== '#');

  const handleCopyAppNo = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(patent.applicationNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleVoice = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isPlaying) {
      window.speechSynthesis?.cancel();
      setCurrentVoiceId(null);
      resumeFromVoiceover();
    } else {
      setCurrentVoiceId(patent.id);
      interruptForVoiceover();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utt = new SpeechSynthesisUtterance(patent.voiceText);
        utt.rate = 0.95;
        utt.onend = () => {
          setCurrentVoiceId(null);
          resumeFromVoiceover();
        };
        window.speechSynthesis.speak(utt);
      }
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.08, 0.3) }}
      className="rounded-xl border overflow-hidden relative"
      style={{
        background: 'linear-gradient(145deg, rgba(8,12,20,0.96), rgba(11,18,32,0.92))',
        borderColor: isExpanded ? 'rgba(6, 182, 212, 0.45)' : '#1e293b',
        boxShadow: isExpanded ? '0 12px 36px rgba(6, 182, 212, 0.08)' : 'none',
      }}
    >
      {/* Top accent strip */}
      <div
        className="h-1 w-full"
        style={{
          background: 'linear-gradient(90deg, #f59e0b 0%, #06b6d4 55%, #f59e0b 100%)',
        }}
      />

      {/* Card Header (clickable to expand/collapse) */}
      <div
        onClick={() => toggleExpandPatent(patent.id)}
        className="p-4 sm:p-5 cursor-pointer hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
          {/* Icon block */}
          <div
            className="w-12 h-12 rounded-xl border flex items-center justify-center shrink-0"
            style={{
              background: 'linear-gradient(135deg, rgba(245,158,11,0.16), rgba(6,182,212,0.16))',
              borderColor: 'rgba(6,182,212,0.35)',
              boxShadow: '0 0 20px rgba(6,182,212,0.12)',
            }}
          >
            <FileText size={22} className="text-cyan-300" />
          </div>

          {/* Main info */}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[9px] sm:text-[10px] font-mono font-black tracking-widest border"
                style={{
                  color: statusStyle.text,
                  borderColor: statusStyle.border,
                  background: statusStyle.bg,
                  boxShadow: statusStyle.glow,
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full led-pulse shrink-0"
                  style={{ background: statusStyle.dot }}
                />
                {statusStyle.badge}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase tracking-wider border border-amber-500/30 bg-amber-500/10 text-amber-300">
                {patent.applicationType}
              </span>
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                {patent.patentOffice}
              </span>
            </div>

            <h3 className="text-base sm:text-xl font-bold text-slate-100 leading-snug mb-1.5">
              {patent.title}
            </h3>

            <p className="text-[11px] font-mono text-amber-400/90 mb-3 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span>{patent.role}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">{patent.statusNote}</span>
            </p>

            {/* Highlighted App No & Publication Date */}
            <div className="flex flex-wrap gap-3">
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg border min-w-0"
                style={{ background: 'rgba(5,7,13,0.85)', borderColor: 'rgba(6,182,212,0.35)' }}
              >
                <div className="min-w-0">
                  <div className="text-[8px] font-mono text-cyan-400/80 uppercase tracking-widest">
                    Application Number
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-cyan-200 tracking-wider">
                    {patent.applicationNumber}
                  </div>
                </div>
                <motion.button
                  type="button"
                  onClick={handleCopyAppNo}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.94 }}
                  className="ml-1 px-2 py-1.5 rounded border text-[9px] font-mono uppercase tracking-wider flex items-center gap-1 cursor-pointer shrink-0 transition-colors"
                  style={{
                    borderColor: copied ? 'rgba(52,211,153,0.5)' : 'rgba(6,182,212,0.4)',
                    background: copied ? 'rgba(52,211,153,0.15)' : 'rgba(6,182,212,0.1)',
                    color: copied ? '#6ee7b7' : '#67e8f9',
                  }}
                  title="Copy application number"
                >
                  {copied ? <Check size={11} /> : <Copy size={11} />}
                  <span className="hidden sm:inline">{copied ? 'Copied' : 'Copy'}</span>
                </motion.button>
              </div>

              <div
                className="flex items-center gap-2 px-3 py-2 rounded-lg border"
                style={{ background: 'rgba(5,7,13,0.85)', borderColor: 'rgba(245,158,11,0.35)' }}
              >
                <Calendar size={14} className="text-amber-400 shrink-0" />
                <div>
                  <div className="text-[8px] font-mono text-amber-400/80 uppercase tracking-widest">
                    Publication Date{patent.publicationBasis ? ` (${patent.publicationBasis})` : ''}
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-amber-200">
                    {patent.publicationDate}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2 shrink-0 self-start">
            <motion.button
              type="button"
              onClick={handleVoice}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[10px] font-mono cursor-pointer border"
              style={{
                color: isPlaying ? '#67e8f9' : '#94a3b8',
                borderColor: isPlaying ? 'rgba(6,182,212,0.6)' : '#2d3a4f',
                background: isPlaying ? 'rgba(6,182,212,0.15)' : 'rgba(15,23,42,0.6)',
              }}
              title={isPlaying ? 'Stop voice summary' : 'Play voice summary'}
            >
              {isPlaying ? <Square size={9} /> : <Play size={9} />}
              <span className="hidden sm:inline">{isPlaying ? 'Stop' : 'Voice Note'}</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                toggleExpandPatent(patent.id);
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded text-[10px] font-mono cursor-pointer border"
              style={{
                color: isExpanded ? '#fbbf24' : '#94a3b8',
                borderColor: isExpanded ? 'rgba(245,158,11,0.5)' : '#2d3a4f',
                background: isExpanded ? 'rgba(245,158,11,0.12)' : 'rgba(15,23,42,0.6)',
              }}
            >
              {isExpanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
              <span>{isExpanded ? 'Hide Details' : 'Inspect'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Expandable Archive Details */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 sm:px-5 pb-5 pt-4 border-t border-slate-800/80 grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Column 1: Filing Metadata */}
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-2.5">
                    <ShieldCheck size={12} /> Official Application Record
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { label: 'Patent Office', value: patent.patentOffice },
                      { label: 'Field of Invention', value: patent.fieldOfInvention },
                      { label: 'Application Type', value: patent.applicationType },
                      { label: 'Filing Date', value: patent.filingDate },
                      {
                        label: `Publication Date${patent.publicationBasis ? ` (${patent.publicationBasis})` : ''}`,
                        value: patent.publicationDate,
                      },
                      ...(patent.requestForExaminationDate
                        ? [
                            {
                              label: 'Request for Examination Date',
                              value: patent.requestForExaminationDate,
                            },
                          ]
                        : []),
                      ...(patent.publicationNumber
                        ? [{ label: 'Publication Number', value: patent.publicationNumber }]
                        : []),
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="p-3 rounded-lg border bg-black/40"
                        style={{ borderColor: '#1e293b' }}
                      >
                        <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mb-1">
                          {row.label}
                        </div>
                        <div className="text-xs font-mono text-slate-200">{row.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Applicant / Institution */}
                <div
                  className="p-3.5 rounded-lg border flex items-start gap-3"
                  style={{
                    background: 'linear-gradient(90deg, rgba(245,158,11,0.08), rgba(6,182,212,0.04))',
                    borderColor: 'rgba(245,158,11,0.25)',
                  }}
                >
                  <Building2 size={16} className="text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[8px] font-mono text-amber-400/80 uppercase tracking-widest mb-0.5">
                      Applicant / Institutional Affiliation
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-slate-100">
                      {patent.applicant}
                    </div>
                  </div>
                </div>

                {/* Inventors */}
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-amber-400 uppercase tracking-widest mb-2.5">
                    <Users size={12} /> Inventors ({patent.inventors.length})
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {patent.inventors.map((inventor) => {
                      const isOwner = inventor.toLowerCase().includes('dhruv wadhwa');
                      return (
                        <span
                          key={inventor}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono border flex items-center gap-1.5"
                          style={
                            isOwner
                              ? {
                                  background: 'rgba(245, 158, 11, 0.16)',
                                  borderColor: 'rgba(245, 158, 11, 0.5)',
                                  color: '#fde68a',
                                }
                              : {
                                  background: 'rgba(15, 23, 42, 0.7)',
                                  borderColor: '#1e293b',
                                  color: '#cbd5e1',
                                }
                          }
                        >
                          <span
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: isOwner ? '#f59e0b' : '#06b6d4' }}
                          />
                          {inventor}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Research Domain */}
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-2">
                    <Cpu size={12} /> Research Domain
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {patent.researchDomain.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[10px] font-mono border"
                        style={{
                          color: '#67e8f9',
                          borderColor: 'rgba(6, 182, 212, 0.35)',
                          background: 'rgba(6, 182, 212, 0.08)',
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional Abstract (only rendered if genuinely provided) */}
                {patent.abstract && (
                  <div>
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">
                      Abstract
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{patent.abstract}</p>
                  </div>
                )}
              </div>

              {/* Column 2: Official Document Slot */}
              <div className="flex flex-col gap-3">
                <div
                  className="flex-1 rounded-xl border p-4 flex flex-col items-center justify-center text-center min-h-[190px]"
                  style={{
                    background:
                      'radial-gradient(circle at top, rgba(6,182,212,0.12), rgba(5,7,13,0.92) 70%)',
                    borderColor: 'rgba(6,182,212,0.28)',
                  }}
                >
                  <FileSearch size={30} className="text-cyan-400 mb-3 opacity-85" />
                  <div className="text-xs font-mono font-bold text-slate-200 mb-1">
                    Official Publication Document
                  </div>
                  {hasDocUrl ? (
                    <>
                      <p className="text-[10px] font-mono text-slate-400 mb-3">
                        Full patent journal / publication document attached.
                      </p>
                      <motion.a
                        href={patent.documentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider border"
                        style={{
                          background: 'rgba(6,182,212,0.18)',
                          borderColor: 'rgba(6,182,212,0.55)',
                          color: '#a5f3fc',
                        }}
                      >
                        <ExternalLink size={12} /> View Document
                      </motion.a>
                    </>
                  ) : (
                    <>
                      <p className="text-[10px] font-mono text-slate-500 leading-relaxed max-w-[220px]">
                        Full official publication PDF and verification link are not attached yet and
                        can be linked here once available.
                      </p>
                      <span className="mt-3 px-2 py-0.5 rounded-full text-[8px] font-mono uppercase tracking-widest border border-slate-800 text-slate-500">
                        Document Pending Upload
                      </span>
                    </>
                  )}
                </div>

                {hasVerifyUrl && (
                  <motion.a
                    href={patent.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-2.5 px-3 rounded-lg border text-[10px] font-mono uppercase tracking-wider flex items-center justify-center gap-2"
                    style={{
                      color: '#fde68a',
                      borderColor: 'rgba(245,158,11,0.45)',
                      background: 'rgba(245,158,11,0.12)',
                    }}
                  >
                    <ExternalLink size={12} /> Verify on Patent Registry
                  </motion.a>
                )}

                {/* Status Distinction Notice */}
                <div
                  className="p-3 rounded-lg border text-[10px] font-mono leading-relaxed"
                  style={{
                    background: 'rgba(245, 158, 11, 0.06)',
                    borderColor: 'rgba(245, 158, 11, 0.25)',
                    color: '#cbd5e1',
                  }}
                >
                  <span className="text-amber-400 font-bold uppercase">Status Note:</span>{' '}
                  {patent.status === 'PUBLISHED'
                    ? 'This is a published patent application under examination, not a granted patent.'
                    : patent.status === 'FILED'
                      ? 'This patent application has been filed and is awaiting publication.'
                      : 'This patent has been officially granted.'}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function PatentsSection() {
  const publishedCount = patents.filter((p) => p.status === 'PUBLISHED').length;
  const grantedCount = patents.filter((p) => p.status === 'GRANTED').length;
  const filedCount = patents.filter((p) => p.status === 'FILED').length;

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div
        className="px-3 py-2 flex items-center gap-3 border-b shrink-0"
        style={{ background: '#0a0f1a', borderColor: '#1e293b' }}
      >
        <div className="w-2 h-2 rounded-full bg-cyan-400 led-pulse" />
        <span className="text-[11px] font-mono text-slate-400 uppercase tracking-widest">
          Archive — Patents &amp; Research
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: 'linear-gradient(90deg, #06b6d435, #f59e0b25, transparent)' }}
        />
        <span className="text-[9px] font-mono text-slate-600">
          {patents.length} {patents.length === 1 ? 'record' : 'records'}
        </span>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
        {/* Archive Summary Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Total Records', value: patents.length, color: '#f59e0b' },
            { label: 'Published Apps', value: publishedCount, color: '#06b6d4' },
            { label: 'Filed Apps', value: filedCount, color: '#fbbf24' },
            { label: 'Granted Patents', value: grantedCount, color: '#34d399' },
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

        {/* Patent Cards */}
        <div className="space-y-4">
          {patents.map((patent, index) => (
            <PatentCard key={patent.id} patent={patent} index={index} />
          ))}
        </div>

        {/* Footer Marker */}
        <div className="flex items-center gap-3 pt-2">
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, #06b6d420, transparent)' }}
          />
          <span className="text-[9px] font-mono text-slate-700 uppercase tracking-widest">
            IP Archive • Ready for Future Filings
          </span>
          <div
            className="flex-1 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #f59e0b20)' }}
          />
        </div>
      </div>
    </div>
  );
}
