import { NextResponse } from 'next/server';
import { mockExams } from '@/data/mock-data';

const exams = [...mockExams];

export async function GET() {
  return NextResponse.json({ exams });
}

export async function POST(request: Request) {
  const body = await request.json();
  const newExam = { ...body, id: `exam-${Date.now()}` };
  exams.push(newExam);
  return NextResponse.json({ exam: newExam }, { status: 201 });
}
