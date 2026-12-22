# DSA Zero to Placement

A free, placement-focused data structures and algorithms practice workspace. The application is currently branded AlgoPath. An independently designed student-first interface, with links to external practice platforms and free learning resources.

## Features
- 269 practice questions and a curated 140-question placement track.
- Personalized daily study plan, searchable roadmap, progress dashboard and notes.
- Progressive hints, written reference solutions, practice timers, bookmarks and spaced revision.
- Configurable mock interviews and JSON backup/restore.
- Responsive light and dark themes.
- Optional Google sign-in and per-account Firestore synchronization.

## Run locally

Open AlgoPath.html in a browser for the standalone version, or install Node.js and run:

    npm run build:standalone
    node scripts/serve.cjs

Open http://127.0.0.1:8766. Local guest progress is stored in the browser. Problem links may require free accounts on external platforms.

## Firebase Hosting (free Spark plan)

See firebase/FIREBASE-SETUP.md. Do not enable billing, paid functions, or scheduled backups for personal free-tier use. Firebase's usage quotas apply.

## Testing

Use Node.js 26+ (the optional legacy worker test uses Node SQLite).

    npm install
    npm test
    npx playwright install chromium
    npm run test:browser

The Node suite covers catalog filtering, state, the study planner, revision, isolated account caches, cloud merge behavior, and Firestore rule structure. The automated browser suite is provided but full mobile visual verification and live Firebase login/sync have not yet been completed.

## Repository structure
- dist/ — frontend source and question catalog.
- firebase/ — browser sync modules, security rules, and example web configuration.
- scripts/ — build and local server scripts.
- tests/ — Node unit/smoke tests and browser tests.
- worker/ and drizzle/ — optional legacy private hosting integration and schema. Do not deploy the worker outside a trusted identity-header gateway.
- AlgoPath.html — generated standalone application.

The source contains no admin credentials, personal study records, API tokens, or cloud account secrets. Firebase browser config is intentionally omitted; use the local web config or Firebase Hosting's project initialization endpoint. Keep service-account credentials outside Git. Export a backup before moving existing progress to another origin.

AlgoPath links to third-party resources; the availability, terms, and free access of each platform can change. This project is not affiliated with those platforms.
