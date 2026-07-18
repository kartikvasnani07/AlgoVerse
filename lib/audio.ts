"use client";

class AudioEngine {
  private ctx: AudioContext | null = null;
  private _muted = false;
  private _volume = 0.5; // Default to 50%
  private _pitchMultiplier = 1.0; // Default to 1.0x

  constructor() {
    if (typeof window !== "undefined") {
      const storedMuted = localStorage.getItem("algoverse-muted");
      this._muted = storedMuted === "true";

      const storedVolume = localStorage.getItem("algoverse-volume");
      if (storedVolume !== null) {
        this._volume = parseFloat(storedVolume);
      }

      const storedPitch = localStorage.getItem("algoverse-pitch");
      if (storedPitch !== null) {
        this._pitchMultiplier = parseFloat(storedPitch);
      }
    }
  }

  private init() {
    if (!this.ctx && typeof window !== "undefined") {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }

  get muted() {
    return this._muted;
  }

  set muted(val: boolean) {
    this._muted = val;
    if (typeof window !== "undefined") {
      localStorage.setItem("algoverse-muted", String(val));
    }
  }

  get volume() {
    return this._volume;
  }

  set volume(val: number) {
    this._volume = Math.max(0, Math.min(1.0, val));
    if (typeof window !== "undefined") {
      localStorage.setItem("algoverse-volume", String(this._volume));
    }
  }

  get pitchMultiplier() {
    return this._pitchMultiplier;
  }

  set pitchMultiplier(val: number) {
    this._pitchMultiplier = Math.max(0.3, Math.min(3.0, val));
    if (typeof window !== "undefined") {
      localStorage.setItem("algoverse-pitch", String(this._pitchMultiplier));
    }
  }

  playTone(freq: number, duration = 0.08, type: OscillatorType = "sine") {
    if (this._muted) return;
    
    try {
      this.init();
      if (!this.ctx) return;

      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      // Apply pitch multiplier
      osc.frequency.setValueAtTime(freq * this._pitchMultiplier, this.ctx.currentTime);

      // Smooth decay curve to prevent audio pops
      const peakVolume = 0.08 * this._volume;
      gain.gain.setValueAtTime(peakVolume > 0 ? peakVolume : 0.0001, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  }

  // Play pitch based on sorting bar value weight
  playSortTone(value: number, max: number, isSwap = false) {
    const ratio = Math.max(0.1, Math.min(1.0, value / max));
    const baseFreq = isSwap ? 200 : 130;
    const freq = baseFreq + ratio * 220; // 130Hz to 350Hz range (soothing bass/tenor register)
    const duration = isSwap ? 0.14 : 0.08;
    const waveType = isSwap ? "triangle" : "sine";
    this.playTone(freq, duration, waveType);
  }
}

export const audioEngine = new AudioEngine();
