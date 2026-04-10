'use client';

import Link from 'next/link';
import { useExamStore, useAuthStore } from '@/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthGuard from '@/components/AuthGuard';
import Button from '@/components/ui/Button';

function ExamCard({ exam }: { exam: import('@/types').Exam }) {
  const totalQuestions = exam.questionSets.reduce(
    (acc, qs) => acc + qs.questions.length,
    0
  );

  return (
    <div className="bg-card-bg rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow">
      <h3 className="font-semibold text-lg mb-4 text-foreground">{exam.title}</h3>
      <div className="space-y-2 text-sm text-muted mb-4">
        <div className="flex justify-between">
          <span>Candidates</span>
          <span className="font-medium text-foreground">{exam.totalCandidates}</span>
        </div>
        <div className="flex justify-between">
          <span>Question Sets</span>
          <span className="font-medium text-foreground">{exam.questionSets.length}</span>
        </div>
        <div className="flex justify-between">
          <span>Total Questions</span>
          <span className="font-medium text-foreground">{totalQuestions}</span>
        </div>
        <div className="flex justify-between">
          <span>Exam Slots</span>
          <span className="font-medium text-foreground">{exam.totalSlots}</span>
        </div>
        <div className="flex justify-between">
          <span>Duration</span>
          <span className="font-medium text-foreground">{exam.duration} min</span>
        </div>
      </div>
      <Link href={`/employer/tests/${exam.id}/candidates`}>
        <Button variant="outline" size="sm" className="w-full">
          View Candidates
        </Button>
      </Link>
    </div>
  );
}

function DashboardContent() {
  const { exams } = useExamStore();
  const { user } = useAuthStore();

  const employerExams = exams.filter((e) => e.createdBy === user?.id);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-2xl font-bold">Online Tests</h1>
            <div className="flex items-center gap-4">
              <input
                type="text"
                placeholder="Search..."
                className="px-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Link href="/employer/create-test">
                <Button>+ Create Online Test</Button>
              </Link>
            </div>
          </div>

          {employerExams.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📝</div>
              <h2 className="text-xl font-semibold mb-2">No Online Test Created</h2>
              <p className="text-muted mb-6">
                You have not created any test yet.{' '}
                <Link href="/employer/create-test" className="text-primary hover:underline">
                  Create Online Test
                </Link>{' '}
                to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {employerExams.map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function EmployerDashboard() {
  return (
    <AuthGuard role="employer">
      <DashboardContent />
    </AuthGuard>
  );
}
