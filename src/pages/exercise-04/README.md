# Exercise 03 — Mad Lib
This exercise builds a mad lib story by asking for inputs and returning a short story.

## Goal
Ask the user for several story inputs and reveal a single output statement with the story.

## Implementation
- The page uses `useState` to store the input values in a single object.
- A single `handleChange` updates each field by name.
- On submit, the finalized values are saved to submitted state and rendered as a story.

## Route
`/exercise/04`

## Notes
The current implementation is in `src/pages/exercise-04/index.tsx`.
