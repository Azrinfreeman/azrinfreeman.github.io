import { useSyncExternalStore } from 'react';

export type UiSoundCue = 'tap' | 'sky' | 'unlock' | 'reject';

const STORAGE_KEY = 'uiSound';
const listeners = new Set<() => void>();

let soundEnabled = readInitialSound();
let toggleVersion = 0;
let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;
const activePairs = new Set<{ osc: OscillatorNode; env: GainNode }>();

function readInitialSound(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function stopActiveAudio() {
  for (const pair of activePairs) {
    try {
      pair.osc.stop();
    } catch {
      // Oscillator may not have started or may already have stopped.
    }
    try {
      pair.osc.disconnect();
      pair.env.disconnect();
    } catch {
      // Nodes may already be disconnected.
    }
  }
  activePairs.clear();
  if (masterGain && audioCtx) {
    try {
      masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
      masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    } catch {
      // Ignore audio state errors on teardown.
    }
  }
}

function getContext(): { ctx: AudioContext; gain: GainNode } | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtor = window.AudioContext;
  if (!AudioCtor) {
    return null;
  }
  if (!audioCtx) {
    audioCtx = new AudioCtor();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(audioCtx.destination);
  }
  if (!masterGain) {
    return null;
  }
  return { ctx: audioCtx, gain: masterGain };
}

function scheduleTone(
  ctx: AudioContext,
  destination: AudioNode,
  type: OscillatorType,
  startFreq: number,
  endFreq: number,
  offsetSec: number,
  durationSec: number,
  peakGain: number,
) {
  const start = ctx.currentTime + offsetSec;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(startFreq, start);
  if (endFreq !== startFreq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, start + durationSec);
  }
  env.gain.setValueAtTime(0.0001, start);
  env.gain.linearRampToValueAtTime(peakGain, start + 0.008);
  env.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
  osc.connect(env);
  env.connect(destination);
  const pair = { osc, env };
  activePairs.add(pair);
  osc.onended = () => {
    activePairs.delete(pair);
    osc.disconnect();
    env.disconnect();
  };
  osc.start(start);
  osc.stop(start + durationSec + 0.01);
}

function triggerCue(ctx: AudioContext, gain: GainNode, cue: UiSoundCue) {
  gain.gain.setValueAtTime(1, ctx.currentTime);
  if (cue === 'tap') {
    scheduleTone(ctx, gain, 'sine', 420, 320, 0, 0.04, 0.045);
  } else if (cue === 'sky') {
    scheduleTone(ctx, gain, 'triangle', 330, 495, 0, 0.09, 0.04);
  } else if (cue === 'unlock') {
    scheduleTone(ctx, gain, 'triangle', 523.25, 523.25, 0, 0.065, 0.045);
    scheduleTone(ctx, gain, 'triangle', 659.25, 659.25, 0.06, 0.08, 0.05);
  } else if (cue === 'reject') {
    scheduleTone(ctx, gain, 'triangle', 220, 165, 0, 0.11, 0.05);
  }
}

export function playUiSound(cue: UiSoundCue): void {
  if (!soundEnabled) {
    return;
  }
  try {
    const audio = getContext();
    if (!audio) {
      return;
    }
    const { ctx, gain } = audio;
    if (ctx.state === 'running') {
      triggerCue(ctx, gain, cue);
      return;
    }
    if (ctx.state === 'suspended') {
      const version = toggleVersion;
      ctx.resume()
        .then(() => {
          if (!soundEnabled || toggleVersion !== version || ctx.state !== 'running') {
            return;
          }
          triggerCue(ctx, gain, cue);
        })
        .catch(() => {
          // Remain silent when browser blocks audio resume.
        });
    }
  } catch {
    // Web Audio may be unavailable or restricted.
  }
}

export function toggleUiSound(): boolean {
  soundEnabled = !soundEnabled;
  toggleVersion += 1;
  try {
    localStorage.setItem(STORAGE_KEY, soundEnabled ? 'on' : 'off');
  } catch {
    // Sound toggle still works in memory when storage is blocked.
  }
  if (!soundEnabled) {
    stopActiveAudio();
  } else {
    playUiSound('tap');
  }
  notify();
  return soundEnabled;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return soundEnabled;
}

export function useUiSound() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return { enabled, toggleSound: toggleUiSound };
}
