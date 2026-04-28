# Exercise 01 — Saying Hello

This exercise builds a simple React form with TypeScript state management.

## Goal
Ask the user for their name and display a personalized greeting.

## Implementation
- The page uses `useState` to store the input value and the submitted name.
- When the form is submitted, the current text value is saved as the greeting name.
- The page renders a friendly message: `Hello {name || "there"}, nice to meet you!`.

## Route
`/exercise/01`

## Notes
The current implementation is in `src/pages/exercise-01/index.tsx`.
