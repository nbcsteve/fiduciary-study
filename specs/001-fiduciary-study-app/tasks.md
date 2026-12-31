# Tasks: Fiduciary Study App

**Input**: Design documents from `/specs/001-fiduciary-study-app/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Organization**: Tasks are grouped by user story so each story can be implemented and tested
independently.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it affects different files with no dependency on an
  incomplete task.
- **[Story]**: US1, US2, or US3 maps a task to a prioritized user story.
- Every task includes an exact file path.

## Phase 1: Setup (Shared Infrastructure)

- [X] T001 Create the React/Vite/TypeScript application structure in `frontend/` and static
  asset structure in `public/` per `specs/001-fiduciary-study-app/plan.md`
- [X] T002 Install React, React MUI, Vite, IndexedDB, Vitest, React Testing Library, and
  Playwright dependencies in `package.json`
- [X] T003 [P] Configure TypeScript, ESLint, and formatting for `frontend/` in
  `tsconfig.json`, `eslint.config.js`, and `.prettierrc`
- [X] T004 [P] Configure Vitest and React Testing Library for `frontend/tests/` in
  `vitest.config.ts` and `frontend/tests/setup.ts`
- [X] T005 [P] Configure Playwright for iPhone and desktop viewports in
  `playwright.config.ts`
- [X] T006 [P] Configure the static build base path and output in `vite.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Shared question, state, persistence, theme, and testing infrastructure that blocks
all user stories.

- [X] T007 Create shared question and choice types, explicitly satisfying
  `data-model.md` `Question.id/topic/prompt/choices/correctChoiceId/explanation/sourceReference`,
  in `frontend/src/data/types.ts`
- [X] T008 [P] Implement JSON question-set loading and schema validation, including
  `data-model.md` `Question.id/topic/prompt/choices/correctChoiceId/explanation/sourceReference`
  and `contracts/question-set.schema.json`, in `frontend/src/data/questionLoader.ts`
- [X] T009 [P] Implement session, answer, progress, and preference types, satisfying
  `data-model.md` `StudySession.*`, `AnswerRecord.*`, `LearnerProgress.*`, and
  `StudyPreferences.*`, in `frontend/src/persistence/types.ts`
- [X] T010 [P] Implement the IndexedDB adapter with first-use, malformed-record, and failed-write
  recovery behavior from `contracts/storage-contract.md` in
  `frontend/src/persistence/indexedDbAdapter.ts`
- [X] T011 [P] Implement the React MUI theme with light/system presentation, iPhone breakpoints,
  touch sizing, and reduced-motion behavior in `frontend/src/theme/theme.ts`
- [X] T012 [P] Create shared accessible app shell components in
  `frontend/src/components/AppShell.tsx`
- [X] T013 [P] Add contract tests for question JSON loading and storage lifecycle behavior in
  `frontend/tests/contracts/questionSet.test.ts` and
  `frontend/tests/contracts/storageContract.test.ts`
- [X] T014 Create the initial `public/data/questions.json` question-set document using the
  contract in `specs/001-fiduciary-study-app/contracts/question-set.schema.json`
- [X] T015 Implement deterministic question-pool and session-selection utilities for all and
  missed modes using `StudySession.mode/requestedLength/questionIds` constraints from
  `data-model.md` in `frontend/src/features/study/sessionSelection.ts`

**Checkpoint**: Foundation ready; question loading, persistence, MUI, and test infrastructure
are available before user story implementation.

---

## Phase 3: User Story 1 - Answer a Study Question (Priority: P1) MVP

**Goal**: Deliver the core study loop with all-question and missed-question random sessions,
learner-selected length, submission feedback, explanations, and cat guidance.

**Independent Test**: Launch the app, choose a session mode and length, answer a correct item and
a missed item, read explanations, and continue through session completion.

### Tests for User Story 1

- [X] T016 [P] [US1] Add component tests for question rendering and exactly-one-answer selection
  in `frontend/tests/us1/QuestionCard.test.tsx`
- [X] T017 [P] [US1] Add tests for all-question and missed-question random session selection,
  including learner-selected length, in `frontend/tests/us1/sessionSelection.test.ts`
- [X] T018 [P] [US1] Add tests for correct/incorrect feedback and explanation behavior in
  `frontend/tests/us1/AnswerFeedback.test.tsx`
- [X] T019 [P] [US1] Add browser tests for setup, submit, explanation, continue, and completion
  flows in `frontend/tests/e2e/us1-study-session.spec.ts`

