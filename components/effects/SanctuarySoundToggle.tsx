'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AudioNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
}

/**
 * SanctuarySoundToggle — Zero-dependency Web Audio API generative sanctuary atmosphere
 * inspired by magische-spiegelungen.de and pasqua.it. Strictly muted until opted in; fades
 * smoothly into a warm low-pass harmonic architectural room drone.
 */
export function SanctuarySoundToggle({ className }: { className?: string }) {
  const [active, setActive] = useState(false);
  const nodesRef = useRef<AudioNodes | null>(null);

  const stopAudio = () => {
    const nodes = nodesRef.current;
    if (!nodes) return;
    nodesRef.current = null;
    try {
      const now = nodes.ctx.currentTime;
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
      nodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
      window.setTimeout(() => {
        nodes.oscillators.forEach((osc) => {
          try {
            osc.stop();
          } catch {
            // already stopped
          }
        });
        try {
          nodes.lfo.stop();
        } catch {
          // already stopped
        }
        nodes.ctx.close().catch(() => {});
      }, 420);
    } catch {
      // Ignore audio teardown edge cases
    }
  };

  const startAudio = () => {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    try {
      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      // Gentle breathing LFO modulating filter warmth (0.11 Hz)
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, ctx.currentTime);
      lfoGain.gain.setValueAtTime(75, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);

      // Warm open-fifth architectural chord (A2, E3, A3, B3 very soft)
      const freqs: Array<{ hz: number; type: OscillatorType; gain: number }> = [
        { hz: 110, type: 'sine', gain: 0.42 },
        { hz: 164.81, type: 'triangle', gain: 0.14 },
        { hz: 220, type: 'sine', gain: 0.18 },
        { hz: 246.94, type: 'sine', gain: 0.08 },
      ];

      const oscillators: OscillatorNode[] = [];
      freqs.forEach(({ hz, type, gain }) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(hz, ctx.currentTime);
        oscGain.gain.setValueAtTime(gain, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        oscillators.push(osc);
      });

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);
      lfo.start();

      // Smooth 0.7s fade-in to calm background volume
      masterGain.gain.linearRampToValueAtTime(0.055, ctx.currentTime + 0.7);

      nodesRef.current = { ctx, masterGain, oscillators, lfo };
    } catch {
      setActive(false);
    }
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const toggleSound = () => {
    if (active) {
      stopAudio();
      setActive(false);
    } else {
      startAudio();
      setActive(true);
    }
  };

  return (
    <button
      type="button"
      onClick={toggleSound}
      aria-pressed={active}
      aria-label={active ? 'Mute sanctuary ambient soundscape' : 'Play sanctuary ambient soundscape'}
      className={cn(
        'inline-flex h-8 items-center gap-2 rounded-full border border-[#F4EFE6]/22 bg-[#150D10]/50 backdrop-blur-md px-3.5 font-mono text-[10px] uppercase tracking-[0.20em] text-[#F4EFE6]/85 hover:border-[var(--accent)] hover:text-[#F4EFE6] transition-colors cursor-pointer whitespace-nowrap',
        active && 'border-[var(--accent)]/60 text-[var(--accent)]',
        className
      )}
    >
      {active ? (
        <>
          <span className="inline-flex items-end gap-[2px] h-3" aria-hidden="true">
            <span className="w-[2px] h-2.5 origin-bottom bg-[var(--accent)] animate-[sanctuary-eq_1.1s_ease-in-out_infinite]" />
            <span className="w-[2px] h-3 origin-bottom bg-[var(--accent)] animate-[sanctuary-eq_0.9s_ease-in-out_infinite_180ms]" />
            <span className="w-[2px] h-2 origin-bottom bg-[var(--accent)] animate-[sanctuary-eq_1.25s_ease-in-out_infinite_320ms]" />
          </span>
          <Volume2 className="h-3 w-3 text-[var(--accent)] hidden sm:inline" aria-hidden="true" />
          <span>Ambient On</span>
        </>
      ) : (
        <>
          <VolumeX className="h-3 w-3 text-[#F4EFE6]/60" aria-hidden="true" />
          <span>Sound Off</span>
        </>
      )}
    </button>
  );
}
