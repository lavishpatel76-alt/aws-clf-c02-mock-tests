export type DomainId =
  | 'cloud-concepts'
  | 'security-compliance'
  | 'technology-services'
  | 'billing-pricing';

export type QuestionType = 'single' | 'multiple';

export type DeliveryMode = 'practice' | 'proctored';

export interface ExamQuestion {
  id: string;
  sourceQuestionNumber: number;
  domain: DomainId;
  type: QuestionType;
  selectCount: 1 | 2;
  question: string;
  options: string[];
  correctIndices: number[];
  explanation: string;
  distractorNotes: string[];
  keywords: string[];
}

export interface MockExamDefinition {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questionCount: number;
  passingScaledScore: number;
  questions: ExamQuestion[];
}

export type AudioStatusState =
  | 'idle'
  | 'calibrating'
  | 'active'
  | 'speech-detected'
  | 'noise-spike'
  | 'muted'
  | 'denied'
  | 'unavailable';

export type IncidentSeverity = 'info' | 'warning' | 'critical';

export type IncidentCategory =
  | 'audio-speech'
  | 'audio-spike'
  | 'audio-muted'
  | 'tab-switch'
  | 'window-blur'
  | 'clipboard-blocked'
  | 'shortcut-blocked';

export interface IntegrityIncident {
  id: string;
  timestamp: string;
  elapsedSeconds: number;
  category: IncidentCategory;
  severity: IncidentSeverity;
  message: string;
  questionNumber: number;
  peakDb?: number;
}

export interface DomainScoreBreakdown {
  domain: DomainId;
  label: string;
  weightPercent: number;
  correct: number;
  total: number;
  percent: number;
  competency: 'Needs Improvement' | 'Meets Competencies' | 'Exceeds Competencies';
}

export interface ExamResultSummary {
  attemptId: string;
  examId: string;
  examTitle: string;
  completedAt: string;
  deliveryMode: DeliveryMode;
  durationSecondsUsed: number;
  totalQuestions: number;
  correctCount: number;
  unansweredCount: number;
  rawPercent: number;
  scaledScore: number;
  passed: boolean;
  terminatedForIntegrity: boolean;
  domainBreakdown: DomainScoreBreakdown[];
  incidents: IntegrityIncident[];
  responses: Record<string, number[]>;
  flaggedIds: string[];
}

export interface ExamAttemptProgress {
  examId: string;
  deliveryMode: DeliveryMode;
  untimed: boolean;
  instantFeedback: boolean;
  currentIndex: number;
  responses: Record<string, number[]>;
  strikethroughs: Record<string, number[]>;
  flaggedIds: string[];
  revealedIds: string[];
  scratchpad: string;
  remainingSeconds: number;
  elapsedSeconds: number;
  startedAt: string;
  incidents: IntegrityIncident[];
}
