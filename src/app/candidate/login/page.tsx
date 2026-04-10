'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

export default function CandidateLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuthStore();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = login(email, password);
    if (result.success && result.role === 'candidate') {
      router.push('/candidate/dashboard');
    } else if (result.success && result.role !== 'candidate') {
      setError('This account is not a candidate account');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header showNav={false} />
      <main className="flex-1 flex items-center justify-center bg-background px-4">
        <div className="w-full max-w-md">
          <div className="bg-card-bg rounded-xl shadow-sm border border-border p-8">
            <h1 className="text-2xl font-semibold text-center mb-2">Sign In</h1>
            <p className="text-muted text-sm text-center mb-6">Akij Resources - Candidate</p>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                placeholder="candidate@test.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <Input
                label="Password"
                type="password"
                placeholder="password123"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Button type="submit" className="w-full" size="lg">
                Sign In
              </Button>
            </form>

            <p className="mt-4 text-xs text-muted text-center">
              Demo: candidate@test.com / password123
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
