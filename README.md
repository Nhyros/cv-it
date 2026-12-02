---
updated_at: 2026-12-02T07:46:17.233Z
---

# CVit

CVit is a web-based CV builder that guides you through entering your personal information, career history, education, skills, and languages.

## Features

- Guided, multi-step CV form

## Tech stack

- React 19 and TypeScript
- Vite
- Tailwind CSS
- React Hook Form and Zod
- React Router
- Framer Motion

Open the local URL printed by Vite in your browser.

## Using CVit

1. Select **Start Now** on the home page.
2. Fill in the personal information, career, and skills/languages steps.
3. Use the validation messages to correct any incomplete or invalid fields.
4. Select **Save** on the last step. The submitted data is currently logged to the browser console.

Use the toggle in the header to switch between light and dark themes.

## Project structure

```text
src/
  components/
    schema/       CV form steps and fields
  data/           Form field definitions and guidance
  lib/            Hooks and utility functions
  App.tsx         App routes and shared layout
  types.ts        CV form schema and TypeScript types
public/
  images/         Static images used by the app
```
