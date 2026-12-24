// Subtle luxury Web Audio API click/pop synthesis (zero external audio files)

export type ClickTone = 'soft' | 'tab' | 'primary' | 'toggle';

let audioCtx: AudioContext | null = null;
const STORAGE_KEY = 'profiterole_sound_enabled';

export function getInitialSoundPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === null) return true;
    return saved === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(enabled));
  } catch {
    // Ignore storage quota or privacy-mode failures
  }
}

function ensureAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {
      // Autoplay policies may block resume before direct gesture
    });
  }
  return audioCtx;
}

export function playSoftClick(enabled: boolean, tone: ClickTone = 'soft'): void {
  if (!enabled) return;
  const ctx = ensureAudioContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;

    // Warm porcelain-like harmonic pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    let startFreq = 520;
    let endFreq = 210;
    let peakGain = 0.04;
    let duration = 0.048;

    if (tone === 'tab') {
      startFreq = 640;
      endFreq = 310;
      peakGain = 0.032;
      duration = 0.042;
    } else if (tone === 'primary') {
      startFreq = 460;
      endFreq = 185;
      peakGain = 0.055;
      duration = 0.062;
    } else if (tone === 'toggle') {
      startFreq = 720;
      endFreq = 420;
      peakGain = 0.036;
      duration = 0.05;
    }

    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  } catch {
    // Fail silently if audio synthesis is unavailable
  }
}
