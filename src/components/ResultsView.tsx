import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  Flag,
  Mic,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import type { DomainId, ExamResultSummary, MockExamDefinition } from '../types/exam';
import { DOMAIN_META, formatDurationHuman, isQuestionCorrect } from '../utils/scoring';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

interface ResultsViewProps {
  result: ExamResultSummary;
  exam: MockExamDefinition;
  onBackToLobby: () => void;
  onRetakePractice: (exam: MockExamDefinition) => void;
  onRetakeProctored: (exam: MockExamDefinition) => void;
}

function escapeCsvCell(val: string | number): string {
  let s = String(val);
  // Prevent CSV spreadsheet formula injection
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  if (/[",\n]/.test(s)) {
    s = `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function ResultsView({
  result,
  exam,
  onBackToLobby,
  onRetakePractice,
  onRetakeProctored,
}: ResultsViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'incorrect' | 'correct' | 'flagged'>('incorrect');
  const [domainFilter, setDomainFilter] = useState<'all' | DomainId>('all');

  const reviewItems = useMemo(() => {
    return exam.questions
      .map((q, idx) => {
        const selected = result.responses[q.id] ?? [];
        const correct = isQuestionCorrect(q, selected);
        const flagged = result.flaggedIds.includes(q.id);
        return { q, idx, selected, correct, flagged };
      })
      .filter(({ q, correct, flagged }) => {
        if (domainFilter !== 'all' && q.domain !== domainFilter) return false;
        if (filterMode === 'incorrect') return !correct;
        if (filterMode === 'correct') return correct;
        if (filterMode === 'flagged') return flagged;
        return true;
      });
  }, [domainFilter, exam.questions, filterMode, result.flaggedIds, result.responses]);

  const exportCsvReport = () => {
    const header = ['Question #', 'Domain', 'Status', 'Your Answer', 'Correct Answer', 'Question'];
    const rows = exam.questions.map((q, idx) => {
      const sel = result.responses[q.id] ?? [];
      const correct = isQuestionCorrect(q, sel);
      const yourLetters = sel.map((i) => LETTERS[i]).join(',') || 'Unanswered';
      const rightLetters = q.correctIndices.map((i) => LETTERS[i]).join(',');
      return [
        idx + 1,
        DOMAIN_META[q.domain].shortLabel,
        correct ? 'Correct' : 'Incorrect',
        yourLetters,
        rightLetters,
        q.question,
      ]
        .map(escapeCsvCell)
        .join(',');
    });

    const csv = [header.map(escapeCsvCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${result.examId}-score-report.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const scalePercent = Math.max(0, Math.min(100, ((result.scaledScore - 100) / 900) * 100));
  const passMarkerPercent = ((700 - 100) / 900) * 100;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToLobby}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#0972d3] hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Mock Exam Library
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsvReport}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d5dbdb] bg-white px-3 py-1.5 text-xs font-semibold text-[#161e2d] hover:bg-[#f9fafb]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV Breakdown
          </button>
          <button
            type="button"
            onClick={() => onRetakePractice(exam)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#0972d3] bg-[#f0f6fc] px-3 py-1.5 text-xs font-semibold text-[#0972d3] hover:bg-[#e1eefb]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retry in Practice Mode
          </button>
          <button
            type="button"
            onClick={() => onRetakeProctored(exam)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#ec7211] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#d9640b]"
          >
            <Mic className="h-3.5 w-3.5" />
            Retake Proctored
          </button>
        </div>
      </div>

      {/* Official AWS Certification Style Score Summary */}
      <section className="rounded border border-[#d5dbdb] bg-white">
        <div className="border-b border-[#2b374b] bg-[#161e2d] px-6 py-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-medium text-slate-300">
                AWS Certified Cloud Practitioner (CLF-C02) — Examination Score Report
              </div>
              <h1 className="mt-0.5 text-lg font-semibold">{result.examTitle}</h1>
            </div>

            <div className="flex items-center gap-2">
              <span className="font-mono-code rounded border border-slate-600 bg-[#232f3e] px-2.5 py-1 text-xs text-slate-200">
                {result.deliveryMode === 'proctored' ? 'AUDIO-PROCTORED' : 'PRACTICE MODE'}
              </span>
              <span
                className={`font-mono-code rounded px-3 py-1 text-xs font-bold ${
                  result.passed ? 'bg-[#037f0c] text-white' : 'bg-[#d91515] text-white'
                }`}
              >
                {result.terminatedForIntegrity ? 'REVOKED' : result.passed ? 'PASS' : 'FAIL'}
              </span>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 md:grid-cols-3">
          {/* Scaled Score Block */}
          <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-4">
            <div className="text-xs font-medium text-[#5f6b7a]">Scaled Score (100–1000 Scale)</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span
                className={`font-mono-code text-4xl font-bold ${
                  result.passed ? 'text-[#037f0c]' : 'text-[#d91515]'
                }`}
              >
                {result.scaledScore}
              </span>
              <span className="text-xs text-[#5f6b7a]">/ 1000 (Passing: 700)</span>
            </div>

            <div className="relative mt-4 h-3 w-full rounded-sm border border-[#d5dbdb] bg-white">
              <div
                className={`h-full transition-all ${result.passed ? 'bg-[#037f0c]' : 'bg-[#d91515]'}`}
                style={{ width: `${scalePercent}%` }}
              />
              <div
                className="absolute -top-1 bottom-[-4px] w-0.5 bg-[#161e2d]"
                style={{ left: `${passMarkerPercent}%` }}
                title="Passing threshold: 700"
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[10px] text-[#5f6b7a]">
              <span>100</span>
              <span className="font-semibold text-[#161e2d]">Pass: 700</span>
              <span>1000</span>
            </div>
          </div>

          {/* Accuracy & Timing Metrics */}
          <div className="grid grid-cols-2 gap-3 rounded border border-[#d5dbdb] bg-[#f9fafb] p-4 text-xs">
            <div>
              <div className="text-[#5f6b7a]">Raw Correct</div>
              <div className="font-mono-code mt-0.5 text-lg font-bold text-[#161e2d]">
                {result.correctCount} / {result.totalQuestions}
              </div>
              <div className="text-[11px] text-[#5f6b7a]">{result.rawPercent}% raw accuracy</div>
            </div>
            <div>
              <div className="text-[#5f6b7a]">Time Used</div>
              <div className="font-mono-code mt-0.5 text-lg font-bold text-[#161e2d]">
                {formatDurationHuman(result.durationSecondsUsed)}
              </div>
              <div className="text-[11px] text-[#5f6b7a]">{result.unansweredCount} unanswered</div>
            </div>
            <div>
              <div className="text-[#5f6b7a]">Flagged Items</div>
              <div className="font-mono-code mt-0.5 text-sm font-semibold text-[#161e2d]">
                {result.flaggedIds.length}
              </div>
            </div>
            <div>
              <div className="text-[#5f6b7a]">Completed</div>
              <div className="mt-0.5 text-[11px] font-medium text-[#161e2d]">
                {new Date(result.completedAt).toLocaleString()}
              </div>
            </div>
          </div>

          {/* Integrity Audit Summary */}
          <div className="rounded border border-[#d5dbdb] bg-[#f9fafb] p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#161e2d]">Session Integrity Summary</span>
              {result.deliveryMode === 'practice' ? (
                <span className="rounded bg-[#edf1f4] px-2 py-0.5 text-[10px] font-medium text-[#414d5c]">
                  Unproctored
                </span>
              ) : result.incidents.length === 0 ? (
                <span className="inline-flex items-center gap-1 rounded bg-[#f2f8f0] px-2 py-0.5 text-[10px] font-semibold text-[#037f0c]">
                  <ShieldCheck className="h-3 w-3" />
                  Clean Session
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded bg-[#fdf3f3] px-2 py-0.5 text-[10px] font-semibold text-[#d91515]">
                  <ShieldAlert className="h-3 w-3" />
                  {result.incidents.length} Flag(s)
                </span>
              )}
            </div>

            {result.deliveryMode === 'practice' ? (
              <p className="mt-2 text-xs leading-relaxed text-[#5f6b7a]">
                Run in Audio-Proctored Exam mode to benchmark under strict 90-minute focus, speech, and noise detection.
              </p>
            ) : result.incidents.length === 0 ? (
              <p className="mt-2 text-xs leading-relaxed text-[#037f0c]">
                Zero speech-band alerts, noise spikes, microphone mutes, or tab-switch violations recorded.
              </p>
            ) : (
              <div className="mt-2 max-h-28 space-y-1 overflow-y-auto text-[11px]">
                {result.incidents.map((inc) => (
                  <div key={inc.id} className="rounded border border-[#e7edf3] bg-white px-2 py-1 text-[#414d5c]">
                    <span className="font-mono-code font-semibold text-[#d91515]">[{inc.category}]</span>{' '}
                    Q{inc.questionNumber}: {inc.message}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Section-Level Domain Competency Table */}
        <div className="border-t border-[#e7edf3] px-6 py-4">
          <h2 className="text-xs font-semibold tracking-wide text-[#161e2d] uppercase">
            Domain Performance Breakdown
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {result.domainBreakdown.map((d) => (
              <div key={d.domain} className="rounded border border-[#d5dbdb] bg-white p-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="text-xs font-semibold text-[#161e2d]">{d.label}</div>
                  <span className="font-mono-code shrink-0 text-[11px] text-[#5f6b7a]">{d.weightPercent}%</span>
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="font-mono-code text-base font-bold text-[#161e2d]">
                    {d.correct}/{d.total} ({d.percent}%)
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      d.competency === 'Exceeds Competencies'
                        ? 'bg-[#f2f8f0] text-[#037f0c]'
                        : d.competency === 'Meets Competencies'
                          ? 'bg-[#f0f6fc] text-[#0972d3]'
                          : 'bg-[#fdf3f3] text-[#d91515]'
                    }`}
                  >
                    {d.competency}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-sm bg-[#edf1f4]">
                  <div
                    className={`h-full ${
                      d.percent >= 70 ? 'bg-[#037f0c]' : d.percent >= 50 ? 'bg-[#ec7211]' : 'bg-[#d91515]'
                    }`}
                    style={{ width: `${d.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Question-by-Question Explanations */}
      <section className="rounded border border-[#d5dbdb] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e7edf3] bg-[#f9fafb] px-5 py-3.5">
          <div>
            <h2 className="text-sm font-semibold text-[#161e2d]">
              Detailed Answer Review ({reviewItems.length} shown)
            </h2>
            <p className="text-[11px] text-[#5f6b7a]">
              Inspect rationales and distractor breakdowns for every question.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex gap-1">
              {(['incorrect', 'all', 'correct', 'flagged'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilterMode(tab)}
                  className={`cursor-pointer rounded border px-2.5 py-1 text-xs font-medium capitalize ${
                    filterMode === tab
                      ? 'border-[#0972d3] bg-[#f0f6fc] text-[#0972d3]'
                      : 'border-[#d5dbdb] bg-white text-[#414d5c]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value as 'all' | DomainId)}
              className="rounded border border-[#d5dbdb] bg-white px-2.5 py-1 text-xs text-[#161e2d]"
            >
              <option value="all">All Domains</option>
              <option value="cloud-concepts">Domain 1: Cloud Concepts</option>
              <option value="security-compliance">Domain 2: Security & Compliance</option>
              <option value="technology-services">Domain 3: Technology & Services</option>
              <option value="billing-pricing">Domain 4: Billing & Support</option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-[#e7edf3]">
          {reviewItems.map(({ q, idx, selected, correct, flagged }) => (
            <div key={q.id} className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono-code text-xs font-bold text-[#161e2d]">Q{idx + 1}</span>
                  {correct ? (
                    <span className="inline-flex items-center gap-1 rounded bg-[#f2f8f0] px-2 py-0.5 text-[11px] font-semibold text-[#037f0c]">
                      <CheckCircle2 className="h-3 w-3" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded bg-[#fdf3f3] px-2 py-0.5 text-[11px] font-semibold text-[#d91515]">
                      <XCircle className="h-3 w-3" /> {selected.length === 0 ? 'Unanswered' : 'Incorrect'}
                    </span>
                  )}
                  <span className="rounded border border-[#d5dbdb] bg-[#f9fafb] px-2 py-0.5 text-[11px] text-[#414d5c]">
                    {DOMAIN_META[q.domain].shortLabel}
                  </span>
                  {flagged && (
                    <span className="inline-flex items-center gap-1 rounded bg-[#fff9e6] px-2 py-0.5 text-[11px] font-medium text-[#8d6605]">
                      <Flag className="h-3 w-3 fill-[#ec7211] text-[#ec7211]" /> Flagged
                    </span>
                  )}
                </div>
                <span className="font-mono-code text-[11px] text-[#5f6b7a]">
                  Your pick: {selected.map((i) => LETTERS[i]).join(', ') || '--'} · Answer:{' '}
                  {q.correctIndices.map((i) => LETTERS[i]).join(', ')}
                </span>
              </div>

              <p className="mt-2.5 text-sm font-medium text-[#161e2d]">{q.question}</p>

              <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const isRight = q.correctIndices.includes(optIdx);
                  const isPicked = selected.includes(optIdx);
                  return (
                    <div
                      key={optIdx}
                      className={`flex items-start gap-2 rounded border px-3 py-2 text-xs ${
                        isRight
                          ? 'border-[#037f0c] bg-[#f2f8f0] font-medium text-[#161e2d]'
                          : isPicked
                            ? 'border-[#d91515] bg-[#fdf3f3] text-[#161e2d]'
                            : 'border-[#e7edf3] bg-[#f9fafb] text-[#5f6b7a]'
                      }`}
                    >
                      <span className="font-mono-code font-bold">{LETTERS[optIdx]}.</span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded border border-[#e7edf3] bg-[#f9fafb] p-3.5 text-xs">
                <div className="font-semibold text-[#161e2d]">Explanation</div>
                <p className="mt-1 leading-relaxed text-[#414d5c]">{q.explanation}</p>
                {q.distractorNotes.length > 0 && (
                  <div className="mt-2 border-t border-[#e7edf3] pt-2">
                    <div className="font-semibold text-[#414d5c]">Why the other options do not apply:</div>
                    <ul className="mt-1 space-y-0.5 text-[11px] text-[#5f6b7a]">
                      {q.distractorNotes.map((note, ni) => (
                        <li key={ni}>• {note}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}

          {reviewItems.length === 0 && (
            <div className="p-8 text-center text-xs text-[#5f6b7a]">
              No items match the current filter criteria.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
