import type { AudioStatusState } from '../types/exam';

export interface AudioTelemetry {
  status: AudioStatusState;
  levelDb: number;
  normalizedLevel: number;
  speechBandRatio: number;
  baselineDb: number;
  spectrumBars: number[];
  isCalibrated: boolean;
}

export interface AudioMonitorEvents {
  onTelemetry: (telemetry: AudioTelemetry) => void;
  onSpeechFlag: (peakDb: number, durationMs: number) => void;
  onNoiseSpikeFlag: (peakDb: number) => void;
  onMutedOrTampered: (reason: string) => void;
}

export class AudioProctorEngine {
  private audioCtx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private stream: MediaStream | null = null;
  private source: MediaStreamAudioSourceNode | null = null;
  private timerId: number | null = null;

  private events: AudioMonitorEvents;
  private baselineDb = -54;
  private calibrationSamples: number[] = [];
  private isCalibrated = false;

  private speechActiveStartMs: number | null = null;
  private lastSpeechAlertMs = 0;
  private spikeStartMs: number | null = null;
  private lastSpikeAlertMs = 0;
  private zeroSampleStartMs: number | null = null;
  private lastMuteAlertMs = 0;

  private timeDomainBuf: Float32Array<ArrayBuffer> = new Float32Array(new ArrayBuffer(0));
  private freqBuf: Uint8Array<ArrayBuffer> = new Uint8Array(new ArrayBuffer(0));
  private running = false;

  constructor(events: AudioMonitorEvents) {
    this.events = events;
  }

  public static async listInputDevices(): Promise<MediaDeviceInfo[]> {
    if (!navigator.mediaDevices?.enumerateDevices) return [];
    const devices = await navigator.mediaDevices.enumerateDevices();
    return devices.filter((d) => d.kind === 'audioinput');
  }

