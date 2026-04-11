# Online Assessment Platform

A full-featured Online Assessment Platform built with **Next.js 16**, **Tailwind CSS 4**, and **Zustand** featuring both Employer and Candidate panels.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **State Management:** Zustand (with persist middleware)
- **Forms:** Controlled components with custom validation
- **API:** Next.js API Routes (mock backend)

## Features

### Employer Panel
- **Login** — Mock authentication with email/password
- **Dashboard** — View all created exams as cards (exam name, candidates, question sets, slots)
- **Create Online Test** — Multi-step form:
  - Step 1: Basic Info (title, candidates, slots, question type, start/end time, duration, negative marking)
  - Step 2: Question Sets (add/edit/delete question sets and questions via modal)
- **View Candidates** — See candidate submission status, tab switch counts, and submission timestamps

### Candidate Panel
- **Login** — Mock authentication with email/password
- **Dashboard** — View available exams as cards (duration, questions, negative marking, start button)
- **Exam Screen** — Full exam-taking experience:
  - Question navigation sidebar
  - Timer countdown with auto-submit on timeout
  - Radio, Checkbox, and Text question types
  - Manual submit with confirmation dialog
  - **Behavioral tracking:** tab switch detection and fullscreen exit tracking

### Backend (Bonus)
- `POST /api/auth/login` — Authentication endpoint
- `GET/POST /api/exams` — List and create exams
- `GET/POST /api/exams/submit` — Submit and retrieve exam results

## Setup Instructions

```bash
# Clone the repository
git clone <repo-url>
cd online-assessment

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| Employer | employer@test.com | password123 |
| Candidate | candidate@test.com | password123 |

## Project Structure

```
src/
├── app/
│   ├── api/                    # API routes (mock backend)
│   │   ├── auth/login/
│   │   ├── exams/
│   │   └── exams/submit/
│   ├── candidate/
│   │   ├── dashboard/          # Candidate exam list
│   │   ├── exam/[id]/          # Exam-taking screen
│   │   └── login/              # Candidate login
│   ├── employer/
│   │   ├── create-test/        # Multi-step test creation
│   │   ├── dashboard/          # Employer exam list
│   │   ├── login/              # Employer login
│   │   └── tests/[id]/candidates/  # View candidates
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                # Home/landing page
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── Select.tsx
│   ├── AuthGuard.tsx           # Role-based route protection
│   ├── Footer.tsx
│   └── Header.tsx
├── data/
│   └── mock-data.ts            # Mock data for exams, users, questions
├── hooks/
│   ├── useBehaviorTracking.ts  # Tab switch & fullscreen detection
│   └── useTimer.ts             # Countdown timer hook
├── store/
│   └── index.ts                # Zustand stores (auth, exam, attempt)
└── types/
    └── index.ts                # TypeScript type definitions
```

## Code Quality & Best Practices

- **Clean Code:** Consistent naming, modular file structure, TypeScript throughout
- **Custom Hooks:** `useTimer` for countdown logic, `useBehaviorTracking` for tab/fullscreen detection
- **Reusable Components:** `Button`, `Input`, `Select`, `Modal`, `AuthGuard` used across both panels
- **DRY Principles:** Shared store logic, mock data, and UI components
- **Re-render Optimization:** `useCallback`, `useMemo`, `forwardRef` where appropriate

---

## Additional Questions

### MCP Integration

I have experience working with MCP (Model Context Protocol). For this project, MCP could be integrated in the following ways:

- **Figma MCP:** Use the Figma MCP server to pull design tokens, component specs, and layouts directly into the development workflow — ensuring pixel-perfect implementation of the UI designs without manual back-and-forth.
- **Supabase MCP:** Replace the mock API with a Supabase MCP server for real-time database operations — managing exams, users, and submissions with proper authentication and row-level security.
- **Browser/DevTools MCP:** Use a browser automation MCP for end-to-end testing of the exam-taking flow, including verifying tab switch detection and fullscreen behavior works correctly.

### AI Tools for Development

I recommend and actively use these AI tools:

- **GitHub Copilot:** For inline code completion and chat-based assistance directly in VS Code. Excellent for generating boilerplate, writing types, and scaffolding components.
- **Claude:** For complex architectural decisions, debugging intricate state management issues, and generating comprehensive test suites.
- **ChatGPT:** For brainstorming approaches, writing documentation, and getting quick answers to framework-specific questions.

These tools significantly accelerate development by reducing time spent on boilerplate code, catching errors early, and providing well-structured solutions.

### Offline Mode

To handle offline mode during an exam:

1. **Service Worker:** Register a service worker to cache the exam page, questions, and static assets when the exam starts.
2. **IndexedDB/localStorage:** Store all answers locally as the candidate progresses through the exam. The Zustand persist middleware already saves state to localStorage.
3. **Online/Offline Detection:** Listen to `navigator.onLine` and the `online`/`offline` events to detect connectivity changes.
4. **Background Sync:** When connectivity is restored, use the Background Sync API to automatically submit the cached answers to the server.
5. **Optimistic UI:** Show a subtle banner indicating offline status, but allow the candidate to continue answering questions. The timer continues running locally.
6. **Conflict Resolution:** On reconnection, compare the local submission timestamp with the server to handle any edge cases where the exam window has expired.

This approach ensures the candidate's progress is never lost and the exam experience remains uninterrupted.

---

## Live Demo

> [text](https://questionpro-iota.vercel.app/)

## Video Recording

> [text](https://drive.google.com/drive/folders/1wHKjsmElxcHNjueIIVs1qBWkUvCwcxDN?usp=sharing)
