# Browser Persistence Contract

## Storage responsibility

- IndexedDB stores structured sessions, answer records, learner progress, and preferences.
- Small presentation preferences MAY use localStorage when IndexedDB storage is unavailable.
- Core question content is read only from the bundled JSON asset.

## Recovery

- Missing stores or records are treated as first-use state.
- Malformed records MUST not block the question workflow.
- Corrupt progress MUST be isolated and reported as a recoverable warning.
- If writes fail, the current session MUST remain usable in memory and the user MUST receive a
  visible persistence warning.

## Session lifecycle

- Starting a session creates an active session with a learner-selected mode and length.
- Submitting an answer creates exactly one answer record for that session and question.
- Refreshing an active session restores the current unanswered question and saved answers.
- Completing the final answer marks the session complete.
