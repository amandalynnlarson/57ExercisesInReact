# Exercise 05 — Simple Math
This exercise builds a simple math program.

## Goal
Ask the user for two number inputs and returns simple math problems and answers.

## Implementation
- The page uses `useState` to store the input values.
- On submit, the values are saved to submitted state and the calculations are made and displayed.
    - Division by zero returns `'undefined'` rather than `Infinity`.

## Route
`/exercise/05`

## Notes
The current implementation is in `src/pages/exercise-05/index.tsx`.
