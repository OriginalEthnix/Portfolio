'use client';

import { useEffect, useRef } from 'react';
import { useStudioStore } from '@/stores/useStudioStore';

// Lightweight Web Audio UI click synthesizer (no external assets required)
function playUiTone(frequency: number, duration = 0.05, volume = 0.04) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.65, ctx.currentTime + duration);

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => {
      ctx.close().catch(() => {});
    };
  } catch {
    // Ignore audio context errors when autoplay is restricted
  }
}

export default function SoundEngine() {
  const soundEnabled = useStudioStore((s) => s.soundEnabled);
  const activeSection = useStudioStore((s) => s.activeSection);
  const prevSectionRef = useRef(activeSection);
  const prevSoundRef = useRef(soundEnabled);

  useEffect(() => {
    if (soundEnabled && !prevSoundRef.current) {
      playUiTone(620, 0.07, 0.05);
    }
    prevSoundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    if (soundEnabled && prevSectionRef.current !== activeSection) {
      playUiTone(480, 0.05, 0.035);
    }
    prevSectionRef.current = activeSection;
  }, [activeSection, soundEnabled]);

  return null;
}
