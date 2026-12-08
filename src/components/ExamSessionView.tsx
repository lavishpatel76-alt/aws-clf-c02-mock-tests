import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eraser,
  Flag,
  HelpCircle,
  Lock,
  Mic,
  MicOff,
  NotebookPen,
  Save,
  ShieldAlert,
  Strikethrough,
  X,
  XCircle,
} from 'lucide-react';
import type {
  ExamAttemptProgress,
  ExamResultSummary,
  IncidentCategory,
  IncidentSeverity,
  IntegrityIncident,
  MockExamDefinition,
} from '../types/exam';
import { AudioProctorEngine, type AudioTelemetry } from '../utils/audioMonitor';
import { DOMAIN_META, evaluateExamAttempt, formatClock, isQuestionCorrect } from '../utils/scoring';
import { ReferenceModal } from './ReferenceModal';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;
const CRITICAL_LIMIT = 5;

interface ExamSessionViewProps {
  exam: MockExamDefinition;
  initialProgress: ExamAttemptProgress;
  audioDeviceId?: string;
  strictMode?: boolean;
  onSaveAndExit: (progress: ExamAttemptProgress) => void;
  onPersistProgress: (progress: ExamAttemptProgress) => void;
  onSubmitExam: (result: ExamResultSummary) => void;
}

