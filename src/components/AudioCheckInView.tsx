import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Mic,
  MicOff,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import type { MockExamDefinition } from '../types/exam';
import { AudioProctorEngine, type AudioTelemetry } from '../utils/audioMonitor';

interface AudioCheckInViewProps {
  exam: MockExamDefinition;
  hasSavedProgress: boolean;
  onCancel: () => void;
  onFallbackPractice: () => void;
  onBeginProctored: (opts: { deviceId?: string; strictMode: boolean; resume: boolean }) => void;
}

export function AudioCheckInView({
  exam,
  hasSavedProgress,
  onCancel,
  onFallbackPractice,
  onBeginProctored,
}: AudioCheckInViewProps) {
  const engineRef = useRef<AudioProctorEngine | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [strictMode, setStrictMode] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [started, setStarted] = useState(false);

  const [telemetry, setTelemetry] = useState<AudioTelemetry>({
    status: 'idle',
    levelDb: -80,
    normalizedLevel: 0,
    speechBandRatio: 0,
    baselineDb: -54,
    spectrumBars: new Array(16).fill(0),
    isCalibrated: false,
  });

  const [agreedMic, setAgreedMic] = useState(false);
  const [agreedQuiet, setAgreedQuiet] = useState(false);
  const [agreedFocus, setAgreedFocus] = useState(false);

  useEffect(() => {
    void AudioProctorEngine.listInputDevices().then((list) => {
      setDevices(list);
      if (list.length > 0 && list[0].deviceId) {
        setSelectedDeviceId(list[0].deviceId);
      }
    });

    return () => {
      engineRef.current?.stop();
    };
  }, []);

  const startMicCheck = async (devId?: string) => {
    setErrorMsg('');
    engineRef.current?.stop();

    const engine = new AudioProctorEngine({
      onTelemetry: (t) => setTelemetry(t),
      onSpeechFlag: () => {},
      onNoiseSpikeFlag: () => {},
      onMutedOrTampered: (reason) => setErrorMsg(reason),
    });
    engineRef.current = engine;

    try {
      await engine.start(devId || undefined, true);
      setStarted(true);
      const updatedDevices = await AudioProctorEngine.listInputDevices();
      setDevices(updatedDevices);
    } catch (err) {
      setStarted(false);
      const msg =
        err instanceof Error
          ? err.message
          : 'Microphone access was blocked or no audio input hardware is connected.';
      setErrorMsg(msg);
    }
  };

  const canBegin =
    started &&
    telemetry.isCalibrated &&
    telemetry.status !== 'denied' &&
    telemetry.status !== 'unavailable' &&
    telemetry.status !== 'muted' &&
    agreedMic &&
    agreedQuiet &&
    agreedFocus;

  const launchExam = (resume: boolean) => {
    engineRef.current?.stop();
    onBeginProctored({
      deviceId: selectedDeviceId || undefined,
      strictMode,
      resume,
    });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <button
        type="button"
        onClick={() => {
          engineRef.current?.stop();
          onCancel();
        }}
        className="mb-4 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#0972d3] hover:underline"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Return to Mock Exam Library
      </button>

      <div className="rounded border border-[#d5dbdb] bg-white">
        <div className="border-b border-[#2b374b] bg-[#161e2d] px-6 py-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-medium text-[#ec7211]">
                Audio-Proctored System Check (No Camera Required)
              </div>
              <h1 className="mt-0.5 text-lg font-semibold">
                {exam.title} — {exam.questionCount} Questions ({exam.durationMinutes} Minutes)
              </h1>
            </div>
            <span className="font-mono-code rounded border border-slate-600 bg-[#232f3e] px-2.5 py-1 text-xs text-slate-200">
              CLF-C02 · PASSING 700
            </span>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-2">
          {/* Left Panel: Audio Calibration */}
          <div className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-[#161e2d]">
                1. Microphone Check & Ambient Noise Calibration
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#5f6b7a]">
                During the proctored session, your browser analyzes live vocal frequency energy (300 Hz–3400 Hz),
                background noise spikes, and mute/disconnect events locally in Web Audio without recording or uploading
                audio.
              </p>
            </div>

            <div>
              <label htmlFor="mic-select" className="block text-xs font-medium text-[#414d5c]">
                Audio Input Device
              </label>
              <div className="mt-1 flex gap-2">
                <select
                  id="mic-select"
                  value={selectedDeviceId}
                  onChange={(e) => {
                    const nextId = e.target.value;
                    setSelectedDeviceId(nextId);
                    if (started) {
                      void startMicCheck(nextId);
                    }
                  }}
                  className="w-full rounded border border-[#d5dbdb] bg-white px-2.5 py-2 text-xs text-[#161e2d] focus:border-[#0972d3] focus:outline-none"
                >
                  {devices.length === 0 && <option value="">Default System Microphone</option>}
                  {devices.map((dev, idx) => (
                    <option key={dev.deviceId || idx} value={dev.deviceId}>
                      {dev.label || `Microphone Input #${idx + 1}`}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => void startMicCheck(selectedDeviceId)}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded border border-[#0972d3] bg-[#0972d3] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0862b5]"
                >
                  <Mic className="h-3.5 w-3.5" />
                  {started ? 'Recalibrate' : 'Run Mic Check'}
                </button>
              </div>
            </div>

            {/* Live Metering Box */}
            <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#161e2d]">Live Audio Telemetry</span>
                <span
                  className={`font-mono-code rounded px-2 py-0.5 text-[11px] font-medium ${
                    telemetry.status === 'active'
                      ? 'bg-[#f2f8f0] text-[#037f0c]'
                      : telemetry.status === 'calibrating'
                        ? 'bg-[#fff9e6] text-[#8d6605]'
                        : telemetry.status === 'speech-detected' || telemetry.status === 'noise-spike'
                          ? 'bg-[#fdf3f3] text-[#d91515]'
                          : 'bg-[#e7edf3] text-[#414d5c]'
                  }`}
                >
                  {telemetry.status === 'idle' && 'NOT STARTED'}
                  {telemetry.status === 'calibrating' && 'CALIBRATING FLOOR...'}
                  {telemetry.status === 'active' && 'MONITOR READY'}
                  {telemetry.status === 'speech-detected' && 'SPEECH DETECTED'}
                  {telemetry.status === 'noise-spike' && 'NOISE SPIKE'}
                  {telemetry.status === 'muted' && 'MIC MUTED'}
                  {telemetry.status === 'denied' && 'ACCESS DENIED'}
                  {telemetry.status === 'unavailable' && 'UNAVAILABLE'}
                </span>
              </div>

              {/* Decibel Bar */}
              <div className="mt-3">
                <div className="mb-1 flex justify-between text-[11px] text-[#5f6b7a]">
                  <span>Input Level</span>
                  <span className="font-mono-code text-[#161e2d]">
                    {started ? `${telemetry.levelDb} dB` : '-- dB'}
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-sm border border-[#d5dbdb] bg-white">
                  <div
                    className={`h-full transition-all duration-75 ${
                      telemetry.status === 'speech-detected'
                        ? 'bg-[#d91515]'
                        : telemetry.normalizedLevel > 65
                          ? 'bg-[#ec7211]'
                          : 'bg-[#037f0c]'
                    }`}
                    style={{ width: `${started ? telemetry.normalizedLevel : 0}%` }}
                  />
                </div>
              </div>

              {/* 16-band Speech Frequency Spectrum */}
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-[11px] text-[#5f6b7a]">
                  <span className="inline-flex items-center gap-1">
                    <Volume2 className="h-3 w-3" />
                    Vocal Band Spectrum (300–3400 Hz)
                  </span>
                  <span className="font-mono-code text-[#161e2d]">
                    {telemetry.isCalibrated ? `Floor: ${telemetry.baselineDb} dB` : 'Keep quiet 2s'}
                  </span>
                </div>
                <div className="flex h-12 items-end gap-1 rounded border border-[#d5dbdb] bg-white p-1.5">
                  {telemetry.spectrumBars.map((val, idx) => (
                    <div
                      key={idx}
                      className={`flex-1 rounded-xs transition-all duration-75 ${
                        val > 65 ? 'bg-[#ec7211]' : 'bg-[#0972d3]'
                      }`}
                      style={{ height: `${Math.max(6, started ? val : 6)}%` }}
                    />
                  ))}
                </div>
              </div>

              {telemetry.isCalibrated && started && telemetry.status !== 'muted' && (
                <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#037f0c]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Room noise floor calibrated at {telemetry.baselineDb} dB. Microphone verified.
                </div>
              )}

              {errorMsg && (
                <div className="mt-3 flex items-start gap-2 rounded border border-[#d91515]/30 bg-[#fdf3f3] p-2.5 text-xs text-[#d91515]">
                  <MicOff className="mt-0.5 h-4 w-4 shrink-0" />
                  <div>
                    <div className="font-semibold">Microphone Check Blocked</div>
                    <p className="mt-0.5 text-[11px]">{errorMsg}</p>
                    <button
                      type="button"
                      onClick={onFallbackPractice}
                      className="mt-2 inline-flex cursor-pointer items-center gap-1 font-semibold underline"
                    >
                      Launch in Practice Mode without microphone instead
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Proctoring Rules & Launch */}
          <div className="flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div>
                <h2 className="text-sm font-semibold text-[#161e2d]">
                  2. Proctoring Rules & Enforcement Mode
                </h2>
                <p className="mt-1 text-xs text-[#5f6b7a]">
                  Tab switches, window focus changes, clipboard actions, and sustained vocal activity are logged in your
                  integrity audit.
                </p>
              </div>

              <div className="space-y-2">
                <label className="flex cursor-pointer items-start gap-2.5 rounded border border-[#d5dbdb] bg-white p-3 hover:bg-[#f9fafb]">
                  <input
                    type="radio"
                    name="enforcement"
                    checked={!strictMode}
                    onChange={() => setStrictMode(false)}
                    className="mt-0.5 accent-[#0972d3]"
                  />
                  <div>
                    <div className="text-xs font-semibold text-[#161e2d]">
                      Standard Monitored Exam (Recommended)
                    </div>
                    <div className="text-[11px] text-[#5f6b7a]">
                      Displays non-blocking integrity warnings and records all audio/focus flags in the score report.
                    </div>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-2.5 rounded border border-[#d5dbdb] bg-white p-3 hover:bg-[#f9fafb]">
                  <input
                    type="radio"
                    name="enforcement"
                    checked={strictMode}
                    onChange={() => setStrictMode(true)}
                    className="mt-0.5 accent-[#d91515]"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#161e2d]">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#d91515]" />
                      Strict Policy (Auto-Submit at 5 Critical Flags)
                    </div>
                    <div className="text-[11px] text-[#5f6b7a]">
                      Mimics OnVUE revocation rules: auto-terminates the exam after 5 critical speech, mute, or
                      tab-switch violations.
                    </div>
                  </div>
                </label>
              </div>

              <div className="space-y-2 rounded border border-[#d5dbdb] bg-[#f9fafb] p-3.5 text-xs text-[#161e2d]">
                <div className="font-semibold">Pre-Exam Agreement</div>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={agreedMic}
                    onChange={(e) => setAgreedMic(e.target.checked)}
                    className="accent-[#0972d3]"
                  />
                  <span>Keep microphone active and unmuted until submission</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={agreedQuiet}
                    onChange={(e) => setAgreedQuiet(e.target.checked)}
                    className="accent-[#0972d3]"
                  />
                  <span>Complete test silently without external verbal aid</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={agreedFocus}
                    onChange={(e) => setAgreedFocus(e.target.checked)}
                    className="accent-[#0972d3]"
                  />
                  <span>Stay on this exam tab (Study Reference Drawer is locked)</span>
                </label>
              </div>
            </div>

            <div className="border-t border-[#e7edf3] pt-4">
              {!canBegin && (
                <div className="mb-3 flex items-center gap-1.5 text-[11px] text-[#8d6605]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  Run the microphone calibration check and check all 3 agreements to start.
                </div>
              )}
              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={onFallbackPractice}
                  className="cursor-pointer rounded border border-[#d5dbdb] bg-white px-3.5 py-2 text-xs font-semibold text-[#414d5c] hover:bg-[#f9fafb]"
                >
                  Use Practice Mode Instead
                </button>
                {hasSavedProgress && (
                  <button
                    type="button"
                    disabled={!canBegin}
                    onClick={() => launchExam(true)}
                    className="cursor-pointer rounded border border-[#0972d3] bg-[#f0f6fc] px-3.5 py-2 text-xs font-semibold text-[#0972d3] hover:bg-[#e1eefb] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    Resume Exam
                  </button>
                )}
                <button
                  type="button"
                  disabled={!canBegin}
                  onClick={() => launchExam(false)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#ec7211] px-5 py-2 text-xs font-semibold text-white hover:bg-[#d9640b] disabled:cursor-not-allowed disabled:opacity-45"
                >
                  Begin Audio-Proctored Exam
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
