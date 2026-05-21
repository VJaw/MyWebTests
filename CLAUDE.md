# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Install dependencies and browsers (first time setup)
npm ci
npx playwright install --with-deps

# Run all tests (headless, all browsers)
npm test

# Run with browser UI visible
npm run test:headed

# Run with Playwright's interactive UI mode
npm run test:ui

# Run a single test file
npx playwright test tests/todo.spec.ts

# Run a single test by name
npx playwright test -g "should add a single todo item"

# Run on a specific browser only
npm run test:chrome
npm run test:firefox
npm run test:safari

# Open the HTML report after a run
npm run test:report
```

## Architecture

This is a **Playwright + TypeScript** end-to-end test suite targeting the public TodoMVC demo app at `https://demo.playwright.dev/todomvc`.

**Page Object Model (POM)** is the core pattern:
- `pages/` — one class per page/component. Each class holds all locators and action methods. Tests never define selectors directly; they go through a page object.
- `tests/` — spec files import page objects and use `test.describe` blocks grouped by feature area.

**Configuration** (`playwright.config.ts`):
- `baseURL` is set to `https://demo.playwright.dev/todomvc` — page objects navigate via relative paths (`/todomvc`).
- Four browser projects: `chromium`, `firefox`, `webkit`, `mobile-chrome` (Pixel 5).
- On CI (`CI=true`): retries enabled (2), 4 workers, GitHub Actions reporter added, `forbidOnly` enforced.
- Failures automatically capture screenshots, videos, and traces (stored in `test-results/`).

**CI** (`.github/workflows/playwright.yml`): runs on push/PR to `main`, uploads the HTML report as an artifact (30-day retention), and uploads `test-results/` artifacts only on failure.