export function ExamSessionView({
  exam,
  initialProgress,
  audioDeviceId,
  strictMode = false,
  onSaveAndExit,
  onPersistProgress,
  onSubmitExam,
}: ExamSessionViewProps) {
  const [progress, setProgress] = useState<ExamAttemptProgress>(initialProgress);
  const progressRef = useRef<ExamAttemptProgress>(initialProgress);
  progressRef.current = progress;

  const isProctored: boolean = progress.deliveryMode === 'proctored';
  const [navFilter, setNavFilter] = useState<'all' | 'unanswered' | 'flagged'>('all');
  const [isReviewScreen, setIsReviewScreen] = useState(false);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [showReference, setShowReference] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showIncidentDrawer, setShowIncidentDrawer] = useState(false);
  const [toastAlert, setToastAlert] = useState<IntegrityIncident | null>(null);

  const submittedRef = useRef(false);
  const audioEngineRef = useRef<AudioProctorEngine | null>(null);

  const [telemetry, setTelemetry] = useState<AudioTelemetry>({
    status: isProctored ? 'calibrating' : 'idle',
    levelDb: -60,
    normalizedLevel: 0,
    speechBandRatio: 0,
    baselineDb: -54,
    spectrumBars: new Array(16).fill(0),
    isCalibrated: false,
  });

  const currentQuestion = exam.questions[progress.currentIndex] ?? exam.questions[0];

  const finishExam = useCallback(
    (terminatedForIntegrity = false) => {
      if (submittedRef.current) return;
      submittedRef.current = true;
      audioEngineRef.current?.stop();
      const summary = evaluateExamAttempt(exam, progressRef.current, terminatedForIntegrity);
      onSubmitExam(summary);
    },
    [exam, onSubmitExam]
  );

  const recordIncident = useCallback(
    (category: IncidentCategory, severity: IncidentSeverity, message: string, peakDb?: number) => {
      if (submittedRef.current) return;
      const cur = progressRef.current;
      const inc: IntegrityIncident = {
        id: `inc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        timestamp: new Date().toLocaleTimeString([], { hour12: false }),
        elapsedSeconds: cur.elapsedSeconds,
        category,
        severity,
        message,
        questionNumber: cur.currentIndex + 1,
        peakDb,
      };
      setToastAlert(inc);
      setProgress((prev) => {
        const nextIncidents = [...prev.incidents, inc];
        const next = { ...prev, incidents: nextIncidents };
        progressRef.current = next;

        if (strictMode && prev.deliveryMode === 'proctored') {
          const criticalCount = nextIncidents.filter((i) => i.severity === 'critical').length;
          if (criticalCount >= CRITICAL_LIMIT) {
            window.setTimeout(() => finishExam(true), 250);
          }
        }
        return next;
      });
    },
    [finishExam, strictMode]
  );

  // Toast auto-dismiss
  useEffect(() => {
    if (!toastAlert) return;
    const t = window.setTimeout(() => setToastAlert(null), 5000);
    return () => window.clearTimeout(t);
  }, [toastAlert]);

  // Web Audio API Proctoring Engine (Audio-Proctored Mode only — NO CV / NO camera)
  useEffect(() => {
    if (!isProctored) return;

    const engine = new AudioProctorEngine({
      onTelemetry: (t) => setTelemetry(t),
      onSpeechFlag: (peakDb, durationMs) => {
        recordIncident(
          'audio-speech',
          'critical',
          `Sustained speech-band audio detected (${Math.round(durationMs / 100) / 10}s, peak ${peakDb} dB).`,
          peakDb
        );
      },
      onNoiseSpikeFlag: (peakDb) => {
        recordIncident(
          'audio-spike',
          'warning',
          `Sudden ambient noise spike detected above calibrated floor (peak ${peakDb} dB).`,
          peakDb
        );
      },
      onMutedOrTampered: (reason) => {
        recordIncident('audio-muted', 'critical', reason);
      },
    });

    audioEngineRef.current = engine;
    void engine.start(audioDeviceId, true).catch(() => {
      recordIncident(
        'audio-muted',
        'critical',
        'Microphone permission revoked or hardware disconnected during proctored test.'
      );
    });

    return () => {
      engine.stop();
      audioEngineRef.current = null;
    };
  }, [audioDeviceId, isProctored, recordIncident]);

  // Browser Focus, Tab-Switch & Clipboard Anti-Cheat Tracking (active in Proctored Mode)
  useEffect(() => {
    if (!isProctored) return;

    let lastFocusLog = 0;

    const handleVisibility = () => {
      if (document.hidden) {
        const now = Date.now();
        if (now - lastFocusLog > 2000) {
          lastFocusLog = now;
          recordIncident(
            'tab-switch',
            'critical',
            'Exam browser tab lost visibility (switched tab or minimized window).'
          );
        }
      }
    };

    const handleBlur = () => {
      const now = Date.now();
      if (now - lastFocusLog > 2500) {
        lastFocusLog = now;
        recordIncident('window-blur', 'critical', 'Exam window lost active keyboard focus.');
      }
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      e.preventDefault();
      recordIncident('clipboard-blocked', 'warning', 'Clipboard copy/cut action blocked during proctored exam.');
    };

    const handleKeyGuard = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'u', 'p'].includes(key)) {
        e.preventDefault();
        recordIncident(
          'shortcut-blocked',
          'warning',
          `Restricted keyboard shortcut (${e.ctrlKey ? 'Ctrl' : 'Cmd'}+${key.toUpperCase()}) blocked.`
        );
      } else if (e.key === 'F12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key))) {
        e.preventDefault();
        recordIncident('shortcut-blocked', 'critical', 'Developer tools shortcut blocked during proctored session.');
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('copy', handleCopyOrCut);
    document.addEventListener('cut', handleCopyOrCut);
    window.addEventListener('keydown', handleKeyGuard);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('copy', handleCopyOrCut);
      document.removeEventListener('cut', handleCopyOrCut);
      window.removeEventListener('keydown', handleKeyGuard);
    };
  }, [isProctored, recordIncident]);

  // Countdown / Elapsed Stopwatch Timer + Periodic Auto-Save
  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((prev) => {
        const nextElapsed = prev.elapsedSeconds + 1;
        const nextRemaining = prev.untimed ? prev.remainingSeconds : Math.max(0, prev.remainingSeconds - 1);
        const updated = {
          ...prev,
          elapsedSeconds: nextElapsed,
          remainingSeconds: nextRemaining,
        };
        if (nextElapsed % 5 === 0) {
          onPersistProgress(updated);
        }
        if (!prev.untimed && nextRemaining === 0 && !submittedRef.current) {
          window.setTimeout(() => finishExam(false), 50);
        }
        return updated;
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [finishExam, onPersistProgress]);

  const toggleOption = useCallback(
    (optIdx: number) => {
      if (!currentQuestion) return;
      // Ignore changes if question already checked & revealed in practice mode
      if (progress.revealedIds.includes(currentQuestion.id)) return;

      setProgress((prev) => {
        const curSel = prev.responses[currentQuestion.id] ?? [];
        let nextSel: number[];

        if (currentQuestion.type === 'single') {
          nextSel = [optIdx];
        } else {
          if (curSel.includes(optIdx)) {
            nextSel = curSel.filter((i) => i !== optIdx);
          } else if (curSel.length < 2) {
            nextSel = [...curSel, optIdx].sort((a, b) => a - b);
          } else {
            // Replace oldest selection smoothly for responsive UX
            nextSel = [curSel[1], optIdx].sort((a, b) => a - b);
          }
        }

        const nextResponses = { ...prev.responses };
        if (nextSel.length > 0) {
          nextResponses[currentQuestion.id] = nextSel;
        } else {
          delete nextResponses[currentQuestion.id];
        }

        // Auto-remove strikethrough if user selects that option
        const curStrikes = prev.strikethroughs[currentQuestion.id] ?? [];
        const nextStrikes = curStrikes.filter((i) => i !== optIdx);
        const nextStrikeMap = { ...prev.strikethroughs };
        if (nextStrikes.length > 0) {
          nextStrikeMap[currentQuestion.id] = nextStrikes;
        } else {
          delete nextStrikeMap[currentQuestion.id];
        }

        const next = { ...prev, responses: nextResponses, strikethroughs: nextStrikeMap };
        onPersistProgress(next);
        return next;
      });
    },
    [currentQuestion, onPersistProgress, progress.revealedIds]
  );

  const toggleStrikethrough = useCallback(
    (optIdx: number) => {
      if (!currentQuestion) return;
      setProgress((prev) => {
        const cur = prev.strikethroughs[currentQuestion.id] ?? [];
        const nextList = cur.includes(optIdx) ? cur.filter((i) => i !== optIdx) : [...cur, optIdx];
        const nextMap = { ...prev.strikethroughs };
        if (nextList.length > 0) nextMap[currentQuestion.id] = nextList;
        else delete nextMap[currentQuestion.id];
        const next = { ...prev, strikethroughs: nextMap };
        onPersistProgress(next);
        return next;
      });
    },
    [currentQuestion, onPersistProgress]
  );

  const toggleFlag = useCallback(() => {
    if (!currentQuestion) return;
    setProgress((prev) => {
      const exists = prev.flaggedIds.includes(currentQuestion.id);
      const nextFlags = exists
        ? prev.flaggedIds.filter((id) => id !== currentQuestion.id)
        : [...prev.flaggedIds, currentQuestion.id];
      const next = { ...prev, flaggedIds: nextFlags };
      onPersistProgress(next);
      return next;
    });
  }, [currentQuestion, onPersistProgress]);

  const clearCurrentSelection = () => {
    if (!currentQuestion || progress.revealedIds.includes(currentQuestion.id)) return;
    setProgress((prev) => {
      const nextResponses = { ...prev.responses };
      delete nextResponses[currentQuestion.id];
      const next = { ...prev, responses: nextResponses };
      onPersistProgress(next);
      return next;
    });
  };

  const revealCurrentAnswer = () => {
    if (!currentQuestion || isProctored || !progress.instantFeedback) return;
    setProgress((prev) => {
      if (prev.revealedIds.includes(currentQuestion.id)) return prev;
      const next = { ...prev, revealedIds: [...prev.revealedIds, currentQuestion.id] };
      onPersistProgress(next);
      return next;
    });
  };

  const goToIndex = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(exam.questions.length - 1, idx));
      setIsReviewScreen(false);
      setProgress((prev) => {
        const next = { ...prev, currentIndex: clamped };
        onPersistProgress(next);
        return next;
      });
    },
    [exam.questions.length, onPersistProgress]
  );

  // Exam Navigation Keyboard Shortcuts (disabled when focus is inside inputs/textarea)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'n') {
        if (!isReviewScreen && progress.currentIndex < exam.questions.length - 1) {
          goToIndex(progress.currentIndex + 1);
        }
      } else if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'p') {
        if (!isReviewScreen && progress.currentIndex > 0) {
          goToIndex(progress.currentIndex - 1);
        }
      } else if (e.key.toLowerCase() === 'f') {
        if (!isReviewScreen) toggleFlag();
      } else if (e.key === '?') {
        setShowShortcuts((v) => !v);
      } else if (!isReviewScreen && ['1', '2', '3', '4', '5'].includes(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          toggleOption(idx);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, exam.questions.length, goToIndex, isReviewScreen, progress.currentIndex, toggleFlag, toggleOption]);

  const stats = useMemo(() => {
    let answered = 0;
    for (const q of exam.questions) {
      const sel = progress.responses[q.id];
      if (sel && sel.length === q.selectCount) {
        answered += 1;
      }
    }
    const flagged = progress.flaggedIds.length;
    const unanswered = exam.questions.length - answered;
    const criticalIncidents = progress.incidents.filter((i) => i.severity === 'critical').length;
    return { answered, flagged, unanswered, criticalIncidents };
  }, [exam.questions, progress.flaggedIds.length, progress.incidents, progress.responses]);

  const filteredQuestionsForNav = useMemo(() => {
    return exam.questions
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => {
        const sel = progress.responses[q.id];
        const isComplete = Boolean(sel && sel.length === q.selectCount);
        const isFlagged = progress.flaggedIds.includes(q.id);
        if (navFilter === 'unanswered') return !isComplete;
        if (navFilter === 'flagged') return isFlagged;
        return true;
      });
  }, [exam.questions, navFilter, progress.flaggedIds, progress.responses]);

  const curSelected = currentQuestion ? progress.responses[currentQuestion.id] ?? [] : [];
  const curStrikes = currentQuestion ? progress.strikethroughs[currentQuestion.id] ?? [] : [];
  const curFlagged = currentQuestion ? progress.flaggedIds.includes(currentQuestion.id) : false;
  const curRevealed = currentQuestion ? !isProctored && progress.revealedIds.includes(currentQuestion.id) : false;
  const curCorrect = curRevealed && currentQuestion ? isQuestionCorrect(currentQuestion, curSelected) : false;

  const timerUrgent = !progress.untimed && progress.remainingSeconds <= 180;
  const timerWarn = !progress.untimed && !timerUrgent && progress.remainingSeconds <= 600;

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f8] select-none">
      {/* Top Pearson VUE / AWS Testing Console Header */}
      <header className="sticky top-0 z-30 border-b border-[#2b374b] bg-[#161e2d] text-white">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="rounded border border-[#3a4a63] bg-[#232f3e] px-2.5 py-1 text-xs font-semibold text-[#ec7211]">
              {exam.title}
            </div>
            <div className="hidden text-xs text-slate-300 sm:block">
              {isProctored ? 'Audio-Proctored Simulation' : 'Practice Mode'}
              {' · '}
              <span className="font-mono-code text-white">
                Q {progress.currentIndex + 1}/{exam.questions.length}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Audio Input Cheating Monitor Pill (Proctored Mode only) */}
            {isProctored && (
              <button
                type="button"
                onClick={() => setShowIncidentDrawer((v) => !v)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded border px-2.5 py-1 text-xs font-medium transition-colors ${
                  telemetry.status === 'speech-detected' || telemetry.status === 'muted'
                    ? 'border-red-400 bg-red-950/70 text-red-200'
                    : telemetry.status === 'noise-spike'
                      ? 'border-amber-400 bg-amber-950/60 text-amber-200'
                      : 'border-[#3a4a63] bg-[#232f3e] text-slate-100 hover:border-slate-400'
                }`}
                title="View live audio telemetry & integrity incident log"
              >
                {telemetry.status === 'muted' || telemetry.status === 'denied' ? (
                  <MicOff className="h-3.5 w-3.5 text-red-400" />
                ) : (
                  <Mic className="h-3.5 w-3.5 text-emerald-400" />
                )}
                <span className="font-mono-code text-[11px]">{telemetry.levelDb} dB</span>
                <span className="flex h-3 items-end gap-0.5">
                  {telemetry.spectrumBars.slice(0, 6).map((bar, i) => (
                    <span
                      key={i}
                      className={`w-0.5 rounded-xs ${
                        telemetry.status === 'speech-detected' ? 'bg-red-400' : 'bg-emerald-400'
                      }`}
                      style={{ height: `${Math.max(20, bar)}%` }}
                    />
                  ))}
                </span>
                <span
                  className={`font-mono-code rounded px-1.5 py-0.5 text-[10px] ${
                    progress.incidents.length > 0 ? 'bg-[#d91515] text-white' : 'bg-slate-700 text-slate-200'
                  }`}
                >
                  {strictMode ? `Flags ${stats.criticalIncidents}/${CRITICAL_LIMIT}` : `Flags: ${progress.incidents.length}`}
                </span>
              </button>
            )}

            {/* Scratchpad Toggle */}
            <button
              type="button"
              onClick={() => setShowScratchpad((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium ${
                showScratchpad
                  ? 'border-[#ec7211] bg-[#232f3e] text-[#ec7211]'
                  : 'border-[#3a4a63] bg-[#232f3e] text-slate-200 hover:text-white'
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes</span>
            </button>

            {/* Reference Sheet (Unlocked in Practice, Locked in Proctored) */}
            <button
              type="button"
              disabled={isProctored}
              onClick={() => setShowReference(true)}
              title={
                isProctored
                  ? 'Study Reference is locked during Audio-Proctored Exam mode'
                  : 'Open AWS CLF-C02 Quick Reference'
              }
              className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium ${
                isProctored
                  ? 'cursor-not-allowed border-[#2b374b] bg-[#1a2434] text-slate-500'
                  : 'cursor-pointer border-[#3a4a63] bg-[#232f3e] text-slate-200 hover:text-white'
              }`}
            >
              {isProctored ? <Lock className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Guide</span>
            </button>

            <button
              type="button"
              onClick={() => setShowShortcuts((v) => !v)}
              className="inline-flex cursor-pointer items-center rounded border border-[#3a4a63] bg-[#232f3e] p-1 text-slate-200 hover:text-white"
              title="Keyboard shortcuts (?)"
              aria-label="Keyboard shortcuts"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            {/* Countdown or Stopwatch Timer */}
            <div
              className={`font-mono-code inline-flex items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold ${
                timerUrgent
                  ? 'border-red-400 bg-red-950 text-red-200'
                  : timerWarn
                    ? 'border-amber-400 bg-amber-950 text-amber-200'
                    : 'border-[#3a4a63] bg-[#232f3e] text-white'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {progress.untimed
                ? `Elapsed ${formatClock(progress.elapsedSeconds)}`
                : `Time Left ${formatClock(progress.remainingSeconds)}`}
            </div>

            <button
              type="button"
              onClick={() => setIsReviewScreen(true)}
              className="cursor-pointer rounded bg-[#ec7211] px-3 py-1 text-xs font-semibold text-white hover:bg-[#d9640b]"
            >
              End & Review
            </button>
          </div>
        </div>

        {/* Non-blocking Live Incident Toast Banner */}
        {toastAlert && (
          <div
            className={`border-t px-4 py-2 text-xs ${
              toastAlert.severity === 'critical'
                ? 'border-red-700 bg-[#5c1010] text-red-100'
                : 'border-amber-700 bg-[#573d08] text-amber-100'
            }`}
          >
            <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span className="font-semibold">Integrity Flag Recorded:</span>
                <span>{toastAlert.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setToastAlert(null)}
                className="cursor-pointer text-xs underline"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Expandable Audio & Focus Incident Drawer */}
      {isProctored && showIncidentDrawer && (
        <div className="border-b border-[#d5dbdb] bg-white px-4 py-3 sm:px-6">
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="font-semibold text-[#161e2d]">Audio & Focus Monitor Telemetry</span>
                <span className="font-mono-code rounded bg-[#f4f6f8] px-2 py-0.5 text-[#414d5c]">
                  Status: {telemetry.status}
                </span>
                <span className="font-mono-code rounded bg-[#f4f6f8] px-2 py-0.5 text-[#414d5c]">
                  Floor: {telemetry.baselineDb} dB
                </span>
                <span className="font-mono-code rounded bg-[#f4f6f8] px-2 py-0.5 text-[#414d5c]">
                  Vocal Band Ratio: {Math.round(telemetry.speechBandRatio * 100)}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => audioEngineRef.current?.recalibrate()}
                  className="cursor-pointer rounded border border-[#d5dbdb] bg-[#f9fafb] px-2.5 py-1 text-[11px] font-medium text-[#161e2d] hover:bg-[#edf1f4]"
                >
                  Recalibrate Quiet Floor
                </button>
                <button
                  type="button"
                  onClick={() => setShowIncidentDrawer(false)}
                  className="cursor-pointer p-1 text-[#5f6b7a] hover:text-[#161e2d]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {progress.incidents.length > 0 ? (
              <div className="mt-2.5 max-h-36 space-y-1 overflow-y-auto rounded border border-[#e7edf3] bg-[#f9fafb] p-2">
                {[...progress.incidents].reverse().map((inc) => (
                  <div key={inc.id} className="flex items-center justify-between gap-2 text-[11px]">
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-code rounded px-1.5 py-0.5 font-semibold uppercase ${
                          inc.severity === 'critical'
                            ? 'bg-[#fdf3f3] text-[#d91515]'
                            : 'bg-[#fff9e6] text-[#8d6605]'
                        }`}
                      >
                        {inc.category}
                      </span>
                      <span className="text-[#161e2d]">{inc.message}</span>
                    </div>
                    <span className="font-mono-code shrink-0 text-[#5f6b7a]">
                      Q{inc.questionNumber} · {inc.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[#037f0c]">
                No audio speech, noise spikes, mic tampering, or tab-switch incidents detected.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Bar */}
      {showShortcuts && (
        <div className="border-b border-[#d5dbdb] bg-[#f0f6fc] px-4 py-2 text-xs text-[#161e2d] sm:px-6">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-4">
              <span>
                <kbd className="font-mono-code rounded border border-[#b8c2cc] bg-white px-1.5 py-0.5 text-[11px]">
                  1–5
                </kbd>{' '}
                Select Option
              </span>
              <span>
                <kbd className="font-mono-code rounded border border-[#b8c2cc] bg-white px-1.5 py-0.5 text-[11px]">
                  N / →
                </kbd>{' '}
                Next
              </span>
              <span>
                <kbd className="font-mono-code rounded border border-[#b8c2cc] bg-white px-1.5 py-0.5 text-[11px]">
                  P / ←
                </kbd>{' '}
                Previous
              </span>
              <span>
                <kbd className="font-mono-code rounded border border-[#b8c2cc] bg-white px-1.5 py-0.5 text-[11px]">
                  F
                </kbd>{' '}
                Flag for Review
              </span>
              <span>Right-click option to toggle strikethrough elimination</span>
            </div>
            <button type="button" onClick={() => setShowShortcuts(false)} className="cursor-pointer font-semibold">
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main Content Body */}
      <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-5 sm:px-6">
        {isReviewScreen ? (
          /* Pre-Submit Review Screen */
          <div className="rounded border border-[#d5dbdb] bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e7edf3] pb-4">
              <div>
                <h1 className="text-lg font-semibold text-[#161e2d]">Exam Item Review Before Submission</h1>
                <p className="mt-1 text-xs text-[#5f6b7a]">
                  Verify all {exam.questions.length} items below. Unanswered questions receive zero credit; there is no
                  guessing penalty.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] px-3 py-1.5">
                  Answered: <strong className="font-mono-code text-[#037f0c]">{stats.answered}</strong>
                </div>
                <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] px-3 py-1.5">
                  Unanswered: <strong className="font-mono-code text-[#d91515]">{stats.unanswered}</strong>
                </div>
                <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] px-3 py-1.5">
                  Flagged: <strong className="font-mono-code text-[#ec7211]">{stats.flagged}</strong>
                </div>
              </div>
            </div>

            {stats.unanswered > 0 && (
              <div className="mt-4 flex items-center gap-2 rounded border border-[#ec7211]/40 bg-[#fff9e6] px-4 py-2.5 text-xs text-[#8d6605]">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                You still have {stats.unanswered} incomplete question(s). Click any item number below to jump back and
                answer before submitting.
              </div>
            )}

            <div className="mt-5 grid grid-cols-5 gap-2 sm:grid-cols-10 md:grid-cols-13">
              {exam.questions.map((q, idx) => {
                const sel = progress.responses[q.id];
                const complete = Boolean(sel && sel.length === q.selectCount);
                const flagged = progress.flaggedIds.includes(q.id);
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    className={`font-mono-code relative flex h-10 cursor-pointer items-center justify-center rounded border text-xs font-semibold transition-colors ${
                      complete
                        ? 'border-[#232f3e] bg-[#232f3e] text-white hover:bg-[#161e2d]'
                        : 'border-[#d5dbdb] bg-white text-[#161e2d] hover:border-[#0972d3]'
                    }`}
                  >
                    {idx + 1}
                    {flagged && (
                      <span
                        className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-[#ec7211]"
                        title="Flagged"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e7edf3] pt-4">
              <button
                type="button"
                onClick={() => setIsReviewScreen(false)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d5dbdb] bg-white px-4 py-2 text-xs font-semibold text-[#161e2d] hover:bg-[#f9fafb]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Return to Questions
              </button>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    audioEngineRef.current?.stop();
                    onSaveAndExit(progress);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d5dbdb] bg-white px-4 py-2 text-xs font-semibold text-[#414d5c] hover:bg-[#f9fafb]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Progress & Exit
                </button>
                <button
                  type="button"
                  onClick={() => finishExam(false)}
                  className="cursor-pointer rounded bg-[#ec7211] px-5 py-2 text-xs font-semibold text-white hover:bg-[#d9640b]"
                >
                  Submit Final Exam & View Score
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Active Exam Question Runner */
          <div className="grid gap-5 lg:grid-cols-[1fr_290px]">
            {/* Question Card Panel */}
            <section className="flex flex-col justify-between rounded border border-[#d5dbdb] bg-white">
              <div>
                {/* Question Header Meta */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e7edf3] bg-[#f9fafb] px-5 py-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-code rounded bg-[#161e2d] px-2.5 py-0.5 text-xs font-semibold text-white">
                      Question {progress.currentIndex + 1} of {exam.questions.length}
                    </span>
                    <span className="rounded border border-[#d5dbdb] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#414d5c]">
                      {DOMAIN_META[currentQuestion.domain].label}
                    </span>
                    <span
                      className={`rounded px-2 py-0.5 text-[11px] font-semibold ${
                        currentQuestion.type === 'multiple'
                          ? 'border border-[#0972d3]/30 bg-[#f0f6fc] text-[#0972d3]'
                          : 'bg-[#edf1f4] text-[#414d5c]'
                      }`}
                    >
                      {currentQuestion.type === 'multiple'
                        ? `Select TWO (${curSelected.length}/2 selected)`
                        : 'Single Response'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {curSelected.length > 0 && !curRevealed && (
                      <button
                        type="button"
                        onClick={clearCurrentSelection}
                        className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#d5dbdb] bg-white px-2.5 py-1 text-xs font-medium text-[#5f6b7a] hover:text-[#161e2d]"
                      >
                        <Eraser className="h-3.5 w-3.5" />
                        Clear
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={toggleFlag}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded border px-3 py-1 text-xs font-semibold transition-colors ${
                        curFlagged
                          ? 'border-[#ec7211] bg-[#fff9e6] text-[#8d6605]'
                          : 'border-[#d5dbdb] bg-white text-[#414d5c] hover:bg-[#f9fafb]'
                      }`}
                    >
                      <Flag className={`h-3.5 w-3.5 ${curFlagged ? 'fill-[#ec7211] text-[#ec7211]' : ''}`} />
                      {curFlagged ? 'Flagged' : 'Flag for Review'}
                    </button>
                  </div>
                </div>

                {/* Question Text & Answer Options */}
                <div className="p-5 sm:p-6">
                  <p className="text-[16px] leading-relaxed font-medium text-[#161e2d]">
                    {currentQuestion.question}
                  </p>

                  <div className="mt-5 space-y-2.5">
                    {currentQuestion.options.map((optText, optIdx) => {
                      const isSelected = curSelected.includes(optIdx);
                      const isStruck = curStrikes.includes(optIdx);
                      const isRightOption = currentQuestion.correctIndices.includes(optIdx);

                      let borderStyle = 'border-[#d5dbdb] bg-white hover:border-[#8795a1] hover:bg-[#f9fafb]';
                      if (curRevealed) {
                        if (isRightOption) {
                          borderStyle = 'border-[#037f0c] bg-[#f2f8f0]';
                        } else if (isSelected && !isRightOption) {
                          borderStyle = 'border-[#d91515] bg-[#fdf3f3]';
                        } else {
                          borderStyle = 'border-[#e7edf3] bg-white opacity-70';
                        }
                      } else if (isSelected) {
                        borderStyle = 'border-[#0972d3] bg-[#f0f6fc] ring-1 ring-[#0972d3]';
                      }

                      return (
                        <div
                          key={optIdx}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleStrikethrough(optIdx);
                          }}
                          className={`group flex items-stretch justify-between rounded border transition-colors ${borderStyle}`}
                        >
                          <button
                            type="button"
                            onClick={() => toggleOption(optIdx)}
                            disabled={curRevealed}
                            className={`flex flex-1 cursor-pointer items-start gap-3 px-4 py-3 text-left ${
                              curRevealed ? 'cursor-default' : ''
                            }`}
                          >
                            <span
                              className={`font-mono-code mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded border text-xs font-semibold ${
                                curRevealed && isRightOption
                                  ? 'border-[#037f0c] bg-[#037f0c] text-white'
                                  : curRevealed && isSelected && !isRightOption
                                    ? 'border-[#d91515] bg-[#d91515] text-white'
                                    : isSelected
                                      ? 'border-[#0972d3] bg-[#0972d3] text-white'
                                      : 'border-[#b8c2cc] bg-[#f9fafb] text-[#414d5c]'
                              }`}
                            >
                              {LETTERS[optIdx]}
                            </span>
                            <span
                              className={`text-sm leading-relaxed ${
                                isStruck && !isSelected
                                  ? 'text-[#8795a1] line-through'
                                  : 'text-[#161e2d]'
                              }`}
                            >
                              {optText}
                            </span>
                          </button>

                          {!curRevealed && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleStrikethrough(optIdx);
                              }}
                              title="Cross out option (or right-click)"
                              aria-label={`Strikethrough option ${LETTERS[optIdx]}`}
                              className={`cursor-pointer border-l border-[#edf1f4] px-2.5 text-[#8795a1] hover:bg-[#f4f6f8] hover:text-[#161e2d] ${
                                isStruck ? 'bg-[#f4f6f8] text-[#161e2d]' : 'opacity-60 group-hover:opacity-100'
                              }`}
                            >
                              <Strikethrough className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Practice Mode Instant Answer Reveal Box */}
                  {!isProctored && progress.instantFeedback && (
                    <div className="mt-5">
                      {!curRevealed ? (
                        <button
                          type="button"
                          disabled={curSelected.length !== currentQuestion.selectCount}
                          onClick={revealCurrentAnswer}
                          className="cursor-pointer rounded border border-[#0972d3] bg-[#f0f6fc] px-4 py-2 text-xs font-semibold text-[#0972d3] hover:bg-[#e1eefb] disabled:cursor-not-allowed disabled:opacity-45"
                        >
                          Check Answer ({curSelected.length}/{currentQuestion.selectCount} selected)
                        </button>
                      ) : (
                        <div
                          className={`rounded border p-4 ${
                            curCorrect
                              ? 'border-[#037f0c]/40 bg-[#f2f8f0]'
                              : 'border-[#d91515]/40 bg-[#fdf3f3]'
                          }`}
                        >
                          <div className="flex items-center gap-2 text-sm font-semibold">
                            {curCorrect ? (
                              <>
                                <CheckCircle2 className="h-4 w-4 text-[#037f0c]" />
                                <span className="text-[#037f0c]">Correct Answer</span>
                              </>
                            ) : (
                              <>
                                <XCircle className="h-4 w-4 text-[#d91515]" />
                                <span className="text-[#d91515]">
                                  Incorrect — Correct Option{currentQuestion.correctIndices.length > 1 ? 's' : ''}:{' '}
                                  {currentQuestion.correctIndices.map((i) => LETTERS[i]).join(', ')}
                                </span>
                              </>
                            )}
                          </div>
                          <p className="mt-2 text-xs leading-relaxed text-[#161e2d]">{currentQuestion.explanation}</p>
                          {currentQuestion.distractorNotes.length > 0 && (
                            <ul className="mt-2.5 space-y-1 border-t border-black/10 pt-2 text-[11px] text-[#414d5c]">
                              {currentQuestion.distractorNotes.map((note, idx) => (
                                <li key={idx}>• {note}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Bottom Controls Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e7edf3] bg-[#f9fafb] px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      audioEngineRef.current?.stop();
                      onSaveAndExit(progress);
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d5dbdb] bg-white px-3 py-1.5 text-xs font-medium text-[#414d5c] hover:bg-[#edf1f4]"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Save & Exit
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={progress.currentIndex === 0}
                    onClick={() => goToIndex(progress.currentIndex - 1)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#d5dbdb] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#161e2d] hover:bg-[#edf1f4] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Previous
                  </button>

                  {progress.currentIndex < exam.questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => goToIndex(progress.currentIndex + 1)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded bg-[#0972d3] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0862b5]"
                    >
                      Next
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsReviewScreen(true)}
                      className="cursor-pointer rounded bg-[#ec7211] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#d9640b]"
                    >
                      Review & Submit
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* Right Question Navigator & Scratchpad Dock */}
            <aside className="space-y-4">
              <div className="rounded border border-[#d5dbdb] bg-white p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-semibold tracking-wide text-[#161e2d] uppercase">
                    Question Navigator
                  </h2>
                  <span className="font-mono-code text-[11px] text-[#5f6b7a]">
                    {stats.answered}/{exam.questions.length} done
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setNavFilter('all')}
                    className={`cursor-pointer rounded border py-1 text-[11px] font-medium ${
                      navFilter === 'all'
                        ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                        : 'border-[#d5dbdb] bg-white text-[#5f6b7a]'
                    }`}
                  >
                    All ({exam.questions.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setNavFilter('unanswered')}
                    className={`cursor-pointer rounded border py-1 text-[11px] font-medium ${
                      navFilter === 'unanswered'
                        ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                        : 'border-[#d5dbdb] bg-white text-[#5f6b7a]'
                    }`}
                  >
                    Left ({stats.unanswered})
                  </button>
                  <button
                    type="button"
                    onClick={() => setNavFilter('flagged')}
                    className={`cursor-pointer rounded border py-1 text-[11px] font-medium ${
                      navFilter === 'flagged'
                        ? 'border-[#ec7211] bg-[#fff9e6] text-[#8d6605]'
                        : 'border-[#d5dbdb] bg-white text-[#5f6b7a]'
                    }`}
                  >
                    Flag ({stats.flagged})
                  </button>
                </div>

                <div className="mt-3 grid max-h-[340px] grid-cols-5 gap-1.5 overflow-y-auto pr-0.5">
                  {filteredQuestionsForNav.map(({ q, idx }) => {
                    const sel = progress.responses[q.id];
                    const complete = Boolean(sel && sel.length === q.selectCount);
                    const flagged = progress.flaggedIds.includes(q.id);
                    const isCurrent = idx === progress.currentIndex;

                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => goToIndex(idx)}
                        className={`font-mono-code relative flex h-8 cursor-pointer items-center justify-center rounded border text-xs font-semibold transition-colors ${
                          isCurrent
                            ? 'border-[#0972d3] bg-[#0972d3] text-white'
                            : complete
                              ? 'border-[#232f3e] bg-[#232f3e] text-white hover:bg-[#161e2d]'
                              : 'border-[#d5dbdb] bg-white text-[#161e2d] hover:border-[#0972d3]'
                        }`}
                      >
                        {idx + 1}
                        {flagged && (
                          <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full border border-white bg-[#ec7211]" />
                        )}
                      </button>
                    );
                  })}
                  {filteredQuestionsForNav.length === 0 && (
                    <div className="col-span-5 py-6 text-center text-xs text-[#5f6b7a]">
                      No questions in this filter.
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#e7edf3] pt-2.5 text-[11px] text-[#5f6b7a]">
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#232f3e]" /> Answered
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block h-2.5 w-2.5 rounded-xs border border-[#d5dbdb] bg-white" /> Open
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#ec7211]" /> Flagged
                  </span>
                </div>
              </div>

              {/* Scratchpad Card (Pearson VUE whiteboard style) */}
              <div className="rounded border border-[#d5dbdb] bg-white">
                <button
                  type="button"
                  onClick={() => setShowScratchpad((v) => !v)}
                  className="flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#161e2d]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <NotebookPen className="h-3.5 w-3.5 text-[#0972d3]" />
                    Exam Scratchpad Notes
                  </span>
                  {showScratchpad ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
                {showScratchpad && (
                  <div className="border-t border-[#e7edf3] p-3">
                    <textarea
                      value={progress.scratchpad}
                      onChange={(e) => {
                        const val = e.target.value;
                        setProgress((prev) => ({ ...prev, scratchpad: val }));
                      }}
                      rows={5}
                      placeholder="Jot down eliminations, CIDR notes, or pricing distinctions..."
                      className="w-full resize-y rounded border border-[#d5dbdb] bg-[#f9fafb] p-2 text-xs text-[#161e2d] select-text focus:border-[#0972d3] focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </aside>
          </div>
        )}
      </main>

      {!isProctored && <ReferenceModal open={showReference} onClose={() => setShowReference(false)} />}
    </div>
  );
}
