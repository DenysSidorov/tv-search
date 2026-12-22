# TV Search

A responsive web app for searching TV shows and viewing their details, built with React and
TypeScript on top of the public [TVmaze API](https://www.tvmaze.com/api).

- **Search view** (`/?q=office`): results update as you type, and the query is kept in the URL,
  so a search can be shared as a link.
- **Details view** (`/shows/526`): poster, rating, genres, summary, show info and cast. It loads
  everything by the id in the URL, so a direct link works without visiting the search first.

## Running the app

Requires **Node.js 22.22+** or **24**

```bash
npm ci
npm run dev
```

Then open the URL printed by Vite (http://localhost:5173 by default)

## Tech stack

Vite, React 19, TypeScript, React Router, TanStack Query, Axios, DOMPurify, SCSS Modules, Vitest,
Testing Library.

There is no global state manager: server data is cached by TanStack Query, the search query is in
the URL and the rest is local component state.

## Errors and slow connections

- **Slow connection:** if it takes longer than 1.5 seconds, a "connection seems slow" notice appears.
- **Progress bar:** shows status while a request runs.
- **Light images:** posters load the small/large images and switches only on wide screens, using
  `<picture>`.
- **Errors:** the UI shows a different message for a server error, a timeout and a failed connection.
  Failed requests are retried automatically up to twice, except for a 404 or a timeout.
- **Not found:** an unknown or invalid show id shows a "Show not found" page instead of an error.
- **Outdated requests** are cancelled while typing, so a slow old response never replaces newer
  results.
- **Rendering errors** are caught by the router's error element instead of leaving a blank page.

## Testing

```bash
npm test
```

Testing was time-boxed to about 1.5 hours, so the suite covers the main user flows and the logic
that is easiest to break, not every component.

- **Integration tests** render both pages with the real router and data layer, with only the API
  module mocked: suggestions, searching while typing, shared links, empty results, errors with
  retry, direct links to a show, safe summary HTML and "not found" for unknown or invalid ids.
- **Unit tests** cover the retry rules, error messages, the slow-loading hook and the poster's
  image choice.

Not covered yet: the cast list and show info on their own, the debounce hook, scroll restoration
and the back link with a saved search. They would be next.

## What I'd do next

**Features**

- **Favorites page** (`/favorites`): save shows in localStorage/database.
- **User profile** with sign-in, personal watchlist and personal ratings, synced across devices.
- **Episodes by season** on the details page.
- **Pagination:** browsing all shows when the search is empty, over `/shows?page=N`.
- **Filtering and sorting** search results (genre, rating, status, year), kept in the URL.
- **People pages** (`/people/:id`) reachable from the cast list.
- **Recent searches** and a "recently viewed" row on the start page.
- **Translations (i18n)** with `react-i18next`, extracted strings and locale-aware dates.
- **Login Page** needs a backend.
- **Light theme** and a theme switcher that follows the OS by default.

**Quality and operations**

- **Logging and error tracking** (Sentry) for render crashes and failed requests,
  with route/id attached.
- **Optimistic behavior** for slow connections.
- **Performance and analytics:** Web Vitals reporting and basic usage events.
- **Prefetching** show details when hovering or focusing a result.
- **Route-level code splitting** with lazy-loaded pages.
- **Offline support** (PWA): cached app and last viewed shows.
- **App-level models** mapped from the API responses
- **Runtime validation** of API responses (Zod), to prevent unexpected crash of the component in runtime
- **Design tokens** for spacing, font sizes and radii. Only colors are shared variables now.
- **Storybook** for the shared components and their states.

**Testing and delivery**

- **More tests:** component tests for every shared component, edge cases.
- **API mocking with MSW**, so tests exercise the real Axios layer.
- **End-to-end tests** (Playwright) across real browsers.
- **CI** (GitHub Actions) running lint, type check, tests, build on every push, with a preview
  deployment per pr.
- **Backend-For-Frontend** in front of TVmaze for caching,
  logging and the users' data.

I spent 6-7 hours and plus 1.5 hours for main tests where I tried to cover main issues.
For future work - since I spent much work on the UI components, I would spend more time on the api logic and tests. 