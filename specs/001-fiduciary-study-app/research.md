# Phase 0 Research: Fiduciary Study App

## React SPA and static hosting

- **Decision**: Use Vite to create the React TypeScript SPA and configure base-relative asset
  paths for static hosting.
- **Rationale**: Vite provides a simple static build with fast local development and standard
  browser assets.
- **Alternatives considered**: Create React App is less suitable for a new project; a custom
  bundler adds unnecessary maintenance.

## UI framework

- **Decision**: Use React MUI components and a centralized theme with responsive breakpoints,
  typography, palette, and reduced-motion overrides.
- **Rationale**: MUI supplies consistent accessible controls and responsive layout primitives.
- **Alternatives considered**: Custom CSS component primitives provide less consistency and
  accessibility coverage; another UI library would not match the selected requirement.

## Question storage

- **Decision**: Store the bundled question set in a versioned JSON file and validate it at load.
- **Rationale**: JSON supports maintainable content updates and satisfies the local/static
  deployment requirement.
- **Alternatives considered**: A database would require unnecessary infrastructure; TypeScript
  constants would make content updates less separated from code.
- **Content target**: Generate and bundle 500 unique, schema-valid multiple-choice questions
  drawn from California Fiduciary Exam material. Generated content must be reviewed for
  factual accuracy and must not be presented as authoritative before that review.

## Learner persistence

- **Decision**: Use IndexedDB for answer records, progress, active sessions, and preferences.
  Degrade to an in-memory session with a visible warning if IndexedDB is unavailable.
- **Rationale**: IndexedDB is appropriate for structured persistent browser data and the
  constitution prefers it over localStorage for substantial state.
- **Alternatives considered**: localStorage alone is insufficient for structured history and
  may exceed practical size limits. Server synchronization is outside the current scope.

## Session selection

- **Decision**: Provide two random selection modes: all available questions and previously
  missed questions. Each mode accepts a learner-selected session length, capped by the number
  of eligible questions.
- **Rationale**: This directly implements the clarified study behavior and makes short review
  sessions possible.
- **Alternatives considered**: Topic-only filtering and fixed JSON ordering are too limiting.

## Responsive and accessible behavior

- **Decision**: Use MUI breakpoints, fluid containers, and touch-sized controls; test standard
  iPhone viewport widths and desktop widths.
- **Rationale**: Responsive MUI layout and explicit browser tests cover the required device
  behavior.
- **Alternatives considered**: Device-specific pages would duplicate behavior and add
  maintenance.

## Cat mascot references

- **Decision**: Create two original stylized mascots inspired by the supplied personal photos:
  one brown tabby with green eyes, and one snowshoe Siamese with blue-green eyes.
- **Rationale**: The references provide recognizable real-cat inspiration while allowing an
  accessible, consistent visual style that works in MUI layouts.
- **Constraints**: Do not trace or reproduce the source photos exactly; preserve clear
  silhouettes, expressions, and eye/coat distinctions at small interface sizes.

## Testing approach

- **Decision**: Use Vitest and React Testing Library for question and state behavior, and
  Playwright for iPhone/desktop end-to-end checks.
- **Rationale**: The tools separate fast behavioral tests from representative browser validation.
- **Alternatives considered**: A browser-only suite is slower for unit-level edge cases.
