# Toy Rec App

A tiny stand-in for a parks-and-rec registration site, used to test Umpire. Plain Node, no dependencies.

## Commands
- Test: `npm test` (Node's built-in test runner, files in `test/`)
- Lint: `npm run lint`

## Layout
- `src/pricing.js`: pass prices
- `src/forms.js`: registration form definitions
- `src/utilization.js`: facility utilization numbers

## Conventions
- Every change needs a test next to the existing ones in `test/`.
- Two-space indent, double quotes, no `console.log`.
- Don't change the prices without a ticket that says so.
