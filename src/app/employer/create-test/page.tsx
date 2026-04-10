'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useExamStore, useAuthStore } from '@/store';
import { QuestionType, QuestionSet, Question, Option } from '@/types';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AuthGuard from '@/components/AuthGuard';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Link from 'next/link';

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center gap-0 mb-0">
      {/* Step 1 */}
      <div className="flex items-center gap-2">
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
            currentStep >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
          }`}
        >
          {currentStep >= 1 ? '✓' : '1'}
        </div>
        <span className={`text-sm ${currentStep >= 1 ? 'text-foreground font-medium' : 'text-muted'}`}>
          Basic Info
        </span>
      </div>
      {/* Connector line */}
      <div className={`w-20 h-0.5 mx-3 ${currentStep >= 2 ? 'bg-primary' : 'bg-gray-300'}`} />
      {/* Step 2 */}
      <div className="flex items-center gap-2">
        <div
          className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
            currentStep >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
          }`}
        >
          {currentStep >= 2 ? '✓' : '2'}
        </div>
        <span className={`text-sm ${currentStep >= 2 ? 'text-foreground font-medium' : 'text-muted'}`}>
          Questions Sets
        </span>
      </div>
    </div>
  );
}

interface BasicInfoData {
  title: string;
  totalCandidates: number;
  totalSlots: number;
  questionType: QuestionType;
  startTime: string;
  endTime: string;
  duration: number;
  negativeMarking: boolean;
}

function Step1BasicInfo({
  data,
  onChange,
  errors,
}: {
  data: BasicInfoData;
  onChange: (data: BasicInfoData) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-4">
      <Input
        label="Title"
        placeholder="Enter exam title"
        value={data.title}
        onChange={(e) => onChange({ ...data, title: e.target.value })}
        error={errors.title}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Total Candidates"
          type="number"
          placeholder="e.g. 100"
          value={data.totalCandidates || ''}
          onChange={(e) =>
            onChange({ ...data, totalCandidates: parseInt(e.target.value) || 0 })
          }
          error={errors.totalCandidates}
        />
        <Input
          label="Total Slots"
          type="number"
          placeholder="e.g. 3"
          value={data.totalSlots || ''}
          onChange={(e) =>
            onChange({ ...data, totalSlots: parseInt(e.target.value) || 0 })
          }
          error={errors.totalSlots}
        />
      </div>
      <Select
        label="Question Type"
        value={data.questionType}
        onChange={(e) =>
          onChange({ ...data, questionType: e.target.value as QuestionType })
        }
        options={[
          { value: 'radio', label: 'Radio (Single Choice)' },
          { value: 'checkbox', label: 'Checkbox (Multiple Choice)' },
          { value: 'text', label: 'Text (Written)' },
        ]}
        error={errors.questionType}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Start Time"
          type="datetime-local"
          value={data.startTime}
          onChange={(e) => onChange({ ...data, startTime: e.target.value })}
          error={errors.startTime}
        />
        <Input
          label="End Time"
          type="datetime-local"
          value={data.endTime}
          onChange={(e) => onChange({ ...data, endTime: e.target.value })}
          error={errors.endTime}
        />
      </div>
      <Input
        label="Duration (minutes)"
        type="number"
        placeholder="e.g. 60"
        value={data.duration || ''}
        onChange={(e) =>
          onChange({ ...data, duration: parseInt(e.target.value) || 0 })
        }
        error={errors.duration}
      />
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="negativeMarking"
          checked={data.negativeMarking}
          onChange={(e) => onChange({ ...data, negativeMarking: e.target.checked })}
          className="w-4 h-4 accent-primary"
        />
        <label htmlFor="negativeMarking" className="text-sm text-gray-700">
          Enable Negative Marking
        </label>
      </div>
    </div>
  );
}

/* ─── Toolbar (decorative, matching Figma) ─── */
function RichTextToolbar() {
  return (
    <div className="flex items-center gap-1 px-3 py-2 border-b border-gray-200 bg-gray-50 rounded-t-lg text-gray-500 text-sm select-none">
      <button type="button" className="p-1 hover:text-gray-700 cursor-pointer" title="Undo">↩</button>
      <button type="button" className="p-1 hover:text-gray-700 cursor-pointer" title="Redo">↪</button>
      <span className="mx-1 w-px h-4 bg-gray-300" />
      <button type="button" className="p-1 hover:text-gray-700 text-xs cursor-pointer">Normal text ▾</button>
      <span className="mx-1 w-px h-4 bg-gray-300" />
      <button type="button" className="p-1 hover:text-gray-700 text-xs cursor-pointer">☰ ▾</button>
      <span className="mx-1 w-px h-4 bg-gray-300" />
      <button type="button" className="p-1 hover:text-gray-700 font-bold cursor-pointer">B</button>
      <button type="button" className="p-1 hover:text-gray-700 italic cursor-pointer">I</button>
    </div>
  );
}