  public async start(deviceId?: string, calibrate = true): Promise<void> {
    this.stop();

    if (!navigator.mediaDevices?.getUserMedia) {
      this.events.onTelemetry({
        status: 'unavailable',
        levelDb: -90,
        normalizedLevel: 0,
        speechBandRatio: 0,
        baselineDb: this.baselineDb,
        spectrumBars: new Array(16).fill(0),
        isCalibrated: false,
      });
      throw new Error('Web Audio microphone access is unavailable in this browser.');
    }

    const audioConstraint: MediaTrackConstraints = {
      echoCancellation: true,
      noiseSuppression: false,
      autoGainControl: false,
    };
    if (deviceId) {
      audioConstraint.deviceId = { exact: deviceId };
    }

    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: audioConstraint,
        video: false,
      });
    } catch (err) {
      this.events.onTelemetry({
        status: 'denied',
        levelDb: -90,
        normalizedLevel: 0,
        speechBandRatio: 0,
        baselineDb: this.baselineDb,
        spectrumBars: new Array(16).fill(0),
        isCalibrated: false,
      });
      throw err;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.audioCtx = new AudioCtx();
    if (this.audioCtx.state === 'suspended') {
      await this.audioCtx.resume();
    }

    this.source = this.audioCtx.createMediaStreamSource(this.stream);
    this.analyser = this.audioCtx.createAnalyser();
    this.analyser.fftSize = 1024;
    this.analyser.smoothingTimeConstant = 0.25;
    this.source.connect(this.analyser);

    this.timeDomainBuf = new Float32Array(new ArrayBuffer(this.analyser.fftSize * 4));
    this.freqBuf = new Uint8Array(new ArrayBuffer(this.analyser.frequencyBinCount));

    const track = this.stream.getAudioTracks()[0];
    if (track) {
      track.onended = () => {
        if (this.running) {
          this.events.onMutedOrTampered('Audio input track ended unexpectedly during assessment.');
        }
      };
      track.onmute = () => {
        if (this.running) {
          this.events.onMutedOrTampered('Microphone hardware input was muted during active session.');
        }
      };
    }

    this.running = true;
    this.isCalibrated = !calibrate;
    this.calibrationSamples = [];
    this.speechActiveStartMs = null;
    this.spikeStartMs = null;
    this.zeroSampleStartMs = null;

    this.timerId = window.setInterval(() => this.sampleFrame(), 80);
  }

  public recalibrate(): void {
    this.calibrationSamples = [];
    this.isCalibrated = false;
  }

  public stop(): void {
    this.running = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.source) {
      try {
        this.source.disconnect();
      } catch {
        // ignore disconnect cleanup errors
      }
      this.source = null;
    }
    if (this.stream) {
      for (const track of this.stream.getTracks()) {
        track.onended = null;
        track.onmute = null;
        track.stop();
      }
      this.stream = null;
    }
    if (this.audioCtx) {
      void this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.analyser = null;
  }

  private sampleFrame(): void {
    if (!this.running || !this.analyser || !this.audioCtx) return;

    const now = performance.now();
    const track = this.stream?.getAudioTracks()[0];
    if (!track || !track.enabled || track.readyState !== 'live' || track.muted) {
      if (now - this.lastMuteAlertMs > 12000) {
        this.lastMuteAlertMs = now;
        this.events.onMutedOrTampered('Microphone stream disabled or muted during active test.');
      }
      this.events.onTelemetry({
        status: 'muted',
        levelDb: -90,
        normalizedLevel: 0,
        speechBandRatio: 0,
        baselineDb: this.baselineDb,
        spectrumBars: new Array(16).fill(0),
        isCalibrated: this.isCalibrated,
      });
      return;
    }

    this.analyser.getFloatTimeDomainData(this.timeDomainBuf);
    this.analyser.getByteFrequencyData(this.freqBuf);

    let sumSq = 0;
    let absMax = 0;
    for (let i = 0; i < this.timeDomainBuf.length; i++) {
      const sample = this.timeDomainBuf[i];
      sumSq += sample * sample;
      const a = Math.abs(sample);
      if (a > absMax) absMax = a;
    }

    // Detect digital silence (software mic block / inline hardware mute switch)
    if (absMax < 1e-6) {
      if (this.zeroSampleStartMs === null) {
        this.zeroSampleStartMs = now;
      } else if (now - this.zeroSampleStartMs >= 3200 && now - this.lastMuteAlertMs > 15000) {
        this.lastMuteAlertMs = now;
        this.events.onMutedOrTampered('Zero digital signal detected from microphone for over 3 seconds.');
      }
    } else {
      this.zeroSampleStartMs = null;
    }

    const rms = Math.sqrt(sumSq / this.timeDomainBuf.length);
    const db = rms > 1e-5 ? Math.max(-85, Math.min(0, 20 * Math.log10(rms))) : -85;
    const normalized = Math.max(0, Math.min(100, Math.round(((db + 75) / 65) * 100)));

    // Compute spectral band ratio for 300Hz - 3400Hz (human speech formants)
    const sampleRate = this.audioCtx.sampleRate || 48000;
    const binHz = sampleRate / this.analyser.fftSize;
    const speechStartBin = Math.max(1, Math.floor(300 / binHz));
    const speechEndBin = Math.min(this.freqBuf.length - 1, Math.ceil(3400 / binHz));

    let speechEnergy = 0;
    let totalEnergy = 0;
    for (let i = 1; i < this.freqBuf.length; i++) {
      const val = this.freqBuf[i];
      totalEnergy += val;
      if (i >= speechStartBin && i <= speechEndBin) {
        speechEnergy += val;
      }
    }
    const speechRatio = totalEnergy > 20 ? speechEnergy / totalEnergy : 0;

    // 16 condensed spectrum bars emphasizing human voice band
    const bars: number[] = [];
    const span = Math.max(16, speechEndBin - 2);
    const step = Math.max(1, Math.floor(span / 16));
    for (let b = 0; b < 16; b++) {
      let peak = 0;
      const start = 2 + b * step;
      for (let k = start; k < Math.min(this.freqBuf.length, start + step); k++) {
        if (this.freqBuf[k] > peak) peak = this.freqBuf[k];
      }
      bars.push(Math.round((peak / 255) * 100));
    }

    // Room floor calibration phase (~2.1 seconds = 26 samples)
    if (!this.isCalibrated) {
      this.calibrationSamples.push(db);
      if (this.calibrationSamples.length >= 26) {
        const sorted = [...this.calibrationSamples].sort((a, b) => a - b);
        const median = sorted[Math.floor(sorted.length * 0.5)];
        this.baselineDb = Math.max(-68, Math.min(-28, Math.round(median * 10) / 10));
        this.isCalibrated = true;
      }
      this.events.onTelemetry({
        status: 'calibrating',
        levelDb: Math.round(db * 10) / 10,
        normalizedLevel: normalized,
        speechBandRatio: Math.round(speechRatio * 100) / 100,
        baselineDb: this.baselineDb,
        spectrumBars: bars,
        isCalibrated: false,
      });
      return;
    }

    const deltaDb = db - this.baselineDb;
    let status: AudioStatusState = absMax < 1e-6 ? 'muted' : 'active';

    // Sustained speech check (300-3400Hz vocal concentration + elevated volume >= 1.3s)
    const speechCondition = (deltaDb >= 11 && speechRatio >= 0.42 && db > -46) || (db > -26 && speechRatio >= 0.48);
    if (speechCondition) {
      if (this.speechActiveStartMs === null) {
        this.speechActiveStartMs = now;
      } else {
        const dur = now - this.speechActiveStartMs;
        if (dur >= 1350) {
          status = 'speech-detected';
          if (now - this.lastSpeechAlertMs >= 9000) {
            this.lastSpeechAlertMs = now;
            this.events.onSpeechFlag(Math.round(db * 10) / 10, Math.round(dur));
          }
        }
      }
    } else {
      this.speechActiveStartMs = null;
    }

    // Sudden loud ambient / secondary voice burst (+18 dB over room floor for >= 650ms)
    if (deltaDb >= 18 && db > -40 && status !== 'speech-detected') {
      if (this.spikeStartMs === null) {
        this.spikeStartMs = now;
      } else if (now - this.spikeStartMs >= 650) {
        status = 'noise-spike';
        if (now - this.lastSpikeAlertMs >= 9000) {
          this.lastSpikeAlertMs = now;
          this.events.onNoiseSpikeFlag(Math.round(db * 10) / 10);
        }
      }
    } else {
      this.spikeStartMs = null;
    }

    this.events.onTelemetry({
      status,
      levelDb: Math.round(db * 10) / 10,
      normalizedLevel: normalized,
      speechBandRatio: Math.round(speechRatio * 100) / 100,
      baselineDb: this.baselineDb,
      spectrumBars: bars,
      isCalibrated: true,
    });
  }
}