### Implementation for User Story 1

- [ ] T020 [P] [US1] Generate and review a 500-item pool of original, schema-valid
  California Fiduciary Exam study questions in `public/data/questions.json`; each item must
  satisfy `data-model.md` `Question.*` and exactly one of the choice objects must match
  `correctChoiceId`
- [X] T021 [P] [US1] Add question-content count and uniqueness validation for the 500-item pool
  in `frontend/src/data/questionPoolValidation.ts`
- [X] T022 [US1] Implement session setup controls for mode and length in
  `frontend/src/features/study/SessionSetup.tsx`
- [X] T023 [US1] Implement `StudySession.status` transitions and current position using
  `data-model.md` `StudySession.id/mode/requestedLength/questionIds/currentIndex/answerIds/status`
  in `frontend/src/features/study/studySessionState.ts`
- [X] T024 [US1] Implement the question view with MUI accessible answer controls in
  `frontend/src/features/study/QuestionCard.tsx`
- [X] T025 [US1] Implement answer submission and derive `AnswerRecord.isCorrect` using
  `data-model.md` `AnswerRecord.id/sessionId/questionId/selectedChoiceId/isCorrect/answeredAt`
  in `frontend/src/features/study/submitAnswer.ts`
- [X] T026 [US1] Implement correct/incorrect feedback and explanation presentation in
  `frontend/src/features/study/AnswerFeedback.tsx`
- [X] T027 [US1] Implement session completion and progress summary in
  `frontend/src/features/study/SessionSummary.tsx`
- [X] T028 [US1] Update learner progress aggregates using
  `data-model.md` `LearnerProgress.questionId/attemptCount/correctCount/missedCount/lastAnsweredAt`
  in `frontend/src/features/study/progress.ts`
- [X] T029 [US1] Add the cat mascot feedback component with concise correct/incorrect reactions
  in `frontend/src/components/CatMascot.tsx`, inspired by the supplied brown tabby and
  snowshoe Siamese cat photos while keeping the artwork original and stylized
- [X] T030 [US1] Integrate the US1 setup, session, feedback, and summary flow in
  `frontend/src/app/App.tsx`

**Checkpoint**: User Story 1 is complete and independently testable as the MVP.

---

## Phase 4: User Story 2 - Return to Saved Progress (Priority: P2)

**Goal**: Preserve active sessions, answer records, aggregate progress, and supported preferences
across browser visits with recoverable storage failures.

**Independent Test**: Answer questions, refresh or reopen the app, restore the active session and
preferences, then verify corrupt or unavailable storage falls back safely.

### Tests for User Story 2

- [X] T031 [P] [US2] Add persistence tests for active-session refresh, answer records, progress,
  and preference restoration in `frontend/tests/us2/persistence.test.ts`
- [X] T032 [P] [US2] Add recovery tests for missing, malformed, and unwritable browser storage in
  `frontend/tests/us2/storageRecovery.test.ts`
- [X] T033 [P] [US2] Add browser tests for refresh restoration and disabled-storage fallback in
  `frontend/tests/e2e/us2-persistence.spec.ts`

### Implementation for User Story 2

- [X] T034 [US2] Persist active sessions and submitted answers according to
  `contracts/storage-contract.md` in `frontend/src/persistence/sessionRepository.ts`
- [X] T035 [US2] Restore active sessions and unanswered questions using
  `data-model.md` `StudySession.answerIds/currentIndex/status` in
  `frontend/src/persistence/restoreSession.ts`
- [X] T036 [US2] Persist and restore `StudyPreferences.defaultSessionLength/themeMode/reducedMotion`
  from `data-model.md` in `frontend/src/persistence/preferencesRepository.ts`
- [X] T037 [US2] Add an in-memory fallback and visible persistence warning for blocked IndexedDB
  writes in `frontend/src/persistence/storageFallback.ts`
- [X] T038 [US2] Connect restored progress and preferences to the app startup and session setup in
  `frontend/src/app/App.tsx`

**Checkpoint**: Progress and preferences restore correctly, and storage failures remain
recoverable.

---

## Phase 5: User Story 3 - Use a Colorful Cat Mascot Experience (Priority: P3)

**Goal**: Deliver a playful, colorful, responsive cat-themed interface that remains accessible
on standard iPhone and desktop viewports.

**Independent Test**: Complete the study flow at iPhone and desktop widths using keyboard-only
interaction and reduced-motion settings.

