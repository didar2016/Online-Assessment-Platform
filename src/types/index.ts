export type QuestionType = 'radio' | 'checkbox' | 'text';

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  title: string;
  type: QuestionType;
  options: Option[];
  correctAnswers: string[]; // option ids
  score: number;
}

export interface QuestionSet {
  id: string;
  name: string;
  questions: Question[];
}

export interface ExamSlot {
  id: string;
  startTime: string;
  endTime: string;
}

export interface Exam {
  id: string;
  title: string;
  totalCandidates: number;
  totalSlots: number;
  questionSets: QuestionSet[];
  questionType: QuestionType;
  startTime: string;
  endTime: string;
  duration: number; // in minutes
  negativeMarking: boolean;
  createdBy: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'employer' | 'candidate';
}

export interface CandidateExamResult {
  examId: string;
  candidateId: string;
  answers: Record<string, string[]>; // questionId -> selected option ids or text
  submittedAt: string;
  tabSwitchCount: number;
  fullscreenExitCount: number;
  score?: number;
}

export interface ExamAttempt {
  examId: string;
  candidateId: string;
  startedAt: string;
  answers: Record<string, string[]>;
  tabSwitchCount: number;
  fullscreenExitCount: number;
}
