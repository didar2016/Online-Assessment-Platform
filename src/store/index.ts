import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Exam, CandidateExamResult, ExamAttempt } from '@/types';
import { mockExams, mockUsers } from '@/data/mock-data';

interface AuthState {
  user: User | null;
  login: (email: string, password: string) => { success: boolean; role?: string };
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email: string, password: string) => {
        const found = mockUsers.find(
          (u) => u.email === email && u.password === password
        );
        if (found) {
          const { password: _, ...user } = found;
          set({ user });
          return { success: true, role: user.role };
        }
        return { success: false };
      },
      logout: () => set({ user: null }),
    }),
    { name: 'auth-storage' }
  )
);

interface ExamState {
  exams: Exam[];
  addExam: (exam: Exam) => void;
  updateExam: (id: string, exam: Partial<Exam>) => void;
  deleteExam: (id: string) => void;
  getExamById: (id: string) => Exam | undefined;
}

export const useExamStore = create<ExamState>()(
  persist(
    (set, get) => ({
      exams: mockExams,
      addExam: (exam) => set((state) => ({ exams: [...state.exams, exam] })),
      updateExam: (id, updates) =>
        set((state) => ({
          exams: state.exams.map((e) => (e.id === id ? { ...e, ...updates } : e)),
        })),
      deleteExam: (id) =>
        set((state) => ({ exams: state.exams.filter((e) => e.id !== id) })),
      getExamById: (id) => get().exams.find((e) => e.id === id),
    }),
    { name: 'exam-storage' }
  )
);

interface ExamAttemptState {
  currentAttempt: ExamAttempt | null;
  results: CandidateExamResult[];
  startAttempt: (examId: string, candidateId: string) => void;
  updateAnswer: (questionId: string, answers: string[]) => void;
  incrementTabSwitch: () => void;
  incrementFullscreenExit: () => void;
  submitExam: () => CandidateExamResult | null;
  getResultsByExam: (examId: string) => CandidateExamResult[];
  getResultByCandidate: (examId: string, candidateId: string) => CandidateExamResult | undefined;
}

export const useExamAttemptStore = create<ExamAttemptState>()(
  persist(
    (set, get) => ({
      currentAttempt: null,
      results: [],
      startAttempt: (examId, candidateId) =>
        set({
          currentAttempt: {
            examId,
            candidateId,
            startedAt: new Date().toISOString(),
            answers: {},
            tabSwitchCount: 0,
            fullscreenExitCount: 0,
          },
        }),
      updateAnswer: (questionId, answers) =>
        set((state) => ({
          currentAttempt: state.currentAttempt
            ? {
                ...state.currentAttempt,
                answers: { ...state.currentAttempt.answers, [questionId]: answers },
              }
            : null,
        })),
      incrementTabSwitch: () =>
        set((state) => ({
          currentAttempt: state.currentAttempt
            ? {
                ...state.currentAttempt,
                tabSwitchCount: state.currentAttempt.tabSwitchCount + 1,
              }
            : null,
        })),
      incrementFullscreenExit: () =>
        set((state) => ({
          currentAttempt: state.currentAttempt
            ? {
                ...state.currentAttempt,
                fullscreenExitCount: state.currentAttempt.fullscreenExitCount + 1,
              }
            : null,
        })),
      submitExam: () => {
        const { currentAttempt } = get();
        if (!currentAttempt) return null;
        const result: CandidateExamResult = {
          examId: currentAttempt.examId,
          candidateId: currentAttempt.candidateId,
          answers: currentAttempt.answers,
          submittedAt: new Date().toISOString(),
          tabSwitchCount: currentAttempt.tabSwitchCount,
          fullscreenExitCount: currentAttempt.fullscreenExitCount,
        };
        set((state) => ({
          results: [...state.results, result],
          currentAttempt: null,
        }));
        return result;
      },
      getResultsByExam: (examId) => get().results.filter((r) => r.examId === examId),
      getResultByCandidate: (examId, candidateId) =>
        get().results.find((r) => r.examId === examId && r.candidateId === candidateId),
    }),
    { name: 'exam-attempt-storage' }
  )
);