### Tests for User Story 3

- [X] T039 [P] [US3] Add MUI theme and layout tests for iPhone sizing, contrast, and no horizontal
  scrolling in `frontend/tests/us3/responsiveTheme.test.tsx`
- [X] T040 [P] [US3] Add accessibility tests for keyboard controls, visible focus, labels, and
  live feedback in `frontend/tests/us3/accessibility.test.tsx`
- [X] T041 [P] [US3] Add Playwright tests for iPhone and desktop question, feedback, and navigation
  flows in `frontend/tests/e2e/us3-responsive.spec.ts`

### Implementation for User Story 3

- [X] T042 [P] [US3] Create the responsive session setup layout with MUI breakpoints in
  `frontend/src/features/study/SessionSetup.tsx`
- [X] T043 [P] [US3] Style the question and feedback views for touch-sized controls and iPhone
  widths in `frontend/src/features/study/studyStyles.ts`
- [X] T044 [US3] Add accessible status and live-announcement feedback in
  `frontend/src/components/AccessibleFeedback.tsx`
- [X] T045 [US3] Apply reduced-motion behavior to cat reactions and celebratory transitions in
  `frontend/src/components/CatMascot.tsx`
- [X] T046 [US3] Verify keyboard focus management when feedback appears and when continuing to
  another question in `frontend/src/features/study/StudyFlow.tsx`
- [X] T047 [US3] Integrate the responsive MUI theme and cat visuals without obscuring question
  content in `frontend/src/app/App.tsx`

**Checkpoint**: The complete experience is independently usable on standard iPhone and desktop
viewports with keyboard and reduced-motion support.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T048 [P] Validate the complete 500-question JSON pool for uniqueness, schema compliance,
  and accurate non-duplicative exam coverage in `public/data/questions.json`
- [X] T049 [P] Add a maintainer review report or source-reference index for generated questions
  in `public/data/question-review.md`
- [X] T050 [P] Add static hosting deployment configuration and base-path handling in
  `vite.config.ts` and `.github/workflows/deploy.yml`
- [X] T051 Run all unit and component tests in `frontend/tests/`
- [X] T052 Run all Playwright iPhone and desktop tests in `frontend/tests/e2e/`
- [X] T053 Run the static production build and local static-server validation in `dist/`
- [X] T054 Run the quickstart validation scenarios in
  `specs/001-fiduciary-study-app/quickstart.md`
- [X] T055 Review final implementation against
  `specs/001-fiduciary-study-app/checklists/requirements.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: Starts immediately.
- **Foundational (Phase 2)**: Depends on Setup and blocks every user story.
- **User Story 1 (Phase 3)**: Depends on Foundational and is the MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational; integrates with US1 but remains
  independently testable.
- **User Story 3 (Phase 5)**: Depends on Foundational and can use US1 components.
- **Polish (Phase 6)**: Depends on the desired user stories completing.

### User Story Dependencies

- **US1**: No dependency on US2 or US3.
- **US2**: May persist US1 sessions, but can be tested with a representative local study session.
- **US3**: May style US1/US2 components, but can be tested at MUI shell and responsive flow level.

### Within Each User Story

- Tests should be written first and observed failing before implementation.
- Shared types and validation precede story services.
- Core implementation precedes integration.
- Complete and validate one story before advancing its MVP successor.

---

## Parallel Opportunities

- T003-T006 can run in parallel after the project scaffold exists.
- T007-T013 can run in parallel once the shared project structure exists.
- US1 tests T016-T019 can run in parallel.
- US1 question pool work T020-T021 can run in parallel with initial UI implementation.
- US2 tests T031-T033 and US2 repositories T034-T037 can run in parallel where they affect
  different files.
- US3 tests T039-T041 and US3 visual implementation T042-T043 can run in parallel.

## Parallel Example: User Story 1

```text
T016 QuestionCard tests
T017 Session selection tests
T018 Answer feedback tests
T019 Playwright study-session test
T020 Generate and review 500-question JSON pool
T021 Add question-pool validation
T024 Implement QuestionCard
T029 Implement CatMascot
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Setup and Foundational.
2. Complete US1.
3. Stop and validate the core study loop, 500-question pool, answer feedback, and session
   completion independently.

### Incremental Delivery

1. Deliver Setup and Foundation.
2. Deliver US1 as the MVP.
3. Add US2 for persisted progress.
4. Add US3 for responsive, playful accessibility.
5. Finish cross-cutting static deployment and validation.
