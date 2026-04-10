'use client';

import { use, useState, useCallback, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { useExamStore, useExamAttemptStore, useAuthStore } from '@/store';
import { useTimer } from '@/hooks/useTimer';
import { useBehaviorTracking } from '@/hooks/useBehaviorTracking';
import AuthGuard from '@/components/AuthGuard';
import Button from '@/components/ui/Button';
import { Question } from '@/types';

function ExamContent({ examId }: { examId: string }) {
  const router = useRouter();
  const { getExamById } = useExamStore();
  const { user } = useAuthStore();
  const {
    currentAttempt,
    startAttempt,
    updateAnswer,
    incrementTabSwitch,
    incrementFullscreenExit,
    submitExam,
    getResultByCandidate,
  } = useExamAttemptStore();

  const exam = getExamById(examId);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isExamStarted, setIsExamStarted] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTimeout, setIsTimeout] = useState(false);

  const allQuestions = useMemo(
    () => exam?.questionSets.flatMap((qs) => qs.questions) || [],
    [exam]
  );

  const alreadySubmitted = useMemo(
    () => exam && user ? getResultByCandidate(examId, user.id) : undefined,
    [exam, user, examId, getResultByCandidate]
  );

  const handleTimeout = useCallback(() => {
    submitExam();
    setIsSubmitted(true);
    setIsTimeout(true);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, [submitExam]);

  const handleSubmit = useCallback(() => {
    submitExam();
    setIsSubmitted(true);
    setIsTimeout(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }, [submitExam]);

  const { formattedTime, timeLeft } = useTimer(
    isExamStarted ? (exam?.duration || 60) : 99999,
    handleTimeout
  );

  const { requestFullscreen } = useBehaviorTracking({
    onTabSwitch: incrementTabSwitch,
    onFullscreenExit: incrementFullscreenExit,
    enabled: isExamStarted && !isSubmitted,
  });

  // Auto-start exam on mount
  useEffect(() => {
    if (!exam || !user || isExamStarted) return;
    startAttempt(examId, user.id);
    setIsExamStarted(true);
    requestFullscreen();
  }, [exam, user, examId, startAttempt, requestFullscreen, isExamStarted]);

  if (!exam) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted">Exam not found</p>
      </div>
    );
  }

  if (alreadySubmitted || isSubmitted) {
    const wasTimeout = isTimeout;
    const candidateName = user?.name || 'Candidate';
    const examTitle = exam?.title || 'this exam';

    if (wasTimeout) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
          <div className="bg-card-bg rounded-2xl shadow-sm border border-border px-12 py-14 max-w-2xl w-full text-center">
            {/* Timeout icon */}
            <div className="relative inline-flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 text-[#4A7FA5]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-danger flex items-center justify-center shadow">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </span>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">Timeout!</h2>
            <p className="text-muted text-base mb-8">
              Dear {candidateName}, Your exam time has been finished. Thank you for participating.
            </p>
            <button
              onClick={() => router.push('/candidate/dashboard')}
              className="px-8 py-2.5 border border-gray-300 rounded-lg font-semibold text-sm text-foreground hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <div className="bg-card-bg rounded-2xl shadow-sm border border-border px-12 py-14 max-w-2xl w-full text-center">
          {/* Test Completed icon */}
          <div className="relative inline-flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-20 h-20" viewBox="0 0 80 80" fill="none">
              <path d="M40 6L47.5 14.5L58.5 12L62 23L73 26.5L70.5 37.5L79 45L70.5 52.5L73 63.5L62 67L58.5 78L47.5 75.5L40 84L32.5 75.5L21.5 78L18 67L7 63.5L9.5 52.5L1 45L9.5 37.5L7 26.5L18 23L21.5 12L32.5 14.5L40 6Z" fill="#3B82F6" />
              <path d="M28 41l8 8 16-18" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-3">Test Completed</h2>
          <p className="text-muted text-base mb-8">
            Congratulations! {candidateName}, You have completed your MCQ Exam for {examTitle}. Thank you for participating.
          </p>
          <button
            onClick={() => router.push('/candidate/dashboard')}
            className="px-8 py-2.5 border border-gray-300 rounded-lg font-semibold text-sm text-foreground hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // Show loading spinner while exam initialises
  if (!isExamStarted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary"></div>
      </div>
    );
  }

  const currentQuestion: Question | undefined = allQuestions[currentQuestionIndex];
  const currentAnswers = currentAttempt?.answers[currentQuestion?.id || ''] || [];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Exam Header */}
      <div className="bg-header-bg text-white px-6 py-3 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">
            <span className="text-primary">AKiJ</span> iBOS
          </span>
          <span className="text-sm text-gray-300">|</span>
          <span className="text-sm text-gray-300">Akij Resources</span>
        </div>
        <div className="flex items-center gap-6">
          <div className={`text-sm font-mono font-bold ${timeLeft < 300 ? 'text-danger animate-pulse' : ''}`}>
            {formattedTime}
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setShowSubmitConfirm(true)}
          >
            Submit Exam
          </Button>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Question Navigation Sidebar */}
        <div className="w-64 bg-card-bg border-r border-border p-4 overflow-y-auto hidden md:block">
          <h3 className="text-sm font-semibold mb-3">Questions</h3>
          <div className="grid grid-cols-5 gap-2">
            {allQuestions.map((q, idx) => {
              const isAnswered = (currentAttempt?.answers[q.id]?.length ?? 0) > 0;
              const isCurrent = idx === currentQuestionIndex;
              return (
                <button
                  key={q.id}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-9 h-9 rounded-lg text-xs font-medium flex items-center justify-center cursor-pointer transition-colors ${
                    isCurrent
                      ? 'bg-primary text-white'
                      : isAnswered
                      ? 'bg-success text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 space-y-2 text-xs text-muted">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-success"></div>
              <span>Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-gray-100"></div>
              <span>Not Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-primary"></div>
              <span>Current</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border text-xs text-muted">
            <p>Tab Switches: <span className="font-medium text-danger">{currentAttempt?.tabSwitchCount || 0}</span></p>
            <p>Fullscreen Exits: <span className="font-medium text-danger">{currentAttempt?.fullscreenExitCount || 0}</span></p>
          </div>
        </div>

        {/* Question Content */}
        <div className="flex-1 p-6 max-w-4xl">
          {currentQuestion ? (
            <div>
              <div className="mb-6">
                <span className="text-sm text-muted">
                  Question {currentQuestionIndex + 1} of {allQuestions.length}
                </span>
                <h2 className="text-lg font-semibold mt-2">{currentQuestion.title}</h2>
              </div>

              <div className="space-y-3">
                {currentQuestion.type === 'text' ? (
                  <textarea
                    className="w-full p-4 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary min-h-[200px] resize-y"
                    placeholder="Type your answer here..."
                    value={currentAnswers[0] || ''}
                    onChange={(e) =>
                      updateAnswer(currentQuestion.id, [e.target.value])
                    }
                  />
                ) : (
                  currentQuestion.options.map((option) => {
                    const isSelected = currentAnswers.includes(option.id);
                    return (
                      <label
                        key={option.id}
                        className={`flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-gray-300'
                        }`}
                      >
                        <input
                          type={currentQuestion.type === 'radio' ? 'radio' : 'checkbox'}
                          name={`question-${currentQuestion.id}`}
                          checked={isSelected}
                          onChange={() => {
                            if (currentQuestion.type === 'radio') {
                              updateAnswer(currentQuestion.id, [option.id]);
                            } else {
                              const newAnswers = isSelected
                                ? currentAnswers.filter((a) => a !== option.id)
                                : [...currentAnswers, option.id];
                              updateAnswer(currentQuestion.id, newAnswers);
                            }
                          }}
                          className="w-4 h-4 accent-primary"
                        />
                        <span className="text-sm">{option.text}</span>
                      </label>
                    );
                  })
                )}
              </div>

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="secondary"
                  onClick={() => setCurrentQuestionIndex(Math.max(0, currentQuestionIndex - 1))}
                  disabled={currentQuestionIndex === 0}
                >
                  Previous
                </Button>
                {currentQuestionIndex < allQuestions.length - 1 ? (
                  <Button
                    onClick={() =>
                      setCurrentQuestionIndex(
                        Math.min(allQuestions.length - 1, currentQuestionIndex + 1)
                      )
                    }
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    variant="primary"
                    onClick={() => setShowSubmitConfirm(true)}
                  >
                    Finish & Submit
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <p className="text-muted">No questions available</p>
          )}
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-sm mx-4">
            <h3 className="text-lg font-semibold mb-2">Submit Exam?</h3>
            <p className="text-sm text-muted mb-2">Are you sure you want to submit this exam?</p>
            <p className="text-xs text-muted mb-4">
              Answered: {Object.keys(currentAttempt?.answers || {}).length} / {allQuestions.length}
            </p>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={() => setShowSubmitConfirm(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSubmit}>
                Submit
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ExamPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <AuthGuard role="candidate">
      <ExamContent examId={id} />
    </AuthGuard>
  );
}
