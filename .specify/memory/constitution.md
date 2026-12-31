<!--
Sync Impact Report:
- Version change: 1.0.0 -> 1.0.1
- Modified principles: none (initial constitution)
- Added sections:
  - I. Learning Accuracy and Exam Alignment
  - II. Static, Persistent, User-Owned Delivery
  - III. Accessible, Motivating Cat-Centric Experience
  - IV. Quality Through Verifiable Behavior
  - V. Simplicity and Maintainable Scope
  - Technical Constraints
  - Development Workflow
- Removed sections: none
- Follow-up TODOs:
  - none
-->
# California Fiduciary Study Assistant Constitution

## Core Principles

### I. Learning Accuracy and Exam Alignment

Exam content MUST be accurate, clearly attributed, and organized by exam-relevant domain.
Multiple-choice items MUST provide exactly one correct answer, plausible distractors, and an
explanation that teaches the governing principle rather than only revealing the answer.
Ambiguous or disputed subject-matter content MUST be flagged for review instead of published as
authoritative. These rules are mandatory because study trust depends on correct, explainable
content.

### II. Static, Persistent, User-Owned Delivery

The application MUST be a deployable React single-page application that can be served by a static
host such as GitHub Pages. Persistent learning data MUST be stored locally in browser storage,
with IndexedDB preferred for substantial structured data and localStorage used only for small
settings or compatibility needs. The application MUST NOT require a server for core study,
progress, or personalization features. Browser persistence MUST be implemented consistently,
with recoverable handling for unavailable or malformed stored data.

### III. Accessible, Motivating Cat-Centric Experience

The study experience MUST use clear, colorful, game-inspired presentation while remaining
accessible across screen sizes and input methods. Cat mascots and playful visual elements MUST
reinforce learning, progress, and encouragement without obscuring questions or explanations.
Every interactive learning state MUST have visible text, keyboard operability, an accessible
name, and appropriate contrast. Motion and celebratory effects MUST respect reduced-motion
preferences.

### IV. Quality Through Verifiable Behavior

Behavioral changes MUST be covered by focused automated tests, especially question rendering,
answer validation, explanations, persistence, recovery, and responsive navigation. Tests MUST
exercise observable behavior rather than implementation details. A change MUST NOT knowingly
ship with failing tests or regressions in core exam-study workflows. Accessibility and browser
persistence expectations SHOULD be checked through both automated tests and representative
manual verification.

### V. Simplicity and Maintainable Scope

Implementation MUST favor clear React components, explicit state boundaries, and minimal
dependencies. Features MUST solve current study needs without speculative architecture or
premature abstractions. Shared behavior SHOULD be extracted only when it removes duplicate
rules or creates a stable, testable boundary. User-facing copy, assets, and domain data MUST be
maintainable and separable from presentation logic.

## Technical Constraints

The product MUST remain client-only for core functionality and MUST support static-site hosting
without server-side routing assumptions. Browser data MUST remain on the user's device unless a
future feature explicitly defines a privacy-preserving synchronization mechanism. The
application SHOULD work without network access after initial loading where caching permits, but
it MUST degrade explicitly rather than presenting unavailable features as successful.
Content and product assets MUST not introduce undisclosed tracking or require account credentials
for core learning.

## Development Workflow

Changes MUST begin from a written specification and implementation plan for substantive features.
Implementation plans MUST identify affected components, persisted state, test scope, accessibility
requirements, and static-hosting compatibility. Reviewers MUST verify constitution compliance
before approval. Complex work MUST include a rationale for retained complexity, and unresolved
specification decisions MUST be documented before implementation proceeds.

## Governance

This constitution supersedes conflicting project conventions. Amendments require a documented
proposal, a migration or compatibility assessment, and repository approval. Versioning MUST use
semantic versioning: MAJOR for incompatible governance or principle removals or redefinitions,
MINOR for new principles or materially expanded requirements, and PATCH for clarifications or
non-semantic refinements.

Compliance reviews MUST cover this document's principles, relevant automated tests, accessibility,
local persistence behavior, and static hosting constraints before substantive releases. The
constitution MUST be updated when requirements intentionally change; only the corresponding
ratification and amendment dates should remain inaccurate because they require known project
history.

**Version**: 1.0.1 | **Ratified**: 2026-12-30 | **Last Amended**: 2026-12-30
