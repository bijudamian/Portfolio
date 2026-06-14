// Global audio context manager
class AudioEngine {
  ctx: AudioContext | null = null;
  muted = true; // Started muted automatically

  vibeOsc: OscillatorNode | null = null;
  vibeGain: GainNode | null = null;

  dragGain: GainNode | null = null;
  dragOsc: OscillatorNode | null = null;
  dragNoise: AudioBufferSourceNode | null = null;
  noiseGain: GainNode | null = null;
  isDragging = false;

  init() {
    if (!this.ctx) {
      if (typeof window !== 'undefined') {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContextClass) {
          this.ctx = new AudioContextClass();
        }
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.startVibe();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (!this.muted) {
      this.init();
      if (this.vibeGain && this.ctx) {
        this.vibeGain.gain.setTargetAtTime(0.005, this.ctx.currentTime, 1);
      }
    } else {
      if (this.vibeGain && this.ctx) {
        this.vibeGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      }
      this.stopDrag();
    }
    return this.muted;
  }

  startVibe() {
    if (this.vibeOsc || !this.ctx) return;
    
    // Good vibes tone - technically outside the most sensitive human hearing range 
    // but adds a subtle uplift (pseudo-subliminal). 
    // Using 528 Hz (Miracle Tone) + 18500 Hz (near inaudible).
    // Let's use 18500 Hz for the true "inaudible outside human frequency range" part.
    this.vibeOsc = this.ctx.createOscillator();
    this.vibeOsc.type = 'sine';
    this.vibeOsc.frequency.value = 18500; 
    
    this.vibeGain = this.ctx.createGain();
    this.vibeGain.gain.value = this.muted ? 0 : 0.005; // Very subtle

    this.vibeOsc.connect(this.vibeGain);
    this.vibeGain.connect(this.ctx.destination);
    this.vibeOsc.start();
  }

  playClick() {
    if (this.muted || !this.ctx) return;
    
    // Nice, satisfying 'click' sound
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  createNoiseBuffer() {
    if (!this.ctx) return null;
    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  startDrag() {
    if (this.muted || !this.ctx) return;
    this.isDragging = true;

    // Pleasant chalk rubbing sound using bandpassed white noise and slight tonal ring
    this.noiseGain = this.ctx.createGain();
    this.noiseGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.noiseGain.gain.linearRampToValueAtTime(0.015, this.ctx.currentTime + 0.05);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2500;
    filter.Q.value = 0.8;

    this.dragNoise = this.ctx.createBufferSource();
    this.dragNoise.buffer = this.createNoiseBuffer();
    this.dragNoise.loop = true;

    this.dragNoise.connect(filter);
    filter.connect(this.noiseGain);
    this.noiseGain.connect(this.ctx.destination);
    this.dragNoise.start();

    this.dragOsc = this.ctx.createOscillator();
    this.dragOsc.type = 'triangle';
    this.dragOsc.frequency.value = 1200;
    
    this.dragGain = this.ctx.createGain();
    this.dragGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.dragGain.gain.linearRampToValueAtTime(0.002, this.ctx.currentTime + 0.05);
    
    this.dragOsc.connect(this.dragGain);
    this.dragGain.connect(this.ctx.destination);
    this.dragOsc.start();
  }

  updateDrag(velocity: number) {
    if (!this.isDragging || !this.ctx || !this.noiseGain || !this.dragGain || !this.dragOsc) return;
    // Modulate chalk intensity based on velocity (mouse speed)
    const normalizedVel = Math.min(velocity / 30, 1.0);
    const targetNoiseVol = 0.005 + normalizedVel * 0.015;
    const targetOscFreq = 1200 + normalizedVel * 600;
    
    this.noiseGain.gain.setTargetAtTime(targetNoiseVol, this.ctx.currentTime, 0.05);
    this.dragGain.gain.setTargetAtTime(targetNoiseVol * 0.15, this.ctx.currentTime, 0.05);
    this.dragOsc.frequency.setTargetAtTime(targetOscFreq, this.ctx.currentTime, 0.05);
  }

  stopDrag() {
    this.isDragging = false;
    if (!this.ctx) return;
    
    if (this.noiseGain && this.dragNoise) {
      this.noiseGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      const source = this.dragNoise;
      setTimeout(() => { try { source.stop(); } catch(e){} }, 100);
    }
    if (this.dragGain && this.dragOsc) {
      this.dragGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      const osc = this.dragOsc;
      setTimeout(() => { try { osc.stop(); } catch(e){} }, 100);
    }
    
    this.dragNoise = null;
    this.noiseGain = null;
    this.dragOsc = null;
    this.dragGain = null;
  }

  playHover() {
    if (this.muted || !this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 440;
    gain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.03);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.03);
  }

  playKonami() {
    if (this.muted || !this.ctx) return;
    const notes = [
      440.00, // A4
      554.37, // C#5
      659.25, // E5
      880.00  // A5
    ];
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime + i * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.1 + 0.1);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.1);
      osc.stop(this.ctx.currentTime + i * 0.1 + 0.1);
    });
  }

  playSuccess() {
    if (this.muted || !this.ctx) return;
    const notes = [261.63, 329.63, 392.00]; // C4, E4, G4
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime + i * 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.15 + 0.3);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + i * 0.15);
      osc.stop(this.ctx.currentTime + i * 0.15 + 0.3);
    });
  }
}

export const audio = new AudioEngine();
