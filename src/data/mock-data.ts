import { Exam, Question, QuestionSet } from '@/types';

export const mockQuestions: Question[] = [
  {
    id: 'q1',
    title: 'Which of the following is a JavaScript framework?',
    type: 'radio',
    options: [
      { id: 'o1', text: 'Django' },
      { id: 'o2', text: 'React' },
      { id: 'o3', text: 'Laravel' },
      { id: 'o4', text: 'Flask' },
    ],
    correctAnswers: ['o2'],
    score: 1,
  },
  {
    id: 'q2',
    title: 'Which of the following are CSS preprocessors?',
    type: 'checkbox',
    options: [
      { id: 'o5', text: 'SASS' },
      { id: 'o6', text: 'LESS' },
      { id: 'o7', text: 'Tailwind' },
      { id: 'o8', text: 'Stylus' },
    ],
    correctAnswers: ['o5', 'o6', 'o8'],
    score: 1,
  },
  {
    id: 'q3',
    title: 'Explain the concept of closures in JavaScript.',
    type: 'text',
    options: [],
    correctAnswers: [],
    score: 5,
  },
  {
    id: 'q4',
    title: 'What does HTML stand for?',
    type: 'radio',
    options: [
      { id: 'o9', text: 'Hyper Text Markup Language' },
      { id: 'o10', text: 'High Tech Modern Language' },
      { id: 'o11', text: 'Hyper Transfer Markup Language' },
      { id: 'o12', text: 'Home Tool Markup Language' },
    ],
    correctAnswers: ['o9'],
    score: 1,
  },
  {
    id: 'q5',
    title: 'Which of the following are valid React hooks?',
    type: 'checkbox',
    options: [
      { id: 'o13', text: 'useState' },
      { id: 'o14', text: 'useEffect' },
      { id: 'o15', text: 'useQuery' },
      { id: 'o16', text: 'useMemo' },
    ],
    correctAnswers: ['o13', 'o14', 'o16'],
    score: 1,
  },
];

export const mockQuestionSets: QuestionSet[] = [
  {
    id: 'qs1',
    name: 'JavaScript Fundamentals',
    questions: [mockQuestions[0], mockQuestions[2]],
  },
  {
    id: 'qs2',
    name: 'CSS & Styling',
    questions: [mockQuestions[1]],
  },
  {
    id: 'qs3',
    name: 'Web Development Basics',
    questions: [mockQuestions[3], mockQuestions[4]],
  },
];

export const mockExams: Exam[] = [
  {
    id: 'exam1',
    title: 'Systematic Test for Management Trainee Officer',
    totalCandidates: 150,
    totalSlots: 3,
    questionSets: [mockQuestionSets[0], mockQuestionSets[1]],
    questionType: 'radio',
    startTime: '2026-04-15T09:00:00',
    endTime: '2026-04-15T12:00:00',
    duration: 60,
    negativeMarking: true,
    createdBy: 'employer1',
  },
  {
    id: 'exam2',
    title: 'Systematic Test for Management Trainee Officer',
    totalCandidates: 200,
    totalSlots: 4,
    questionSets: [mockQuestionSets[2]],
    questionType: 'checkbox',
    startTime: '2026-04-20T10:00:00',
    endTime: '2026-04-20T13:00:00',
    duration: 90,
    negativeMarking: false,
    createdBy: 'employer1',
  },
  {
    id: 'exam3',
    title: 'Systematic Test for Management Trainee Officer',
    totalCandidates: 100,
    totalSlots: 2,
    questionSets: [mockQuestionSets[0], mockQuestionSets[2]],
    questionType: 'radio',
    startTime: '2026-04-25T14:00:00',
    endTime: '2026-04-25T16:00:00',
    duration: 45,
    negativeMarking: true,
    createdBy: 'employer1',
  },
  {
    id: 'exam4',
    title: 'Systematic Test for Management Trainee Officer',
    totalCandidates: 120,
    totalSlots: 3,
    questionSets: [mockQuestionSets[1], mockQuestionSets[2]],
    questionType: 'checkbox',
    startTime: '2026-05-01T09:00:00',
    endTime: '2026-05-01T11:00:00',
    duration: 75,
    negativeMarking: false,
    createdBy: 'employer1',
  },
];

export const mockUsers = [
  { id: 'employer1', email: 'employer@test.com', password: 'password123', name: 'Akij Employer', role: 'employer' as const },
  { id: 'candidate1', email: 'candidate@test.com', password: 'password123', name: 'Didarul Islam', role: 'candidate' as const },
  { id: 'candidate2', email: 'candidate2@test.com', password: 'password123', name: 'Rahim Shikder', role: 'candidate' as const },
];
