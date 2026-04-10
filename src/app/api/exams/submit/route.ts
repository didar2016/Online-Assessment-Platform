import { NextResponse } from 'next/server';

const submissions: Record<string, unknown>[] = [];

export async function POST(request: Request) {
  const body = await request.json();
  const submission = {
    ...body,
    submittedAt: new Date().toISOString(),
  };
  submissions.push(submission);
  return NextResponse.json({ submission }, { status: 201 });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const examId = searchParams.get('examId');

  if (examId) {
    const filtered = submissions.filter(
      (s: Record<string, unknown>) => s.examId === examId
    );
    return NextResponse.json({ submissions: filtered });
  }

  return NextResponse.json({ submissions });
}
