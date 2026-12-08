import { useCallback, useMemo, useState } from 'react';
import { BookOpen, Cloud, History, Layers } from 'lucide-react';
import { AudioCheckInView } from './components/AudioCheckInView';
import { ExamSessionView } from './components/ExamSessionView';
import { HistoryView } from './components/HistoryView';
import { LobbyView } from './components/LobbyView';
import { PracticeLaunchModal } from './components/PracticeLaunchModal';
import { ReferenceContent } from './components/ReferenceModal';
import { ResultsView } from './components/ResultsView';
import { MOCK_EXAMS } from './data/mockExams';
import type {
  ExamAttemptProgress,
  ExamQuestion,
  ExamResultSummary,
  MockExamDefinition,
} from './types/exam';
import {
  clearAllStoredExamData,
  isQuestionCorrect,
  loadExamResults,
  loadSavedProgressMap,
  saveExamResults,
  saveProgressMap,
} from './utils/scoring';

type ActiveScreen =
  | { kind: 'portal'; tab: 'exams' | 'reference' | 'history' }
  | { kind: 'checkin'; exam: MockExamDefinition }
  | {
      kind: 'session';
      exam: MockExamDefinition;
      progress: ExamAttemptProgress;
      audioDeviceId?: string;
      strictMode: boolean;
    }
  | { kind: 'results'; exam: MockExamDefinition; result: ExamResultSummary };

function createFreshProgress(
  exam: MockExamDefinition,
  mode: 'practice' | 'proctored',
  opts?: { untimed?: boolean; instantFeedback?: boolean }
): ExamAttemptProgress {
  return {
    examId: exam.id,
    deliveryMode: mode,
    untimed: mode === 'practice' ? Boolean(opts?.untimed) : false,
    instantFeedback: mode === 'practice' ? Boolean(opts?.instantFeedback) : false,
    currentIndex: 0,
    responses: {},
    strikethroughs: {},
    flaggedIds: [],
    revealedIds: [],
    scratchpad: '',
    remainingSeconds: exam.durationMinutes * 60,
    elapsedSeconds: 0,
    startedAt: new Date().toISOString(),
    incidents: [],
  };
}

