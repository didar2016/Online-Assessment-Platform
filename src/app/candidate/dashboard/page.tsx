'use client';

import Link from 'next/link';
import { useExamStore, useExamAttemptStore, useAuthStore } from '@/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthGuard from '@/components/AuthGuard';
import Button from '@/components/ui/Button';
import { Exam } from '@/types';

function ExamCard({ exam, hasSubmitted }: { exam: Exam; hasSubmitted: boolean }) {
  const totalQuestions = exam.questionSets.reduce(
    (acc, qs) => acc + qs.questions.length,
    0
  );

  return (
    <div className="bg-card-bg rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg mb-4 text-foreground">{exam.title}</h3>
      <div className="space-y-2 text-sm text-muted mb-4">
        <div className="flex justify-between">
          <span>Duration</span>
          <span className="font-medium text-foreground">{exam.duration} min</span>
        </div>
        <div className="flex justify-between">
          <span>Questions</span>
          <span className="font-medium text-foreground">{totalQuestions}</span>
        </div>
        <div className="flex justify-between">
          <span>Negative Marking</span>
          <span className={`font-medium ${exam.negativeMarking ? 'text-danger' : 'text-success'}`}>
            {exam.negativeMarking ? 'Yes' : 'No'}
          </span>
        </div>
      </div>
      {hasSubmitted ? (
        <Button variant="secondary" className="w-full" disabled>
          Completed
        </Button>
      ) : (
        <Link href={`/candidate/exam/${exam.id}`}>
          <Button className="w-full">Start Exam</Button>
        </Link>
      )}
    </div>
  );
}

function CandidateDashboardContent() {
  const { exams } = useExamStore();
  const { user } = useAuthStore();
  const { results } = useExamAttemptStore();

  const submittedExamIds = results
    .filter((r) => r.candidateId === user?.id)
    .map((r) => r.examId);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">Online Tests</h1>
            <input
              type="text"
              placeholder="Search..."
              className="px-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {exams.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📋</div>
              <h2 className="text-xl font-semibold mb-2">No Exams Available</h2>
              <p className="text-muted">
                There are no exams available for you at this time.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map((exam) => (
                <ExamCard
                  key={exam.id}
                  exam={exam}
                  hasSubmitted={submittedExamIds.includes(exam.id)}
                />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CandidateDashboard() {
  return (
    <AuthGuard role="candidate">
      <CandidateDashboardContent />
    </AuthGuard>
  );
}
