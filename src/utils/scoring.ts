import type {
  DomainId,
  DomainScoreBreakdown,
  ExamAttemptProgress,
  ExamQuestion,
  ExamResultSummary,
  IntegrityIncident,
  MockExamDefinition,
} from '../types/exam';

export const DOMAIN_META: Record<DomainId, { label: string; shortLabel: string; weight: number }> = {
  'cloud-concepts': {
    label: 'Domain 1: Cloud Concepts',
    shortLabel: 'Cloud Concepts',
    weight: 24,
  },
  'security-compliance': {
    label: 'Domain 2: Security and Compliance',
    shortLabel: 'Security & Compliance',
    weight: 30,
  },
  'technology-services': {
    label: 'Domain 3: Cloud Technology and Services',
    shortLabel: 'Technology & Services',
    weight: 34,
  },
  'billing-pricing': {
    label: 'Domain 4: Billing, Pricing, and Support',
    shortLabel: 'Billing & Pricing',
    weight: 12,
  },
};

export function isQuestionCorrect(question: ExamQuestion, selectedIndices: number[] | undefined): boolean {
  if (!selectedIndices || selectedIndices.length !== question.correctIndices.length) {
    return false;
  }
  const a = [...selectedIndices].sort((x, y) => x - y);
  const b = [...question.correctIndices].sort((x, y) => x - y);
  return a.every((val, idx) => val === b[idx]);
}

export function evaluateExamAttempt(
  exam: MockExamDefinition,
  progress: ExamAttemptProgress,
  terminatedForIntegrity = false
): ExamResultSummary {
  const domainTotals: Record<DomainId, { correct: number; total: number }> = {
    'cloud-concepts': { correct: 0, total: 0 },
    'security-compliance': { correct: 0, total: 0 },
    'technology-services': { correct: 0, total: 0 },
    'billing-pricing': { correct: 0, total: 0 },
  };

  let correctCount = 0;
  let unansweredCount = 0;

  for (const q of exam.questions) {
    const sel = progress.responses[q.id];
    if (!sel || sel.length === 0) {
      unansweredCount += 1;
    }
    domainTotals[q.domain].total += 1;
    if (isQuestionCorrect(q, sel)) {
      correctCount += 1;
      domainTotals[q.domain].correct += 1;
    }
  }

  // Compensatory weighted scoring across present domains matching CLF-C02 blueprint (100-1000)
  let weightedSum = 0;
  let activeWeightSum = 0;

  const domainOrder: DomainId[] = [
    'cloud-concepts',
    'security-compliance',
    'technology-services',
    'billing-pricing',
  ];

  const domainBreakdown: DomainScoreBreakdown[] = domainOrder.map((dom) => {
    const stats = domainTotals[dom];
    const meta = DOMAIN_META[dom];
    const pct = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;
    if (stats.total > 0) {
      weightedSum += (stats.correct / stats.total) * meta.weight;
      activeWeightSum += meta.weight;
    }
    const competency: DomainScoreBreakdown['competency'] =
      pct >= 80 ? 'Exceeds Competencies' : pct >= 70 ? 'Meets Competencies' : 'Needs Improvement';

    return {
      domain: dom,
      label: meta.label,
      weightPercent: meta.weight,
      correct: stats.correct,
      total: stats.total,
      percent: pct,
      competency,
    };
  });

  const weightedRatio = activeWeightSum > 0 ? weightedSum / activeWeightSum : 0;
  const rawPercent = exam.questions.length > 0 ? Math.round((correctCount / exam.questions.length) * 100) : 0;
  const scaledScore = Math.max(100, Math.min(1000, Math.round(100 + weightedRatio * 900)));
  const passed = !terminatedForIntegrity && scaledScore >= exam.passingScaledScore;

  return {
    attemptId: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    examId: exam.id,
    examTitle: exam.title,
    completedAt: new Date().toISOString(),
    deliveryMode: progress.deliveryMode,
    durationSecondsUsed: progress.elapsedSeconds,
    totalQuestions: exam.questions.length,
    correctCount,
    unansweredCount,
    rawPercent,
    scaledScore,
    passed,
    terminatedForIntegrity,
    domainBreakdown,
    incidents: [...progress.incidents],
    responses: { ...progress.responses },
    flaggedIds: [...progress.flaggedIds],
  };
}

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDurationHuman(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

// Strict schema-validated local persistence keys (resilient against corrupted/tampered localStorage payloads)
const PROGRESS_KEY = 'aws_clf_c02_active_attempts_v1';
const RESULTS_KEY = 'aws_clf_c02_exam_results_v1';
const MAX_STORED_RESULTS = 60;

function isValidIncident(obj: unknown): obj is IntegrityIncident {
  if (!obj || typeof obj !== 'object') return false;
  const rec = obj as Record<string, unknown>;
  return (
    typeof rec.id === 'string' &&
    typeof rec.timestamp === 'string' &&
    typeof rec.elapsedSeconds === 'number' &&
    typeof rec.category === 'string' &&
    typeof rec.severity === 'string' &&
    typeof rec.message === 'string' &&
    typeof rec.questionNumber === 'number'
  );
}

function sanitizeResponses(raw: unknown): Record<string, number[]> {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
  const clean: Record<string, number[]> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
    if (typeof k === 'string' && Array.isArray(v)) {
      const nums = v.filter((n): n is number => typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= 4);
      if (nums.length > 0) clean[k] = nums;
    }
  }
  return clean;
}

