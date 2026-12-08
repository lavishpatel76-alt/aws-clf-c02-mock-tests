import { useState } from 'react';
import { BookOpen, Clock, Play, X } from 'lucide-react';
import type { MockExamDefinition } from '../types/exam';

interface PracticeLaunchModalProps {
  exam: MockExamDefinition | null;
  hasSavedProgress: boolean;
  onClose: () => void;
  onStartPractice: (opts: { untimed: boolean; instantFeedback: boolean; resume: boolean }) => void;
}

export function PracticeLaunchModal({
  exam,
  hasSavedProgress,
  onClose,
  onStartPractice,
}: PracticeLaunchModalProps) {
  const [untimed, setUntimed] = useState(false);
  const [instantFeedback, setInstantFeedback] = useState(true);

  if (!exam) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configure Practice Session"
    >
      <div className="w-full max-w-lg rounded border border-[#d5dbdb] bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#2b374b] bg-[#161e2d] px-5 py-3.5 text-white">
          <div>
            <div className="text-xs font-medium text-[#ec7211]">Practice Mode Configuration</div>
            <h3 className="text-sm font-semibold">{exam.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded p-1 text-slate-300 hover:bg-slate-700 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <p className="text-xs leading-relaxed text-[#414d5c]">
            Practice mode runs without microphone monitoring and keeps the AWS Confusing Pairs reference sheet
            unlocked so you can focus on concept retention and exam pacing.
          </p>

          <div className="space-y-3 rounded border border-[#d5dbdb] bg-[#f9fafb] p-3.5">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={instantFeedback}
                onChange={(e) => setInstantFeedback(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#0972d3]"
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#161e2d]">
                  <BookOpen className="h-3.5 w-3.5 text-[#0972d3]" />
                  Enable "Check Answer" per question
                </div>
                <div className="text-[11px] text-[#5f6b7a]">
                  Reveals the correct option, explanation, and distractor analysis immediately when requested.
                </div>
              </div>
            </label>

            <label className="flex cursor-pointer items-start gap-3 border-t border-[#e7edf3] pt-3">
              <input
                type="checkbox"
                checked={untimed}
                onChange={(e) => setUntimed(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#0972d3]"
              />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#161e2d]">
                  <Clock className="h-3.5 w-3.5 text-[#0972d3]" />
                  Untimed study stopwatch (no {exam.durationMinutes}-minute limit)
                </div>
                <div className="text-[11px] text-[#5f6b7a]">
                  Tracks elapsed time without auto-submitting at {exam.durationMinutes}:00.
                </div>
              </div>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded border border-[#d5dbdb] bg-white px-4 py-2 text-xs font-semibold text-[#414d5c] hover:bg-[#f9fafb]"
            >
              Cancel
            </button>
            {hasSavedProgress && (
              <button
                type="button"
                onClick={() => onStartPractice({ untimed, instantFeedback, resume: true })}
                className="cursor-pointer rounded border border-[#0972d3] bg-[#f0f6fc] px-4 py-2 text-xs font-semibold text-[#0972d3] hover:bg-[#e1eefb]"
              >
                Resume Saved Attempt
              </button>
            )}
            <button
              type="button"
              onClick={() => onStartPractice({ untimed, instantFeedback, resume: false })}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-[#ec7211] px-4 py-2 text-xs font-semibold text-white hover:bg-[#d9640b]"
            >
              <Play className="h-3.5 w-3.5" />
              {hasSavedProgress ? 'Start Fresh Practice' : 'Start Practice Test'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
