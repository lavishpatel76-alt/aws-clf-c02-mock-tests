import { Clock, Eye, Mic, Trash2 } from 'lucide-react';
import type { ExamResultSummary } from '../types/exam';
import { formatDurationHuman } from '../utils/scoring';

interface HistoryViewProps {
  results: ExamResultSummary[];
  missedQuestionsCount: number;
  onInspectResult: (result: ExamResultSummary) => void;
  onStartMissedDrill: () => void;
  onClearHistory: () => void;
}

export function HistoryView({
  results,
  missedQuestionsCount,
  onInspectResult,
  onStartMissedDrill,
  onClearHistory,
}: HistoryViewProps) {

  return (
    <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-[#161e2d]">Attempt History & Audit Log</h1>
          <p className="text-xs text-[#5f6b7a]">
            Stored locally in your browser. Inspect full score breakdowns or launch a remediation drill.
          </p>
        </div>

        {results.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {missedQuestionsCount > 0 && (
              <button
                type="button"
                onClick={onStartMissedDrill}
                className="cursor-pointer rounded border border-[#0972d3] bg-[#f0f6fc] px-3.5 py-2 text-xs font-semibold text-[#0972d3] hover:bg-[#e1eefb]"
              >
                Practice Missed Questions ({missedQuestionsCount})
              </button>
            )}
            <button
              type="button"
              onClick={onClearHistory}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d5dbdb] bg-white px-3.5 py-2 text-xs font-semibold text-[#d91515] hover:bg-[#fdf3f3]"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear Saved History
            </button>
          </div>
        )}
      </div>

      {results.length === 0 ? (
        <div className="rounded border border-[#d5dbdb] bg-white p-10 text-center">
          <p className="text-sm font-medium text-[#161e2d]">No completed exam attempts yet.</p>
          <p className="mt-1 text-xs text-[#5f6b7a]">
            Finish any of the 11 mock tests in Practice or Audio-Proctored mode to record your score report here.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded border border-[#d5dbdb] bg-white">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#d5dbdb] bg-[#f9fafb] text-[11px] font-semibold text-[#414d5c] uppercase">
              <tr>
                <th className="px-4 py-3">Mock Exam</th>
                <th className="px-4 py-3">Mode</th>
                <th className="px-4 py-3">Scaled Score</th>
                <th className="px-4 py-3">Accuracy</th>
                <th className="px-4 py-3">Duration</th>
                <th className="px-4 py-3">Audio/Focus Flags</th>
                <th className="px-4 py-3">Completed</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf1f4]">
              {results.map((r) => (
                <tr key={r.attemptId} className="hover:bg-[#f9fafb]">
                  <td className="px-4 py-3 font-semibold text-[#161e2d]">{r.examTitle}</td>
                  <td className="px-4 py-3">
                    {r.deliveryMode === 'proctored' ? (
                      <span className="inline-flex items-center gap-1 rounded bg-[#edf1f4] px-2 py-0.5 text-[11px] font-medium text-[#161e2d]">
                        <Mic className="h-3 w-3 text-[#0972d3]" /> Proctored
                      </span>
                    ) : (
                      <span className="rounded bg-[#f4f6f8] px-2 py-0.5 text-[11px] text-[#5f6b7a]">Practice</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-mono-code rounded px-2 py-0.5 font-bold ${
                        r.passed ? 'bg-[#f2f8f0] text-[#037f0c]' : 'bg-[#fdf3f3] text-[#d91515]'
                      }`}
                    >
                      {r.scaledScore} · {r.passed ? 'PASS' : 'FAIL'}
                    </span>
                  </td>
                  <td className="font-mono-code px-4 py-3 text-[#414d5c]">
                    {r.correctCount}/{r.totalQuestions} ({r.rawPercent}%)
                  </td>
                  <td className="font-mono-code px-4 py-3 text-[#5f6b7a]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {formatDurationHuman(r.durationSecondsUsed)}
                    </span>
                  </td>
                  <td className="font-mono-code px-4 py-3">
                    {r.deliveryMode === 'proctored' ? (
                      <span className={r.incidents.length > 0 ? 'font-semibold text-[#d91515]' : 'text-[#037f0c]'}>
                        {r.incidents.length}
                      </span>
                    ) : (
                      <span className="text-[#8795a1]">--</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#5f6b7a]">{new Date(r.completedAt).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectResult(r)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded border border-[#0972d3] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0972d3] hover:bg-[#f0f6fc]"
                    >
                      <Eye className="h-3 w-3" /> Report
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
