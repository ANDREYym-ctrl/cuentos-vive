import type { SoundCueId } from '../types/story';

class CalmSoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || this.isMuted) {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (muted) {
      this.stopNarration();
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  private playSoftTone(
    freq: number,
    durationSec: number,
    delaySec = 0,
    peakGain = 0.055,
    type: OscillatorType = 'sine',
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + Math.min(0.08, durationSec * 0.25));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  private playFilteredNoise(
    durationSec: number,
    centerFreq: number,
    qValue: number,
    peakGain = 0.03,
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const bufferSize = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const source = ctx.createBufferSource();
    source.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = centerFreq;
    filter.Q.value = qValue;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + durationSec * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    source.start(now);
    source.stop(now + durationSec + 0.02);
  }

  public playCue(cue: SoundCueId): void {
    if (this.isMuted) return;

    switch (cue) {
      case 'gentle-chime':
        this.playSoftTone(392, 0.75, 0, 0.045, 'sine');
        this.playSoftTone(523.25, 0.9, 0.16, 0.04, 'sine');
        break;
      case 'rain-soft':
        this.playFilteredNoise(1.1, 1200, 1.4, 0.022);
        this.playSoftTone(660, 0.22, 0.15, 0.02, 'sine');
        this.playSoftTone(587.33, 0.25, 0.42, 0.018, 'sine');
        break;
      case 'leaves-rustle':
        this.playFilteredNoise(0.85, 820, 1.8, 0.026);
        this.playSoftTone(440, 0.45, 0.12, 0.022, 'triangle');
        break;
      case 'puddle-drop':
        this.playSoftTone(520, 0.22, 0, 0.032, 'sine');
        this.playSoftTone(740, 0.32, 0.12, 0.026, 'sine');
        break;
      case 'sun-warmth':
        this.playSoftTone(329.63, 0.9, 0, 0.035, 'sine');
        this.playSoftTone(440, 0.95, 0.18, 0.035, 'sine');
        this.playSoftTone(554.37, 1.0, 0.36, 0.032, 'sine');
        break;
      case 'wood-bridge':
        this.playSoftTone(196, 0.16, 0, 0.045, 'triangle');
        this.playSoftTone(220, 0.16, 0.22, 0.04, 'triangle');
        this.playSoftTone(196, 0.18, 0.44, 0.038, 'triangle');
        break;
      case 'river-stream':
        this.playFilteredNoise(1.15, 640, 1.1, 0.024);
        this.playSoftTone(493.88, 0.45, 0.25, 0.02, 'sine');
        break;
      case 'dog-happy':
        this.playSoftTone(349.23, 0.18, 0, 0.035, 'triangle');
        this.playSoftTone(440, 0.22, 0.14, 0.035, 'triangle');
        this.playSoftTone(523.25, 0.35, 0.28, 0.032, 'sine');
        break;
      case 'night-breeze':
        this.playFilteredNoise(1.2, 420, 2.0, 0.018);
        this.playSoftTone(293.66, 1.0, 0.15, 0.024, 'sine');
        break;
      case 'lantern-glow':
        this.playSoftTone(392, 0.8, 0, 0.032, 'sine');
        this.playSoftTone(493.88, 0.9, 0.18, 0.03, 'sine');
        this.playSoftTone(587.33, 1.0, 0.36, 0.025, 'sine');
        break;
      case 'cloud-whisper':
        this.playFilteredNoise(0.9, 520, 2.2, 0.018);
        this.playSoftTone(440, 0.85, 0.1, 0.026, 'sine');
        break;
    }
  }

  public speakSceneText(text: string, onEnd?: () => void): boolean {
    if (this.isMuted) {
      onEnd?.();
      return false;
    }

    this.stopNarration();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'es-ES';
        utterance.rate = 0.88;
        utterance.pitch = 1.0;
        utterance.volume = 0.72;
        utterance.onend = () => {
          onEnd?.();
        };
        utterance.onerror = () => {
          onEnd?.();
        };
        this.playCue('gentle-chime');
        window.speechSynthesis.speak(utterance);
        return true;
      } catch {
        // Fallback suave con arpegio de calma
      }
    }

    // Fallback puramente Web Audio si el navegador no soporta voz
    this.playSoftTone(329.63, 0.7, 0, 0.035, 'sine');
    this.playSoftTone(392, 0.75, 0.22, 0.035, 'sine');
    this.playSoftTone(493.88, 0.9, 0.44, 0.035, 'sine');
    if (onEnd) {
      window.setTimeout(onEnd, 1400);
    }
    return false;
  }

  public stopNarration(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignorar si no había síntesis activa
      }
    }
  }
}

export const soundEngine = new CalmSoundEngine();