/* ─── Question Modal (Figma style) ─── */
function QuestionModal({
  isOpen,
  onClose,
  onSave,
  onSaveAndAddMore,
  question,
  questionNumber,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSave: (question: Question) => void;
  onSaveAndAddMore: (question: Question) => void;
  question?: Question | null;
  questionNumber: number;
}) {
  const [title, setTitle] = useState(question?.title || '');
  const [type, setType] = useState<QuestionType>(question?.type || 'radio');
  const [score, setScore] = useState(question?.score ?? 1);
  const [options, setOptions] = useState<Option[]>(
    question?.options?.length
      ? question.options
      : [
          { id: `opt-${Date.now()}-1`, text: '' },
          { id: `opt-${Date.now()}-2`, text: '' },
          { id: `opt-${Date.now()}-3`, text: '' },
        ]
  );
  const [correctAnswers, setCorrectAnswers] = useState<string[]>(
    question?.correctAnswers || []
  );

  // Reset form when question changes
  useEffect(() => {
    setTitle(question?.title || '');
    setType(question?.type || 'radio');
    setScore(question?.score ?? 1);
    setOptions(
      question?.options?.length
        ? question.options
        : [
            { id: `opt-${Date.now()}-1`, text: '' },
            { id: `opt-${Date.now()}-2`, text: '' },
            { id: `opt-${Date.now()}-3`, text: '' },
          ]
    );
    setCorrectAnswers(question?.correctAnswers || []);
  }, [question, isOpen]);

  const addOption = () => {
    setOptions([...options, { id: `opt-${Date.now()}`, text: '' }]);
  };

  const removeOption = (id: string) => {
    if (options.length <= 1) return;
    setOptions(options.filter((o) => o.id !== id));
    setCorrectAnswers(correctAnswers.filter((a) => a !== id));
  };

  const updateOption = (id: string, text: string) => {
    setOptions(options.map((o) => (o.id === id ? { ...o, text } : o)));
  };

  const toggleCorrectAnswer = (id: string) => {
    if (type === 'radio') {
      setCorrectAnswers([id]);
    } else {
      setCorrectAnswers(
        correctAnswers.includes(id)
          ? correctAnswers.filter((a) => a !== id)
          : [...correctAnswers, id]
      );
    }
  };

  const buildQuestion = (): Question => ({
    id: question?.id || `q-${Date.now()}`,
    title,
    type,
    score,
    options: type === 'text' ? [{ id: options[0]?.id || `opt-${Date.now()}`, text: options[0]?.text || '' }] : options,
    correctAnswers: type === 'text' ? [] : correctAnswers,
  });

  const handleSave = () => {
    if (!title.trim()) return;
    onSave(buildQuestion());
  };

  const handleSaveAndAddMore = () => {
    if (!title.trim()) return;
    onSaveAndAddMore(buildQuestion());
  };

  const handleDelete = () => {
    onClose();
  };

  const letterLabel = (index: number) => String.fromCharCode(65 + index);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <span className="w-7 h-7 rounded-full border-2 border-primary text-primary flex items-center justify-center text-xs font-semibold">
              {questionNumber}
            </span>
            <span className="font-semibold text-base">Question {questionNumber}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Score:</span>
              <input
                type="number"
                min={1}
                value={score}
                onChange={(e) => setScore(parseInt(e.target.value) || 1)}
                className="w-14 px-2 py-1 border border-gray-300 rounded-md text-sm text-center focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as QuestionType)}
              className="px-3 py-1.5 border border-gray-300 rounded-md text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="radio">Radio</option>
              <option value="checkbox">Checkbox</option>
              <option value="text">Text</option>
            </select>
            <button
              onClick={handleDelete}
              className="p-1.5 text-gray-400 hover:text-danger transition-colors cursor-pointer"
              title="Delete question"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {/* Question Title with Toolbar */}
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <RichTextToolbar />
            <textarea
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your question here..."
              rows={3}
              className="w-full px-4 py-3 text-sm resize-none focus:outline-none"
            />
          </div>

          {/* Options */}
          {type === 'text' ? (
            /* Text type: single answer area */
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-xs text-muted font-medium">A</span>
              </div>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <RichTextToolbar />
                <textarea
                  value={options[0]?.text || ''}
                  onChange={(e) => {
                    const id = options[0]?.id || `opt-${Date.now()}`;
                    setOptions([{ id, text: e.target.value }]);
                  }}
                  placeholder="Answer area..."
                  rows={3}
                  className="w-full px-4 py-3 text-sm resize-none focus:outline-none"
                />
              </div>
            </div>
          ) : (
            /* Radio / Checkbox options */
            <div className="space-y-4">
              {options.map((opt, idx) => (
                <div key={opt.id}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-xs text-muted font-medium">
                        {letterLabel(idx)}
                      </span>
                      <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                        <input
                          type={type === 'radio' ? 'radio' : 'checkbox'}
                          name={`correct-${question?.id || 'new'}`}
                          checked={correctAnswers.includes(opt.id)}
                          onChange={() => toggleCorrectAnswer(opt.id)}
                          className="w-4 h-4 accent-primary"
                        />
                        Set as correct answer
                      </label>
                    </div>
                    <button
                      onClick={() => removeOption(opt.id)}
                      className="p-1 text-gray-400 hover:text-danger transition-colors cursor-pointer"
                      title="Remove option"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                      </svg>
                    </button>
                  </div>
                  <div className="border border-gray-200 rounded-lg overflow-hidden">
                    <RichTextToolbar />
                    <textarea
                      value={opt.text}
                      onChange={(e) => updateOption(opt.id, e.target.value)}
                      placeholder={`Option ${letterLabel(idx)} text...`}
                      rows={2}
                      className="w-full px-4 py-3 text-sm resize-none focus:outline-none"
                    />
                  </div>
                </div>
              ))}

              <button
                onClick={addOption}
                className="flex items-center gap-1 text-sm text-primary hover:text-primary-dark font-medium cursor-pointer"
              >
                <span className="text-lg leading-none">+</span> Another options
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-center gap-4 px-6 py-4 border-t border-gray-200">
          <button
            onClick={handleSave}
            className="px-10 py-2.5 border-2 border-primary text-primary rounded-lg font-medium text-sm hover:bg-primary/5 transition-colors cursor-pointer"
          >
            Save
          </button>
          <button
            onClick={handleSaveAndAddMore}
            className="px-10 py-2.5 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors cursor-pointer"
          >
            Save &amp; Add More
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─── Question card displayed in the list (Figma style) ─── */
function QuestionCard({
  question,
  index,
  onEdit,
  onRemove,
}: {
  question: Question;
  index: number;
  onEdit: () => void;
  onRemove: () => void;
}) {
  const typeLabel = question.type === 'radio' ? 'MCQ' : question.type === 'checkbox' ? 'Checkbox' : 'Text';
  const letterLabel = (i: number) => String.fromCharCode(65 + i);

  return (
    <div className="py-6 border-b border-gray-200 last:border-b-0">
      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-foreground">Question {index + 1}</h3>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 border border-gray-300 rounded-md text-xs text-muted">{typeLabel}</span>
          <span className="px-3 py-1 border border-gray-300 rounded-md text-xs text-muted">{question.score} pt</span>
        </div>
      </div>

      {/* Question text */}
      <p className="text-sm font-semibold text-foreground mb-4">{question.title}</p>

      {/* Options */}
      {question.type === 'text' ? (
        <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600 leading-relaxed">
          {question.options[0]?.text || <span className="text-muted italic">Text answer area</span>}
        </div>
      ) : (
        <div className="space-y-2">
          {question.options.map((opt, idx) => {
            const isCorrect = question.correctAnswers.includes(opt.id);
            return (
              <div
                key={opt.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm ${
                  isCorrect
                    ? 'bg-gray-200 text-black'
                    : 'bg-white text-foreground'
                }`}
              >
                <span className={`${isCorrect ? 'text-black' : 'text-black'}`}>
                  {letterLabel(idx)}.
                </span>
                <span className="flex-1">{opt.text}</span>
                {isCorrect && (
                  <span className="w-5 h-5 rounded-full bg-success flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between mt-4">
        <button
          onClick={onEdit}
          className="text-sm text-primary hover:text-primary-dark font-medium cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={onRemove}
          className="text-sm text-danger hover:text-red-700 font-medium cursor-pointer"
        >
          Remove From Exam
        </button>
      </div>
    </div>
  );
}

/* ─── Step 2: Question Sets ─── */
function Step2QuestionSets({
  questions,
  onChange,
}: {
  questions: Question[];
  onChange: (questions: Question[]) => void;
}) {
  const [showModal, setShowModal] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const handleAddQuestion = () => {
    setEditingQuestion(null);
    setShowModal(true);
  };

  const handleEditQuestion = useCallback((question: Question) => {
    setEditingQuestion(question);
    setShowModal(true);
  }, []);

  const handleRemoveQuestion = useCallback(
    (questionId: string) => {
      onChange(questions.filter((q) => q.id !== questionId));
    },
    [questions, onChange]
  );

  const handleSaveQuestion = (question: Question) => {
    const exists = questions.find((q) => q.id === question.id);
    if (exists) {
      onChange(questions.map((q) => (q.id === question.id ? question : q)));
    } else {
      onChange([...questions, question]);
    }
    setShowModal(false);
  };

  const handleSaveAndAddMore = (question: Question) => {
    const exists = questions.find((q) => q.id === question.id);
    if (exists) {
      onChange(questions.map((q) => (q.id === question.id ? question : q)));
    } else {
      onChange([...questions, question]);
    }
    // Reset for new question
    setEditingQuestion(null);
    // Keep modal open — it will reset via useEffect
  };

  return (
    <div>
      {/* Questions list */}
      {questions.length === 0 ? (
        <p className="text-sm text-muted py-8 text-center">
          No questions added yet. Click &ldquo;Add Question&rdquo; to get started.
        </p>
      ) : (
        <div className="divide-y divide-gray-200">
          {questions.map((q, idx) => (
            <QuestionCard
              key={q.id}
              question={q}
              index={idx}
              onEdit={() => handleEditQuestion(q)}
              onRemove={() => handleRemoveQuestion(q.id)}
            />
          ))}
        </div>
      )}

      {/* Add Question button */}
      <button
        onClick={handleAddQuestion}
        className="mt-6 w-full py-3 bg-primary text-white rounded-lg font-medium text-sm hover:bg-primary-dark transition-colors cursor-pointer"
      >
        Add Question
      </button>

      {/* Modal */}
      <QuestionModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSave={handleSaveQuestion}
        onSaveAndAddMore={handleSaveAndAddMore}
        question={editingQuestion}
        questionNumber={editingQuestion ? questions.findIndex((q) => q.id === editingQuestion.id) + 1 : questions.length + 1}
      />
    </div>
  );
}

function CreateTestContent() {
  const router = useRouter();
  const { addExam } = useExamStore();
  const { user } = useAuthStore();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [basicInfo, setBasicInfo] = useState<BasicInfoData>({
    title: '',
    totalCandidates: 0,
    totalSlots: 0,
    questionType: 'radio',
    startTime: '',
    endTime: '',
    duration: 0,
    negativeMarking: false,
  });

  const [questions, setQuestions] = useState<Question[]>([]);

  const validateStep1 = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!basicInfo.title.trim()) newErrors.title = 'Title is required';
    if (basicInfo.totalCandidates <= 0) newErrors.totalCandidates = 'Must be greater than 0';
    if (basicInfo.totalSlots <= 0) newErrors.totalSlots = 'Must be greater than 0';
    if (!basicInfo.questionType) newErrors.questionType = 'Select a question type';
    if (!basicInfo.startTime) newErrors.startTime = 'Start time is required';
    if (!basicInfo.endTime) newErrors.endTime = 'End time is required';
    if (basicInfo.duration <= 0) newErrors.duration = 'Must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = () => {
    if (questions.length === 0) {
      alert('Please add at least one question');
      return;
    }

    const questionSet: QuestionSet = {
      id: `qs-${Date.now()}`,
      name: basicInfo.title,
      questions,
    };

    addExam({
      id: `exam-${Date.now()}`,
      title: basicInfo.title,
      totalCandidates: basicInfo.totalCandidates,
      totalSlots: basicInfo.totalSlots,
      questionSets: [questionSet],
      questionType: basicInfo.questionType,
      startTime: basicInfo.startTime,
      endTime: basicInfo.endTime,
      duration: basicInfo.duration,
      negativeMarking: basicInfo.negativeMarking,
      createdBy: user?.id || '',
    });

    router.push('/employer/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Card wrapper */}
          <div className="bg-card-bg rounded-xl shadow-sm border border-border p-6">
            {/* Title */}
            <h1 className="text-xl font-bold mb-5">Manage Online Test</h1>

            {/* Step indicator + Back to Dashboard */}
            <div className="flex items-center justify-between mb-8">
              <StepIndicator currentStep={step} />
              <Link
                href="/employer/dashboard"
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-foreground hover:bg-gray-50 transition-colors"
              >
                Back to Dashboard
              </Link>
            </div>

            {/* Step content */}
            {step === 1 ? (
              <Step1BasicInfo
                data={basicInfo}
                onChange={setBasicInfo}
                errors={errors}
              />
            ) : (
              <Step2QuestionSets
                questions={questions}
                onChange={setQuestions}
              />
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-4 border-t border-border">
              {step > 1 ? (
                <Button variant="secondary" onClick={() => setStep(step - 1)}>
                  Previous
                </Button>
              ) : (
                <div />
              )}
              {step === 1 ? (
                <Button onClick={handleNext}>Next Step</Button>
              ) : (
                <Button onClick={handleSubmit}>Create Test</Button>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default function CreateTestPage() {
  return (
    <AuthGuard role="employer">
      <CreateTestContent />
    </AuthGuard>
  );
}