export function App() {
  const [screen, setScreen] = useState<ActiveScreen>({ kind: 'portal', tab: 'exams' });
  const [practiceModalExam, setPracticeModalExam] = useState<MockExamDefinition | null>(null);
  const [savedProgressMap, setSavedProgressMap] = useState<Record<string, ExamAttemptProgress>>(() =>
    loadSavedProgressMap()
  );
  const [results, setResults] = useState<ExamResultSummary[]>(() => loadExamResults());

  const questionById = useMemo(() => {
    const map = new Map<string, ExamQuestion>();
    for (const m of MOCK_EXAMS) {
      for (const q of m.questions) {
        map.set(q.id, q);
      }
    }
    return map;
  }, []);

  const examById = useMemo(() => {
    const map = new Map<string, MockExamDefinition>();
    for (const m of MOCK_EXAMS) {
      map.set(m.id, m);
    }
    return map;
  }, []);

  // Reconstruct the user's currently-unmastered missed questions across attempts (oldest to newest replay)
  const missedQuestions = useMemo(() => {
    const status = new Map<string, boolean>();
    const chronological = [...results].reverse();
    for (const r of chronological) {
      const ex = examById.get(r.examId);
      const qs = ex
        ? ex.questions
        : Object.keys(r.responses)
            .map((id) => questionById.get(id))
            .filter((x): x is ExamQuestion => Boolean(x));

      for (const q of qs) {
        const sel = r.responses[q.id];
        if (sel && sel.length > 0) {
          status.set(q.id, isQuestionCorrect(q, sel));
        } else if (!status.has(q.id)) {
          status.set(q.id, false);
        }
      }
    }
    const list: ExamQuestion[] = [];
    for (const [id, ok] of status.entries()) {
      if (!ok) {
        const q = questionById.get(id);
        if (q) list.push(q);
      }
    }
    return list;
  }, [examById, questionById, results]);

  const persistProgress = useCallback((prog: ExamAttemptProgress) => {
    setSavedProgressMap((prev) => {
      const next = { ...prev, [prog.examId]: prog };
      saveProgressMap(next);
      return next;
    });
  }, []);

  const handleSaveAndExit = useCallback(
    (prog: ExamAttemptProgress) => {
      persistProgress(prog);
      setScreen({ kind: 'portal', tab: 'exams' });
    },
    [persistProgress]
  );

  const handleSubmitExam = useCallback((summary: ExamResultSummary, exam: MockExamDefinition) => {
    setSavedProgressMap((prev) => {
      const next = { ...prev };
      delete next[exam.id];
      saveProgressMap(next);
      return next;
    });
    setResults((prev) => {
      const next = [summary, ...prev];
      saveExamResults(next);
      return next;
    });
    setScreen({ kind: 'results', exam, result: summary });
  }, []);

  const handleStartPractice = (
    exam: MockExamDefinition,
    opts: { untimed: boolean; instantFeedback: boolean; resume: boolean }
  ) => {
    setPracticeModalExam(null);
    const saved = savedProgressMap[exam.id];
    const progress =
      opts.resume && saved && saved.deliveryMode === 'practice'
        ? {
            ...saved,
            untimed: opts.untimed,
            instantFeedback: opts.instantFeedback,
          }
        : createFreshProgress(exam, 'practice', opts);

    persistProgress(progress);
    setScreen({
      kind: 'session',
      exam,
      progress,
      strictMode: false,
    });
  };

  const handleBeginProctored = (
    exam: MockExamDefinition,
    opts: { deviceId?: string; strictMode: boolean; resume: boolean }
  ) => {
    const saved = savedProgressMap[exam.id];
    const progress =
      opts.resume && saved && saved.deliveryMode === 'proctored'
        ? saved
        : createFreshProgress(exam, 'proctored');

    persistProgress(progress);
    setScreen({
      kind: 'session',
      exam,
      progress,
      audioDeviceId: opts.deviceId,
      strictMode: opts.strictMode,
    });
  };

  const handleStartMissedDrill = () => {
    if (missedQuestions.length === 0) return;
    const subset = missedQuestions.slice(0, 65);
    const customExam: MockExamDefinition = {
      id: 'drill-missed',
      number: MOCK_EXAMS.length + 1,
      title: 'Missed Questions Drill',
      subtitle: 'Targeted remediation set composed from your previously missed CLF-C02 items',
      durationMinutes: Math.max(15, Math.ceil(subset.length * 1.4)),
      questionCount: subset.length,
      passingScaledScore: 700,
      questions: subset,
    };
    setPracticeModalExam(customExam);
  };

  const handleInspectResult = (result: ExamResultSummary) => {
    let exam = examById.get(result.examId);
    if (!exam) {
      // Rebuild custom remediation exam dynamically from saved question IDs
      const qs = Object.keys(result.responses)
        .map((id) => questionById.get(id))
        .filter((q): q is ExamQuestion => Boolean(q));
      const subset = qs.length > 0 ? qs : MOCK_EXAMS[0].questions.slice(0, result.totalQuestions);
      exam = {
        id: result.examId,
        number: 12,
        title: result.examTitle,
        subtitle: 'Custom Missed Questions Practice Session',
        durationMinutes: Math.max(15, Math.ceil(subset.length * 1.4)),
        questionCount: subset.length,
        passingScaledScore: 700,
        questions: subset,
      };
    }
    setScreen({ kind: 'results', exam, result });
  };

  const handleClearHistory = () => {
    clearAllStoredExamData();
    setSavedProgressMap({});
    setResults([]);
  };

  if (screen.kind === 'session') {
    return (
      <ExamSessionView
        exam={screen.exam}
        initialProgress={screen.progress}
        audioDeviceId={screen.audioDeviceId}
        strictMode={screen.strictMode}
        onSaveAndExit={handleSaveAndExit}
        onPersistProgress={persistProgress}
        onSubmitExam={(summary) => handleSubmitExam(summary, screen.exam)}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6f8]">
      {/* Enterprise Portal Top Bar */}
      <header className="border-b border-[#2b374b] bg-[#161e2d] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded border border-[#3a4a63] bg-[#232f3e] text-[#ec7211]">
              <Cloud className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-bold tracking-tight text-white">
                AWS Cloud Practitioner Practice Console
              </div>
              <div className="text-[11px] text-slate-300">
                CLF-C02 Exam Simulator · Audio-Input Monitoring Ready
              </div>
            </div>
          </div>

          {screen.kind === 'portal' && (
            <nav className="flex items-center gap-1" aria-label="Main Portal Navigation">
              <button
                type="button"
                onClick={() => setScreen({ kind: 'portal', tab: 'exams' })}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                  screen.tab === 'exams'
                    ? 'bg-[#232f3e] text-[#ec7211] ring-1 ring-[#3a4a63]'
                    : 'text-slate-300 hover:bg-[#232f3e] hover:text-white'
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Mock Exams ({MOCK_EXAMS.length})
              </button>
              <button
                type="button"
                onClick={() => setScreen({ kind: 'portal', tab: 'reference' })}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                  screen.tab === 'reference'
                    ? 'bg-[#232f3e] text-[#ec7211] ring-1 ring-[#3a4a63]'
                    : 'text-slate-300 hover:bg-[#232f3e] hover:text-white'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Study Reference
              </button>
              <button
                type="button"
                onClick={() => setScreen({ kind: 'portal', tab: 'history' })}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-semibold transition-colors ${
                  screen.tab === 'history'
                    ? 'bg-[#232f3e] text-[#ec7211] ring-1 ring-[#3a4a63]'
                    : 'text-slate-300 hover:bg-[#232f3e] hover:text-white'
                }`}
              >
                <History className="h-3.5 w-3.5" />
                History ({results.length})
              </button>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">
        {screen.kind === 'portal' && screen.tab === 'exams' && (
          <LobbyView
            exams={MOCK_EXAMS}
            savedProgressMap={savedProgressMap}
            results={results}
            missedQuestions={missedQuestions}
            onLaunchPracticeModal={(exam) => setPracticeModalExam(exam)}
            onLaunchProctoredCheckIn={(exam) => setScreen({ kind: 'checkin', exam })}
            onLaunchMissedDrill={handleStartMissedDrill}
            onInspectResult={handleInspectResult}
          />
        )}

        {screen.kind === 'portal' && screen.tab === 'reference' && (
          <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="mb-4">
              <h1 className="text-lg font-semibold text-[#161e2d]">
                AWS CLF-C02 Quick Study Guide & Confusing Pairs
              </h1>
              <p className="text-xs text-[#5f6b7a]">
                Distilled from the attached CLF-C02 Exam Guide and study cheat sheets. Locked during proctored exams.
              </p>
            </div>
            <ReferenceContent />
          </div>
        )}

        {screen.kind === 'portal' && screen.tab === 'history' && (
          <HistoryView
            results={results}
            missedQuestionsCount={missedQuestions.length}
            onInspectResult={handleInspectResult}
            onStartMissedDrill={handleStartMissedDrill}
            onClearHistory={handleClearHistory}
          />
        )}

        {screen.kind === 'checkin' && (
          <AudioCheckInView
            exam={screen.exam}
            hasSavedProgress={Boolean(
              savedProgressMap[screen.exam.id]?.deliveryMode === 'proctored'
            )}
            onCancel={() => setScreen({ kind: 'portal', tab: 'exams' })}
            onFallbackPractice={() => {
              const ex = screen.exam;
              setScreen({ kind: 'portal', tab: 'exams' });
              setPracticeModalExam(ex);
            }}
            onBeginProctored={(opts) => handleBeginProctored(screen.exam, opts)}
          />
        )}

        {screen.kind === 'results' && (
          <ResultsView
            result={screen.result}
            exam={screen.exam}
            onBackToLobby={() => setScreen({ kind: 'portal', tab: 'exams' })}
            onRetakePractice={(ex) => setPracticeModalExam(ex)}
            onRetakeProctored={(ex) => setScreen({ kind: 'checkin', exam: ex })}
          />
        )}
      </main>

      <PracticeLaunchModal
        exam={practiceModalExam}
        hasSavedProgress={Boolean(
          practiceModalExam && savedProgressMap[practiceModalExam.id]?.deliveryMode === 'practice'
        )}
        onClose={() => setPracticeModalExam(null)}
        onStartPractice={(opts) => {
          if (practiceModalExam) handleStartPractice(practiceModalExam, opts);
        }}
      />
    </div>
  );
}

export default App;
