import { useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  Mic,
  Play,
  RotateCw,
} from 'lucide-react';
import type {
  DomainId,
  ExamAttemptProgress,
  ExamQuestion,
  ExamResultSummary,
  MockExamDefinition,
} from '../types/exam';
import { DOMAIN_META } from '../utils/scoring';

interface LobbyViewProps {
  exams: MockExamDefinition[];
  savedProgressMap: Record<string, ExamAttemptProgress>;
  results: ExamResultSummary[];
  missedQuestions: ExamQuestion[];
  onLaunchPracticeModal: (exam: MockExamDefinition) => void;
  onLaunchProctoredCheckIn: (exam: MockExamDefinition) => void;
  onLaunchMissedDrill: () => void;
  onInspectResult: (result: ExamResultSummary) => void;
}

export function LobbyView({
  exams,
  savedProgressMap,
  results,
  missedQuestions,
  onLaunchPracticeModal,
  onLaunchProctoredCheckIn,
  onLaunchMissedDrill,
  onInspectResult,
}: LobbyViewProps) {
  const [filter, setFilter] = useState<'all' | 'full' | 'unattempted' | 'passed'>('all');

  const latestByExam = useMemo(() => {
    const map: Record<string, ExamResultSummary> = {};
    for (const r of results) {
      if (!map[r.examId]) {
        map[r.examId] = r;
      }
    }
    return map;
  }, [results]);

  const aggregateStats = useMemo(() => {
    const uniquePassed = new Set(results.filter((r) => r.passed).map((r) => r.examId)).size;
    const avgScore =
      results.length > 0 ? Math.round(results.reduce((sum, r) => sum + r.scaledScore, 0) / results.length) : 0;
    const totalAnswered = results.reduce((sum, r) => sum + r.totalQuestions - r.unansweredCount, 0);

    const domCorrect: Record<DomainId, number> = {
      'cloud-concepts': 0,
      'security-compliance': 0,
      'technology-services': 0,
      'billing-pricing': 0,
    };
    const domTotal: Record<DomainId, number> = {
      'cloud-concepts': 0,
      'security-compliance': 0,
      'technology-services': 0,
      'billing-pricing': 0,
    };

    for (const r of results) {
      for (const db of r.domainBreakdown) {
        domCorrect[db.domain] += db.correct;
        domTotal[db.domain] += db.total;
      }
    }

    return { uniquePassed, avgScore, totalAnswered, domCorrect, domTotal };
  }, [results]);

  const filteredExams = useMemo(() => {
    return exams.filter((ex) => {
      const latest = latestByExam[ex.id];
      if (filter === 'full') return ex.questionCount >= 65;
      if (filter === 'unattempted') return !latest;
      if (filter === 'passed') return Boolean(latest?.passed);
      return true;
    });
  }, [exams, filter, latestByExam]);

  const totalQuestionsPool = exams.reduce((s, e) => s + e.questionCount, 0);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
      {/* Compact Overview Strip */}
      <section className="rounded border border-[#d5dbdb] bg-white p-5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded border border-[#d5dbdb] bg-[#f9fafb] px-2.5 py-0.5 text-[11px] font-semibold text-[#232f3e]">
              AWS Certified Cloud Practitioner · CLF-C02 Mock Suite
            </div>
            <h1 className="mt-2 text-xl font-bold text-[#161e2d]">
              {exams.length} Distinct Mock Tests ({totalQuestionsPool} Unique Scenario Questions)
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-[#414d5c]">
              Rewritten scenario questions and shuffled options aligned with the CLF-C02 Exam Guide. Practice
              freely with optional per-question explanations and study guides, or switch into Audio-Proctored Exam Mode
              with live microphone speech/noise monitoring and tab-focus auditing.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:min-w-[340px]">
            <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-3">
              <div className="text-[11px] text-[#5f6b7a]">Passed Tests</div>
              <div className="font-mono-code mt-1 text-lg font-bold text-[#161e2d]">
                {aggregateStats.uniquePassed}/{exams.length}
              </div>
            </div>
            <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-3">
              <div className="text-[11px] text-[#5f6b7a]">Avg Score</div>
              <div className="font-mono-code mt-1 text-lg font-bold text-[#161e2d]">
                {aggregateStats.avgScore > 0 ? aggregateStats.avgScore : '--'}
              </div>
            </div>
            <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-3">
              <div className="text-[11px] text-[#5f6b7a]">Items Answered</div>
              <div className="font-mono-code mt-1 text-lg font-bold text-[#161e2d]">
                {aggregateStats.totalAnswered}
              </div>
            </div>
          </div>
        </div>

        {/* Cumulative Domain Mastery Row */}
        <div className="mt-5 grid gap-3 border-t border-[#e7edf3] pt-4 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(DOMAIN_META) as DomainId[]).map((dom) => {
            const meta = DOMAIN_META[dom];
            const cor = aggregateStats.domCorrect[dom];
            const tot = aggregateStats.domTotal[dom];
            const pct = tot > 0 ? Math.round((cor / tot) * 100) : null;
            return (
              <div key={dom} className="rounded border border-[#e7edf3] bg-[#f9fafb] px-3 py-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#161e2d]">{meta.shortLabel}</span>
                  <span className="font-mono-code text-[#5f6b7a]">{meta.weight}% blueprint</span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-xs">
                  <div className="mr-2 h-1.5 flex-1 overflow-hidden rounded-sm bg-[#e2e8f0]">
                    <div
                      className={`h-full ${pct !== null && pct >= 70 ? 'bg-[#037f0c]' : 'bg-[#0972d3]'}`}
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                  <span className="font-mono-code text-[11px] font-semibold text-[#161e2d]">
                    {pct !== null ? `${pct}%` : '--'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {missedQuestions.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded border border-[#0972d3]/30 bg-[#f0f6fc] px-4 py-2.5">
            <div className="flex items-center gap-2 text-xs text-[#161e2d]">
              <Award className="h-4 w-4 text-[#0972d3]" />
              <span>
                Targeted Remediation Ready: <strong>{missedQuestions.length}</strong> missed question(s) detected across
                completed attempts.
              </span>
            </div>
            <button
              type="button"
              onClick={onLaunchMissedDrill}
              className="cursor-pointer rounded bg-[#0972d3] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0862b5]"
            >
              Start Missed Questions Drill ({Math.min(65, missedQuestions.length)} Qs)
            </button>
          </div>
        )}
      </section>

      {/* Exam Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: `All Mock Tests (${exams.length})` },
            { id: 'full', label: `Full Length 65Q (${exams.filter((e) => e.questionCount === 65).length})` },
            { id: 'unattempted', label: 'Unattempted' },
            { id: 'passed', label: 'Passed (>=700)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id as typeof filter)}
              className={`cursor-pointer rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                filter === tab.id
                  ? 'border-[#161e2d] bg-[#161e2d] text-white'
                  : 'border-[#d5dbdb] bg-white text-[#414d5c] hover:bg-[#f9fafb]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="text-xs text-[#5f6b7a]">
          Passing Standard: <strong className="font-mono-code text-[#161e2d]">700 / 1000</strong> · No CV tracking
        </div>
      </div>

      {/* Mock Test Catalog Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredExams.map((exam) => {
          const saved = savedProgressMap[exam.id];
          const latest = latestByExam[exam.id];
          const savedAnsweredCount = saved ? Object.keys(saved.responses).length : 0;

          const domainCounts = {
            d1: exam.questions.filter((q) => q.domain === 'cloud-concepts').length,
            d2: exam.questions.filter((q) => q.domain === 'security-compliance').length,
            d3: exam.questions.filter((q) => q.domain === 'technology-services').length,
            d4: exam.questions.filter((q) => q.domain === 'billing-pricing').length,
          };

          return (
            <article
              key={exam.id}
              className="flex flex-col justify-between rounded border border-[#d5dbdb] bg-white p-5 transition-colors hover:border-[#aab7b8]"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code rounded bg-[#161e2d] px-2 py-0.5 text-xs font-bold text-white">
                      #{String(exam.number).padStart(2, '0')}
                    </span>
                    <h2 className="text-sm font-bold text-[#161e2d]">{exam.title}</h2>
                  </div>

                  {latest ? (
                    <button
                      type="button"
                      onClick={() => onInspectResult(latest)}
                      className={`font-mono-code inline-flex cursor-pointer items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold ${
                        latest.passed
                          ? 'bg-[#f2f8f0] text-[#037f0c] hover:bg-[#e3f2df]'
                          : 'bg-[#fdf3f3] text-[#d91515] hover:bg-[#fbe4e4]'
                      }`}
                      title="View most recent score report"
                    >
                      <CheckCircle2 className="h-3 w-3" />
                      {latest.passed ? 'PASS' : 'FAIL'} · {latest.scaledScore}
                    </button>
                  ) : (
                    <span className="rounded border border-[#e7edf3] bg-[#f9fafb] px-2 py-0.5 text-[11px] font-medium text-[#5f6b7a]">
                      Not Attempted
                    </span>
                  )}
                </div>

                <p className="mt-1.5 text-xs text-[#414d5c]">{exam.subtitle}</p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#5f6b7a]">
                  <span className="font-mono-code inline-flex items-center gap-1 rounded border border-[#e7edf3] bg-[#f9fafb] px-2 py-0.5 text-[#161e2d]">
                    <FileCheck2 className="h-3 w-3 text-[#0972d3]" />
                    {exam.questionCount} Qs
                  </span>
                  <span className="font-mono-code inline-flex items-center gap-1 rounded border border-[#e7edf3] bg-[#f9fafb] px-2 py-0.5 text-[#161e2d]">
                    <Clock className="h-3 w-3 text-[#0972d3]" />
                    {exam.durationMinutes} min
                  </span>
                  <span className="text-[11px] text-[#5f6b7a]">
                    D1:{domainCounts.d1} · D2:{domainCounts.d2} · D3:{domainCounts.d3} · D4:{domainCounts.d4}
                  </span>
                </div>

                {saved && (
                  <div className="mt-3 flex items-center gap-1.5 rounded border border-[#0972d3]/30 bg-[#f0f6fc] px-2.5 py-1.5 text-[11px] font-medium text-[#0972d3]">
                    <RotateCw className="h-3.5 w-3.5 shrink-0" />
                    Saved {saved.deliveryMode === 'proctored' ? 'Proctored' : 'Practice'} session in progress (
                    {savedAnsweredCount}/{exam.questionCount} answered)
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-[#edf1f4] pt-3.5">
                <button
                  type="button"
                  onClick={() => onLaunchPracticeModal(exam)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#0972d3] bg-white px-3.5 py-2 text-xs font-semibold text-[#0972d3] hover:bg-[#f0f6fc]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {saved && saved.deliveryMode === 'practice' ? 'Practice (Resume / New)' : 'Practice Mode'}
                </button>

                <button
                  type="button"
                  onClick={() => onLaunchProctoredCheckIn(exam)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#ec7211] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#d9640b]"
                >
                  <Mic className="h-3.5 w-3.5" />
                  Audio-Proctored Exam
                  <Play className="h-3 w-3" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