export function loadSavedProgressMap(): Record<string, ExamAttemptProgress> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};

    const out: Record<string, ExamAttemptProgress> = {};
    for (const [examId, val] of Object.entries(parsed as Record<string, unknown>)) {
      if (examId === '__proto__' || examId === 'constructor' || examId === 'prototype') continue;
      if (!val || typeof val !== 'object') continue;
      const p = val as Record<string, unknown>;
      if (
        typeof p.examId === 'string' &&
        (p.deliveryMode === 'practice' || p.deliveryMode === 'proctored') &&
        typeof p.currentIndex === 'number' &&
        typeof p.remainingSeconds === 'number' &&
        typeof p.elapsedSeconds === 'number'
      ) {
        out[examId] = {
          examId: p.examId,
          deliveryMode: p.deliveryMode,
          untimed: Boolean(p.untimed),
          instantFeedback: Boolean(p.instantFeedback),
          currentIndex: Math.max(0, Math.floor(p.currentIndex)),
          responses: sanitizeResponses(p.responses),
          strikethroughs: sanitizeResponses(p.strikethroughs),
          flaggedIds: Array.isArray(p.flaggedIds) ? p.flaggedIds.filter((x): x is string => typeof x === 'string') : [],
          revealedIds: Array.isArray(p.revealedIds) ? p.revealedIds.filter((x): x is string => typeof x === 'string') : [],
          scratchpad: typeof p.scratchpad === 'string' ? p.scratchpad.slice(0, 8000) : '',
          remainingSeconds: Math.max(0, Math.floor(p.remainingSeconds)),
          elapsedSeconds: Math.max(0, Math.floor(p.elapsedSeconds)),
          startedAt: typeof p.startedAt === 'string' ? p.startedAt : new Date().toISOString(),
          incidents: Array.isArray(p.incidents) ? p.incidents.filter(isValidIncident) : [],
        };
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function saveProgressMap(map: Record<string, ExamAttemptProgress>): void {
  try {
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function loadExamResults(): ExamResultSummary[] {
  try {
    const raw = window.localStorage.getItem(RESULTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is ExamResultSummary => {
        if (!item || typeof item !== 'object') return false;
        const r = item as Record<string, unknown>;
        return (
          typeof r.attemptId === 'string' &&
          typeof r.examId === 'string' &&
          typeof r.examTitle === 'string' &&
          typeof r.scaledScore === 'number' &&
          typeof r.passed === 'boolean' &&
          Array.isArray(r.domainBreakdown)
        );
      })
      .slice(0, MAX_STORED_RESULTS);
  } catch {
    return [];
  }
}

export function saveExamResults(results: ExamResultSummary[]): void {
  try {
    window.localStorage.setItem(RESULTS_KEY, JSON.stringify(results.slice(0, MAX_STORED_RESULTS)));
  } catch {
    // ignore quota errors
  }
}

export function clearAllStoredExamData(): void {
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
    window.localStorage.removeItem(RESULTS_KEY);
  } catch {
    // ignore storage errors
  }
}
