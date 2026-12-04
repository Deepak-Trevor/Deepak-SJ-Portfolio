/**
 * Generative Web Audio API ambient soundtrack for the AI Universe.
 * Slow, spacious harmonic pads + gentle filtered texture, 100% CSP-safe,
 * zero external audio fetches, and independent of scroll progress.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private volume = 0.24;

  private init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.9;
    filter.connect(masterGain);

    // Slow LFO breathing the filter cutoff gently
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.045;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    // Deep spacious A-minor/add9 atmospheric chord (A1, E2, B2, E3, C#4 subtle)
    const freqs = [55.0, 82.41, 123.47, 164.81, 220.0];
    const oscs: OscillatorNode[] = [];

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (idx - 2) * 3.5;
      voiceGain.gain.value = idx === 0 ? 0.34 : 0.14 / (idx * 0.45 + 0.5);
      osc.connect(voiceGain);
      voiceGain.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.oscillators = oscs;
    this.lfo = lfo;
  }

  public async play() {
    this.init();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    this.isPlaying = true;
    this.syncGain();
  }

  public pause() {
    this.isPlaying = false;
    this.syncGain();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    this.syncGain();
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    this.syncGain();
  }

  private syncGain() {
    if (!this.ctx || !this.masterGain) return;
    const target = this.isPlaying && !this.isMuted ? this.volume : 0;
    this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.45);
  }

  public dispose() {
    this.oscillators.forEach((o) => {
      try {
        o.stop();
      } catch {
        /* already stopped */
      }
    });
    try {
      this.lfo?.stop();
      this.ctx?.close();
    } catch {
      /* ignore */
    }
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.lfo = null;
  }
}

export const ambientAudio = new AmbientAudioEngine();
