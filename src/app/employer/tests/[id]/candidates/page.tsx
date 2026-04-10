'use client';

import { use } from 'react';
import { useExamStore, useExamAttemptStore } from '@/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthGuard from '@/components/AuthGuard';
import Button from '@/components/ui/Button';
import Link from 'next/link';
import { mockUsers } from '@/data/mock-data';

function CandidatesContent({ examId }: { examId: string }) {
  const { getExamById } = useExamStore();
  const { getResultsByExam } = useExamAttemptStore();
  const exam = getExamById(examId);
  const results = getResultsByExam(examId);

  if (!exam) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted">Exam not found</p>
        </main>
        <Footer />
      </div>
    );
  }

  const candidates = mockUsers.filter((u) => u.role === 'candidate');

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold">{exam.title}</h1>
              <p className="text-muted text-sm mt-1">Candidate Results</p>
            </div>
            <Link href="/employer/dashboard">
              <Button variant="secondary">Back to Dashboard</Button>
            </Link>
          </div>

          <div className="bg-card-bg rounded-xl shadow-sm border border-border overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-border">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Tab Switches</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase">Submitted At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {candidates.map((candidate) => {
                  const result = results.find((r) => r.candidateId === candidate.id);
                  return (
                    <tr key={candidate.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium">{candidate.name}</td>
                      <td className="px-6 py-4 text-sm text-muted">{candidate.email}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                            result
                              ? 'bg-green-100 text-green-700'
                              : 'bg-yellow-100 text-yellow-700'
                          }`}
                        >
                          {result ? 'Submitted' : 'Pending'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">
                        {result ? result.tabSwitchCount : '-'}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted">
                        {result
                          ? new Date(result.submittedAt).toLocaleString()
                          : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {candidates.length === 0 && (
              <div className="text-center py-12 text-muted">
                No candidates registered for this exam
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CandidatesPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  return (
    <AuthGuard role="employer">
      <CandidatesContent examId={id} />
    </AuthGuard>
  );
}
