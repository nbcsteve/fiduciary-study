# Implementation Plan: Fiduciary Study App

**Branch**: `001-fiduciary-study-app` | **Date**: 2026-12-30 | **Spec**: [spec.md](./spec.md)

## Summary

Build a client-only React single-page study experience with React MUI components. Questions are
loaded and validated from bundled JSON. Learners can choose an all-question or missed-question
random session and the session length. IndexedDB stores answer history, progress, preferences,
and active session state; localStorage is limited to small compatibility settings if needed.
The app uses static-host-safe routing, a responsive MUI theme, and cat-themed feedback that
preserves accessibility and reduced-motion behavior. Cat mascot artwork is inspired by a brown
tabby with green eyes and a snowshoe Siamese cat with blue-green eyes, using original stylized
characters rather than traced or exact photo reproductions.

## Technical Context

**Language/Version**: JavaScript/TypeScript with a supported current LTS toolchain

**Primary Dependencies**: React, React MUI, Vite, IndexedDB client wrapper, Vitest, React
Testing Library, and Playwright

**Storage**: IndexedDB for structured learner state; localStorage only for small preferences
if IndexedDB is unavailable

**Testing**: Unit/component tests with Vitest and React Testing Library; browser-level tests
with Playwright for iPhone and desktop flows

**Target Platform**: Modern desktop and mobile browsers, including standard iPhone viewports,
served as static files

**Project Type**: React single-page web application

**Performance Goals**: Core study interactions complete within 100 ms of a user action under
normal browser conditions; first usable question appears within 2 seconds on a typical
broadband connection

**Constraints**: Static-host compatible, client-only core features, no account required,
recoverable browser storage, keyboard and reduced-motion support, no horizontal iPhone
scrolling

**Scale/Scope**: Initial local question pool of 500 unique, schema-valid items drawn from
California Fiduciary Exam material; a responsive single study flow, progress history, session
setup, and feedback views

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Research Gates

- Pass: The feature is a static React SPA and core study behavior requires no server.
- Pass: IndexedDB is preferred for substantial persistent state, with safe fallback behavior.
- Pass: React MUI provides a consistent, accessible component foundation.
- Pass: The plan includes testable question, persistence, accessibility, and iPhone flows.
- Pass: The design remains within a simple client application architecture.
- Pass: Exam content accuracy is represented through JSON validation and review-oriented
  fallback behavior.

### Post-Design Gates

- Pass: Research resolves the technical choices without server or account dependencies.
- Pass: The data model separates questions, sessions, answers, progress, and preferences.
- Pass: The JSON and browser-persistence contracts preserve validation and recovery rules.
- Pass: The quickstart validates end-to-end behavior across iPhone and desktop viewports.

## Project Structure

### Documentation (this feature)

```text
specs/001-fiduciary-study-app/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
└── checklists/
```

### Source Code (repository root)

```text
frontend/
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── features/
│   ├── hooks/
│   ├── persistence/
│   └── theme/
└── tests/
public/
└── data/
    └── questions.json
```

**Structure Decision**: Use a single-project React SPA with feature-oriented source folders.
Static question data is public local content, and browser persistence is isolated behind a
small adapter. No backend, API, or separate mobile application is required.

## Complexity Tracking

No constitution violations require justified complexity exceptions.
