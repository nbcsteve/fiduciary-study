# Quickstart Validation

## Prerequisites

- Node.js current LTS
- A package manager supported by the chosen React project setup
- A modern desktop browser
- Playwright browser binaries for end-to-end testing

## Implementation validation flow

1. Start the application in local development mode.
2. Confirm that the bundled JSON contains 500 unique, schema-valid questions.
3. Open the session setup screen.
4. Confirm that the learner can choose all questions or missed questions.
5. Confirm that the learner can choose a valid session length.
6. Start the session and verify that each question shows its topic, prompt, and choices.
7. Submit a correct answer and confirm the correct feedback and explanation.
8. Submit an incorrect answer and confirm the missed-answer history is retained.
9. Refresh the browser during an active session and confirm that progress is restored.
10. Disable browser persistence and confirm that the app provides a visible warning while
   allowing the bundled question flow to continue.
11. Run responsive browser checks at standard iPhone and desktop viewports.

## Automated validation

- Run component and state tests for question validation, answer submission, session selection,
  persistence recovery, and reduced-motion behavior.
- Run browser tests for setup, answering, feedback, refresh, malformed storage, iPhone layout,
  desktop layout, and keyboard navigation.
- Run the static production build and serve the output through a local static server before
  deployment validation.

## Success evidence

- Valid bundled questions appear and malformed questions are excluded.
- Random all-question and missed-question sessions produce eligible questions.
- Saved progress survives refresh.
- Persistence failure remains recoverable.
- iPhone and desktop flows have no loss of primary controls or horizontal scrolling.
