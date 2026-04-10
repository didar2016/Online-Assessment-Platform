import { NextResponse } from 'next/server';
import { mockUsers } from '@/data/mock-data';

export async function POST(request: Request) {
  const body = await request.json();
  const { email, password } = body;

  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email and password are required' },
      { status: 400 }
    );
  }

  const user = mockUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    return NextResponse.json(
      { error: 'Invalid credentials' },
      { status: 401 }
    );
  }

  const { password: _, ...safeUser } = user;
  return NextResponse.json({ user: safeUser, token: `mock-token-${user.id}` });
}
