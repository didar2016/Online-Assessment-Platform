'use client';

import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

interface AuthGuardProps {
  children: React.ReactNode;
  role: 'employer' | 'candidate';
}

export default function AuthGuard({ children, role }: AuthGuardProps) {
  const { user } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.push(role === 'employer' ? '/employer/login' : '/candidate/login');
    } else if (user.role !== role) {
      router.push('/');
    }
  }, [user, role, router]);

  if (!user || user.role !== role) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return <>{children}</>;
}
